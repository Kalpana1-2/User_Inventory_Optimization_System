package com.user_inventory.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.user_inventory.repository.ProductRepository;
import com.user_inventory.repository.entity.Product;

@Service
public class ProductService {
	@Autowired
	ProductRepository product_repo;
	
	//VIEW PRODUCTS
	public List<Product> viewProducts(){
		return product_repo.findAll();
	}
	
	//CREATE NEW PRODUCT
	public Product createProduct(Product product) {
		return product_repo.save(product);
	}
	
	//SEARCH PRODUCT BY ID
	public Product searchProduct(int id) {
		return product_repo.findById(id).orElseThrow(() -> new RuntimeException("Product not Found!"));
	}
	
	//UPDATE PRODUCT BY GETTING ID
	public Product updateProduct(int id,Product product) {
		Product existing=searchProduct(id);
		
		existing.setProduct_name(product.getProduct_name());
		existing.setDescription(product.getDescription());
		existing.setPrice(product.getPrice());
		existing.setImg_url(product.getImg_url());
		existing.setCategory(product.getCategory());
		
		return product_repo.save(existing);
	}
	//DELETE PRODUCT BY ID
	public String deleteProduct(int id) {
		searchProduct(id);
		product_repo.deleteById(id);
		return "Product Deleted Successfully";
	}

}
