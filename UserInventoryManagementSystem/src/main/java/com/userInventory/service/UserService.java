package com.userInventory.service;


import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.userInventory.dto.UserDTO;
import com.userInventory.repository.UserRepository;
import com.userInventory.repository.entity.Users;
@Service
public class UserService {
	@Autowired
	UserRepository user_repo;
	//ENTITY TO DTO
	private UserDTO convertToDTO(Users user) {
		UserDTO dto=new UserDTO();
		dto.setUser_id(user.getUser_id());
		dto.setUser_name(user.getUser_name());
		dto.setEmail_id(user.getEmail_id());
		dto.setPhone_no(user.getPhone_no());
		dto.setRole(user.getRole());
		return dto;
		
	}
	
	public List<UserDTO> viewUsers(){
		return user_repo.findAll().
				stream().map(this::convertToDTO).collect(Collectors.toList());
	}
	
	public Optional<UserDTO> searchUser(int id){
		return user_repo.findById(id).map(this::convertToDTO);
				}

}
