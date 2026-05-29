package com.userInventory.dto;

import java.math.BigDecimal;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class ProductDTO {
	private int productId;
	private String productName;
	private String description;
	private BigDecimal price;
	private String imgUrl;
	private int categoryId;
	private String categoryType;
	private int stockQuantity;

}
