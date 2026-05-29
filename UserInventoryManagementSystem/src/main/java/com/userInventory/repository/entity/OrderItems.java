package com.userInventory.repository.entity;

import java.math.BigDecimal;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;
import lombok.*;
@Getter
@Setter
@Entity
@Table(name="order_items")
public class OrderItems {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name="orderItem_id")
	private int orderItem_id;
	
	@ManyToOne
	@JoinColumn(name="order_id",nullable=false)
	@JsonIgnore
	@JsonIgnoreProperties({"hibernateLazyInitializer","handler"})
	private Orders order;
	
	@ManyToOne
	@JoinColumn(name="product_id")
	@JsonIgnore
	@JsonIgnoreProperties({"hibernateLazyInitializer","handler"})
	private Product product;
	
	@Column(name="order_price",precision = 10,scale = 2)
	private BigDecimal order_price;
	
	@Column(name="order_status")
	private String order_status;
	
	@Column(name="total_amount",precision = 10,scale = 2)
	private BigDecimal total_amount;

}
