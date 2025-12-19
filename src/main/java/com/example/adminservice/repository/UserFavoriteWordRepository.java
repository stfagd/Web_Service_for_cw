package com.example.adminservice.repository;

import com.example.adminservice.entity.UserFavoriteWord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

// Репозиторий для работы с избранными словами пользователей
@Repository
public interface UserFavoriteWordRepository extends JpaRepository<UserFavoriteWord, Long> {
    // Найти все избранные слова пользователя
    List<UserFavoriteWord> findByUserChatId(Long userChatId);
    // Найти конкретное избранное слово пользователя
    Optional<UserFavoriteWord> findByUserChatIdAndWordId(Long userChatId, Long wordId);
    // Удалить избранное слово пользователя
    void deleteByUserChatIdAndWordId(Long userChatId, Long wordId);
}
