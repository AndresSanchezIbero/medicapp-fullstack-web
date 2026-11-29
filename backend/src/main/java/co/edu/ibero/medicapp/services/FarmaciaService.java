package co.edu.ibero.medicapp.services;

import co.edu.ibero.medicapp.entities.Farmacia;
import co.edu.ibero.medicapp.entities.InventarioFarmacia;
import co.edu.ibero.medicapp.exception.BadRequestException;
import co.edu.ibero.medicapp.exception.ResourceNotFoundException;
import co.edu.ibero.medicapp.repository.FarmaciaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class FarmaciaService {

    private final FarmaciaRepository farmaciaRepository;

    public FarmaciaService(FarmaciaRepository farmaciaRepository) {
        this.farmaciaRepository = farmaciaRepository;
    }

    @Transactional(readOnly = true)
    public List<Farmacia> listarFarmacias(String medicamentoFiltro) {
        if (medicamentoFiltro != null && !medicamentoFiltro.trim().isEmpty()) {
            return farmaciaRepository.findFarmaciasConStockPorMedicamento(medicamentoFiltro.trim());
        }
        return farmaciaRepository.findAllByOrderByDistanciaKmAsc();
    }

    @Transactional(readOnly = true)
    public Farmacia obtenerFarmaciaPorId(Long id) {
        return farmaciaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("No se encontró la farmacia con ID: " + id));
    }

    @Transactional
    public Farmacia actualizarStockMedicamento(Long farmaciaId, Long medicamentoId, Integer nuevoStock) {
        if (nuevoStock == null || nuevoStock < 0) {
            throw new BadRequestException("El stock disponible debe ser un número entero mayor o igual a 0.");
        }
        Farmacia farmacia = obtenerFarmaciaPorId(farmaciaId);
        boolean encontrado = false;
        for (InventarioFarmacia item : farmacia.getInventario()) {
            if (item.getMedicamento() != null && item.getMedicamento().getId().equals(medicamentoId)) {
                item.setStockDisponible(nuevoStock);
                encontrado = true;
                break;
            }
        }
        if (!encontrado) {
            throw new ResourceNotFoundException(
                    "El medicamento con ID " + medicamentoId + " no está registrado en el inventario de la farmacia " + farmacia.getNombre()
            );
        }
        return farmaciaRepository.save(farmacia);
    }
}
