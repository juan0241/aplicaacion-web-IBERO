package com.microservicio.micro1.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MedicalOrderRequestDto {

    private String orderCode;

    @NotNull(message = "El ID del paciente es obligatorio")
    private Long patientId;

    private Long appointmentId;

    @NotBlank(message = "El tipo de orden médica es obligatorio (ej. LABORATORIO, IMAGENOLOGIA, MEDICAMENTOS)")
    @Size(max = 50, message = "El tipo de orden no puede superar los 50 caracteres")
    private String orderType;

    @NotBlank(message = "La descripción de la orden médica es obligatoria")
    @Size(max = 300, message = "La descripción no puede superar los 300 caracteres")
    private String description;

    @Size(max = 500, message = "Las indicaciones no pueden superar los 500 caracteres")
    private String indications;

    @NotBlank(message = "El nombre del médico que emite la orden es obligatorio")
    @Size(max = 120, message = "El nombre del médico no puede superar los 120 caracteres")
    private String prescribingDoctor;

    private LocalDate expirationDate;
}
