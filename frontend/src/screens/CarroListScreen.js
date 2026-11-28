import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { View, FlatList, Button, TextInput, Alert } from 'react-native';
import api from '../services/api';
import CarroItem from '../components/CarroItem';

export default function CarroListScreen({ navigation }) {
    const [carros, setCarros] = useState([]);
    const [modelo, setModelo] = useState('');

    async function carregarCarros() {
        try {
            const response = await api.get('/carros');
            setCarros(response.data);
        } catch (error) {
            Alert.alert('Erro', 'Não foi possível carregar os carros.');
        }
    }

    async function excluirCarro(id) {
        try {
            await api.delete(`/carros/${id}`);
            Alert.alert('Excluído', 'Carro excluído com sucesso');
            carregarCarros();
        } catch (error) {
            const erros = error.response?.data?.errors;

            if (erros?.general) {
                Alert.alert('Erro', erros.general);
            } else {
                Alert.alert('Erro', 'Não foi possível excluir o carro.');
            }
        }
    }

    async function pesquisarCarros(params) {
        try {
            const response = await api.get('/carros/pesquisar', {
                params: {modelo: modelo }
            });
            setCarros(response.data);
        } catch (error) {
            Alert.alert('Erro', 'Não foi possível pesquisar.');
        }
    }

    async function ordenarCarros(direcao) {
        try {
            const response = await api.get('/carros/ordenar', {
                params: { direcao: direcao }
            });
            setCarros(response.data);
        } catch (error) {
            Alert.alert('Erro', 'Não foi possível ordenar os carros.');
        }
    }

    function confirmarExclusao(id) {
        Alert.alert(
            'Confirmar exclusão',
            'Deseja realmente excluir este carro?',
            [
                {
                    text: 'Cancelar',
                    style: 'cancel'
                },
                {
                    text: 'Excluir',
                    onPress: () => excluirCarro(id),
                    style: 'destructive'
                }
            ]
        );
    }
    useFocusEffect(
        useCallback(() => {
            carregarCarros();
        }, [])
    );

    return (
        <View>
            <Button
                title="Cadastrar carro"
                onPress={() => navigation.navigate('CarroForm')}
            />

            <TextInput
                placeholder="Pesquisar por modelo"
                value={modelo}
                onChangeText={setModelo}
            />

            <Button
                title="Pesquisar"
                onPress={pesquisarCarros}
            />

            <Button
                title="Mostrar todos"
                onPress={() => {
                    setModelo('');
                    carregarCarros();
                }}
            />

            <Button
                title="Menor preço"
                onPress={() => ordenarCarros('asc')}
            />

            <Button
                title="Maior preço"
                onPress={() => ordenarCarros('desc')}
            />

            <FlatList
                data={carros}
                keyExtractor={item => item.id.toString()}
                renderItem={({ item }) => (
                    <CarroItem
                        carro={item}
                        onEditar={carro => navigation.navigate('CarroForm', { carro })}
                        onExcluir={confirmarExclusao}
                    />
                )}
            />
        </View>
    );
}