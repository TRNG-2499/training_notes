package com.revature.springai.api.controllers;

import com.revature.springai.api.dto.AiResponse;
import com.revature.springai.api.dto.ExplainRequest;
import com.revature.springai.api.services.TutorService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/tutor")
@RequiredArgsConstructor
public class TutorServiceController {

    private final TutorService tutorService;

    @PostMapping("/explain")
    public AiResponse explain(@Valid @RequestBody ExplainRequest request) {
        return new AiResponse(tutorService.explain(
                request.topic(), request.technology(), request.level()));
    }
}
