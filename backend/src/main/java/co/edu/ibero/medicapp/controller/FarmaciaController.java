package co.edu.ibero.medicapp.controller;

import co.edu.ibero.medicapp.entities.Farmacia;
import co.edu.ibero.medicapp.services.FarmaciaService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/farmacias")
@Tag(name = "2. Farmacias y Geolocalización", description = "Endpoints para consultar farmacias cercanas en Bogotá, horarios y stock de medicamentos")
public class FarmaciaController {

    private final FarmaciaService farmaciaService;

    public FarmaciaController(FarmaciaService farmaciaService) {
        this.farmaciaService = farmaciaService;
    }

    @GetMapping
    @Operation(
            summary = "Listar farmacias cercanas y filtrar por medicamento con stock",
            description = "Retorna las farmacias de Bogotá (Farmatodo, Droguería San Jorge, Cruz Verde, etc.) ordenadas por distancia o filtradas por un medicamento con stock disponible > 0."
    )
    @ApiResponse(responseCode = "200", description = "Lista de farmacias geolocalizadas obtenida exitosamente")
    public ResponseEntity<List<Farmacia>> listarFarmacias(
            @Parameter(description = "Nombre del medicamento para filtrar farmacias que tengan stock real disponible")
            @RequestParam(required = false) String medicamento) {
        return ResponseEntity.ok(farmaciaService.listarFarmacias(medicamento));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Obtener farmacia por ID", description = "Retorna el detalle de horarios, coordenadas e inventario de una farmacia específica.")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Farmacia encontrada"),
            @ApiResponse(responseCode = "404", description = "Farmacia no encontrada")
    })
    public ResponseEntity<Farmacia> obtenerFarmaciaPorId(@PathVariable Long id) {
        return ResponseEntity.ok(farmaciaService.obtenerFarmaciaPorId(id));
    }

    @PatchMapping("/{farmaciaId}/inventario/{medicamentoId}")
    @Operation(
            summary = "Actualizar stock de un medicamento en una farmacia",
            description = "Actualiza la cantidad de unidades disponibles de un medicamento específico dentro del inventario de una farmacia."
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Stock actualizado exitosamente"),
            @ApiResponse(responseCode = "400", description = "Cantidad de stock inválida"),
            @ApiResponse(responseCode = "404", description = "Farmacia o medicamento no encontrado")
    })
    public ResponseEntity<Farmacia> actualizarStock(
            @PathVariable Long farmaciaId,
            @PathVariable Long medicamentoId,
            @RequestBody Map<String, Integer> payload) {
        Integer nuevoStock = payload.get("stockDisponible");
        return ResponseEntity.ok(farmaciaService.actualizarStockMedicamento(farmaciaId, medicamentoId, nuevoStock));
    }
}
