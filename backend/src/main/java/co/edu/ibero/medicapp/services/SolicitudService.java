package co.edu.ibero.medicapp.services;

import co.edu.ibero.medicapp.entities.ItemSolicitud;
import co.edu.ibero.medicapp.entities.SolicitudMedicamento;
import co.edu.ibero.medicapp.entities.SolicitudRequestDTO;
import co.edu.ibero.medicapp.exception.BadRequestException;
import co.edu.ibero.medicapp.exception.ResourceNotFoundException;
import co.edu.ibero.medicapp.repository.SolicitudRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Locale;
import java.util.stream.Collectors;

@Service
public class SolicitudService {

    private final SolicitudRepository solicitudRepository;

    public SolicitudService(SolicitudRepository solicitudRepository) {
        this.solicitudRepository = solicitudRepository;
    }

    @Transactional(readOnly = true)
    public List<SolicitudMedicamento> listarHistorialSolicitudes() {
        return solicitudRepository.findAllByOrderByIdDesc();
    }

    @Transactional(readOnly = true)
    public SolicitudMedicamento obtenerSolicitudPorId(Long id) {
        return solicitudRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("No se encontró la solicitud con ID: " + id));
    }

    @Transactional
    public SolicitudMedicamento crearSolicitud(SolicitudRequestDTO dto) {
        if (dto.getItems() == null || dto.getItems().isEmpty()) {
            throw new BadRequestException("Debe agregar al menos un medicamento a la lista antes de enviar la solicitud.");
        }

        SolicitudMedicamento nueva = new SolicitudMedicamento();
        nueva.setPacienteNombre(dto.getPacienteNombre() != null ? dto.getPacienteNombre().trim() : "Emma");
        nueva.setPacienteCorreo(dto.getPacienteCorreo() != null ? dto.getPacienteCorreo().trim() : "usuario@hotmail.com");
        nueva.setFarmaciaEntrega(dto.getFarmaciaEntrega() != null && !dto.getFarmaciaEntrega().isBlank()
                ? dto.getFarmaciaEntrega()
                : "Cruz Verde - Teusaquillo");

        LocalDateTime ahora = LocalDateTime.now();
        nueva.setFechaSolicitud(ahora);

        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("MMM dd, yyyy", new Locale("es", "CO"));
        String etiqueta = ahora.format(fmt);
        etiqueta = etiqueta.substring(0, 1).toUpperCase() + etiqueta.substring(1).replace(".", "");
        nueva.setFechaEtiqueta(etiqueta);
        nueva.setEstado("Recibido");

        for (ItemSolicitud itemReq : dto.getItems()) {
            if (itemReq.getCantidad() == null || itemReq.getCantidad() <= 0) {
                throw new BadRequestException("La cantidad de dosis para '" + itemReq.getNombreMedicamento() + "' debe ser mayor a 0.");
            }
            ItemSolicitud item = new ItemSolicitud();
            item.setNombreMedicamento(itemReq.getNombreMedicamento().trim());
            item.setConcentracion(itemReq.getConcentracion() != null && !itemReq.getConcentracion().isBlank()
                    ? itemReq.getConcentracion()
                    : "500mg");
            item.setCantidad(itemReq.getCantidad());
            item.setUnidad(itemReq.getUnidad());
            item.setFrecuencia(itemReq.getFrecuencia());
            item.setSolicitud(nueva);
            nueva.getItems().add(item);
        }

        String resumen = nueva.getItems().stream()
                .map(ItemSolicitud::getNombreMedicamento)
                .collect(Collectors.joining(", "));
        nueva.setResumenMedicamentos(resumen);

        return solicitudRepository.save(nueva);
    }

    @Transactional
    public SolicitudMedicamento actualizarEstadoSolicitud(Long id, String nuevoEstado) {
        if (nuevoEstado == null || nuevoEstado.trim().isEmpty()) {
            throw new BadRequestException("El nuevo estado de la solicitud es obligatorio.");
        }
        SolicitudMedicamento solicitud = obtenerSolicitudPorId(id);
        solicitud.setEstado(nuevoEstado.trim());
        return solicitudRepository.save(solicitud);
    }

    @Transactional
    public void eliminarSolicitud(Long id) {
        SolicitudMedicamento solicitud = obtenerSolicitudPorId(id);
        solicitudRepository.delete(solicitud);
    }
}
