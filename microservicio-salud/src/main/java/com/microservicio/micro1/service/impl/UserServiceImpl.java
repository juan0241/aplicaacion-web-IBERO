package com.microservicio.micro1.service.impl;

import com.microservicio.micro1.dto.UserRequestDto;
import com.microservicio.micro1.dto.UserResponseDto;
import com.microservicio.micro1.entity.UserEntity;
import com.microservicio.micro1.exception.BusinessException;
import com.microservicio.micro1.exception.ResourceNotFoundException;
import com.microservicio.micro1.mapper.UserMapper;
import com.microservicio.micro1.repository.UserRepository;
import com.microservicio.micro1.service.contract.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;

    @Override
    @Transactional
    public UserResponseDto createUser(UserRequestDto requestDto) {
        String normalizedDoc = requestDto.getDocumentNumber().trim();
        String normalizedEmail = requestDto.getEmail().trim().toLowerCase();

        if (userRepository.existsByDocumentNumber(normalizedDoc)) {
            throw new BusinessException(
                    "Ya existe un usuario registrado con el documento: " + normalizedDoc,
                    HttpStatus.CONFLICT);
        }

        if (userRepository.existsByEmail(normalizedEmail)) {
            throw new BusinessException(
                    "Ya existe un usuario registrado con el correo: " + normalizedEmail,
                    HttpStatus.CONFLICT);
        }

        UserEntity entity = userMapper.toEntity(requestDto);
        UserEntity saved = userRepository.save(entity);
        return userMapper.toResponseDto(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public UserResponseDto getUserById(Long id) {
        UserEntity user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado con ID: " + id));
        return userMapper.toResponseDto(user);
    }

    @Override
    @Transactional(readOnly = true)
    public UserResponseDto getUserByDocument(String documentNumber) {
        UserEntity user = userRepository.findByDocumentNumber(documentNumber.trim())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Usuario no encontrado con documento: " + documentNumber));
        return userMapper.toResponseDto(user);
    }

    @Override
    @Transactional(readOnly = true)
    public List<UserResponseDto> getAllUsers() {
        return userRepository.findAll()
                .stream()
                .map(userMapper::toResponseDto)
                .toList();
    }
}
