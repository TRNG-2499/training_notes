package com.revature.springai.api.services;

import lombok.RequiredArgsConstructor;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class TutorService {

    private final ChatClient chatClient;

    /*
     * Showcases basic usage of a prompt template
     */
    public String explain(String topic, String technology, String level) {
        return chatClient.prompt()
                .user(u -> u
                        .text("""
                                Explain {topic} to a {level} developer.
                                Include one example of {topic} using {technology}.
                                """)
                        .param("topic", topic)
                        .param("level", level)
                        .param("technology", technology))
                .call()
                .content();
    }
}
