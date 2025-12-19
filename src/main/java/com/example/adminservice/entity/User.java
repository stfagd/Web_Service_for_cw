package com.example.adminservice.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

/**
 * Сущность пользователя языкового бота.
 * Хранит информацию о пользователях Telegram, их языковых предпочтениях и активности.
 */
@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
public class User {
    /**
     * Идентификатор чата пользователя в Telegram (используется как первичный ключ).
     */
    @Id
    @Column(name = "chat_id")
    private Long chatId;

    /**
     * Имя пользователя.
     */
    @Column(name = "first_name")
    private String firstName;

    /**
     * Фамилия пользователя.
     */
    @Column(name = "last_name")
    private String lastName;

    /**
     * Родной язык пользователя.
     */
    @Column(name = "native_language")
    private String nativeLanguage;

    /**
     * Изучаемый язык пользователя.
     */
    @Column(name = "target_language")
    private String targetLanguage;

    /**
     * Уровень владения изучаемым языком (A1, A2, B1, B2, C1, C2).
     */
    @Column(name = "level")
    private String level;

    /**
     * Дата и время регистрации пользователя.
     */
    @Column(name = "registered_at")
    private LocalDateTime registeredAt;

    /**
     * Дата и время последней активности пользователя.
     */
    @Column(name = "last_activity_at")
    private LocalDateTime lastActivityAt;

    /**
     * Количество игр с предложениями, сыгранных пользователем.
     */
    @Column(name = "sentence_game_amount")
    private Integer sentenceGameAmount;
}