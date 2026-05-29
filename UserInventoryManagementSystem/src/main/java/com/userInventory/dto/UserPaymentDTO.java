package com.userInventory.dto;
import java.math.BigDecimal;

import lombok.*;
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class UserPaymentDTO {
	private int paymentId;
	private int userId;
	private String userName;
	private int orderId;
	private String paymentMethod;
	private BigDecimal totalAmount;
	private BigDecimal amountPaid;

}
