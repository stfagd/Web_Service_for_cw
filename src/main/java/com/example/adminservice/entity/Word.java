package com.example.adminservice.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Сущность слова для изучения языка.
 * Хранит слова с переводами для использования в языковых играх и упражнениях.
 */
@Entity
@Table(name = "words")
@Data @NoArgsConstructor
public class Word {
    /**
     * Уникальный идентификатор слова.
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * Слово на изучаемом языке.
     */
    @Column(name = "word")
    private String word;

    /**
     * Перевод слова.
     */
    @Column(name = "translation")
    private String translation;

    /**
     * Язык слова (код языка, например 'ru', 'zh').
     */
    @Column(name = "lang")
    private String lang;
}