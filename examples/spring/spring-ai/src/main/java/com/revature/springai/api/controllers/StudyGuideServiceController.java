package com.revature.springai.api.controllers;

import com.revature.springai.api.dto.AiResponse;
import com.revature.springai.api.dto.StudyGuideRequest;
import com.revature.springai.api.dto.TopicRequest;
import com.revature.springai.api.services.StudyGuideService;
import io.swagger.v3.oas.annotations.Operation;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/study-guide")
@RequiredArgsConstructor
public class StudyGuideServiceController {

    private final StudyGuideService studyGuideService;

    @PostMapping("/create")
    public AiResponse createGuide(@Valid @RequestBody StudyGuideRequest request) {
        return new AiResponse(studyGuideService.createGuide(
                request.topic(), request.level(), request.questionCount()));
    }

    // We return plain text because the service uses content(), so nothing
    // checks that the reply is valid JSON. The model might add extra text.
    // Compare this with /assistant/study-plan, which uses entity().
    @PostMapping(value = "/explain-as-json", produces = MediaType.TEXT_PLAIN_VALUE)
    @Operation(summary = "Ask for JSON using < and > as template delimiters")
    public String explainAsJson(@Valid @RequestBody TopicRequest request) {
        return studyGuideService.explainAsJson(request.topic());
    }
}
