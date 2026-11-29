package com.microservicio.micro1.service.impl;

import com.microservicio.micro1.dto.MedicalAppointmentRequestDto;
import com.microservicio.micro1.dto.MedicalAppointmentResponseDto;
import com.microservicio.micro1.entity.MedicalAppointmentEntity;
import com.microservicio.micro1.entity.UserEntity;
import com.microservicio.micro1.entity.enums.AppointmentStatus;
import com.microservicio.micro1.entity.enums.UserRole;
import com.microservicio.micro1.exception.BusinessException;
import com.microservicio.micro1.exception.ResourceNotFoundException;
import com.microservicio.micro1.mapper.MedicalAppointmentMapper;
import com.microservicio.micro1.repository.MedicalAppointmentRepository;
import com.microservicio.micro1.repository.UserRepository;
import com.microservicio.micro1.service.contract.MedicalAppointmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MedicalAppointmentServiceImpl implements MedicalAppointmentService {

    private final MedicalAppointmentRepository appointmentRepository;
    private final UserRepository userRepository;
    private final MedicalAppointmentMapper appointmentMapper;

    @Override
    @Transactional
    public MedicalAppointmentResponseDto scheduleAppointment(MedicalAppointmentRequestDto requestDto) {
        UserEntity patient = userRepository.findById(requestDto.getPatientId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "No se encontró el paciente con ID: " + requestDto.getPatientId()));

        if (Boolean.FALSE.equals(patient.getActive())) {
            throw new BusinessException("El usuario se encuentra inactivo y no puede agendar citas.");
        }

        UserEntity doctor = null;
        String resolvedDoctorName;

        if (requestDto.getDoctorId() != null) {
            doctor = userRepository.findById(requestDto.getDoctorId())
                    .orElseThrow(() -> new ResourceNotFoundException(
                            "No se encontró el médico con ID: " + requestDto.getDoctorId()));
            if (doctor.getRole() != UserRole.MEDICO) {
                throw new BusinessException("El usuario con ID " + requestDto.getDoctorId() + " no tiene rol MEDICO.");
            }
            resolvedDoctorName = doctor.getFullName();
        } else if (requestDto.getDoctorName() != null && !requestDto.getDoctorName().isBlank()) {
            resolvedDoctorName = requestDto.getDoctorName().trim();
        } else {
            throw new BusinessException("Debe indicar 'doctorId' o 'doctorName' para agendar la cita médica.");
        }

        boolean patientConflict = appointmentRepository.existsByPatientIdAndAppointmentDateTimeAndStatusNot(
                patient.getId(),
                requestDto.getAppointmentDateTime(),
                AppointmentStatus.CANCELADA);

        if (patientConflict) {
            throw new BusinessException(
                    "El paciente ya tiene una cita médica agendada en esa fecha y hora.",
                    HttpStatus.CONFLICT);
        }

        boolean doctorConflict = appointmentRepository.existsByDoctorNameIgnoreCaseAndAppointmentDateTimeAndStatusNot(
                resolvedDoctorName,
                requestDto.getAppointmentDateTime(),
                AppointmentStatus.CANCELADA);

        if (doctorConflict) {
            throw new BusinessException(
                    "El médico " + resolvedDoctorName + " ya tiene una cita asignada en ese horario.",
                    HttpStatus.CONFLICT);
        }

        MedicalAppointmentEntity entity = appointmentMapper.toEntity(
                requestDto,
                patient,
                doctor,
                resolvedDoctorName);

        MedicalAppointmentEntity saved = appointmentRepository.save(entity);
        return appointmentMapper.toResponseDto(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public MedicalAppointmentResponseDto getAppointmentById(Long id) {
        MedicalAppointmentEntity entity = appointmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Cita médica no encontrada con ID: " + id));
        return appointmentMapper.toResponseDto(entity);
    }

    @Override
    @Transactional(readOnly = true)
    public List<MedicalAppointmentResponseDto> getAllAppointments(AppointmentStatus status) {
        List<MedicalAppointmentEntity> list = (status != null)
                ? appointmentRepository.findByStatusOrderByAppointmentDateTimeAsc(status)
                : appointmentRepository.findAll();

        return list.stream()
                .map(appointmentMapper::toResponseDto)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<MedicalAppointmentResponseDto> getAppointmentsByPatientId(Long patientId, AppointmentStatus status) {
        if (!userRepository.existsById(patientId)) {
            throw new ResourceNotFoundException("Usuario no encontrado con ID: " + patientId);
        }

        List<MedicalAppointmentEntity> appointments = (status != null)
                ? appointmentRepository.findByPatientIdAndStatusOrderByAppointmentDateTimeDesc(patientId, status)
                : appointmentRepository.findByPatientIdOrderByAppointmentDateTimeDesc(patientId);

        return appointments.stream()
                .map(appointmentMapper::toResponseDto)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<MedicalAppointmentResponseDto> getAppointmentsByPatientDocument(String documentNumber) {
        String normalizedDoc = documentNumber.trim();
        if (!userRepository.existsByDocumentNumber(normalizedDoc)) {
            throw new ResourceNotFoundException("Usuario no encontrado con documento: " + normalizedDoc);
        }

        return appointmentRepository.findByPatientDocumentNumberOrderByAppointmentDateTimeDesc(normalizedDoc)
                .stream()
                .map(appointmentMapper::toResponseDto)
                .toList();
    }

    @Override
    @Transactional
    public MedicalAppointmentResponseDto cancelAppointment(Long id) {
        MedicalAppointmentEntity entity = appointmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Cita médica no encontrada con ID: " + id));

        if (entity.getStatus() == AppointmentStatus.ATENDIDA) {
            throw new BusinessException("No se puede cancelar una cita que ya fue atendida.");
        }

        entity.setStatus(AppointmentStatus.CANCELADA);
        MedicalAppointmentEntity updated = appointmentRepository.save(entity);
        return appointmentMapper.toResponseDto(updated);
    }
}
