package com.microservicio.micro1.service.contract;

import com.microservicio.micro1.dto.UserRequestDto;
import com.microservicio.micro1.dto.UserResponseDto;

import java.util.List;

public interface UserService {

    UserResponseDto createUser(UserRequestDto requestDto);

    UserResponseDto getUserById(Long id);

    UserResponseDto getUserByDocument(String documentNumber);

    List<UserResponseDto> getAllUsers();
}
