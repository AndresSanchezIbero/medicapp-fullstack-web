package co.edu.ibero.medicapp.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.servers.Server;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI medicAppOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("MedicApp RESTful API — Consulta de Stock y Geolocalización Farmacéutica")
                        .version("1.0.0")
                        .description("Documentación interactiva OpenAPI 3.0 del servidor Back-end de MedicApp. " +
                                "Provee servicios para consulta de medicamentos, geolocalización de farmacias en Bogotá con stock en tiempo real, " +
                                "radicación de solicitudes con posología (dosis/frecuencia) y evaluación de calidad del servicio.")
                        .contact(new Contact()
                                .name("Andrés Camilo Sánchez Sánchez — Facultad de Ingeniería, Corporación Universitaria Iberoamericana")
                                .email("usuario@hotmail.com")
                                .url("https://github.com/AndresSanchezIbero/medicapp-fullstack-web"))
                        .license(new License()
                                .name("MIT Academic License")
                                .url("https://opensource.org/licenses/MIT")))
                .servers(List.of(
                        new Server()
                                .url("http://localhost:8080")
                                .description("Servidor Local de Desarrollo (Spring Boot + H2)")
                ));
    }
}
