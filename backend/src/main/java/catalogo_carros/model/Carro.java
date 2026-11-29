package catalogo_carros.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

@Entity
public class Carro {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Este campo é obrigatório")
    private String marca;

    @NotBlank(message = "Este campo é obrigatório")
    private String modelo;

    @NotNull(message = "Este campo é obrigatório")
    @Min(value = 1800, message = "O ano deve possuir 4 dígitos")
    @Max(value = 2030, message = "O ano deve possuir 4 dígitos")
    private Integer ano;

    @Column(unique = true)
    @NotBlank(message = "Este campo é obrigatório")
    private String placa;

    private String cor;

    @NotNull(message = "Este campo é obrigatório")
    private Double preco;
    
    public Carro() {
    }

    public Carro(String marca, String modelo, Integer ano, String placa, String cor, Double preco) {
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
        this.placa = placa;
        this.cor = cor;
        this.preco = preco;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getMarca() {
        return marca;
    }

    public void setMarca(String marca) {
        this.marca = marca;
    }

    public String getModelo() {
        return modelo;
    }

    public void setModelo(String modelo) {
        this.modelo = modelo;
    }

    public Integer getAno() {
        return ano;
    }

    public void setAno(Integer ano) {
        this.ano = ano;
    }

    public String getPlaca() {
        return placa;
    }

    public void setPlaca(String placa) {
        this.placa = placa;
    }

    public String getCor() {
        return cor;
    }

    public void setCor(String cor) {
        this.cor = cor;
    }

    public Double getPreco() {
        return preco;
    }

    public void setPreco(Double preco) {
        this.preco = preco;
    }
}


