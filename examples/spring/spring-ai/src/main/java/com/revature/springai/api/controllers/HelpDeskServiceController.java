package com.revature.springai.api.controllers;

import com.revature.springai.api.dto.AiRequest;
import com.revature.springai.api.dto.AiResponse;
import com.revature.springai.api.services.HelpDeskService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/help-desk")
@RequiredArgsConstructor
public class HelpDeskServiceController {

    private final HelpDeskService helpDeskService;

    @PostMapping("/ask")
    public AiResponse ask(@Valid @RequestBody AiRequest request) {
        return new AiResponse(helpDeskService.ask(request.userText()));
    }

    @PostMapping("/ask-in-detail")
    public AiResponse askInDetail(@Valid @RequestBody AiRequest request) {
        return new AiResponse(helpDeskService.askInDetail(request.userText()));
    }
}
