package com.revature.springai.api.controllers;

import com.revature.springai.api.dto.AiRequest;
import com.revature.springai.api.dto.AiResponse;
import com.revature.springai.api.dto.TopicRequest;
import com.revature.springai.api.services.AssistantService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import reactor.core.publisher.Flux;

@RestController
@RequestMapping("/assistant")
@RequiredArgsConstructor
public class AssistantServiceController {

    private final AssistantService assistantService;

    @PostMapping("/ask")
    public AiResponse ask(@Valid @RequestBody AiRequest request) {
        return new AiResponse(assistantService.ask(request.userText()));
    }

    // The token counts are printed to the server console, not returned
    @PostMapping("/ask-with-usage")
    public AiResponse askAndLogUsage(@Valid @RequestBody AiRequest request) {
        return new AiResponse(assistantService.askAndLogUsage(request.userText()));
    }

    // Spring converts the StudyPlan record to JSON for the caller
    @PostMapping("/study-plan")
    public AssistantService.StudyPlan createStudyPlan(@Valid @RequestBody TopicRequest request) {
        return assistantService.createStudyPlan(request.topic());
    }

    // Returning the Flux lets Spring send each piece as it arrives.
    // Spring subscribes to it for us.
    @PostMapping(value = "/stream", produces = MediaType.TEXT_PLAIN_VALUE)
    public Flux<String> askStreaming(@Valid @RequestBody AiRequest request) {
        return assistantService.askStreaming(request.userText());
    }
}
