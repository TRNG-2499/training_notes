package com.revature.springai.api.services;

import com.revature.springai.api.exceptions.AiUnavailableException;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

@Service
public class AiService {

    private final ChatClient chatClient;

    public AiService(ChatClient.Builder builder) {
        this.chatClient = builder
                .defaultSystem("""
                    You write product descriptions for 'Revature Electronics',
                    writing for tech enthusiasts. Write one product description
                    under 80 words in a warm, confident tone. Lead with the
                    main benefit and end with a call to action. Use only facts
                    the user provides, and avoid cliches.
                    
                    Return only the description.
                    """)
                .build();
    }

    public String ask(String message) {
        try {
            return chatClient.prompt()
                    .user(message)
                    .call()
                    .content();
        } catch (RuntimeException e) {
            throw new AiUnavailableException("The AI request failed");
        }
    }
}
