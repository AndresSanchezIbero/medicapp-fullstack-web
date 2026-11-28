package co.edu.ibero.medicapp.entities;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "solicitudes")
@Schema(description = "Solicitud de medicamentos radicada por el paciente y consultable en el Historial")
public class SolicitudMedicamento {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Schema(description = "Identificador único de la solicitud", example = "1")
    private Long id;

    @NotBlank(message = "El nombre del paciente es obligatorio")
    @Column(name = "paciente_nombre", nullable = false)
    @Schema(description = "Nombre del paciente titular", example = "Emma")
    private String pacienteNombre;

    @Column(name = "paciente_correo")
    @Schema(description = "Correo electrónico del paciente", example = "usuario@hotmail.com")
    private String pacienteCorreo;

    @Column(name = "fecha_solicitud")
    @Schema(description = "Fecha y hora exacta de radicación")
    private LocalDateTime fechaSolicitud;

    @Column(name = "fecha_etiqueta")
    @Schema(description = "Fecha formateada para el listado cronológico (Figma Fig. 6)", example = "Ene 25, 2026")
    private String fechaEtiqueta;

    @Column(nullable = false)
    @Schema(description = "Estado del trámite de la solicitud", example = "Recibido")
    private String estado = "Recibido";

    @Column(name = "resumen_medicamentos", length = 500)
    @Schema(description = "Cadena resumen de fármacos incluidos", example = "Metformina, Acetaminofen, Loratadina")
    private String resumenMedicamentos;

    @Column(name = "farmacia_entrega")
    @Schema(description = "Dispensario o farmacia seleccionada para reclamación", example = "Cruz Verde - Teusaquillo")
    private String farmaciaEntrega;

    @OneToMany(mappedBy = "solicitud", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    @JsonManagedReference
    private List<ItemSolicitud> items = new ArrayList<>();

    public SolicitudMedicamento() {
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

    public String getPacienteCorreo() {
        return pacienteCorreo;
    }

    public void setPacienteCorreo(String pacienteCorreo) {
        this.pacienteCorreo = pacienteCorreo;
    }

    public LocalDateTime getFechaSolicitud() {
        return fechaSolicitud;
    }

    public void setFechaSolicitud(LocalDateTime fechaSolicitud) {
        this.fechaSolicitud = fechaSolicitud;
    }

    public String getFechaEtiqueta() {
        return fechaEtiqueta;
    }

    public void setFechaEtiqueta(String fechaEtiqueta) {
        this.fechaEtiqueta = fechaEtiqueta;
    }

    public String getEstado() {
        return estado;
    }

    public void setEstado(String estado) {
        this.estado = estado;
    }

    public String getResumenMedicamentos() {
        return resumenMedicamentos;
    }

    public void setResumenMedicamentos(String resumenMedicamentos) {
        this.resumenMedicamentos = resumenMedicamentos;
    }

    public String getFarmaciaEntrega() {
        return farmaciaEntrega;
    }

    public void setFarmaciaEntrega(String farmaciaEntrega) {
        this.farmaciaEntrega = farmaciaEntrega;
    }

    public List<ItemSolicitud> getItems() {
        return items;
    }

    public void setItems(List<ItemSolicitud> items) {
        this.items = items;
    }
}
