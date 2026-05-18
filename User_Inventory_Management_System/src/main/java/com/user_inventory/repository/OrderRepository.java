package com.user_inventory.repository;

import org.springframework.data.jpa.repository.*;

import com.user_inventory.repository.entity.Orders;

public interface OrderRepository extends JpaRepository<Orders,Integer>
{
	
}