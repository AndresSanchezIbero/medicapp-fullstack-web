package co.edu.ibero.medicapp.controller;

import co.edu.ibero.medicapp.entities.SolicitudMedicamento;
import co.edu.ibero.medicapp.entities.SolicitudRequestDTO;
import co.edu.ibero.medicapp.services.SolicitudService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/solicitudes")
@Tag(name = "3. Solicitudes e Historial", description = "Endpoints para radicar pedidos de medicamentos con dosis/frecuencia y consultar el historial cronológico")
public class SolicitudController {

    private final SolicitudService solicitudService;

    public SolicitudController(SolicitudService solicitudService) {
        this.solicitudService = solicitudService;
    }

    @GetMapping
    @Operation(
            summary = "Consultar historial cronológico de solicitudes",
            description = "Retorna todas las solicitudes de medicamentos ordenadas desde la más reciente hasta la más antigua (Figura 6 de Figma)."
    )
    @ApiResponse(responseCode = "200", description = "Historial de solicitudes obtenido exitosamente")
    public ResponseEntity<List<SolicitudMedicamento>> listarHistorial() {
        return ResponseEntity.ok(solicitudService.listarHistorialSolicitudes());
    }

    @GetMapping("/{id}")
    @Operation(summary = "Obtener solicitud por ID", description = "Retorna una solicitud específica junto con su lista detallada de medicamentos, dosis y frecuencias.")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Solicitud encontrada"),
            @ApiResponse(responseCode = "404", description = "Solicitud no encontrada")
    })
    public ResponseEntity<SolicitudMedicamento> obtenerSolicitud(@PathVariable Long id) {
        return ResponseEntity.ok(solicitudService.obtenerSolicitudPorId(id));
    }

    @PostMapping
    @Operation(
            summary = "Enviar una nueva solicitud de medicamentos",
            description = "Procesa y guarda una nueva solicitud de medicamentos con su posología (cantidad, unidad: píldora/dosis/inhalación, frecuencia: diario/semanal/mensual)."
    )
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "Solicitud creada y radicada exitosamente"),
            @ApiResponse(responseCode = "400", description = "Error de validación en los medicamentos o lista vacía")
    })
    public ResponseEntity<SolicitudMedicamento> crearSolicitud(@Valid @RequestBody SolicitudRequestDTO requestDTO) {
        SolicitudMedicamento creada = solicitudService.crearSolicitud(requestDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(creada);
    }

    @PatchMapping("/{id}/estado")
    @Operation(summary = "Actualizar estado de una solicitud", description = "Permite cambiar el estado de trámite de una solicitud (ej. Recibido, En preparación, Entregado).")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Estado actualizado exitosamente"),
            @ApiResponse(responseCode = "400", description = "Estado inválido"),
            @ApiResponse(responseCode = "404", description = "Solicitud no encontrada")
    })
    public ResponseEntity<SolicitudMedicamento> actualizarEstado(
            @PathVariable Long id,
            @RequestBody Map<String, String> payload) {
        return ResponseEntity.ok(solicitudService.actualizarEstadoSolicitud(id, payload.get("estado")));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Eliminar una solicitud del historial", description = "Elimina un registro de solicitud por su identificador.")
    @ApiResponses({
            @ApiResponse(responseCode = "204", description = "Solicitud eliminada correctamente"),
            @ApiResponse(responseCode = "404", description = "Solicitud no encontrada")
    })
    public ResponseEntity<Void> eliminarSolicitud(@PathVariable Long id) {
        solicitudService.eliminarSolicitud(id);
        return ResponseEntity.noContent().build();
    }
}
