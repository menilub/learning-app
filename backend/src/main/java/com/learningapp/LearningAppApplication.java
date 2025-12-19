package com.learningapp;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Main entry point for the Learning App backend application.
 *
 * This Spring Boot application provides REST APIs for the learning platform,
 * including user authentication, course management, and progress tracking.
 */
@SpringBootApplication
public class LearningAppApplication {

    public static void main(String[] args) {
        SpringApplication.run(LearningAppApplication.class, args);
    }
}
