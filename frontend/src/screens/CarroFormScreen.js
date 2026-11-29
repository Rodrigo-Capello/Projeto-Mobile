import { useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, Alert, StyleSheet } from 'react-native';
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
        <ScrollView
            style={styles.container}
            keyboardShouldPersistTaps="handled"
            automaticallyAdjustKeyboardInsets={true}
        >
            <Text style={styles.label}>Marca</Text>
            <TextInput
                style={styles.input}
                value={marca}
                onChangeText={setMarca}
            />

            <Text style={styles.label}>Modelo</Text>
            <TextInput
                style={styles.input}
                value={modelo}
                onChangeText={setModelo}
            />

            <Text style={styles.label}>Ano</Text>
            <TextInput
                style={styles.input}
                value={ano}
                maxLength={4}
                onChangeText={setAno}
                keyboardType="number-pad"
            />

            <Text style={styles.label}>Placa</Text>
            <TextInput
                style={styles.input}
                value={placa}
                onChangeText={setPlaca}
            />

            <Text style={styles.label}>Cor (opcional)</Text>
            <TextInput
                style={styles.input}
                value={cor}
                onChangeText={setCor}
            />

            <Text style={styles.label}>Preço</Text>
            <TextInput
                style={styles.input}
                value={preco}
                onChangeText={setPreco}
                keyboardType="number-pad"
            />

            <TouchableOpacity
                style={styles.botao}
                onPress={salvarCarro}
            >
                <Text style={styles.textoBotao}>Salvar</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#121212',
        padding: 16
    },

    label: {
        color: '#F5F5F5',
        fontSize: 16,
        marginBottom: 6
    },

    input: {
        backgroundColor: '#1E1E1E',
        color: '#F5F5F5',
        borderWidth: 1,
        borderColor: '#444444',
        borderRadius: 5,
        padding: 12,
        fontSize: 16,
        marginBottom: 14
    },

    botao: {
        backgroundColor: '#3D566E',
        borderColor: '#627D94',
        borderWidth: 1,
        borderRadius: 5,
        padding: 12,
        marginTop: 6,
        marginBottom: 16
    },

    textoBotao: {
        color: '#F5F5F5',
        fontWeight: 'bold',
        textAlign: 'center'
    }
});