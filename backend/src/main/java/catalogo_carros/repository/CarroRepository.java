package catalogo_carros.repository;

import catalogo_carros.model.Carro;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.data.domain.Sort;
import java.util.List;


public interface CarroRepository extends JpaRepository<Carro, Long> {

    List<Carro> findByModeloIgnoreCase(String modelo);

    @Query("""
    SELECT c FROM Carro c
    WHERE (:marca IS NULL OR LOWER(c.marca) = LOWER(:marca))
    AND (:modelo IS NULL OR LOWER(c.modelo) = LOWER(:modelo))
    AND (:placa IS NULL OR LOWER(c.placa) = LOWER(:placa))
    AND (:cor IS NULL OR LOWER(c.cor) = LOWER(:cor))
    AND (:anoMin IS NULL OR c.ano >= :anoMin)
    AND (:anoMax IS NULL OR c.ano <= :anoMax)
    AND (:precoMin IS NULL OR c.preco >= :precoMin)
    AND (:precoMax IS NULL OR c.preco <= :precoMax)
    """)
    List<Carro> pesquisarCarros(
            @Param("marca") String marca,
            @Param("modelo") String modelo,
            @Param("placa") String placa,
            @Param("cor") String cor,
            @Param("anoMin") Integer anoMin,
            @Param("anoMax") Integer anoMax,
            @Param("precoMin") Double precoMin,
            @Param("precoMax") Double precoMax,
            Sort sort
    );

}
