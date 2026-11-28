import { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import api from '../services/api';

export default function CarroFormScreen({ navigation, route }) {
    const carro = route.params?.carro;
    const [marca, setMarca] = useState(carro ? carro.marca : '');
    const [modelo, setModelo] = useState(carro ? carro.modelo : '');
    const [ano, setAno] = useState(carro ? String(carro.ano) : '');
    const [placa, setPlaca] = useState(carro ? carro.placa : '');
    const [cor, setCor] = useState(carro ? (carro.cor || '') : '');
    const [preco, setPreco] = useState(carro ? String(carro.preco) : '');

    async function salvarCarro() {
        const dadosCarro = {
            marca: marca,
            modelo: modelo,
            ano: ano === '' ? null : Number(ano),
            placa: placa,
            cor: cor,
            preco: preco === '' ? null : Number(preco)
        };

        try {
            if (carro) {
                await api.put(`/carros/${carro.id}`, dadosCarro);
                Alert.alert('Atualizado', 'Carro atualizado com sucesso');
            } else {
                await api.post('/carros', dadosCarro);
                Alert.alert('Cadastrado', 'Carro cadastrado com sucesso');
            }

            navigation.goBack();
        } catch (error) {
            const erros = error.response?.data?.errors;

            if (erros) {
                const mensagem = Object.entries(erros)
                    .map(([campo, mensagem]) => `${campo}: ${mensagem}`)
                    .join('\n');

                Alert.alert('Erro', mensagem);
            } else {
                Alert.alert('Erro', 'Não foi possível salvar o carro.');
            }
        }
    }

    return (
        <View>
            <Text>Marca</Text>
            <TextInput
                value={marca}
                onChangeText={setMarca}
            />

            <Text>Modelo</Text>
            <TextInput
                value={modelo}
                onChangeText={setModelo}
            />

            <Text>Ano</Text>
            <TextInput
                value={ano}
                onChangeText={setAno}
                keyboardType="numeric"
            />

            <Text>Placa</Text>
            <TextInput
                value={placa}
                onChangeText={setPlaca}
            />

            <Text>Cor (opcional)</Text>
            <TextInput
                value={cor}
                onChangeText={setCor}
            />

            <Text>Preço</Text>
            <TextInput
                value={preco}
                onChangeText={setPreco}
                keyboardType="decimal-pad"
            />

            <Button
                title="Salvar"
                onPress={salvarCarro}
            />
        </View>
    );
}