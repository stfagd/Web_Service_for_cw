package com.example.adminservice.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

// REST контроллер для API бота
@RestController
@RequestMapping("/api/bot")
public class BotApiController {

    // Проверка состояния сервиса
    @GetMapping("/health")
    public ResponseEntity<String> health() {
        return ResponseEntity.ok("OK");
    }
}
