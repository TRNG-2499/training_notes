package com.revature.springai.api.controllers;

import com.revature.springai.api.dto.AiResponse;
import com.revature.springai.api.dto.SummaryRequest;
import com.revature.springai.api.services.SummaryService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/summary")
@RequiredArgsConstructor
public class SummaryServiceController {

    private final SummaryService summaryService;

    @PostMapping("/summarize")
    public AiResponse summarize(@Valid @RequestBody SummaryRequest request) {
        return new AiResponse(summaryService.summarize(request.text()));
    }
}