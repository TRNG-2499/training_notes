package com.revature.springai.chatconfig;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class ChatClientConfig {

    /*
     * This Bean has been configured to support the use of
     * lombok's '@RequiredArgsConstructor' in our service
     * classes.
     *
     * Without this, each service class would receive a
     * 'ChatClient' reference, but not the chatClient that
     * Spring is building.
     *
     * i.e.
     *
     * public ServiceName(ChatClient client) {
     *      this.client = client;
     * }
     *
     * vs
     *
     * public ServiceName(ChatClient.Builder builder) {
     *      this.client = builder.build();
     * }
     */
    @Bean
    ChatClient chatClient(ChatClient.Builder builder) {
        return builder.build();
    }
}
