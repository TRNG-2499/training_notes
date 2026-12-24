package com.revature.springai.api.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record TopicRequest(
        @NotBlank(message = "A topic is required")
        @Size(max = 200, message = "The topic must be 200 characters or fewer")
        String topic) {
}
