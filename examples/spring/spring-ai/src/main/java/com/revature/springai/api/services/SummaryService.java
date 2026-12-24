package com.revature.springai.api.services;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

@Service
public class SummaryService {

    private final ChatClient chatClient;

    public SummaryService(ChatClient.Builder builder) {
        /*
         * Instead of using our ChatClientConfig's chatClient bean, we
         * call the builder ourselves. This allows us to set a System
         * default, which will apply to all requests made using this
         * service.
         *
         * Calling the builder here does not impact our AssistantService
         */
        this.chatClient = builder
                .defaultSystem("Summarize the user's text in two sentences or fewer")
                .build();
    }

    public String summarize(String text) {
        return chatClient.prompt()
                .user(text)
                .call()
                .content();
    }
}
