package com.userInventory.dto;
import lombok.*;
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ProductCompanyDTO {
	private int companyId;
	private int productId;
	private String productName;
	private String companyName;
	private String companyAddress;
	private String emailId;
	private String phoneNo;

}
