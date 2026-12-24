package com.revature.springai.api.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record StudyGuideRequest(
        @NotBlank @Size(max = 200) String topic,
        @NotBlank @Size(max = 50) String level,
        // @Min and @Max limit numbers, much like @Size limits text
        @Min(1) @Max(10)
        int questionCount) {
}
