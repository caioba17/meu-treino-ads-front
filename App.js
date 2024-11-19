import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import Login from './src/screens/Login';  // Ajuste o caminho conforme necessário
import Register from './src/screens/Registrer'; // Ajuste o caminho conforme necessário
import Home from './src/screens/Home'; // Ajuste o caminho conforme necessário
import CriarTreinoScreen from './src/screens/CriarTreinoScreen';
import Perfil from './src/screens/Perfil';
import DetalhesTreino from './src/screens/DetalhesTreino'
import MeusTreinosScreen from './src/screens/MeusTreinosScreen';
import TreinoScreen from './src/screens/TreinoScreen';
import FormularioPerfil from './src/screens/FormularioPerfil';
import HistoricoTreino from './src/screens/HistoricoTreino'
import GraficoScreen from './src/screens/GraficoScreen';
import EditTreinoScreen from './src/screens/EditTreinoScreen'


const Stack = createStackNavigator();

const App = () => (
  <NavigationContainer>
    <Stack.Navigator initialRouteName="Login">
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Cadastro" component={Register} />
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="Criar Treino" component={CriarTreinoScreen} />
      <Stack.Screen name="Perfil" component={Perfil} />
      <Stack.Screen name="Detalhes do Treino" component={DetalhesTreino} />
      <Stack.Screen name="Treinos Favoritados" component={MeusTreinosScreen} />
      <Stack.Screen name="Treino" component={TreinoScreen} />
      <Stack.Screen name="Formulario" component={FormularioPerfil} />
      <Stack.Screen name="Historico" component={HistoricoTreino} />
      <Stack.Screen name="Grafico" component={GraficoScreen} />
      <Stack.Screen name="Editar" component={EditTreinoScreen}/>
    </Stack.Navigator>
  </NavigationContainer>
);

export default App;
