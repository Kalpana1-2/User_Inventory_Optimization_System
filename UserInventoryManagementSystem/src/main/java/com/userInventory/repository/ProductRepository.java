package com.userInventory.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.userInventory.repository.entity.Product;

public interface ProductRepository extends JpaRepository<Product, Integer> {

}
