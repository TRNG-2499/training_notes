package com.revature.springai.api.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

// Text to summarize is longer than a question, so the limit is higher.
// It still needs a limit, because every token costs money.
public record SummaryRequest(
        @NotBlank @Size(max = 5000) String text) {
}
