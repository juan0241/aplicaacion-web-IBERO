package com.microservicio.micro1.repository;

import com.microservicio.micro1.entity.MedicalOrderEntity;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface MedicalOrderRepository extends JpaRepository<MedicalOrderEntity, Long> {

    @Override
    @EntityGraph(attributePaths = {"patient", "appointment"})
    Optional<MedicalOrderEntity> findById(Long id);

    @Override
    @EntityGraph(attributePaths = {"patient", "appointment"})
    List<MedicalOrderEntity> findAll();

    @EntityGraph(attributePaths = {"patient", "appointment"})
    Optional<MedicalOrderEntity> findByOrderCodeIgnoreCase(String orderCode);

    @EntityGraph(attributePaths = {"patient", "appointment"})
    List<MedicalOrderEntity> findByPatientIdOrderByIssuedAtDesc(Long patientId);

    @EntityGraph(attributePaths = {"patient", "appointment"})
    List<MedicalOrderEntity> findByPatientDocumentNumberOrderByIssuedAtDesc(String documentNumber);

    @EntityGraph(attributePaths = {"patient", "appointment"})
    List<MedicalOrderEntity> findByAppointmentIdOrderByIssuedAtDesc(Long appointmentId);

    boolean existsByOrderCodeIgnoreCase(String orderCode);
}
