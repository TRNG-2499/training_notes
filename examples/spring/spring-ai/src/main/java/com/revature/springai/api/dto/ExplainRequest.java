package com.revature.springai.api.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ExplainRequest(
        @NotBlank @Size(max = 200) String topic,
        @NotBlank @Size(max = 100) String technology,
        @NotBlank @Size(max = 50) String level) {
}
