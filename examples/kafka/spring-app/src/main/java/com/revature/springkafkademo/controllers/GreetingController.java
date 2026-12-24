package com.revature.springkafkademo.controllers;

import com.revature.springkafkademo.models.OrderRequest;
import com.revature.springkafkademo.services.GreetingProducer;
import com.revature.springkafkademo.services.OrderProducer;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/greet")
@AllArgsConstructor
public class GreetingController {

    private final GreetingProducer greetingProducer;

    @PostMapping
    public ResponseEntity<String> processGreeting(@RequestBody String eventData) {
        // Although our Rest Controller is calling the Producer directly here
        // It would be more common for the Controller to call a Service (which
        // may perform additional functionality, and then that Service will call our
        // producer, as part of the business logic
        greetingProducer.sendGreeting(eventData);
        return ResponseEntity.ok("Greeting Event Sent with data: " + eventData);
    }
}
