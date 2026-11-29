package com.microservicio.micro1.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * Configuración de la documentación OpenAPI (Swagger).
 * Interfaz interactiva disponible en: http://localhost:8080/swagger-ui.html
 * Especificación JSON en:             http://localhost:8080/v3/api-docs
 */
@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI saludCentralOpenApi() {
        return new OpenAPI()
                .info(new Info()
                        .title("SaludCentral API")
                        .description("API REST para la gestión de usuarios, citas médicas y órdenes médicas "
                                + "de la aplicación web SaludCentral.")
                        .version("1.0.0")
                        .contact(new Contact().name("Equipo SaludCentral - Corporación Universitaria Iberoamericana")));
    }
}
