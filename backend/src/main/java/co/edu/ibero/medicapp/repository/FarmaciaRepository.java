package co.edu.ibero.medicapp.repository;

import co.edu.ibero.medicapp.entities.Farmacia;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FarmaciaRepository extends JpaRepository<Farmacia, Long> {

    List<Farmacia> findAllByOrderByDistanciaKmAsc();

    @Query("SELECT DISTINCT f FROM Farmacia f JOIN f.inventario i JOIN i.medicamento m " +
           "WHERE LOWER(m.nombre) LIKE LOWER(CONCAT('%', :medicamento, '%')) " +
           "AND i.stockDisponible > 0 ORDER BY f.distanciaKm ASC")
    List<Farmacia> findFarmaciasConStockPorMedicamento(@Param("medicamento") String medicamento);
}
