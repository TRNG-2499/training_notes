package com.revature.springai.api.services;

import lombok.RequiredArgsConstructor;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.metadata.Usage;
import org.springframework.ai.chat.model.ChatResponse;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;

import java.util.List;

@Service
@RequiredArgsConstructor    // Note: To use lombok, we need to configure a bean
                            // to create the ChatClient using Spring's ChatClient.Builder
                            // see 'src/chatconfig/ChatClientConfig.java' for more details
public class AssistantService {

    private final ChatClient chatClient;

    public String ask(String question) {
        return chatClient.prompt()  // 1. Start a new request
                .user(question)     // 2. Add the user's message (we can also chain to add System messages)
                .call()             // 3. Choose a standard (non-streaming) call
                .content();         // 4. Get the reply as a String (you can also get replies
                                                // as chatResponse - meta-data |
                                                // entity - shaped into a Java Object
    }


    /*
     * Showcases meta-data available from '.chatResponse()' response type
     */
    public String askAndLogUsage(String question) {
        // chatResponse() returns the text reply, plus additional meta-data
        ChatResponse response = chatClient.prompt()
                .user(question)
                .call()
                .chatResponse();

        // Usage includes token counts, which can help you understand
        // how much each request costs
        Usage usage = response.getMetadata().getUsage();
        System.out.printf("Prompt Tokens: %d%n", usage.getPromptTokens());
        System.out.printf("Response Tokens: %d%n", usage.getCompletionTokens());
        System.out.printf("Total Tokens: %d%n", usage.getTotalTokens());

        // notice that the response text is nested a few layers, unlike with .content()
        return response.getResult().getOutput().getText();
    }

    /*
     * Showcases the usage of the '.entity()' response type
     *
     * When using .entity() you must create an entity (typically a record)
     * that Spring AI uses to create a JSON Schema, which is sent with
     * your prompt.
     *
     * For this example we are using the 'StudyPlan' record created
     * below this method
     *
     * This guides the AI model to shape the response to match that
     * schema (though it is not guaranteed to match it exactly
     */
    public StudyPlan createStudyPlan(String topic) {
        return chatClient.prompt()
                .user("Create a beginner study plan for the " +
                        "following topic with exactly 3 short " +
                        "steps. Topic: " + topic)
                .call()
                .entity(StudyPlan.class);   // converts the reply into a StudyPlan - may fail
    }

    // Record for use in .entity() example (see above)
    public record StudyPlan(String topic, List<String> steps) {}


    /*
     * The following showcases an example of streaming a response
     *
     * Note, 'Flux' is imported from reactor.core.publisher.Flux
     */
    public Flux<String> askStreaming(String question) {
        return chatClient.prompt()
                .user(question)
                .stream()
                .content();
    }
}


