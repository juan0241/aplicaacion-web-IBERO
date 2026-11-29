package com.microservicio.micro1.controller;

import com.microservicio.micro1.dto.MedicalOrderRequestDto;
import com.microservicio.micro1.dto.MedicalOrderResponseDto;
import com.microservicio.micro1.service.contract.MedicalOrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/medical-orders")
@RequiredArgsConstructor
public class MedicalOrderController {

    private final MedicalOrderService orderService;

    @PostMapping
    public ResponseEntity<MedicalOrderResponseDto> createMedicalOrder(
            @Valid @RequestBody MedicalOrderRequestDto requestDto) {
        MedicalOrderResponseDto created = orderService.createMedicalOrder(requestDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping
    public ResponseEntity<List<MedicalOrderResponseDto>> getAllOrders() {
        return ResponseEntity.ok(orderService.getAllOrders());
    }

    @GetMapping("/{id}")
    public ResponseEntity<MedicalOrderResponseDto> getOrderById(@PathVariable Long id) {
        return ResponseEntity.ok(orderService.getOrderById(id));
    }

    @GetMapping("/code/{orderCode}")
    public ResponseEntity<MedicalOrderResponseDto> getOrderByCode(@PathVariable String orderCode) {
        return ResponseEntity.ok(orderService.getOrderByCode(orderCode));
    }

    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<MedicalOrderResponseDto>> getOrdersByPatientId(@PathVariable Long patientId) {
        return ResponseEntity.ok(orderService.getOrdersByPatientId(patientId));
    }

    @GetMapping("/patient/document/{documentNumber}")
    public ResponseEntity<List<MedicalOrderResponseDto>> getOrdersByPatientDocument(
            @PathVariable String documentNumber) {
        return ResponseEntity.ok(orderService.getOrdersByPatientDocument(documentNumber));
    }

    @GetMapping("/appointment/{appointmentId}")
    public ResponseEntity<List<MedicalOrderResponseDto>> getOrdersByAppointmentId(@PathVariable Long appointmentId) {
        return ResponseEntity.ok(orderService.getOrdersByAppointmentId(appointmentId));
    }
}
