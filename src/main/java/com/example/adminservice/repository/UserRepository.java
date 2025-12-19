package com.example.adminservice.repository;

import com.example.adminservice.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

// Репозиторий для работы с пользователями
public interface UserRepository extends JpaRepository<User, Long> {
    // Найти пользователя по ID чата
    Optional<User> findByChatId(Long chatId);
}