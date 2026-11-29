package com.microservicio.micro1.repository;

import com.microservicio.micro1.entity.UserEntity;
import com.microservicio.micro1.entity.enums.UserRole;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<UserEntity, Long> {

    boolean existsByDocumentNumber(String documentNumber);

    boolean existsByEmail(String email);

    Optional<UserEntity> findByDocumentNumber(String documentNumber);

    List<UserEntity> findByRole(UserRole role);
}
