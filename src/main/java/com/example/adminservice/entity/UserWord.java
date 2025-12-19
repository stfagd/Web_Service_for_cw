package com.example.adminservice.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;

// Сущность слов пользователя, помеченных как "не знаю"
@Entity
@Table(name = "user_words")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserWord {
    // Уникальный идентификатор записи
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // ID чата пользователя в Telegram
    @Column(name = "user_chat_id", nullable = false)
    private Long userChatId;

    // ID слова, помеченного как неизвестное
    @Column(name = "word_id", nullable = false)
    private Long wordId;

    // Флаг, что слово помечено как неизвестное
    @Column(name = "marked_as_unknown")
    private Boolean markedAsUnknown;

    // Дата и время добавления слова
    @Column(name = "added_at")
    private LocalDateTime addedAt;

    // Автоматически устанавливает дату добавления и флаг "не знаю" при создании
    @PrePersist
    protected void onCreate() {
        if (addedAt == null) {
            addedAt = LocalDateTime.now();
        }
        if (markedAsUnknown == null) {
            markedAsUnknown = true;
        }
    }
}
