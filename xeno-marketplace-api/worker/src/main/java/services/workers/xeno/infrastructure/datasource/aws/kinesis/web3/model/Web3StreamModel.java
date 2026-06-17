package services.workers.xeno.infrastructure.datasource.aws.kinesis.web3.model;

import lombok.Builder;

@Builder
public record Web3StreamModel(String msg,
                              String symbol,
                              String networkId,
                              String txHash,
                              String from,
                              String to,
                              String amount,
                              String minedAt,
                              String createdAt) {
}