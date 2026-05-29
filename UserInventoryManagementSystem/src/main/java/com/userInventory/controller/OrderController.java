package com.userInventory.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.userInventory.dto.OrderDTO;
import com.userInventory.service.OrderService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
@Tag(name="Order API",description = "API for viewing orders")
@RestController
@RequestMapping("/api/orders")
public class OrderController {
	
	@Autowired
	OrderService order_service;
	
	@Operation(summary = "View All Orders",description = "Return List of All Orders")
	@ApiResponses(value = {@ApiResponse(responseCode = "200",description = "Orders Found"),
	@ApiResponse(responseCode = "500",description = "Internal Server Error!")})
	@GetMapping
	//VIEW ALL ORDERS
	public ResponseEntity<List<OrderDTO>> viewOrders() {
	return ResponseEntity.ok(order_service.viewOrders());			
	}
	
	@Operation(summary ="Search Order",description = "Searching Order By ID")
	@ApiResponses(value = {@ApiResponse(responseCode = "200",description = "Order Found"),
			@ApiResponse(responseCode = "404",description = "Order Not Found!")})
	@GetMapping("/searchOrder/{id}")
	//SEARCH ORDER BY ID
	public ResponseEntity<Object> searchOrder(@PathVariable int id)
	{
		Optional<OrderDTO>order=order_service.searchOrder(id);
		if(order.isPresent()) {
			return ResponseEntity.ok(order.get());}	
		return ResponseEntity.status(404).body("Order Not Found!");
}}
