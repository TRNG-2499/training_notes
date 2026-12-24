package com.revature.springai.api.services;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

@Service
public class HelpDeskService {

    private static final String SYSTEM_PROMPT = """
            You are a help desk assistant for new employees.
            Answer in plain language, in three sentences or fewer.
            Only answer questions about computers and office software.
            If a question is about something else, politely say you can't help with that information.
            If you are not sure of an answer, say so and suggest contacting IT.
            """;

    private final ChatClient chatClient;

    public HelpDeskService(ChatClient.Builder builder) {
        // Every request includes this system prompt
        this.chatClient = builder
                .defaultSystem(SYSTEM_PROMPT)
                .build();
    }

    public String ask(String question) {
        return chatClient.prompt()
                .user(question)
                .call()
                .content();
    }

    public String askInDetail(String question) {
        // If you need - you can replace the System prompt
        // on a per-request basis
        return chatClient.prompt()
                .system("""
                        You are a help desk assistant for experienced IT staff.
                        Give a detailed, step-by-step technical answer.
                        Only answer questions about computers and office software.
                        If you are not sure of an answer, say so.
                        """)
                .user(question)
                .call()
                .content();
    }
}
