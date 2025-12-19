package com.example.adminservice.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

/**
 * Сущность учебного предложения.
 * Хранит предложения для игр по составлению фраз из отдельных слов.
 */
@Entity
@Table(name = "sentence")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Sentence {
    /**
     * Уникальный идентификатор предложения.
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * Слова для составления предложения (разделенные запятыми).
     */
    @Column(columnDefinition = "TEXT")
    private String words;

    /**
     * Правильный вариант составленного предложения.
     */
    @Column(name = "correct_sentence", columnDefinition = "TEXT")
    private String correctSentence;

    /**
     * Уровень сложности предложения (A1, A2, B1, B2, C1, C2).
     */
    private String level;
    
    /**
     * Язык предложения.
     */
    private String language;
}