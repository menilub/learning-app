package com.learningapp.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.Map;

/**
 * Health check controller for monitoring application status.
 *
 * Provides endpoints to verify the application is running and responsive.
 */
@RestController
@RequestMapping("/health")
public class HealthController {

    /**
     * Returns the current health status of the application.
     *
     * @return a map containing status and timestamp
     */
    @GetMapping
    public ResponseEntity<Map<String, Object>> checkHealth() {
        return ResponseEntity.ok(Map.of(
            "status", "UP",
            "timestamp", LocalDateTime.now().toString(),
            "service", "learning-app-backend"
        ));
    }

    /**
     * Returns a simple ping response for quick connectivity checks.
     *
     * @return a map containing pong response
     */
    @GetMapping("/ping")
    public ResponseEntity<Map<String, String>> ping() {
        return ResponseEntity.ok(Map.of("message", "pong"));
    }
}
