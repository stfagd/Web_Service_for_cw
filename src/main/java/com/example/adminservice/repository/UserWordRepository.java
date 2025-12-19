package com.example.adminservice.repository;

import com.example.adminservice.entity.UserWord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

// Репозиторий для работы со словами пользователей, помеченными как "не знаю"
@Repository
public interface UserWordRepository extends JpaRepository<UserWord, Long> {
    // Найти все слова пользователя
    List<UserWord> findByUserChatId(Long userChatId);
    // Найти конкретное слово пользователя
    Optional<UserWord> findByUserChatIdAndWordId(Long userChatId, Long wordId);
    // Удалить слово пользователя
    void deleteByUserChatIdAndWordId(Long userChatId, Long wordId);
}
