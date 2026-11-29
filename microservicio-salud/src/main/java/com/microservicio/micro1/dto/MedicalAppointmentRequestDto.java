package com.microservicio.micro1.dto;

import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MedicalAppointmentRequestDto {

    @NotNull(message = "El ID del paciente es obligatorio")
    private Long patientId;

    private Long doctorId;

    @Size(max = 120, message = "El nombre del médico no puede superar los 120 caracteres")
    private String doctorName;

    @NotBlank(message = "La especialidad médica es obligatoria")
    @Size(max = 80, message = "La especialidad no puede superar los 80 caracteres")
    private String specialty;

    @NotNull(message = "La fecha y hora de la cita son obligatorias")
    @Future(message = "La cita médica debe programarse en una fecha y hora futura")
    private LocalDateTime appointmentDateTime;

    @NotBlank(message = "El motivo de la consulta es obligatorio")
    @Size(max = 255, message = "El motivo no puede superar los 255 caracteres")
    private String reason;

    @Size(max = 500, message = "Las notas no pueden superar los 500 caracteres")
    private String notes;
}
