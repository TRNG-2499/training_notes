package com.revature.springai.bonus;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.session.SessionService;
import org.springframework.ai.session.advisor.SessionAdvisors;
import org.springframework.ai.session.compaction.TurnCountTrigger;
import org.springframework.ai.session.compaction.WindowCompactionStrategy;
import org.springframework.stereotype.Service;

/* === === === === ===
 * CHALLENGE YOURSELF!
 * === === === === ===
 * Using this starter code, create a Controller, and Request Record type that can be
 * called in swagger to have a back-and-forth conversation with a model
 */
@Service
public class ConversationService {

    private final ChatClient chatClient;

    public ConversationService(ChatClient.Builder builder, SessionService sessionService) {
        this.chatClient = builder
                .defaultSystem("You are a friendly tutor for new Java " +
                        "Developers. Keep answers short and always back claims " +
                        "with links to appropriate Java API documentation")
                // This will use the SessionService from the 'SessionConfig.java' config class
                .defaultAdvisors(SessionAdvisors.builder(sessionService)
                        // Compaction provides a strategy for controlling how many messages
                        // from the conversation are sent. Here, we limit the number of
                        // turn messages to 10 once we hit a threshold of 15 turns
                        .compaction(
                                // When there are more than 15 turns, send only the last 10
                                new TurnCountTrigger(15),
                                WindowCompactionStrategy.builder().lastTurns(10).build()
                        ).build())
                .build();
    }

    /*
     * When calling this Service method, you will need some strategy for managing
     * session Ids
     *
     * e.g.
     *
     * String sessionId = UUID.randomUUIC().toString();
     *
     * String reply = conversationService.chat(sessionId, "What is the JDK?");
     */
    public String chat(String sessionId, String message) {
        return chatClient.prompt()
                .user(message)
                // Tells Spring AI which conversation this belongs to
                // A new session is created the first time an ID is used.
                .advisors(SessionAdvisors.session(sessionId))
                .call()
                .content();
    }
}
