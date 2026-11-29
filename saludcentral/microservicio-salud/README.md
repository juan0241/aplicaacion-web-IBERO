# Microservicio 1 - Gestión de Usuarios, Citas Médicas y Órdenes Médicas

## Arquitectura de Capas (`com.microservicio.micro1`)
- `controller`: Controladores REST (`UserController`, `MedicalAppointmentController`, `MedicalOrderController`).
- `service.contract` / `service.impl`: Contratos e implementaciones con validaciones de negocio.
- `repository`: Repositorios Spring Data JPA con `@EntityGraph` para evitar consultas N+1.
- `entity` / `entity.enums`: Entidades JPA (`UserEntity`, `MedicalAppointmentEntity`, `MedicalOrderEntity`) y estados.
- `dto`: Objetos de transferencia con validaciones Jakarta (`@Valid`).
- `mapper`: Conversión desacoplada entre DTOs y Entidades.
- `exception`: Manejo global de excepciones con `@RestControllerAdvice`.

## Endpoints Principales

### 1. Usuarios (`/api/users`)
- `POST /api/users` - Crear usuario (paciente o médico)
- `GET /api/users` - Listar todos los usuarios
- `GET /api/users/{id}` - Consultar usuario por ID
- `GET /api/users/document/{documentNumber}` - Consultar usuario por número de documento

### 2. Citas Médicas (`/api/appointments`)
- `POST /api/appointments` - Agendar cita médica (valida cruce de horario para paciente y médico)
- `GET /api/appointments` - Listar citas (filtro opcional `?status=PROGRAMADA`)
- `GET /api/appointments/{id}` - Consultar cita por ID
- `GET /api/appointments/patient/{patientId}` - Consultar citas de un paciente por ID
- `GET /api/appointments/patient/document/{documentNumber}` - Consultar citas de un paciente por documento
- `PATCH /api/appointments/{id}/cancel` - Cancelar una cita médica

### 3. Órdenes Médicas (`/api/medical-orders`)
- `POST /api/medical-orders` - Registrar orden médica (genera código `ORD-YYYY-XXXXXX` automáticamente si no se envía)
- `GET /api/medical-orders` - Listar todas las órdenes
- `GET /api/medical-orders/{id}` - Consultar orden por ID
- `GET /api/medical-orders/code/{orderCode}` - Consultar orden por código
- `GET /api/medical-orders/patient/{patientId}` - Consultar órdenes de un paciente por ID
- `GET /api/medical-orders/patient/document/{documentNumber}` - Consultar órdenes de un paciente por documento
- `GET /api/medical-orders/appointment/{appointmentId}` - Consultar órdenes asociadas a una cita médica
