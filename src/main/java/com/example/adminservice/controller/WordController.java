package com.example.adminservice.controller;

import com.example.adminservice.entity.Word;
import com.example.adminservice.repository.WordRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST контроллер для управления словами в административном интерфейсе.
 * Предоставляет CRUD операции для работы с учебными словами и их переводами.
 */
@RestController
@RequestMapping("/admin")
public class WordController {

    @Autowired private WordRepository repo;

    /**
     * Получает список всех слов.
     * @return список всех слов в системе
     */
    @GetMapping("/words")
    public List<Word> getAll() { return repo.findAll(); }

    /**
     * Получает слово по идентификатору.
     * @param id идентификатор слова
     * @return слово или 404, если не найдено
     */
    @GetMapping("/words/{id}")
    public ResponseEntity<Word> getById(@PathVariable Long id) {
        return repo.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Создает новое слово.
     * @param word данные нового слова
     * @return созданное слово
     */
    @PostMapping("/words")
    public Word create(@RequestBody Word word) { return repo.save(word); }

    /**
     * Обновляет существующее слово.
     * @param id идентификатор слова
     * @param word новые данные слова
     * @return обновленное слово или 404, если не найдено
     */
    @PutMapping("/words/{id}")
    public ResponseEntity<Word> update(@PathVariable Long id, @RequestBody Word word) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        word.setId(id);
        return ResponseEntity.ok(repo.save(word));
    }

    /**
     * Удаляет слово по идентификатору.
     * @param id идентификатор слова для удаления
     * @return пустой ответ при успешном удалении
     */
    @DeleteMapping("/words/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}