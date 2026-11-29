package com.microservicio.micro1.repository;

import com.microservicio.micro1.entity.MedicalAppointmentEntity;
import com.microservicio.micro1.entity.enums.AppointmentStatus;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface MedicalAppointmentRepository extends JpaRepository<MedicalAppointmentEntity, Long> {

    @Override
    @EntityGraph(attributePaths = {"patient", "doctor"})
    Optional<MedicalAppointmentEntity> findById(Long id);

    @Override
    @EntityGraph(attributePaths = {"patient", "doctor"})
    List<MedicalAppointmentEntity> findAll();

    @EntityGraph(attributePaths = {"patient", "doctor"})
    List<MedicalAppointmentEntity> findByStatusOrderByAppointmentDateTimeAsc(AppointmentStatus status);

    @EntityGraph(attributePaths = {"patient", "doctor"})
    List<MedicalAppointmentEntity> findByPatientIdOrderByAppointmentDateTimeDesc(Long patientId);

    @EntityGraph(attributePaths = {"patient", "doctor"})
    List<MedicalAppointmentEntity> findByPatientIdAndStatusOrderByAppointmentDateTimeDesc(
            Long patientId,
            AppointmentStatus status);

    @EntityGraph(attributePaths = {"patient", "doctor"})
    List<MedicalAppointmentEntity> findByPatientDocumentNumberOrderByAppointmentDateTimeDesc(String documentNumber);

    boolean existsByPatientIdAndAppointmentDateTimeAndStatusNot(
            Long patientId,
            LocalDateTime appointmentDateTime,
            AppointmentStatus status);

    boolean existsByDoctorNameIgnoreCaseAndAppointmentDateTimeAndStatusNot(
            String doctorName,
            LocalDateTime appointmentDateTime,
            AppointmentStatus status);
}
