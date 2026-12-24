package com.revature.springai.bonus;

import org.springframework.ai.session.DefaultSessionService;
import org.springframework.ai.session.InMemorySessionRepository;
import org.springframework.ai.session.SessionService;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SessionConfig {

    // This bean is responsible for keeping conversations in memory
    // Since this uses an In Memory store, everything is lost
    // when this app restarts
    @Bean
    SessionService sessionService() {
        return DefaultSessionService.builder()
                // This creates an In Memory Session Storage.
                // In a production application, this would instead
                // reference a production database/storage solution
                .sessionRepository(InMemorySessionRepository.builder().build())
                .build();
    }
}
