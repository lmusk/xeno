package services.workers.xeno.infrastructure.datasource.python;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Repository;
import javax.annotation.PostConstruct;
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

@Slf4j
@Repository
public class PythonDataSource {
    @Value("${app.django-manage}")
    String djangoManage;
    @PostConstruct
    public void init() throws IOException, InterruptedException {
        healthCheck();
    }

    public String healthCheck() throws IOException, InterruptedException {
        log.info("COMMAND: {}", String.format("python %s runscript healthcheck", djangoManage));
        return exProcess(String.format("python %s runscript healthcheck", djangoManage));
    }

    public String consumer(String jsonData, String streamName) throws IOException, InterruptedException {
        String command = "python %s runscript consumer_kinesis --script-args '%s' %s";
        log.info("COMMAND: {}", String.format(command, djangoManage, jsonData, streamName));
        String result = exProcess(String.format(command, djangoManage, jsonData, streamName));
        return result;
    }

    private String exProcess(String command) throws IOException, InterruptedException {
        try {
            ProcessBuilder pb = new ProcessBuilder("/bin/sh", "-c", command);
//            env.entrySet().forEach(e -> pb.environment().put(e.getKey(), e.getValue()));
            Process process = pb.start();
            int exitCode = process.waitFor();
            StringBuffer stringBuffer = new StringBuffer();
            BufferedReader bufferedReader = new BufferedReader(new InputStreamReader(process.getInputStream()));
            bufferedReader.lines().forEach(log::debug);
            if (exitCode == 0) {
                return stringBuffer.toString();
            } else {
                bufferedReader = new BufferedReader(new InputStreamReader(process.getErrorStream()));
                bufferedReader.lines().forEach(log::error);
                throw new RuntimeException("Python execute fail ");
            }
        } catch (Exception e) {
            log.error(e.getMessage(), e);
            throw e;
        }
    }
}
