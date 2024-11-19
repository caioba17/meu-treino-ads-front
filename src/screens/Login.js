import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage'; // Importando AsyncStorage
import api from '../services/api'; // Aqui você já está utilizando o Axios para interagir com a API

const Login = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [senha, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      // Enviar a requisição de login para a API
      const response = await api.post('/login', { email, senha });
      
      // Verificar se o token foi retornado
      if (response.data.token) {
        // Armazenar o token JWT no AsyncStorage
        await AsyncStorage.setItem('token', response.data.token);
  
        // Alertar o sucesso do login
        Alert.alert('Login bem-sucedido');
        
        // Navegar para a tela principal após o login
        navigation.navigate('Home');
      } else {
        // Se não houver token, exibir mensagem de erro
        Alert.alert('Erro no login', 'Token não recebido');
      }
    } catch (error) {
      Alert.alert('Erro!', error.response.data.mensagem)
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      
      <TextInput
        style={styles.input}
        placeholder="Senha"
        value={senha}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Cadastro')}>
        <Text style={styles.link}>Não tem uma conta? Cadastre-se</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
    backgroundColor: '#ecf0f1', // Cor de fundo suave
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#34495e',
    marginBottom: 40,
    textTransform: 'uppercase', // Título em maiúsculas
    textAlign: 'center',
  },
  input: {
    width: '100%',
    height: 50,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 8,
    paddingLeft: 15,
    marginBottom: 20,
    backgroundColor: '#fff',
    fontSize: 16,
    color: '#34495e',
  },
  button: {
    width: '100%',
    height: 50,
    backgroundColor: '#3498db',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginBottom: 20,
    elevation: 5, // Sombra para um efeito de profundidade
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  link: {
    color: '#3498db', // Cor mais viva para o link
    fontSize: 16,
    textDecorationLine: 'underline', // Sublinha o texto do link
    textAlign: 'center',
  },
});

export default Login;
