package co.edu.ibero.medicapp.controller;

import co.edu.ibero.medicapp.entities.Medicamento;
import co.edu.ibero.medicapp.services.MedicamentoService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/medicamentos")
@Tag(name = "1. Medicamentos", description = "Endpoints CRUD para consultar y administrar el catálogo de medicamentos")
public class MedicamentoController {

    private final MedicamentoService medicamentoService;

    public MedicamentoController(MedicamentoService medicamentoService) {
        this.medicamentoService = medicamentoService;
    }

    @GetMapping
    @Operation(
            summary = "Listar o buscar medicamentos",
            description = "Retorna el catálogo completo de medicamentos o filtra por coincidencia de nombre (ej. Acetaminofen, Metformina, Insulina)."
    )
    @ApiResponse(responseCode = "200", description = "Catálogo de medicamentos obtenido exitosamente")
    public ResponseEntity<List<Medicamento>> listarMedicamentos(
            @Parameter(description = "Texto opcional para filtrar por nombre del fármaco")
            @RequestParam(required = false, name = "q") String busqueda) {
        return ResponseEntity.ok(medicamentoService.listarMedicamentos(busqueda));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Obtener medicamento por ID", description = "Consulta el detalle de un medicamento específico por su identificador.")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Medicamento encontrado"),
            @ApiResponse(responseCode = "404", description = "Medicamento no encontrado")
    })
    public ResponseEntity<Medicamento> obtenerPorId(@PathVariable Long id) {
        return ResponseEntity.ok(medicamentoService.obtenerPorId(id));
    }

    @PostMapping
    @Operation(summary = "Registrar un nuevo medicamento", description = "Crea un nuevo fármaco en el catálogo de MedicApp.")
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "Medicamento creado exitosamente"),
            @ApiResponse(responseCode = "400", description = "Datos del medicamento inválidos")
    })
    public ResponseEntity<Medicamento> crearMedicamento(@Valid @RequestBody Medicamento medicamento) {
        return ResponseEntity.status(HttpStatus.CREATED).body(medicamentoService.crearMedicamento(medicamento));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Actualizar un medicamento existente", description = "Actualiza los datos de concentración, presentación o descripción de un fármaco.")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Medicamento actualizado correctamente"),
            @ApiResponse(responseCode = "404", description = "Medicamento no encontrado")
    })
    public ResponseEntity<Medicamento> actualizarMedicamento(
            @PathVariable Long id,
            @Valid @RequestBody Medicamento medicamento) {
        return ResponseEntity.ok(medicamentoService.actualizarMedicamento(id, medicamento));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Eliminar un medicamento", description = "Elimina un medicamento del catálogo por su ID.")
    @ApiResponses({
            @ApiResponse(responseCode = "204", description = "Medicamento eliminado exitosamente"),
            @ApiResponse(responseCode = "404", description = "Medicamento no encontrado")
    })
    public ResponseEntity<Void> eliminarMedicamento(@PathVariable Long id) {
        medicamentoService.eliminarMedicamento(id);
        return ResponseEntity.noContent().build();
    }
}
