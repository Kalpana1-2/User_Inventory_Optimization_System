package com.user_inventory.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.user_inventory.repository.entity.Users;

public interface UserRepository extends JpaRepository<Users, Integer> {

}
