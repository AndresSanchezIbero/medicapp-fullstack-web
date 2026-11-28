package co.edu.ibero.medicapp.entities;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;

@Entity
@Table(name = "medicamentos")
@Schema(description = "Entidad que representa un medicamento esencial consultable en MedicApp")
public class Medicamento {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Schema(description = "Identificador único del medicamento", example = "1")
    private Long id;

    @NotBlank(message = "El nombre del medicamento es obligatorio")
    @Column(nullable = false)
    @Schema(description = "Nombre genérico o comercial del medicamento", example = "Acetaminofen")
    private String nombre;

    @NotBlank(message = "La concentración es obligatoria")
    @Column(nullable = false)
    @Schema(description = "Concentración o gramaje", example = "20mg")
    private String concentracion;

    @NotBlank(message = "La presentación es obligatoria")
    @Column(nullable = false)
    @Schema(description = "Forma farmacéutica o presentación", example = "Tabletas recubiertas")
    private String presentacion;

    @Column
    @Schema(description = "Categoría terapéutica", example = "Analgésico / Antipirético")
    private String categoria;

    @Column(name = "requiere_formula")
    @Schema(description = "Indica si requiere fórmula médica vigente", example = "false")
    private Boolean requiereFormula = false;

    @Column(length = 500)
    @Schema(description = "Descripción breve del medicamento", example = "Medicamento para alivio de dolor leve a moderado.")
    private String descripcion;

    public Medicamento() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNombre() {
        return nombre;
    }

    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public String getConcentracion() {
        return concentracion;
    }

    public void setConcentracion(String concentracion) {
        this.concentracion = concentracion;
    }

    public String getPresentacion() {
        return presentacion;
    }

    public void setPresentacion(String presentacion) {
        this.presentacion = presentacion;
    }

    public String getCategoria() {
        return categoria;
    }

    public void setCategoria(String categoria) {
        this.categoria = categoria;
    }

    public Boolean getRequiereFormula() {
        return requiereFormula;
    }

    public void setRequiereFormula(Boolean requiereFormula) {
        this.requiereFormula = requiereFormula;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }
}
