package com.userInventory.repository.entity;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;
import lombok.*;
@Setter
@Getter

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

}
