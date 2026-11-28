import { useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity } from 'react-native';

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
            keyboardShouldPersistTaps="handled"
            automaticallyAdjustKeyboardInsets={true}
        >
            <Text>Marca</Text>
            <TextInput value={marca} onChangeText={setMarca} />

            <Text>Modelo</Text>
            <TextInput value={modelo} onChangeText={setModelo} />

            <Text>Placa</Text>
            <TextInput value={placa} onChangeText={setPlaca} />

            <Text>Cor</Text>
            <TextInput value={cor} onChangeText={setCor} />

            <Text>Ano mínimo</Text>
            <TextInput value={anoMin} onChangeText={setAnoMin} keyboardType="numeric" />

            <Text>Ano máximo</Text>
            <TextInput value={anoMax} onChangeText={setAnoMax} keyboardType="numeric" />

            <Text>Preço mínimo</Text>
            <TextInput value={precoMin} onChangeText={setPrecoMin} keyboardType="decimal-pad" />

            <Text>Preço máximo</Text>
            <TextInput value={precoMax} onChangeText={setPrecoMax} keyboardType="decimal-pad" />

            <TouchableOpacity onPress={pesquisarCarros}>
                <Text>Pesquisar</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={limparFiltros}>
                <Text>Limpar filtros</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}