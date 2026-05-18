package com.user_inventory.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.user_inventory.repository.entity.Product;

public interface ProductRepository extends JpaRepository<Product, Integer> {

}
