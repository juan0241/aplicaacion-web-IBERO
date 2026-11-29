package com.microservicio.micro1.mapper;

import com.microservicio.micro1.dto.MedicalOrderRequestDto;
import com.microservicio.micro1.dto.MedicalOrderResponseDto;
import com.microservicio.micro1.entity.MedicalAppointmentEntity;
import com.microservicio.micro1.entity.MedicalOrderEntity;
import com.microservicio.micro1.entity.UserEntity;
import com.microservicio.micro1.entity.enums.OrderStatus;
import org.springframework.stereotype.Component;

@Component
public class MedicalOrderMapper {

    public MedicalOrderEntity toEntity(
            MedicalOrderRequestDto dto,
            UserEntity patient,
            MedicalAppointmentEntity appointment,
            String generatedOrderCode) {
        if (dto == null) {
            return null;
        }
        return MedicalOrderEntity.builder()
                .orderCode(generatedOrderCode)
                .patient(patient)
                .appointment(appointment)
                .orderType(dto.getOrderType().trim().toUpperCase())
                .description(dto.getDescription().trim())
                .indications(dto.getIndications() != null ? dto.getIndications().trim() : null)
                .prescribingDoctor(dto.getPrescribingDoctor().trim())
                .expirationDate(dto.getExpirationDate())
                .status(OrderStatus.PENDIENTE)
                .build();
    }

    public MedicalOrderResponseDto toResponseDto(MedicalOrderEntity entity) {
        if (entity == null) {
            return null;
        }
        return MedicalOrderResponseDto.builder()
                .id(entity.getId())
                .orderCode(entity.getOrderCode())
                .patientId(entity.getPatient().getId())
                .patientName(entity.getPatient().getFullName())
                .patientDocument(entity.getPatient().getDocumentNumber())
                .appointmentId(entity.getAppointment() != null ? entity.getAppointment().getId() : null)
                .orderType(entity.getOrderType())
                .description(entity.getDescription())
                .indications(entity.getIndications())
                .prescribingDoctor(entity.getPrescribingDoctor())
                .issuedAt(entity.getIssuedAt())
                .expirationDate(entity.getExpirationDate())
                .status(entity.getStatus())
                .build();
    }
}
