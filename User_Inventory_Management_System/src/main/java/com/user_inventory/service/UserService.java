package com.user_inventory.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.user_inventory.repository.UserRepository;
import com.user_inventory.repository.entity.Users;
@Service
public class UserService {
	@Autowired
	UserRepository user_repo;
	
	public List<Users> viewUsers(){
		return user_repo.findAll();
	}
	
	public Users searchUser(int id){
		return user_repo.findById(id).orElseThrow(() -> new RuntimeException("User not found!"));
	}

}
