package com.userInventory.controller;

import java.util.List;
import java.util.Optional;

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

import com.userInventory.dto.ProductDTO;
import com.userInventory.service.ProductService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
@Tag(name="Product API",
description="APIs for managing products") 
@RestController
@RequestMapping("/api/products")
public class ProductController {
	@Autowired
	ProductService product_service;
	
	@Operation(summary = "View All Products",description = "Returns list of all products")
	@ApiResponses(value = {@ApiResponse(responseCode = "200",description = "Product Found" ),
	@ApiResponse(responseCode = "500",description = "Internal Server Error!")})
	@GetMapping
	public ResponseEntity<List<ProductDTO>> viewProducts(){
		return ResponseEntity.ok(product_service.viewProducts());
	}
	
	//CREATE NEW PRODUCT
	@Operation(summary = "Create New Product",description = "Creating New Product")
	@ApiResponses(value = {@ApiResponse( responseCode = "201",description = "Successfully Created The Product"),
			@ApiResponse(responseCode = "400",description = "Invalid User Input!")
	})
	@PostMapping
	public ResponseEntity<Object> createproduct(@RequestBody ProductDTO productDTO){
		return ResponseEntity.status(201).body(product_service.createProduct(productDTO));
	}
	
	//SEARCH PRODUCT VIEW ID	
	@Operation(summary = "Search Product",description = "Searching Product By ID")
	@ApiResponses(value= {@ApiResponse( responseCode = "200",description = "Product Found"),
			@ApiResponse(responseCode = "404",description = "Product Not Found!")
	})
	@GetMapping("/{id}")
	public ResponseEntity<Object> searchProduct(@PathVariable int id){
		Optional<ProductDTO>product=product_service.searchProduct(id);
		if(product.isPresent()) {
			return ResponseEntity.ok(product.get());		}
		return ResponseEntity.status(404).body("Product Not Found!");
	}

	//UPDATE PRODUCT BY GETTING ID 
	@Operation(summary = "Update Product",description = "Updating Product By ID")
	@ApiResponses(value = {@ApiResponse(responseCode =  "200",description = "Product Updated Successfully"),
			@ApiResponse(responseCode = "404",description = "Product Not Found!")})
	@PutMapping("/{id}")
	public ResponseEntity<Object> updateProduct(@PathVariable int id,@RequestBody ProductDTO productDTO){
		Optional<ProductDTO>update=product_service.updateProduct(id, productDTO);
		if(update.isPresent()) {
			return ResponseEntity.ok(update.get());		}
		return ResponseEntity.status(404).body("Product Not Found With ID:"+id);
	}
	
	//DELETE PRODUCT  BY ID
	@Operation(summary = "Delete Product",description = "Deleting Product By ID")
	@ApiResponses(value = {@ApiResponse( responseCode = "200",description = "Product Deleted Successfully"),
	@ApiResponse(responseCode = "404",description = "Product Not Found!")})
	@DeleteMapping("/{id}")
	public ResponseEntity<String> deleteProduct(@PathVariable int id){
		String result=product_service.deleteProduct(id);
		if(result.equals("Product Deleted Successfully!")) {
			return ResponseEntity.ok(result);
		}
		return ResponseEntity.status(404).body(result);
	}

}
