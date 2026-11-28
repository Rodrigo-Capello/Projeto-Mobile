import { View, Text, Button } from 'react-native';

export default function CarroItem({ carro, onEditar, onExcluir }) {
    return (
        <View>
            <Text>{carro.marca} {carro.modelo}</Text>
            <Text>Ano: {carro.ano}</Text>
            <Text>Placa: {carro.placa}</Text>
            <Text>Cor: {carro.cor}</Text>
            <Text>Preço: R$ {carro.preco}</Text>

            <Button
                title="Editar"
                onPress={() => onEditar(carro)}
            />
            <Button
                title="Excluir"
                onPress={() => onExcluir(carro.id)}
            />
        </View>
    );
}