package com.userInventory.repository.entity;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;
import lombok.*;

@Getter
@Setter
@Entity
@Table(name="product_company")
public class ProductCompany {
	@Id
	@Column(name="company_id")
	private int company_id;
	
	@ManyToOne
	@JoinColumn(name="product_id")
	@JsonIgnore
	@JsonIgnoreProperties({"hibernateLazyInitializer","handler"})
	private Product product;
	
	@Column(name="company_name")
	private String company_name;
	
	@Column(name="company_address",length=100)
	private String company_address;
	
	@Column(name="email_id",nullable=false,unique = true,length=100)
	private String email_id;
	
	@Column(name="phone_no",length=10)
	private String phone_no;

}
