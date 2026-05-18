package com.user_inventory.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.user_inventory.repository.entity.Orders;
import com.user_inventory.service.OrderService;

@RestController
@RequestMapping("/api/orders")
public class OrderController {
	
	@Autowired
	OrderService order_service;
	
	@GetMapping
	public ResponseEntity<List<Orders>> viewOrders() {
	return ResponseEntity.ok(order_service.viewOrders());			
	}
	
	@GetMapping("/searchOrder/{id}")
	public ResponseEntity<Orders> searchOrder(@PathVariable int id)
	{
		return ResponseEntity.ok(order_service.searchOrder(id));
	}
	
}
