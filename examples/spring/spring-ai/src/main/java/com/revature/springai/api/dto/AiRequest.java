package com.revature.springai.api.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/*
 * With the Validation Annotations - we place the rules next
 * to the fields they are protecting
 *
 * @Valid can then be placed in our controller (or other method
 * in our application which is performing the validation on the
 * input) - see controllers/AiController.java for more details
 */
public record AiRequest(
        @NotBlank(message = "A message is required")
        @Size(max = 1000, message= "The message must be 1000 characters or fewer")
        String userText) { }
