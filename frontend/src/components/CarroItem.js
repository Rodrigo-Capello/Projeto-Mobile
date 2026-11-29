import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function CarroItem({ carro, onEditar, onExcluir }) {
    return (
        <View style={styles.card}>
            <View style={styles.informacoes}>
                <View style={styles.principal}>
                    <Text style={styles.titulo}>
                        {carro.marca} {carro.modelo}
                    </Text>
                    <Text style={styles.preco}>R$ {carro.preco.toFixed(2).replace('.', ',')}</Text>
                </View>

                <View style={styles.detalhes}>
                    <Text style={styles.texto}>Ano: {carro.ano}</Text>
                    <Text style={styles.texto}>Placa: {carro.placa}</Text>
                    <Text style={styles.texto}>Cor: {carro.cor}</Text>
                </View>
            </View>
            <View style={styles.acoes}>
                <TouchableOpacity
                    style={[styles.botao, styles.editar]}
                    onPress={() => onEditar(carro)}
                >
                    <Text style={styles.textoBotao}>Editar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.botao, styles.excluir]}
                    onPress={() => onExcluir(carro.id)}
                >
                    <Text style={styles.textoBotao}>Excluir</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}


const styles = StyleSheet.create({
    card: {
        backgroundColor: '#1E1E1E',
        borderWidth: 1,
        borderColor: '#333333',
        borderRadius: 10,
        padding: 16,
        marginBottom: 12
    },

    titulo: {
        color: '#F5F5F5',
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 8
    },

    texto: {
        color: '#BBBBBB',
        fontSize: 14,
        marginBottom: 4
    },
    
    preco: {
        color: '#F5F5F5',
        fontSize: 22,
        fontWeight: 'bold',
    },

    acoes: {
        flexDirection: 'row',
        gap: 10
    },

    botao: {
        flex: 1,
        padding: 12,
        borderRadius: 5,
        borderWidth: 1
    },

    editar: {
        backgroundColor: '#3D566E',
        borderColor: '#627D94'
    },

    excluir: {
        backgroundColor: '#703D42',
        borderColor: '#986269'
    },

    textoBotao: {
        color: '#F5F5F5',
        fontWeight: 'bold',
        textAlign: 'center'
    },

    informacoes: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        gap: 10
    },

    principal: {
        flex: 3
    },

    detalhes: {
        flex: 2
    }
});