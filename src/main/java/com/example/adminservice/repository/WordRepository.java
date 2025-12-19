package com.example.adminservice.repository;

import com.example.adminservice.entity.Word;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

// Репозиторий для работе со словами
@Repository
public interface WordRepository extends JpaRepository<Word, Long> {

    // Найти слова по частичному совпадению (без учета регистра)
    java.util.List<Word> findByWordContainingIgnoreCase(String word);

    // Найти слова по частичному совпадению перевода (без учета регистра)
    java.util.List<Word> findByTranslationContainingIgnoreCase(String translation);

    // Найти слово по точному совпадению
    Word findByWord(String word);
}