package com.user_inventory.repository.entity;
import java.time.LocalDate;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;

@Entity
@Table(name="orders")
public class Orders {
	@Id
	@Column(name="order_id")
	private int order_id;
	
	@ManyToOne(fetch=FetchType.LAZY)
	@JoinColumn(name="user_id")
	@JsonIgnore
	@JsonIgnoreProperties({"hibernateLazyInitializer","handler"})
	private Users user;
	
	@Column(name="quantity",nullable=false)
	private int quantity;
	
	@Column(name="order_date")
	private LocalDate order_date;
	
	@Column(name="order_status")
	private String order_status;
	
	@OneToMany(mappedBy = "order",cascade = CascadeType.ALL,fetch=FetchType.LAZY)
	@JsonIgnore
	@JsonIgnoreProperties({"hibernateLazyInitializer","handler"})
	private List<OrderItems>orderItems;
	
	@OneToMany(mappedBy = "order",cascade = CascadeType.ALL,fetch=FetchType.LAZY)
	@JsonIgnore
	@JsonIgnoreProperties({"hibernateLazyInitializer","handler"})
	private List<OrderPayment>orderPayment;

	public int getOrder_id() {
		return order_id;
	}

	public void setOrder_id(int order_id) {
		this.order_id = order_id;
	}

	public Users getUser() {
		return user;
	}

	public void setUser(Users user) {
		this.user = user;
	}

	public int getQuantity() {
		return quantity;
	}

	public void setQuantity(int quantity) {
		this.quantity = quantity;
	}

	public LocalDate getOrder_date() {
		return order_date;
	}

	public void setOrder_date(LocalDate order_date) {
		this.order_date = order_date;
	}

	public String getOrder_status() {
		return order_status;
	}

	public void setOrder_status(String order_status) {
		this.order_status = order_status;
	}

	public List<OrderItems> getOrderItems() {
		return orderItems;
	}

	public void setOrderItems(List<OrderItems> orderItems) {
		this.orderItems = orderItems;
	}

	public List<OrderPayment> getOrderPayment() {
		return orderPayment;
	}

	public void setOrderPayment(List<OrderPayment> orderPayment) {
		this.orderPayment = orderPayment;
	}

	
}
