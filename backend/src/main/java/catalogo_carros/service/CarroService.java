package catalogo_carros.service;

import catalogo_carros.model.Carro;
import catalogo_carros.repository.CarroRepository;
import catalogo_carros.exception.CarroNaoEncontradoException;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CarroService {

    private final CarroRepository carroRepository;

    public CarroService(CarroRepository carroRepository) {
        this.carroRepository = carroRepository;
    }

    public List<Carro> listarTodos() {
        return carroRepository.findAll();
    }

    public Carro cadastrarCarro(Carro carro) {
        carro.setId(null);
        carro.setMarca(capitalizar(carro.getMarca()));
        carro.setModelo(capitalizar(carro.getModelo()));
        carro.setPlaca(carro.getPlaca().toUpperCase());
        carro.setCor(capitalizar(carro.getCor()));

        return carroRepository.save(carro);
    }

    public Carro buscarPorId(Long id) {
        return carroRepository.findById(id)
                .orElseThrow(() -> new CarroNaoEncontradoException(id));
    }

    public void excluirCarro(Long id) {
        if (!carroRepository.existsById(id)) {
            throw new CarroNaoEncontradoException(id);
        }

        carroRepository.deleteById(id);
    }

    public Carro atualizarCarro(Long id, Carro carroAtualizado) {
        Carro carro = carroRepository.findById(id)
                .orElseThrow(() -> new CarroNaoEncontradoException(id));

        carro.setMarca(capitalizar(carroAtualizado.getMarca()));
        carro.setModelo(capitalizar(carroAtualizado.getModelo()));
        carro.setAno(carroAtualizado.getAno());
        carro.setPlaca(carroAtualizado.getPlaca().toUpperCase());
        carro.setCor(capitalizar(carroAtualizado.getCor()));
        carro.setPreco(carroAtualizado.getPreco());

        return carroRepository.save(carro);
    }

    public List<Carro> pesquisarCarros(
            String marca,
            String modelo,
            String placa,
            String cor,
            Integer anoMin,
            Integer anoMax,
            Double precoMin,
            Double precoMax,
            String direcao) {

        Sort sort = Sort.unsorted();

        if ("asc".equalsIgnoreCase(direcao)) {
            sort = Sort.by("preco").ascending();
        } else if ("desc".equalsIgnoreCase(direcao)) {
            sort = Sort.by("preco").descending();
        }

        return carroRepository.pesquisarCarros(
                marca, modelo, placa, cor,
                anoMin, anoMax, precoMin, precoMax, sort
        );
    }

    private String capitalizar(String texto) {
        if (texto == null || texto.isBlank()) {
            return texto;
        }

        return texto.substring(0, 1).toUpperCase()
                + texto.substring(1).toLowerCase();
    }
}