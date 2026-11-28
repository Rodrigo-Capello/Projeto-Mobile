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
        Carro carroSalvo = carroService.cadastrarCarro(carro);
        return ResponseEntity.status(HttpStatus.CREATED).body(carroSalvo);
    }

    @GetMapping("/carros/{id}")
    public ResponseEntity<Carro> buscarCarro(@PathVariable Long id) {
        return ResponseEntity.ok(carroService.buscarPorId(id));
    }

    @PutMapping("/carros/{id}")
    public ResponseEntity<Carro> atualizarCarro(
            @PathVariable Long id, @Valid @RequestBody Carro carro) {

        return ResponseEntity.ok(carroService.atualizarCarro(id, carro));
    }

    @DeleteMapping("/carros/{id}")
    public ResponseEntity<Void> excluirCarro(@PathVariable Long id) {
        carroService.excluirCarro(id);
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

    @GetMapping("/carros/pesquisa-avancada")
    public List<Carro> pesquisarCarrosAvancado(
            @RequestParam(required = false) String marca,
            @RequestParam(required = false) String modelo,
            @RequestParam(required = false) String placa,
            @RequestParam(required = false) String cor,
            @RequestParam(required = false) Integer anoMin,
            @RequestParam(required = false) Integer anoMax,
            @RequestParam(required = false) Double precoMin,
            @RequestParam(required = false) Double precoMax,
            @RequestParam(required = false) String direcao) {

        return carroService.pesquisarCarros(
                marca, modelo, placa, cor,
                anoMin, anoMax, precoMin, precoMax, direcao
        );
    }

}