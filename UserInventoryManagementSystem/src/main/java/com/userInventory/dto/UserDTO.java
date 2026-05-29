package com.userInventory.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserDTO {
	private int user_id;
	private String user_name;
	private String email_id;
	private String phone_no;
	private String role;
	

}
