package com.microservicio.micro1.controller;

import com.microservicio.micro1.dto.UserRequestDto;
import com.microservicio.micro1.dto.UserResponseDto;
import com.microservicio.micro1.service.contract.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@Tag(name = "Usuarios", description = "Registro y consulta de pacientes, médicos y administradores")
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @Operation(summary = "Registrar un usuario")
    @PostMapping
    public ResponseEntity<UserResponseDto> createUser(@Valid @RequestBody UserRequestDto requestDto) {
        UserResponseDto created = userService.createUser(requestDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @Operation(summary = "Listar todos los usuarios")
    @GetMapping
    public ResponseEntity<List<UserResponseDto>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    @Operation(summary = "Consultar usuario por ID")
    @GetMapping("/{id}")
    public ResponseEntity<UserResponseDto> getUserById(@PathVariable Long id) {
        return ResponseEntity.ok(userService.getUserById(id));
    }

    @Operation(summary = "Consultar usuario por número de documento")
    @GetMapping("/document/{documentNumber}")
    public ResponseEntity<UserResponseDto> getUserByDocument(@PathVariable String documentNumber) {
        return ResponseEntity.ok(userService.getUserByDocument(documentNumber));
    }
}
