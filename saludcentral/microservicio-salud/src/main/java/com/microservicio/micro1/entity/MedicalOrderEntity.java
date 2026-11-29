package com.microservicio.micro1.entity;

import com.microservicio.micro1.entity.enums.OrderStatus;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "medical_orders")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MedicalOrderEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "order_code", nullable = false, unique = true, length = 40)
    private String orderCode;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "patient_id", nullable = false)
    private UserEntity patient;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "appointment_id")
    private MedicalAppointmentEntity appointment;

    @Column(name = "order_type", nullable = false, length = 50)
    private String orderType;

    @Column(nullable = false, length = 300)
    private String description;

    @Column(length = 500)
    private String indications;

    @Column(name = "prescribing_doctor", nullable = false, length = 120)
    private String prescribingDoctor;

    @Column(name = "issued_at", nullable = false, updatable = false)
    private LocalDateTime issuedAt;

    @Column(name = "expiration_date")
    private LocalDate expirationDate;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private OrderStatus status;

    @PrePersist
    public void prePersist() {
        if (this.issuedAt == null) {
            this.issuedAt = LocalDateTime.now();
        }
        if (this.status == null) {
            this.status = OrderStatus.PENDIENTE;
        }
        if (this.expirationDate == null) {
            this.expirationDate = LocalDate.now().plusDays(30);
        }
    }
}
