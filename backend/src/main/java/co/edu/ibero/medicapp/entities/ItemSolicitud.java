package co.edu.ibero.medicapp.entities;

import com.fasterxml.jackson.annotation.JsonBackReference;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

@Entity
@Table(name = "items_solicitud")
@Schema(description = "Ítem de medicamento con su posología (cantidad, unidad y frecuencia) dentro de una solicitud")
public class ItemSolicitud {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "solicitud_id", nullable = false)
    @JsonBackReference
    private SolicitudMedicamento solicitud;

    @NotBlank(message = "El nombre del medicamento es obligatorio")
    @Column(name = "nombre_medicamento", nullable = false)
    @Schema(description = "Nombre del medicamento solicitado", example = "Acetaminofen")
    private String nombreMedicamento;

    @Column
    @Schema(description = "Concentración en miligramos o unidades", example = "20mg")
    private String concentracion = "500mg";

    @NotNull(message = "La cantidad de dosis es obligatoria")
    @Min(value = 1, message = "La cantidad debe ser al menos 1")
    @Column(nullable = false)
    @Schema(description = "Cantidad de unidades o dosis", example = "30")
    private Integer cantidad;

    @NotBlank(message = "El tipo de unidad es obligatorio (pildora, dosis, inhalacion)")
    @Column(nullable = false)
    @Schema(description = "Unidad posológica seleccionada en el selector de 3 columnas", example = "pildoras")
    private String unidad;

    @NotBlank(message = "La frecuencia es obligatoria (diario, semanal, mensual)")
    @Column(nullable = false)
    @Schema(description = "Frecuencia de administración", example = "diario")
    private String frecuencia;

    public ItemSolicitud() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public SolicitudMedicamento getSolicitud() {
        return solicitud;
    }

    public void setSolicitud(SolicitudMedicamento solicitud) {
        this.solicitud = solicitud;
    }

    public String getNombreMedicamento() {
        return nombreMedicamento;
    }

    public void setNombreMedicamento(String nombreMedicamento) {
        this.nombreMedicamento = nombreMedicamento;
    }

    public String getConcentracion() {
        return concentracion;
    }

    public void setConcentracion(String concentracion) {
        this.concentracion = concentracion;
    }

    public Integer getCantidad() {
        return cantidad;
    }

    public void setCantidad(Integer cantidad) {
        this.cantidad = cantidad;
    }

    public String getUnidad() {
        return unidad;
    }

    public void setUnidad(String unidad) {
        this.unidad = unidad;
    }

    public String getFrecuencia() {
        return frecuencia;
    }

    public void setFrecuencia(String frecuencia) {
        this.frecuencia = frecuencia;
    }
}
