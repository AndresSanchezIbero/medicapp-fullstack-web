package co.edu.ibero.medicapp.services;

import co.edu.ibero.medicapp.entities.Medicamento;
import co.edu.ibero.medicapp.exception.BadRequestException;
import co.edu.ibero.medicapp.exception.ResourceNotFoundException;
import co.edu.ibero.medicapp.repository.MedicamentoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class MedicamentoService {

    private final MedicamentoRepository medicamentoRepository;

    public MedicamentoService(MedicamentoRepository medicamentoRepository) {
        this.medicamentoRepository = medicamentoRepository;
    }

    @Transactional(readOnly = true)
    public List<Medicamento> listarMedicamentos(String busqueda) {
        if (busqueda != null && !busqueda.trim().isEmpty()) {
            return medicamentoRepository.findByNombreContainingIgnoreCase(busqueda.trim());
        }
        return medicamentoRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Medicamento obtenerPorId(Long id) {
        return medicamentoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("No se encontró el medicamento con ID: " + id));
    }

    @Transactional
    public Medicamento crearMedicamento(Medicamento medicamento) {
        if (medicamento.getNombre() == null || medicamento.getNombre().trim().isEmpty()) {
            throw new BadRequestException("El nombre del medicamento no puede estar vacío.");
        }
        return medicamentoRepository.save(medicamento);
    }

    @Transactional
    public Medicamento actualizarMedicamento(Long id, Medicamento datosActualizados) {
        Medicamento existente = obtenerPorId(id);
        existente.setNombre(datosActualizados.getNombre());
        existente.setConcentracion(datosActualizados.getConcentracion());
        existente.setPresentacion(datosActualizados.getPresentacion());
        existente.setCategoria(datosActualizados.getCategoria());
        existente.setRequiereFormula(datosActualizados.getRequiereFormula());
        existente.setDescripcion(datosActualizados.getDescripcion());
        return medicamentoRepository.save(existente);
    }

    @Transactional
    public void eliminarMedicamento(Long id) {
        Medicamento existente = obtenerPorId(id);
        medicamentoRepository.delete(existente);
    }
}
