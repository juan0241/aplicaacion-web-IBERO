package com.microservicio.micro1.controller;

import com.microservicio.micro1.dto.MedicalAppointmentRequestDto;
import com.microservicio.micro1.dto.MedicalAppointmentResponseDto;
import com.microservicio.micro1.entity.enums.AppointmentStatus;
import com.microservicio.micro1.service.contract.MedicalAppointmentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@Tag(name = "Citas médicas", description = "Agendamiento, consulta y cancelación de citas")
@RequestMapping("/api/appointments")
@RequiredArgsConstructor
public class MedicalAppointmentController {

    private final MedicalAppointmentService appointmentService;

    @Operation(summary = "Agendar una cita médica")
    @PostMapping
    public ResponseEntity<MedicalAppointmentResponseDto> scheduleAppointment(
            @Valid @RequestBody MedicalAppointmentRequestDto requestDto) {
        MedicalAppointmentResponseDto created = appointmentService.scheduleAppointment(requestDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @Operation(summary = "Listar citas (filtro opcional por estado)")
    @GetMapping
    public ResponseEntity<List<MedicalAppointmentResponseDto>> getAllAppointments(
            @RequestParam(required = false) AppointmentStatus status) {
        return ResponseEntity.ok(appointmentService.getAllAppointments(status));
    }

    @Operation(summary = "Consultar cita por ID")
    @GetMapping("/{id}")
    public ResponseEntity<MedicalAppointmentResponseDto> getAppointmentById(@PathVariable Long id) {
        return ResponseEntity.ok(appointmentService.getAppointmentById(id));
    }

    @Operation(summary = "Listar citas de un paciente por ID")
    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<MedicalAppointmentResponseDto>> getAppointmentsByPatientId(
            @PathVariable Long patientId,
            @RequestParam(required = false) AppointmentStatus status) {
        return ResponseEntity.ok(appointmentService.getAppointmentsByPatientId(patientId, status));
    }

    @Operation(summary = "Listar citas de un paciente por documento")
    @GetMapping("/patient/document/{documentNumber}")
    public ResponseEntity<List<MedicalAppointmentResponseDto>> getAppointmentsByPatientDocument(
            @PathVariable String documentNumber) {
        return ResponseEntity.ok(appointmentService.getAppointmentsByPatientDocument(documentNumber));
    }

    @Operation(summary = "Cancelar una cita médica")
    @PatchMapping("/{id}/cancel")
    public ResponseEntity<MedicalAppointmentResponseDto> cancelAppointment(@PathVariable Long id) {
        return ResponseEntity.ok(appointmentService.cancelAppointment(id));
    }
}
