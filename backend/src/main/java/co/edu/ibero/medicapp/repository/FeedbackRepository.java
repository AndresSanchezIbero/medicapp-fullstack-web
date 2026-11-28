package co.edu.ibero.medicapp.repository;

import co.edu.ibero.medicapp.entities.FeedbackExperiencia;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FeedbackRepository extends JpaRepository<FeedbackExperiencia, Long> {

    List<FeedbackExperiencia> findAllByOrderByIdDesc();
}
