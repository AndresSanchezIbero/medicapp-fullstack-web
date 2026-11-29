package co.edu.ibero.medicapp.controller;

import co.edu.ibero.medicapp.entities.FeedbackExperiencia;
import co.edu.ibero.medicapp.services.FeedbackService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/feedback")
@Tag(name = "4. Experiencia y Retroalimentación", description = "Endpoints para calificar la experiencia del servicio (Sí/No, 1-5 estrellas y comentarios)")
public class FeedbackController {

    private final FeedbackService feedbackService;

    public FeedbackController(FeedbackService feedbackService) {
        this.feedbackService = feedbackService;
    }

    @GetMapping
    @Operation(summary = "Listar calificaciones de experiencia", description = "Retorna todas las evaluaciones de experiencia enviadas por los usuarios.")
    @ApiResponse(responseCode = "200", description = "Evaluaciones obtenidas exitosamente")
    public ResponseEntity<List<FeedbackExperiencia>> listarFeedbacks() {
        return ResponseEntity.ok(feedbackService.listarFeedbacks());
    }

    @PostMapping
    @Operation(
            summary = "Enviar calificación de experiencia",
            description = "Guarda la evaluación del paciente: entrega a tiempo (Sí/No), facilidad de uso (Sí/No), estrellas (1-5) y comentarios adicionales."
    )
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "Comentarios y calificación registrados exitosamente"),
            @ApiResponse(responseCode = "400", description = "Datos de evaluación inválidos")
    })
    public ResponseEntity<FeedbackExperiencia> registrarFeedback(@Valid @RequestBody FeedbackExperiencia feedback) {
        return ResponseEntity.status(HttpStatus.CREATED).body(feedbackService.registrarFeedback(feedback));
    }
}
