package com.microservicio.micro1.dto;

import com.microservicio.micro1.entity.enums.UserRole;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserResponseDto {

    private Long id;
    private String documentNumber;
    private String fullName;
    private String email;
    private String phone;
    private LocalDate birthDate;
    private UserRole role;
    private String specialty;
    private Boolean active;
    private LocalDateTime createdAt;
}
