package com.revature.springai;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class SpringAiApplication {

    public static void main(String[] args) {
        SpringApplication.run(SpringAiApplication.class, args);
    }

    /*
     * The following 'CommandLineRunner' runs once, right after the application
     * starts, and Spring Boot passes in the ChatClient.Builder it configured
     *
     * This is used to verify the Setup of our project. Keep in mind that this
     * makes an actual, billable API call every time the app starts. As such
     * The following should be removed after confirming project setup.
     */
//    @Bean
//    CommandLineRunner verifySetup(ChatClient.Builder builder) {
//        return args -> {
//            ChatClient chatClient = builder.build();
//
//            String answer = chatClient.prompt()
//                    .user("Tell me a one-sentence joke.")
//                    .call()
//                    .content();
//
//            System.out.println("Response: " +  answer);
//        };
//    }
}
