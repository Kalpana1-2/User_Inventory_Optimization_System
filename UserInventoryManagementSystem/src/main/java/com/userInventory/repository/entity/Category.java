package com.userInventory.repository.entity;

import jakarta.persistence.*;
import lombok.*;
@Getter
@Setter
@Entity
@Table(name="category")
public class Category {
@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)
@Column(name="category_id")
private int category_id;

@Column(name="category_type",length=20)
private String category_type;

}
