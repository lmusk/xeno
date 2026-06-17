package services.xeno;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.Builder;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.graphql.client.HttpGraphQlClient;
import org.springframework.http.ResponseEntity;
import org.springframework.http.client.reactive.ReactorClientHttpConnector;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.netty.http.client.HttpClient;
import services.xeno.infrastructure.datasource.python.PythonDataSource;

import java.io.IOException;
import java.text.SimpleDateFormat;
import java.time.Instant;
import java.time.LocalDateTime;
import java.util.Collections;
import java.util.Date;
import java.util.List;
import java.util.Objects;

@Component
@Slf4j
public class ScheduledTasks {
    @Autowired
    RestTemplate restTemplate;
    @Autowired
    ObjectMapper objectMapper;
    @Autowired
    PythonDataSource pythonDataSource;
    @Value("${api.update-exchange-rate.gxeusd}")
    String GXEUSD_URL;
    @Value("${api.update-exchange-rate.usdjpy}")
    String USDJPY_URL;
    @Value("${api.update-exchange-rate.uxeusd}")
    String UXEUSD_URL;
    @Value("${api.uxe-contract-address}")
    String UXE_CONTRACT_ADDRESS;

    private static final SimpleDateFormat dateFormat = new SimpleDateFormat("HH:mm:ss");

    private String extractPrice(String message) {
        String tag = "\"price\":";
        int start = message.indexOf(tag) + tag.length();
        int end = message.indexOf(",", start);
        return message.substring(start, end);
    }

    private static String extractTimestamp(String message) {
        return String.valueOf(Instant.now().toEpochMilli());
    }

    private String generateData(String from, String to, String price, String timestamp) {
        return String.format("\"data\":{\"symbol\":\"%s\",\"last_updated\":%s,\"quote\":[{\"symbol\":\"%s\",\"price\":%s}]}}",
                from, timestamp, to, price);
    }

    @Scheduled(cron = "${scheduled-task.cron.update-exchange-rate}")
    public void putGXEUSD() throws IOException, InterruptedException {
        ResponseEntity<String> forEntity = restTemplate.getForEntity(GXEUSD_URL, String.class);
        String body = Objects.requireNonNull(forEntity.getBody());
        String price = extractPrice(body);
        String timestamp = extractTimestamp(body);
        String message = "{\"task\":\"exchange_rate\"," + generateData("GXE", "USD", price, timestamp);
        log.info("The time is now {} - Data: {}", dateFormat.format(new Date()), message);
        pythonDataSource.consumer(message);
    }

    @Scheduled(cron = "${scheduled-task.cron.update-exchange-rate}")
    public void putUXEUSD() throws IOException, InterruptedException {
        // https://github.com/reactor/reactor-netty/issues/1774
        WebClient webClient = WebClient.builder()
                .clientConnector(new ReactorClientHttpConnector(HttpClient.newConnection()))
                .build();
        HttpGraphQlClient graphQlClient = HttpGraphQlClient.builder(webClient).build();
        String document = """
                    {
                        token(id: "%s") {
                            name
                            symbol
                            decimals
                            totalTransactions
                            tradeVolume
                            tradeVolumeUSD
                            untrackedVolumeUSD
                            totalLiquidity
                            derivedBNB
                            derivedUSD
                        }
                   }
                """.formatted(UXE_CONTRACT_ADDRESS);

        Token token = graphQlClient.mutate()
                .url(UXEUSD_URL)
                .build()
                .document(document)
                .retrieve("token")
                .toEntity(Token.class)
                .block();
        String message = "{\"task\":\"exchange_rate\",\"data\":" +
                objectMapper.writeValueAsString(Objects.requireNonNull(token).toTokenResponse()) + "}";
        log.info("The time is now {} - Data: {}", dateFormat.format(new Date()), message);
        pythonDataSource.consumer(message);
    }

    public record Token(String name, String symbol, Long decimals, Long totalTransactions,
                        Double tradeVolume, Double tradeVolumeUSD, Double untrackedVolumeUSD,
                        Double totalLiquidity, Double derivedBNB, Double derivedUSD) {
        public TokenResponse toTokenResponse() {
            return TokenResponse.builder()
                    .symbol(symbol)
                    .lastUpdated(Instant.now().toEpochMilli())
                    .quotes(Collections.singletonList(
                            Quote.builder()
                                    .symbol("USD")
                                    .price(derivedUSD)
                                    .build()
                    )).build();
        }
    }

    @Builder
    public record Quote(String symbol, Double price) {
    }

    @Builder
    public record TokenResponse(String symbol, @JsonProperty("last_updated") Long lastUpdated,
                                @JsonProperty("quote") List<Quote> quotes) {
    }

    @Scheduled(cron = "${scheduled-task.cron.update-exchange-rate}")
    public void putUSDJPY() throws IOException, InterruptedException {
        ResponseEntity<String> forEntity = restTemplate.getForEntity(USDJPY_URL, String.class);
        String body = Objects.requireNonNull(forEntity.getBody());
        String price = extractPrice(body);
        String timestamp = extractTimestamp(body);
        String message = "{\"task\":\"exchange_rate\"," + generateData("USD", "JPY", price, timestamp);
        log.info("The time is now {} - Data: {}", dateFormat.format(new Date()), message);
        pythonDataSource.consumer(message);
    }

    @Scheduled(cron = "${scheduled-task.cron.change-nft-status}")
    public void changeNftStatus() throws IOException, InterruptedException {
        String message = "{\"task\":\"change_nft_status\"}";
        log.info("The time is now {} - Data: {}", dateFormat.format(new Date()), message);
        pythonDataSource.consumer(message);
    }

    @Scheduled(cron = "0 0 0 * * *", zone = "Asia/Tokyo")
    public void checkTokenExpirations(){
        try {
            pythonDataSource.checkTokenExpirations();
        } catch (Exception ex) {
            log.error(ex.getMessage(), ex);
        }
    }

    @Scheduled(cron = "@daily")
    public void deleteExchangeRate(){
        try {
            pythonDataSource.deleteExchangeRate();
        } catch (Exception ex) {
            log.error(ex.getMessage(), ex);
        }
    }

    // NFT取引時にUSDTを送金する
    @Scheduled(cron = "0 */5 * * * ?")
    public void sendToken() throws IOException, InterruptedException {
        String message = "{\"task\":\"market_withdraw\"}";
        log.info("The time is now {} - Data: {}", dateFormat.format(new Date()), message);
        pythonDataSource.consumer(message);
    }
    // NFT取引時のUSDTの送金ステータスを更新する。
    @Scheduled(cron = "30 */3 * * * ?")
    public void updateSendTokenStatus() throws IOException, InterruptedException {
        String message = "{\"task\":\"market_withdraw_update_status\"}";
        log.info("The time is now {} - Data: {}", dateFormat.format(new Date()), message);
        pythonDataSource.consumer(message);
    }
}
