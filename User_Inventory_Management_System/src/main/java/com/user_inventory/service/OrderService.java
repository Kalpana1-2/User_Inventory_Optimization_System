package com.user_inventory.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.user_inventory.repository.OrderRepository;
import com.user_inventory.repository.entity.Orders;

@Service
public class OrderService {
	@Autowired
	OrderRepository order_repo;
	
	public List<Orders> viewOrders(){
		return order_repo.findAll();
	}
	
	public Orders searchOrder(int id) {
		return order_repo.findById(id).orElseThrow(() -> new RuntimeException("Order not Found!"));
	}

}
