package com.microservicio.micro1.mapper;

import com.microservicio.micro1.dto.MedicalAppointmentRequestDto;
import com.microservicio.micro1.dto.MedicalAppointmentResponseDto;
import com.microservicio.micro1.entity.MedicalAppointmentEntity;
import com.microservicio.micro1.entity.UserEntity;
import com.microservicio.micro1.entity.enums.AppointmentStatus;
import org.springframework.stereotype.Component;

@Component
public class MedicalAppointmentMapper {

    public MedicalAppointmentEntity toEntity(
            MedicalAppointmentRequestDto dto,
            UserEntity patient,
            UserEntity doctor,
            String resolvedDoctorName) {
        if (dto == null) {
            return null;
        }
        return MedicalAppointmentEntity.builder()
                .patient(patient)
                .doctor(doctor)
                .doctorName(resolvedDoctorName)
                .specialty(dto.getSpecialty().trim())
                .appointmentDateTime(dto.getAppointmentDateTime())
                .reason(dto.getReason().trim())
                .notes(dto.getNotes() != null ? dto.getNotes().trim() : null)
                .status(AppointmentStatus.PROGRAMADA)
                .build();
    }

    public MedicalAppointmentResponseDto toResponseDto(MedicalAppointmentEntity entity) {
        if (entity == null) {
            return null;
        }
        return MedicalAppointmentResponseDto.builder()
                .id(entity.getId())
                .patientId(entity.getPatient().getId())
                .patientName(entity.getPatient().getFullName())
                .patientDocument(entity.getPatient().getDocumentNumber())
                .doctorId(entity.getDoctor() != null ? entity.getDoctor().getId() : null)
                .doctorName(entity.getDoctorName())
                .specialty(entity.getSpecialty())
                .appointmentDateTime(entity.getAppointmentDateTime())
                .reason(entity.getReason())
                .notes(entity.getNotes())
                .status(entity.getStatus())
                .createdAt(entity.getCreatedAt())
                .build();
    }
}
