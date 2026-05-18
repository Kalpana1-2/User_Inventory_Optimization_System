package com.user_inventory.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.user_inventory.repository.entity.Users;
import com.user_inventory.service.UserService;

@RestController
@RequestMapping("/api/users")
public class UserController {
@Autowired
UserService user_service;

@GetMapping
public ResponseEntity<List<Users>> viewUsers(){
	return ResponseEntity.ok(user_service.viewUsers());
}

@GetMapping("/searchUser/{id}")
public  ResponseEntity<Users> searchUser(@PathVariable int id){
	return ResponseEntity.ok(user_service.searchUser(id));
}
}
