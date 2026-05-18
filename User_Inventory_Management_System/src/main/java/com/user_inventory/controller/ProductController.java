package com.user_inventory.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.user_inventory.repository.entity.Product;
import com.user_inventory.service.ProductService;

@RestController
@RequestMapping("/api/products")
public class ProductController {
	@Autowired
	ProductService product_service;
	
	//VIEW PRODUCTS
	@GetMapping
	public ResponseEntity<List<Product>> viewProducts(){
		return ResponseEntity.ok(product_service.viewProducts());
	}
	
	//CREATE NEW PRODUCT
	@PostMapping
	public ResponseEntity<Product> createproduct(@RequestBody Product product){
		return ResponseEntity.status(201).body(product_service.createProduct(product));
	}
	
	
	//SEARCH PRODUCT VIEW ID
	@GetMapping("/{id}")
	public ResponseEntity<Product> searchProduct(@PathVariable int id){
		return ResponseEntity.ok(product_service.searchProduct(id));
	}
	
	//UPDATE PRODUCT BY GETTING ID 
	@PutMapping("/{id}")
	public ResponseEntity<Product> updateProduct(@PathVariable int id,@RequestBody Product product){
		return ResponseEntity.ok(product_service.updateProduct(id,product));
	}
	
	//DELETE PRODUCT  BY ID
	@DeleteMapping("/{id}")
	public ResponseEntity<String> deleteProduct(@PathVariable int id){
		return ResponseEntity.ok(product_service.deleteProduct(id));
	}

}
