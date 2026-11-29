package com.microservicio.micro1.controller;

import com.microservicio.micro1.dto.MedicalOrderRequestDto;
import com.microservicio.micro1.dto.MedicalOrderResponseDto;
import com.microservicio.micro1.service.contract.MedicalOrderService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@Tag(name = "Órdenes médicas", description = "Emisión y consulta de órdenes médicas")
@RequestMapping("/api/medical-orders")
@RequiredArgsConstructor
public class MedicalOrderController {

    private final MedicalOrderService orderService;

    @Operation(summary = "Registrar una orden médica")
    @PostMapping
    public ResponseEntity<MedicalOrderResponseDto> createMedicalOrder(
            @Valid @RequestBody MedicalOrderRequestDto requestDto) {
        MedicalOrderResponseDto created = orderService.createMedicalOrder(requestDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @Operation(summary = "Listar todas las órdenes")
    @GetMapping
    public ResponseEntity<List<MedicalOrderResponseDto>> getAllOrders() {
        return ResponseEntity.ok(orderService.getAllOrders());
    }

    @Operation(summary = "Consultar orden por ID")
    @GetMapping("/{id}")
    public ResponseEntity<MedicalOrderResponseDto> getOrderById(@PathVariable Long id) {
        return ResponseEntity.ok(orderService.getOrderById(id));
    }

    @Operation(summary = "Consultar orden por código")
    @GetMapping("/code/{orderCode}")
    public ResponseEntity<MedicalOrderResponseDto> getOrderByCode(@PathVariable String orderCode) {
        return ResponseEntity.ok(orderService.getOrderByCode(orderCode));
    }

    @Operation(summary = "Listar órdenes de un paciente por ID")
    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<MedicalOrderResponseDto>> getOrdersByPatientId(@PathVariable Long patientId) {
        return ResponseEntity.ok(orderService.getOrdersByPatientId(patientId));
    }

    @Operation(summary = "Listar órdenes de un paciente por documento")
    @GetMapping("/patient/document/{documentNumber}")
    public ResponseEntity<List<MedicalOrderResponseDto>> getOrdersByPatientDocument(
            @PathVariable String documentNumber) {
        return ResponseEntity.ok(orderService.getOrdersByPatientDocument(documentNumber));
    }

    @Operation(summary = "Listar órdenes asociadas a una cita")
    @GetMapping("/appointment/{appointmentId}")
    public ResponseEntity<List<MedicalOrderResponseDto>> getOrdersByAppointmentId(@PathVariable Long appointmentId) {
        return ResponseEntity.ok(orderService.getOrdersByAppointmentId(appointmentId));
    }
}
