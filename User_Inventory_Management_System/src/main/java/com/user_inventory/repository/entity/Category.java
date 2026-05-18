package com.user_inventory.repository.entity;

import jakarta.persistence.*;

@Entity
@Table(name="category")
public class Category {
@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)
@Column(name="category_id")
private int category_id;

@Column(name="category_type",length=20)
private String category_type;

public int getCategory_id() {
	return category_id;
}

public void setCategory_id(int category_id) {
	this.category_id = category_id;
}

public String getCategory_type() {
	return category_type;
}

public void setCategory_type(String category_type) {
	this.category_type = category_type;
}

}
