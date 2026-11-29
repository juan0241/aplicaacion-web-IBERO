package com.microservicio.micro1.service.impl;

import com.microservicio.micro1.dto.MedicalOrderRequestDto;
import com.microservicio.micro1.dto.MedicalOrderResponseDto;
import com.microservicio.micro1.entity.MedicalAppointmentEntity;
import com.microservicio.micro1.entity.MedicalOrderEntity;
import com.microservicio.micro1.entity.UserEntity;
import com.microservicio.micro1.exception.BusinessException;
import com.microservicio.micro1.exception.ResourceNotFoundException;
import com.microservicio.micro1.mapper.MedicalOrderMapper;
import com.microservicio.micro1.repository.MedicalAppointmentRepository;
import com.microservicio.micro1.repository.MedicalOrderRepository;
import com.microservicio.micro1.repository.UserRepository;
import com.microservicio.micro1.service.contract.MedicalOrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class MedicalOrderServiceImpl implements MedicalOrderService {

    private final MedicalOrderRepository orderRepository;
    private final UserRepository userRepository;
    private final MedicalAppointmentRepository appointmentRepository;
    private final MedicalOrderMapper orderMapper;

    @Override
    @Transactional
    public MedicalOrderResponseDto createMedicalOrder(MedicalOrderRequestDto requestDto) {
        UserEntity patient = userRepository.findById(requestDto.getPatientId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "No se encontró el paciente con ID: " + requestDto.getPatientId()));

        MedicalAppointmentEntity appointment = null;
        if (requestDto.getAppointmentId() != null) {
            appointment = appointmentRepository.findById(requestDto.getAppointmentId())
                    .orElseThrow(() -> new ResourceNotFoundException(
                            "No se encontró la cita médica con ID: " + requestDto.getAppointmentId()));

            if (!appointment.getPatient().getId().equals(patient.getId())) {
                throw new BusinessException("La cita médica indicada no pertenece al paciente especificado.");
            }
        }

        String code = (requestDto.getOrderCode() != null && !requestDto.getOrderCode().isBlank())
                ? requestDto.getOrderCode().trim().toUpperCase()
                : generateUniqueOrderCode();

        if (orderRepository.existsByOrderCodeIgnoreCase(code)) {
            throw new BusinessException("Ya existe una orden médica con el código: " + code, HttpStatus.CONFLICT);
        }

        MedicalOrderEntity entity = orderMapper.toEntity(requestDto, patient, appointment, code);
        MedicalOrderEntity saved = orderRepository.save(entity);
        return orderMapper.toResponseDto(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public MedicalOrderResponseDto getOrderById(Long id) {
        MedicalOrderEntity order = orderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Orden médica no encontrada con ID: " + id));
        return orderMapper.toResponseDto(order);
    }

    @Override
    @Transactional(readOnly = true)
    public MedicalOrderResponseDto getOrderByCode(String orderCode) {
        MedicalOrderEntity order = orderRepository.findByOrderCodeIgnoreCase(orderCode.trim())
                .orElseThrow(() -> new ResourceNotFoundException("Orden médica no encontrada con código: " + orderCode));
        return orderMapper.toResponseDto(order);
    }

    @Override
    @Transactional(readOnly = true)
    public List<MedicalOrderResponseDto> getAllOrders() {
        return orderRepository.findAll()
                .stream()
                .map(orderMapper::toResponseDto)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<MedicalOrderResponseDto> getOrdersByPatientId(Long patientId) {
        if (!userRepository.existsById(patientId)) {
            throw new ResourceNotFoundException("Usuario no encontrado con ID: " + patientId);
        }

        return orderRepository.findByPatientIdOrderByIssuedAtDesc(patientId)
                .stream()
                .map(orderMapper::toResponseDto)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<MedicalOrderResponseDto> getOrdersByPatientDocument(String documentNumber) {
        String normalizedDoc = documentNumber.trim();
        if (!userRepository.existsByDocumentNumber(normalizedDoc)) {
            throw new ResourceNotFoundException("Usuario no encontrado con documento: " + normalizedDoc);
        }

        return orderRepository.findByPatientDocumentNumberOrderByIssuedAtDesc(normalizedDoc)
                .stream()
                .map(orderMapper::toResponseDto)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<MedicalOrderResponseDto> getOrdersByAppointmentId(Long appointmentId) {
        if (!appointmentRepository.existsById(appointmentId)) {
            throw new ResourceNotFoundException("Cita médica no encontrada con ID: " + appointmentId);
        }

        return orderRepository.findByAppointmentIdOrderByIssuedAtDesc(appointmentId)
                .stream()
                .map(orderMapper::toResponseDto)
                .toList();
    }

    private String generateUniqueOrderCode() {
        String year = String.valueOf(LocalDate.now().getYear());
        String randomSuffix = UUID.randomUUID().toString().substring(0, 6).toUpperCase();
        return "ORD-" + year + "-" + randomSuffix;
    }
}
