import { useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View, StyleSheet, Alert } from 'react-native';

export default function CarroSearchScreen({ navigation }) {
    const [marca, setMarca] = useState('');
    const [modelo, setModelo] = useState('');
    const [placa, setPlaca] = useState('');
    const [cor, setCor] = useState('');
    const [anoMin, setAnoMin] = useState('');
    const [anoMax, setAnoMax] = useState('');
    const [precoMin, setPrecoMin] = useState('');
    const [precoMax, setPrecoMax] = useState('');

    function pesquisarCarros() {

        if (anoMin !== '' && anoMax !== '' && Number(anoMin) > Number(anoMax)) {
            Alert.alert('Erro', 'Ano mínimo maior que o ano máximo.');
            return;
        }

        if (precoMin !== '' && precoMax !== '' && Number(precoMin) > Number(precoMax)) {
            Alert.alert('Erro', 'Preço mínimo maior que o preço máximo.');
            return;
        }

        const filtros = {};

        if (marca !== '') filtros.marca = marca;
        if (modelo !== '') filtros.modelo = modelo;
        if (placa !== '') filtros.placa = placa;
        if (cor !== '') filtros.cor = cor;
        if (anoMin !== '') filtros.anoMin = anoMin;
        if (anoMax !== '') filtros.anoMax = anoMax;
        if (precoMin !== '') filtros.precoMin = precoMin;
        if (precoMax !== '') filtros.precoMax = precoMax;

        navigation.popTo('CarroList', { filtros });
    }

    function limparFiltros() {
        setMarca('');
        setModelo('');
        setPlaca('');
        setCor('');
        setAnoMin('');
        setAnoMax('');
        setPrecoMin('');
        setPrecoMax('');
    }

    return (
        <ScrollView
            style={styles.container}
            keyboardShouldPersistTaps="handled"
            automaticallyAdjustKeyboardInsets={true}
        >
            <Text style={styles.label}>Marca</Text>
            <TextInput style={styles.input} value={marca} onChangeText={setMarca} />

            <Text style={styles.label}>Modelo</Text>
            <TextInput style={styles.input} value={modelo} onChangeText={setModelo} />

            <Text style={styles.label}>Placa</Text>
            <TextInput style={styles.input} value={placa} onChangeText={setPlaca} />

            <Text style={styles.label}>Cor</Text>
            <TextInput style={styles.input} value={cor} onChangeText={setCor} />

            <View style={styles.linha}>
                <View style={styles.coluna}>
                    <Text style={styles.label}>Ano mínimo</Text>
                    <TextInput style={styles.input} value={anoMin} onChangeText={setAnoMin} keyboardType="number-pad" maxLength={4}/>
                </View>

                <View style={styles.coluna}>
                    <Text style={styles.label}>Ano máximo</Text>
                    <TextInput style={styles.input} value={anoMax} onChangeText={setAnoMax} keyboardType="number-pad" maxLength={4}/>
                </View>
            </View>

            <View style={styles.linha}>
                <View style={styles.coluna}>
                    <Text style={styles.label}>Preço mínimo</Text>
                    <TextInput style={styles.input} value={precoMin} onChangeText={setPrecoMin} keyboardType="number-pad" />
                </View>

                <View style={styles.coluna}>
                    <Text style={styles.label}>Preço máximo</Text>
                    <TextInput style={styles.input} value={precoMax} onChangeText={setPrecoMax} keyboardType="number-pad" />
                </View>
            </View>

            <View style={styles.linha}>
                <TouchableOpacity style={[styles.botao, styles.botaoPrincipal]} onPress={pesquisarCarros}>
                    <Text style={styles.textoBotao}>Pesquisar</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.botao, styles.botaoSecundario]} onPress={limparFiltros}>
                    <Text style={styles.textoBotao}>Limpar filtros</Text>
                </TouchableOpacity>
            </View>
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

    linha: {
        flexDirection: 'row',
        gap: 10
    },

    coluna: {
        flex: 1
    },

    botao: {
        flex: 1,
        padding: 12,
        borderRadius: 5,
        borderWidth: 1,
        marginTop: 6,
        marginBottom: 16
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
    }
});