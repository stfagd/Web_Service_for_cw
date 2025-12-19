package com.example.adminservice.controller;

import com.example.adminservice.entity.User;
import com.example.adminservice.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST контроллер для управления пользователями в административном интерфейсе.
 * Предоставляет CRUD операции для работы с пользователями бота.
 */
@RestController
@RequestMapping("/admin")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    /**
     * Получает список всех пользователей.
     * @return список всех зарегистрированных пользователей
     */
    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    /**
     * Получает список всех пользователей (альтернативный эндпоинт).
     * @return список всех зарегистрированных пользователей
     */
    @GetMapping
    public List<User> getAllUser() {
        return userRepository.findAll();
    }

    /**
     * Создает нового пользователя.
     * @param user данные нового пользователя
     * @return созданный пользователь
     */
    @PostMapping
    public User createUser(@RequestBody User user) {
        return userRepository.save(user);
    }

    /**
     * Обновляет данные существующего пользователя.
     * @param id идентификатор пользователя (chat ID)
     * @param user новые данные пользователя
     * @return обновленный пользователь или 404, если не найден
     */
    @PutMapping("/{id}")
    public ResponseEntity<User> updateUser(@PathVariable Long id, @RequestBody User user) {
        if (!userRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        user.setChatId(id);
        return ResponseEntity.ok(userRepository.save(user));
    }

    /**
     * Удаляет пользователя по идентификатору.
     * @param id идентификатор пользователя для удаления
     * @return пустой ответ при успешном удалении или 404, если не найден
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        if (!userRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        userRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}