package com.microservicio.micro1.dto;

import com.microservicio.micro1.entity.enums.OrderStatus;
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
public class MedicalOrderResponseDto {

    private Long id;
    private String orderCode;
    private Long patientId;
    private String patientName;
    private String patientDocument;
    private Long appointmentId;
    private String orderType;
    private String description;
    private String indications;
    private String prescribingDoctor;
    private LocalDateTime issuedAt;
    private LocalDate expirationDate;
    private OrderStatus status;
}
