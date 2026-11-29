package com.microservicio.micro1.service.contract;

import com.microservicio.micro1.dto.MedicalOrderRequestDto;
import com.microservicio.micro1.dto.MedicalOrderResponseDto;

import java.util.List;

public interface MedicalOrderService {

    MedicalOrderResponseDto createMedicalOrder(MedicalOrderRequestDto requestDto);

    MedicalOrderResponseDto getOrderById(Long id);

    MedicalOrderResponseDto getOrderByCode(String orderCode);

    List<MedicalOrderResponseDto> getAllOrders();

    List<MedicalOrderResponseDto> getOrdersByPatientId(Long patientId);

    List<MedicalOrderResponseDto> getOrdersByPatientDocument(String documentNumber);

    List<MedicalOrderResponseDto> getOrdersByAppointmentId(Long appointmentId);
}
