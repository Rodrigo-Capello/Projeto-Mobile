import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CarroListScreen from './src/screens/CarroListScreen';
import CarroFormScreen from './src/screens/CarroFormScreen';

const Stack = createNativeStackNavigator();

export default function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerStyle: {
                        backgroundColor: '#1E1E1E'
                    },
                    headerTintColor: '#F5F5F5',
                    headerTitleStyle: {
                        fontWeight: 'bold'
                    }
                }}
            >
                <Stack.Screen
                    name="CarroList"
                    component={CarroListScreen}
                    options={{ title: 'Catálogo de Carros' }}
                />
                <Stack.Screen
                    name="CarroForm"
                    component={CarroFormScreen}
                    options={{ title: 'Formulário de Carro' }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}