package co.edu.ibero.medicapp.entities;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;

@Entity
@Table(name = "feedbacks")
@Schema(description = "Evaluación y retroalimentación de la experiencia del usuario en MedicApp")
public class FeedbackExperiencia {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "paciente_nombre")
    @Schema(description = "Nombre del usuario que califica", example = "Emma")
    private String pacienteNombre = "Emma";

    @NotNull(message = "Debe responder si los medicamentos fueron entregados a tiempo (Sí o No)")
    @Column(name = "entregado_a_tiempo", nullable = false)
    @Schema(description = "Respuesta a: ¿Los medicamentos fueron entregados a tiempo?", example = "true")
    private Boolean entregadoATiempo;

    @NotNull(message = "Debe responder si los medicamentos/app son fáciles de usar (Sí o No)")
    @Column(name = "faciles_de_usar", nullable = false)
    @Schema(description = "Respuesta a: ¿Los medicamentos son fáciles de usar?", example = "true")
    private Boolean facilesDeUsar;

    @NotNull(message = "La calificación en estrellas (1 a 5) es obligatoria")
    @Min(value = 1, message = "La calificación mínima es 1 estrella")
    @Max(value = 5, message = "La calificación máxima es 5 estrellas")
    @Column(nullable = false)
    @Schema(description = "Escala de puntuación de 1 a 5 estrellas", example = "5")
    private Integer estrellas;

    @Column(length = 1000)
    @Schema(description = "Comentarios adicionales del paciente", example = "Excelente servicio, encontré mis medicamentos sin hacer fila.")
    private String comentarios;

    @Column(name = "fecha_registro")
    private LocalDateTime fechaRegistro = LocalDateTime.now();

    public FeedbackExperiencia() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getPacienteNombre() {
        return pacienteNombre;
    }

    public void setPacienteNombre(String pacienteNombre) {
        this.pacienteNombre = pacienteNombre;
    }

    public Boolean getEntregadoATiempo() {
        return entregadoATiempo;
    }

    public void setEntregadoATiempo(Boolean entregadoATiempo) {
        this.entregadoATiempo = entregadoATiempo;
    }

    public Boolean getFacilesDeUsar() {
        return facilesDeUsar;
    }

    public void setFacilesDeUsar(Boolean facilesDeUsar) {
        this.facilesDeUsar = facilesDeUsar;
    }

    public Integer getEstrellas() {
        return estrellas;
    }

    public void setEstrellas(Integer estrellas) {
        this.estrellas = estrellas;
    }

    public String getComentarios() {
        return comentarios;
    }

    public void setComentarios(String comentarios) {
        this.comentarios = comentarios;
    }

    public LocalDateTime getFechaRegistro() {
        return fechaRegistro;
    }

    public void setFechaRegistro(LocalDateTime fechaRegistro) {
        this.fechaRegistro = fechaRegistro;
    }
}
