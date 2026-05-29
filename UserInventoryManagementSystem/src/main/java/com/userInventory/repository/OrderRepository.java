package com.userInventory.repository;

import org.springframework.data.jpa.repository.*;

import com.userInventory.repository.entity.Orders;

public interface OrderRepository extends JpaRepository<Orders,Integer>
{
	
}