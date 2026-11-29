package com.microservicio.micro1.service.contract;

import com.microservicio.micro1.dto.MedicalAppointmentRequestDto;
import com.microservicio.micro1.dto.MedicalAppointmentResponseDto;
import com.microservicio.micro1.entity.enums.AppointmentStatus;

import java.util.List;

public interface MedicalAppointmentService {

    MedicalAppointmentResponseDto scheduleAppointment(MedicalAppointmentRequestDto requestDto);

    MedicalAppointmentResponseDto getAppointmentById(Long id);

    List<MedicalAppointmentResponseDto> getAllAppointments(AppointmentStatus status);

    List<MedicalAppointmentResponseDto> getAppointmentsByPatientId(Long patientId, AppointmentStatus status);

    List<MedicalAppointmentResponseDto> getAppointmentsByPatientDocument(String documentNumber);

    MedicalAppointmentResponseDto cancelAppointment(Long id);
}
