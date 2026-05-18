package com.user_inventory.repository.entity;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;

@Entity

@Table(name="users")

public class Users {
	
@Id
@Column(name="user_id")
private int user_id;

@Column(name="user_name",length=25)
private String user_name;

@Column(name="email_id",nullable=false,unique=true)
private String email_id;

@Column(name="password",nullable=false)
private String password;

@Column(name="phone_no",length=10)
private String phone_no;

@Column(name="role",length=30)
private String role;

@OneToOne(mappedBy = "user",cascade = CascadeType.ALL,fetch=FetchType.LAZY)
@JsonIgnore
@JsonIgnoreProperties({"hibernateLazyInitializer","handler"})
private UserAddress address;

@OneToMany(mappedBy = "user",cascade = CascadeType.ALL,fetch=FetchType.LAZY)
@JsonIgnore
@JsonIgnoreProperties({"hibernateLazyInitializer","handler"})
private List<Orders> orders;

@OneToMany(mappedBy = "user",cascade = CascadeType.ALL,fetch=FetchType.LAZY)
@JsonIgnore
@JsonIgnoreProperties({"hibernateLazyInitializer","handler"})
private List<UserPayment> payments;


public int getUser_id() {
	return user_id;
}

public void setUser_id(int user_id) {
	this.user_id = user_id;
}

public String getUser_name() {
	return user_name;
}

public void setUser_name(String user_name) {
	this.user_name = user_name;
}

public String getEmail_id() {
	return email_id;
}

public void setEmail_id(String email_id) {
	this.email_id = email_id;
}

public String getPassword() {
	return password;
}

public void setPassword(String password) {
	this.password = password;
}

public String getPhone_no() {
	return phone_no;
}

public void setPhone_no(String phone_no) {
	this.phone_no = phone_no;
}

public String getRole() {
	return role;
}

public void setRole(String role) {
	this.role = role;
}

public UserAddress getAddress() {
	return address;
}

public void setAddress(UserAddress address) {
	this.address = address;
}

public List<Orders> getOrders() {
	return orders;
}

public void setOrders(List<Orders> orders) {
	this.orders = orders;
}

public List<UserPayment> getPayments() {
	return payments;
}

public void setPayments(List<UserPayment> payments) {
	this.payments = payments;
}


}
