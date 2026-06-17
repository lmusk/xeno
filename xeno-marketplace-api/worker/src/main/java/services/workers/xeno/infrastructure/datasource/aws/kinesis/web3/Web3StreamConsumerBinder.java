package services.workers.xeno.infrastructure.datasource.aws.kinesis.web3;

import lombok.NonNull;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.stereotype.Component;
import services.workers.xeno.infrastructure.datasource.python.PythonDataSource;

import java.io.IOException;
import java.util.function.Consumer;

@Component
@Slf4j
@RequiredArgsConstructor
public class Web3StreamConsumerBinder {

    @NonNull
    final PythonDataSource pythonDataSource;
    @Value("${spring.cloud.stream.bindings.web3-stream-in-0.destination}")
    String streamName;

    @Bean("web3-stream")
    Consumer<String> web3Stream() {
        return web3StreamModel -> {
            log.debug(web3StreamModel);

            try {
                pythonDataSource.consumer(web3StreamModel, streamName);
            } catch (IOException e) {
                throw new RuntimeException(e);
            } catch (InterruptedException e) {
                throw new RuntimeException(e);
            }
        };
    }
}
