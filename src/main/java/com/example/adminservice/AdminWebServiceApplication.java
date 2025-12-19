package com.example.adminservice;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

// Главный класс приложения для веб-сервиса
@SpringBootApplication
public class AdminWebServiceApplication {

	// Точка входа в приложение
	public static void main(String[] args) {
		SpringApplication.run(AdminWebServiceApplication.class, args);
	}

}
