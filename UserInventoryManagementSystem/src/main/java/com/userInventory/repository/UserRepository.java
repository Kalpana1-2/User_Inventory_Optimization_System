package com.userInventory.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.userInventory.repository.entity.Users;

public interface UserRepository extends JpaRepository<Users, Integer> {

}
