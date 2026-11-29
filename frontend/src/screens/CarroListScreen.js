import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { View, FlatList, Text, TouchableOpacity, TextInput, Alert, StyleSheet } from 'react-native';
import api from '../services/api';
import CarroItem from '../components/CarroItem';

export default function CarroListScreen({ navigation, route }) {
    const [carros, setCarros] = useState([]);
    const [filtros, setFiltros] = useState({});
    const [direcao, setDirecao] = useState(null);

    async function carregarCarros(filtrosAtuais = filtros, direcaoAtual = direcao) {
        try {
            const response = await api.get('/carros/pesquisa-avancada', {
                params: {
                    ...filtrosAtuais,
                    direcao: direcaoAtual
                }
            });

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

    function ordenarCarros(novaDirecao) {
        setDirecao(novaDirecao);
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

    function mostrarTodos() {
        navigation.setParams({ filtros: undefined });
        setFiltros({});
        setDirecao(null);
    }

    useFocusEffect(
        useCallback(() => {
            const novosFiltros = route.params?.filtros ?? filtros;

            setFiltros(novosFiltros);
            carregarCarros(novosFiltros, direcao);
        }, [route.params?.filtros, filtros, direcao])
    );

    return (
        <View style={styles.container}>
            <View style={styles.acoes}>
                <TouchableOpacity
                    style={[styles.botao, styles.botaoSecundario, styles.botaoPesquisa]}
                    onPress={() => navigation.navigate('CarroSearch')}
                >
                    <Text style={styles.textoBotao}>Pesquisar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.botao, styles.botaoSecundario, styles.botaoMostrarTodos]}
                    onPress={mostrarTodos}
                >
                    <Text style={styles.textoBotao}>Mostrar todos</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.ordenacao}>
                <Text style={styles.textoOrdenacao}>Ordenar:</Text>

                <TouchableOpacity
                    style={[styles.botaoOrdenacao, styles.botaoLinha]}
                    onPress={() => ordenarCarros('asc')}
                >
                    <Text style={styles.textoBotao}>Menor preço</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.botaoOrdenacao, styles.botaoLinha]}
                    onPress={() => ordenarCarros('desc')}
                >
                    <Text style={styles.textoBotao}>Maior preço</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={carros}
                keyExtractor={item => item.id.toString()}
                contentContainerStyle={styles.conteudoLista}
                renderItem={({ item }) => (
                    <CarroItem
                        carro={item}
                        onEditar={carro => navigation.navigate('CarroForm', { carro })}
                        onExcluir={confirmarExclusao}
                    />
                )}
            />

            <TouchableOpacity
                style={styles.botaoFlutuante}
                onPress={() => navigation.navigate('CarroForm')}
            >
                <Text style={styles.textoFlutuante}>+</Text>
            </TouchableOpacity>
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
    },

    botaoPesquisa: {
        flex: 3
    },

    botaoMostrarTodos: {
        flex: 2
    },

    ordenacao: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginBottom: 12
    },

    textoOrdenacao: {
        color: '#BBBBBB',
        fontSize: 14
    },

    botaoOrdenacao: {
        padding: 8,
        borderWidth: 1,
        borderColor: '#444444',
        borderRadius: 5
    },
    
    botaoFlutuante: {
        position: 'absolute',
        bottom: 40,
        right: 24,
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#3D566E',
        borderWidth: 1,
        borderColor: '#627D94',
        alignItems: 'center',
        justifyContent: 'center'
    },

    textoFlutuante: {
        color: '#F5F5F5',
        fontSize: 32
    },

    conteudoLista: {
        paddingBottom: 90
    },
    
});