package co.edu.ibero.medicapp.entities;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;

import java.util.List;

@Schema(description = "Payload JSON para radicar una nueva solicitud de medicamentos")
public class SolicitudRequestDTO {

    @NotBlank(message = "El nombre del paciente es obligatorio")
    @Schema(description = "Nombre del paciente autenticado", example = "Emma")
    private String pacienteNombre;

    @Schema(description = "Correo del paciente", example = "usuario@hotmail.com")
    private String pacienteCorreo;

    @Schema(description = "Farmacia o dispensario preferido para entrega", example = "Cruz Verde - Teusaquillo")
    private String farmaciaEntrega;

    @NotEmpty(message = "La solicitud debe incluir al menos un medicamento en la lista")
    @Valid
    @Schema(description = "Lista de medicamentos con sus dosis y frecuencias")
    private List<ItemSolicitud> items;

    public SolicitudRequestDTO() {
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
