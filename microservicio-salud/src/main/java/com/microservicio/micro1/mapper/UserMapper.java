package com.microservicio.micro1.mapper;

import com.microservicio.micro1.dto.UserRequestDto;
import com.microservicio.micro1.dto.UserResponseDto;
import com.microservicio.micro1.entity.UserEntity;
import com.microservicio.micro1.entity.enums.UserRole;
import org.springframework.stereotype.Component;

@Component
public class UserMapper {

    public UserEntity toEntity(UserRequestDto dto) {
        if (dto == null) {
            return null;
        }
        return UserEntity.builder()
                .documentNumber(dto.getDocumentNumber().trim())
                .fullName(dto.getFullName().trim())
                .email(dto.getEmail().trim().toLowerCase())
                .phone(dto.getPhone() != null ? dto.getPhone().trim() : null)
                .birthDate(dto.getBirthDate())
                .role(dto.getRole() != null ? dto.getRole() : UserRole.PACIENTE)
                .specialty(dto.getSpecialty() != null ? dto.getSpecialty().trim() : null)
                .active(true)
                .build();
    }

    public UserResponseDto toResponseDto(UserEntity entity) {
        if (entity == null) {
            return null;
        }
        return UserResponseDto.builder()
                .id(entity.getId())
                .documentNumber(entity.getDocumentNumber())
                .fullName(entity.getFullName())
                .email(entity.getEmail())
                .phone(entity.getPhone())
                .birthDate(entity.getBirthDate())
                .role(entity.getRole())
                .specialty(entity.getSpecialty())
                .active(entity.getActive())
                .createdAt(entity.getCreatedAt())
                .build();
    }
}
