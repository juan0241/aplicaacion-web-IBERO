package com.microservicio.micro1.dto;

import com.microservicio.micro1.entity.enums.AppointmentStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MedicalAppointmentResponseDto {

    private Long id;
    private Long patientId;
    private String patientName;
    private String patientDocument;
    private Long doctorId;
    private String doctorName;
    private String specialty;
    private LocalDateTime appointmentDateTime;
    private String reason;
    private String notes;
    private AppointmentStatus status;
    private LocalDateTime createdAt;
}
