package com.example.adminservice.controller;

import com.example.adminservice.entity.Sentence;
import com.example.adminservice.repository.SentenceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

// REST контроллер для управления предложениями
@RestController
@RequestMapping("/admin")
public class SentenceController {

    @Autowired private SentenceRepository repo;

    // Получить все предложения
    @GetMapping("/sentence")
    public List<Sentence> getAll() { return repo.findAll(); }

    // Получить предложение по ID
    @GetMapping("/sentence/{id}")
    public ResponseEntity<Sentence> getById(@PathVariable Long id) {
        return repo.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    // Создать новое предложение
    @PostMapping("/sentence")
    public Sentence create(@RequestBody Sentence sentence) { return repo.save(sentence); }

    // Обновить предложение
    @PutMapping("/sentence/{id}")
    public ResponseEntity<Sentence> update(@PathVariable Long id, @RequestBody Sentence sentence) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        sentence.setId(id);
        return ResponseEntity.ok(repo.save(sentence));
    }

    // Удалить предложение
    @DeleteMapping("/sentence/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}