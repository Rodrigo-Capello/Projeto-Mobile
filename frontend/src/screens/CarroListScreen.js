import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { View, FlatList, Text, TouchableOpacity, TextInput, Alert, StyleSheet } from 'react-native';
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
        <View style={styles.container}>
            <TouchableOpacity
                style={[styles.botao, styles.botaoPrincipal]}
                onPress={() => navigation.navigate('CarroForm')}
            >
                <Text style={styles.textoBotao}>Cadastrar carro</Text>
            </TouchableOpacity>

            <TextInput
                style={styles.input}
                placeholder="Pesquisar por modelo"
                placeholderTextColor="#999999"
                value={modelo}
                onChangeText={setModelo}
            />

            <View style={styles.acoes}>
                <TouchableOpacity
                    style={[styles.botao, styles.botaoPrincipal, styles.botaoLinha]}
                    onPress={pesquisarCarros}
                >
                    <Text style={styles.textoBotao}>Pesquisar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.botao, styles.botaoSecundario, styles.botaoLinha]}
                    onPress={() => {
                        setModelo('');
                        carregarCarros();
                    }}
                >
                    <Text style={styles.textoBotao}>Mostrar todos</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.acoes}>
                <TouchableOpacity
                    style={[styles.botao, styles.botaoSecundario, styles.botaoLinha]}
                    onPress={() => ordenarCarros('asc')}
                >
                    <Text style={styles.textoBotao}>Menor preço</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.botao, styles.botaoSecundario, styles.botaoLinha]}
                    onPress={() => ordenarCarros('desc')}
                >
                    <Text style={styles.textoBotao}>Maior preço</Text>
                </TouchableOpacity>
            </View>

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


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#121212',
        padding: 12
    },

    input: {
        backgroundColor: '#1E1E1E',
        color: '#F5F5F5',
        borderWidth: 1,
        borderColor: '#444444',
        borderRadius: 5,
        padding: 12,
        fontSize: 16,
        marginVertical: 10
    },

    acoes: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10
    },

    botao: {
        padding: 12,
        borderRadius: 5,
        borderWidth: 1
    },

    botaoPrincipal: {
        backgroundColor: '#3D566E',
        borderColor: '#627D94'
    },

    botaoSecundario: {
        backgroundColor: '#333333',
        borderColor: '#555555'
    },

    textoBotao: {
        color: '#F5F5F5',
        fontWeight: 'bold',
        textAlign: 'center'
    },

    botaoLinha: {
        flex: 1
    }
    
});