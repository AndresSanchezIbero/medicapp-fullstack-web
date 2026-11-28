package co.edu.ibero.medicapp.entities;

import com.fasterxml.jackson.annotation.JsonBackReference;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;
import jakarta.validation.constraints.Min;

@Entity
@Table(name = "inventario_farmacias")
@Schema(description = "Existencias (stock) de un medicamento específico dentro de una farmacia")
public class InventarioFarmacia {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "farmacia_id", nullable = false)
    @JsonBackReference
    private Farmacia farmacia;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "medicamento_id", nullable = false)
    private Medicamento medicamento;

    @Min(value = 0, message = "El stock no puede ser negativo")
    @Column(name = "stock_disponible", nullable = false)
    @Schema(description = "Unidades disponibles actualmente en inventario", example = "120")
    private Integer stockDisponible;

    @Column(nullable = false)
    @Schema(description = "Indica si hay disponibilidad inmediata", example = "true")
    private Boolean disponible = true;

    public InventarioFarmacia() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Farmacia getFarmacia() {
        return farmacia;
    }

    public void setFarmacia(Farmacia farmacia) {
        this.farmacia = farmacia;
    }

    public Medicamento getMedicamento() {
        return medicamento;
    }

    public void setMedicamento(Medicamento medicamento) {
        this.medicamento = medicamento;
    }

    public Integer getStockDisponible() {
        return stockDisponible;
    }

    public void setStockDisponible(Integer stockDisponible) {
        this.stockDisponible = stockDisponible;
        this.disponible = stockDisponible != null && stockDisponible > 0;
    }

    public Boolean getDisponible() {
        return disponible;
    }

    public void setDisponible(Boolean disponible) {
        this.disponible = disponible;
    }
}
