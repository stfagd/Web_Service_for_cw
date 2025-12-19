package com.example.adminservice.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;

// Сущность избранных слов пользователя
@Entity
@Table(name = "user_favorite_words")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserFavoriteWord {
    // Уникальный идентификатор записи
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // ID чата пользователя в Telegram
    @Column(name = "user_chat_id", nullable = false)
    private Long userChatId;

    // ID избранного слова
    @Column(name = "word_id", nullable = false)
    private Long wordId;

    // Дата и время добавления в избранное
    @Column(name = "added_at")
    private LocalDateTime addedAt;

    // Автоматически устанавливает дату добавления при создании
    @PrePersist
    protected void onCreate() {
        if (addedAt == null) {
            addedAt = LocalDateTime.now();
        }
    }
}
