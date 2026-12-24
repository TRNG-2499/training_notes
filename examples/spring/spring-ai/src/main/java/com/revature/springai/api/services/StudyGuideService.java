package com.revature.springai.api.services;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.template.st.StTemplateRenderer;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;

@Service
public class StudyGuideService {

    private final ChatClient chatClient;
    private final Resource studyGuideTemplate;

    public StudyGuideService(
            ChatClient.Builder builder,
            @Value("classpath:/prompts/study-guide.st") Resource studyGuideTemplate) {
        this.chatClient = builder.build();
        this.studyGuideTemplate = studyGuideTemplate;
    }

    public String createGuide(String topic, String level, int questionCount) {
        return chatClient.prompt()
                .user(u -> u
                        .text(studyGuideTemplate)
                        .param("topic", topic)
                        .param("level", level)
                        .param("questionCount", String.valueOf(questionCount)))
                .call()
                .content();
    }

    public String explainAsJson(String topic) {
        return chatClient.prompt()
                .user(u -> u
                        .text("""
                                Explain <topic> in one sentence.
                                Reply in JSON format: {"topic": "..." "summary": "..."} 
                                """)
                        .param("topic", topic))
                .templateRenderer(StTemplateRenderer.builder()
                        .startDelimiterToken('<')
                        .endDelimiterToken('>')
                        .build())
                .call()
                .content();
    }
}
