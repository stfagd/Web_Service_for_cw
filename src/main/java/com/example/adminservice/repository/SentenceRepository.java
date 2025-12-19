package com.example.adminservice.repository;

import com.example.adminservice.entity.Sentence;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

// Репозиторий для работы с предложениями
@Repository
public interface SentenceRepository extends JpaRepository<Sentence, Long> {

    // Найти предложения по языку
    List<Sentence> findByLanguage(String language);
    // Найти предложения по уровню сложности
    List<Sentence> findByLevel(String level);
    // Найти предложения по языку и уровню сложности
    List<Sentence> findByLanguageAndLevel(String language, String level);
}