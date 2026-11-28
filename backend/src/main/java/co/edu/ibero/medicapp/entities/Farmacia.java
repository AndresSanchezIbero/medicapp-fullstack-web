package co.edu.ibero.medicapp.entities;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "farmacias")
@Schema(description = "Entidad que representa una farmacia o dispensario geolocalizado con stock de medicamentos")
public class Farmacia {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Schema(description = "ID de la farmacia", example = "1")
    private Long id;

    @NotBlank(message = "El nombre de la farmacia es obligatorio")
    @Column(nullable = false)
    @Schema(description = "Nombre del dispensario o farmacia", example = "Farmatodo")
    private String nombre;

    @NotBlank(message = "La dirección es obligatoria")
    @Column(nullable = false)
    @Schema(description = "Dirección física en Bogotá", example = "Cra. 15 # 85-32, Chapinero")
    private String direccion;

    @Column
    @Schema(description = "Localidad en Bogotá", example = "Chapinero")
    private String localidad;

    @Column
    @Schema(description = "Latitud geográfica", example = "4.6712")
    private Double latitud;

    @Column
    @Schema(description = "Longitud geográfica", example = "-74.0548")
    private Double longitud;

    @Column(name = "horario_apertura")
    @Schema(description = "Hora de apertura", example = "07:00")
    private String horarioApertura;

    @Column(name = "horario_cierre")
    @Schema(description = "Hora de cierre", example = "22:00")
    private String horarioCierre;

    @Column(name = "estado_horario_texto")
    @Schema(description = "Texto de horario visible en la interfaz de Figma", example = "Hora Cierre 10pm")
    private String estadoHorarioTexto;

    @Column
    @Schema(description = "Teléfono de contacto", example = "601-7428000")
    private String telefono;

    @Column(name = "distancia_km")
    @Schema(description = "Distancia estimada desde el paciente en kilómetros", example = "1.2")
    private Double distanciaKm;

    @OneToMany(mappedBy = "farmacia", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    @JsonManagedReference
    private List<InventarioFarmacia> inventario = new ArrayList<>();

    public Farmacia() {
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

    public String getDireccion() {
        return direccion;
    }

    public void setDireccion(String direccion) {
        this.direccion = direccion;
    }

    public String getLocalidad() {
        return localidad;
    }

    public void setLocalidad(String localidad) {
        this.localidad = localidad;
    }

    public Double getLatitud() {
        return latitud;
    }

    public void setLatitud(Double latitud) {
        this.latitud = latitud;
    }

    public Double getLongitud() {
        return longitud;
    }

    public void setLongitud(Double longitud) {
        this.longitud = longitud;
    }

    public String getHorarioApertura() {
        return horarioApertura;
    }

    public void setHorarioApertura(String horarioApertura) {
        this.horarioApertura = horarioApertura;
    }

    public String getHorarioCierre() {
        return horarioCierre;
    }

    public void setHorarioCierre(String horarioCierre) {
        this.horarioCierre = horarioCierre;
    }

    public String getEstadoHorarioTexto() {
        return estadoHorarioTexto;
    }

    public void setEstadoHorarioTexto(String estadoHorarioTexto) {
        this.estadoHorarioTexto = estadoHorarioTexto;
    }

    public String getTelefono() {
        return telefono;
    }

    public void setTelefono(String telefono) {
        this.telefono = telefono;
    }

    public Double getDistanciaKm() {
        return distanciaKm;
    }

    public void setDistanciaKm(Double distanciaKm) {
        this.distanciaKm = distanciaKm;
    }

    public List<InventarioFarmacia> getInventario() {
        return inventario;
    }

    public void setInventario(List<InventarioFarmacia> inventario) {
        this.inventario = inventario;
    }
}
