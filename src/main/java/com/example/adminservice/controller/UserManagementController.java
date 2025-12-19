package com.example.adminservice.controller;

import com.example.adminservice.entity.*;
import com.example.adminservice.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;
import java.util.Map;
import java.util.HashMap;

// REST контроллер для управления пользователями и их словами
@RestController
@RequestMapping("/admin/user-management")
public class UserManagementController {

    @Autowired
    private UserWordRepository userWordRepository;

    @Autowired
    private UserFavoriteWordRepository userFavoriteWordRepository;

    @Autowired
    private WordRepository wordRepository;

    // Получить список слов пользователя, помеченных как "не знаю"
    @GetMapping("/user-words/{chatId}")
    public ResponseEntity<List<Map<String, Object>>> getUserWords(@PathVariable Long chatId) {
        List<UserWord> userWords = userWordRepository.findByUserChatId(chatId);
        
        List<Map<String, Object>> result = userWords.stream()
            .map(uw -> {
                Map<String, Object> map = new HashMap<>();
                map.put("id", uw.getId());
                map.put("wordId", uw.getWordId());
                map.put("addedAt", uw.getAddedAt());
                
                wordRepository.findById(uw.getWordId()).ifPresent(word -> {
                    map.put("word", word.getWord());
                    map.put("translation", word.getTranslation());
                    map.put("lang", word.getLang());
                });
                
                return map;
            })
            .collect(Collectors.toList());
        
        return ResponseEntity.ok(result);
    }

    // Получить список избранных слов пользователя
    @GetMapping("/favorite-words/{chatId}")
    public ResponseEntity<List<Map<String, Object>>> getFavoriteWords(@PathVariable Long chatId) {
        List<UserFavoriteWord> favoriteWords = userFavoriteWordRepository.findByUserChatId(chatId);
        
        List<Map<String, Object>> result = favoriteWords.stream()
            .map(fw -> {
                Map<String, Object> map = new HashMap<>();
                map.put("id", fw.getId());
                map.put("wordId", fw.getWordId());
                map.put("addedAt", fw.getAddedAt());
                
                wordRepository.findById(fw.getWordId()).ifPresent(word -> {
                    map.put("word", word.getWord());
                    map.put("translation", word.getTranslation());
                    map.put("lang", word.getLang());
                });
                
                return map;
            })
            .collect(Collectors.toList());
        
        return ResponseEntity.ok(result);
    }

    // Добавить слово в список "не знаю" пользователя
    @PostMapping("/user-words/{chatId}/{wordId}")
    public ResponseEntity<UserWord> addUserWord(@PathVariable Long chatId, @PathVariable Long wordId) {
        if (userWordRepository.findByUserChatIdAndWordId(chatId, wordId).isPresent()) {
            return ResponseEntity.badRequest().build();
        }
        
        UserWord userWord = new UserWord();
        userWord.setUserChatId(chatId);
        userWord.setWordId(wordId);
        
        return ResponseEntity.ok(userWordRepository.save(userWord));
    }

    // Удалить слово из списка "не знаю" пользователя
    @DeleteMapping("/user-words/{chatId}/{wordId}")
    @Transactional
    public ResponseEntity<Void> deleteUserWord(@PathVariable Long chatId, @PathVariable Long wordId) {
        userWordRepository.deleteByUserChatIdAndWordId(chatId, wordId);
        return ResponseEntity.noContent().build();
    }

    // Добавить слово в избранное пользователя
    @PostMapping("/favorite-words/{chatId}/{wordId}")
    public ResponseEntity<UserFavoriteWord> addFavoriteWord(@PathVariable Long chatId, @PathVariable Long wordId) {
        if (userFavoriteWordRepository.findByUserChatIdAndWordId(chatId, wordId).isPresent()) {
            return ResponseEntity.badRequest().build();
        }
        
        UserFavoriteWord favoriteWord = new UserFavoriteWord();
        favoriteWord.setUserChatId(chatId);
        favoriteWord.setWordId(wordId);
        
        return ResponseEntity.ok(userFavoriteWordRepository.save(favoriteWord));
    }

    // Удалить слово из избранного пользователя
    @DeleteMapping("/favorite-words/{chatId}/{wordId}")
    @Transactional
    public ResponseEntity<Void> deleteFavoriteWord(@PathVariable Long chatId, @PathVariable Long wordId) {
        userFavoriteWordRepository.deleteByUserChatIdAndWordId(chatId, wordId);
        return ResponseEntity.noContent().build();
    }
}
