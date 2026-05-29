package com.userInventory.service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.userInventory.dto.OrderDTO;
import com.userInventory.repository.OrderRepository;
import com.userInventory.repository.entity.Orders;

@Service
public class OrderService {
	@Autowired
	OrderRepository order_repo;
	//ENTITY TO DTO 
	private OrderDTO convertToDTO(Orders order) {
		OrderDTO dto=new OrderDTO();
		dto.setOrderId(order.getOrder_id());
		dto.setQuantity(order.getQuantity());
		dto.setOrderDate(order.getOrder_date());
		dto.setOrderStatus(order.getOrder_status());
		if(order.getUser()!= null) {
			dto.setUserId(order.getUser().getUser_id());
			dto.setUserName(order.getUser().getUser_name());
		}
		return dto;
	}
	public List<OrderDTO> viewOrders(){
		return order_repo.findAll().
				stream().map(this::convertToDTO).collect(Collectors.toList());
	}
	
	public Optional<OrderDTO> searchOrder(int id) {
		return order_repo.findById(id).map(this::convertToDTO);
	}

}
