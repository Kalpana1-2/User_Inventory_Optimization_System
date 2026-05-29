package com.userInventory.repository.entity;
import java.math.BigDecimal;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;
import lombok.*;
@Getter
@Setter
@Entity
@Table(name="user_payment")
public class UserPayment {
	@Id
	@Column(name= "payment_id",nullable=false,unique=true)
	private int payment_id;
	
	@ManyToOne
	@JoinColumn(name="user_id")
	@JsonIgnore
	@JsonIgnoreProperties({"hibernateLazyInitializer","handler"})
	private Users user;
	
	@ManyToOne
	@JoinColumn(name="order_id")
	@JsonIgnore
	@JsonIgnoreProperties({"hibernateLazyInitializer","handler"})
	private Orders order;
	
	@Column(name="payment_method",length=50)
	private String payment_method;
	
	@Column(name="total_amount",precision = 10,scale = 2)
	private BigDecimal total_amount;
	
	@Column(name="amount_paid",precision = 10,scale = 2)
	private BigDecimal amount_paid;

}
