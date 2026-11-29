package co.edu.ibero.medicapp.services;

import co.edu.ibero.medicapp.entities.FeedbackExperiencia;
import co.edu.ibero.medicapp.exception.BadRequestException;
import co.edu.ibero.medicapp.repository.FeedbackRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class FeedbackService {

    private final FeedbackRepository feedbackRepository;

    public FeedbackService(FeedbackRepository feedbackRepository) {
        this.feedbackRepository = feedbackRepository;
    }

    @Transactional(readOnly = true)
    public List<FeedbackExperiencia> listarFeedbacks() {
        return feedbackRepository.findAllByOrderByIdDesc();
    }

    @Transactional
    public FeedbackExperiencia registrarFeedback(FeedbackExperiencia feedback) {
        if (feedback.getEstrellas() == null || feedback.getEstrellas() < 1 || feedback.getEstrellas() > 5) {
            throw new BadRequestException("La calificación de estrellas debe estar entre 1 y 5.");
        }
        if (feedback.getPacienteNombre() == null || feedback.getPacienteNombre().isBlank()) {
            feedback.setPacienteNombre("Emma");
        }
        feedback.setFechaRegistro(LocalDateTime.now());
        return feedbackRepository.save(feedback);
    }
}
