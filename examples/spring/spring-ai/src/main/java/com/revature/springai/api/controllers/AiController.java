package com.revature.springai.api.controllers;

import com.revature.springai.api.dto.AiRequest;
import com.revature.springai.api.dto.AiResponse;
import com.revature.springai.api.services.AiService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController("/ai")
@RequiredArgsConstructor
public class AiController {

    private final AiService aiService;

    @PostMapping("/product-description")
    public AiResponse ask(@Valid @RequestBody AiRequest aiRequest) {
        return new AiResponse( aiService.ask(aiRequest.userText()) );
    }

    // The following method showcases how we might perform validation
    // if we did not have the @Valid, @NotBlank, and @Size annotations
    // see dto/AiRequest.java for more details
    private void validate(AiRequest request) {
        // It would be better practice to make this a final static
        // int on the class - It is placed here just for the purpose
        // of this example
        int MAX_MESSAGE_LENGTH = 1000;

        String text = request.userText();

        if (text == null || text.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "A message is required");
        }

        if (text.length() > MAX_MESSAGE_LENGTH) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "A message is too long");
        }
    }
}
