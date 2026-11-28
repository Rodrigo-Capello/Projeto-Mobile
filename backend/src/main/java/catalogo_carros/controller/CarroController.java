package catalogo_carros.controller;

import java.util.List;

import catalogo_carros.model.Carro;
import catalogo_carros.service.CarroService;
import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
public class CarroController {

    private final CarroService carroService;

    public CarroController(CarroService carroService) {
        this.carroService = carroService;
    }

    @GetMapping("/carros")
    public List<Carro> listarCarros() {
        return carroService.listarTodos();
    }

    @PostMapping("/carros")
    public ResponseEntity<Carro> salvarCarro(@Valid @RequestBody Carro carro) {

        if (carroService.placaPertenceAOutroCarro(carro.getPlaca(), null)) {
            return ResponseEntity.status(HttpStatus.CONFLICT).build();
        }

        carro.setId(null);
        Carro carroSalvo = carroService.salvar(carro);

        return ResponseEntity.status(HttpStatus.CREATED).body(carroSalvo);
    }

    @GetMapping("/carros/{id}")
    public ResponseEntity<Carro> buscarCarro(@PathVariable Long id) {

        return carroService.buscarPorId(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/carros/{id}")
    public ResponseEntity<Carro> atualizarCarro(@PathVariable Long id,
                                                @Valid @RequestBody Carro carro) {

        if (carroService.buscarPorId(id).isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        if (carroService.placaPertenceAOutroCarro(carro.getPlaca(), id)) {
            return ResponseEntity.status(HttpStatus.CONFLICT).build();
        }

        carro.setId(id);
        Carro carroAtualizado = carroService.salvar(carro);

        return ResponseEntity.ok(carroAtualizado);
    }

    @DeleteMapping("/carros/{id}")
    public ResponseEntity<Void> excluirCarro(@PathVariable Long id) {

        if (carroService.buscarPorId(id).isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        carroService.excluir(id);

        return ResponseEntity.noContent().build();
    }

    @GetMapping("/carros/pesquisar")
    public List<Carro> pesquisarCarros(@RequestParam String modelo) {
        return carroService.buscarPorModelo(modelo);
    }

    @GetMapping("/carros/ordenar")
    public List<Carro> ordenarCarros(@RequestParam String direcao) {
        return carroService.listarOrdenadoPorPreco(direcao);
    }

}