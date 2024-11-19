import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import api from '../services/api'; // Supondo que você tenha configurado a API corretamente
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/Ionicons'; // Importando a biblioteca de ícones

const DetalhesTreinoScreen = ({ route, navigation }) => {
  const { treinoId } = route.params; // Pegando o ID do treino passado na navegação
  const [treino, setTreino] = useState(null);

  // Função para buscar os detalhes do treino
  const buscarDetalhesTreino = async () => {
    try {
      const response = await api.get(`/treinos/${treinoId}`);
      setTreino(response.data);
    } catch (error) {
      console.error('Erro ao buscar detalhes do treino:', error);
    }
  };

  useEffect(() => {
    buscarDetalhesTreino();
  }, [treinoId]);

  const handleFavoritar = async () => {
    try {
      const token = await AsyncStorage.getItem('token');  // Obtém o token JWT do usuário autenticado
      const response = await fetch('https://ads-backend-zd3d.onrender.com//treinos/favoritar', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,  // Envia o token JWT para autenticação
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          treino_id: treinoId,    // ID do treino a ser favoritado
        }),
      });

      const data = await response.json();

      if (response.status === 200) {
        alert('Treino favoritado com sucesso!');
      } else {
        alert(data.error || 'Erro ao favoritar treino');
      }
    } catch (error) {
      console.error('Erro ao favoritar treino:', error);
    }
  };

  const validarUsuario = async () => {
    try {
      const token = await AsyncStorage.getItem('token')
      const response = await api.post(`/validar/${treinoId}`, {}, {
        headers: {
          Authorization: `Bearer ${token}`,
        }
      });

      if (response.status === 200) {
        Alert.alert('Sucesso', response.data.mensagem)
        navigation.navigate('Editar', { treinoId })
      }
    } catch (error) {
      Alert.alert('Acesso negado!', error.response.data.error)
    }
  }

  if (!treino) {
    return <Text>Carregando...</Text>;
  }


  return (
    <ScrollView style={[styles.container]}>
      <Text style={styles.treinoNome}>{treino.nome}</Text>
      <Text style={styles.intensidade}>Intensidade: {treino.intensidade}</Text>
      <Text style={styles.descricao}>Descrição: {treino.descricao}</Text>
      <Text style={styles.dataCriacao}>Data de Criação: {treino.dataCriacao}</Text>

      <Text style={styles.exerciciosTitulo}>Exercícios:</Text>
      {treino.exercicios.map((exercicio, index) => (
        <View key={index} style={styles.exercicioContainer}>
          <Text style={styles.exercicioNome}>{exercicio.nome}</Text>
        </View>
      ))}

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.favoritarButton} onPress={handleFavoritar}>
          <Text style={styles.buttonText}>Favoritar Treino</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.iniciarButton} onPress={() => navigation.navigate('Treino', { treino })}>
          <Text style={styles.buttonText}>Iniciar Treino</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.editButton} onPress={validarUsuario}>
          <Text style={styles.buttonText}>Editar Treino</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.reloadButton} onPress={buscarDetalhesTreino}>
          <Text style={styles.buttonText}><Icon name="reload-outline" size={20} color="#fff"></Icon></Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f9ff', // Fundo claro e moderno
    padding: 20,
  },
  buttonContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30, // Adicione um espaçamento no final
  },
  treinoNome: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
  },
  intensidade: {
    fontSize: 18,
    color: '#555',
    marginBottom: 10,
    backgroundColor: '#e3f2fd',
    borderRadius: 8,
    padding: 10,
    textAlign: 'center',
  },
  descricao: {
    fontSize: 16,
    color: '#666',
    lineHeight: 22,
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  dataCriacao: {
    fontSize: 14,
    color: '#999',
    marginBottom: 15,
    textAlign: 'right',
    fontStyle: 'italic',
  },
  exerciciosTitulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007BFF',
    marginBottom: 10,
    borderBottomWidth: 2,
    borderBottomColor: '#007BFF',
    paddingBottom: 5,
  },
  exercicioContainer: {
    backgroundColor: '#f1f9ff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    borderLeftWidth: 5,
    borderLeftColor: '#007BFF',
  },
  exercicioNome: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  favoritarButton: {
    backgroundColor: '#007BFF',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 30,
    marginBottom: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  iniciarButton: {
    backgroundColor: '#007BFF',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  editButton: {
    display: 'flex',
    flexDirection: 'row', // Alinha o texto e o ícone na horizontal
    alignItems: 'center', // Alinha verticalmente os itens
    backgroundColor: '#007BFF',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
    marginTop: 12,
  },
  reloadButton: {
    display: 'flex',
    flexDirection: 'row',
    backgroundColor: '#007BFF', 
    borderRadius: 50,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
    marginTop: 12,
  },
});

export default DetalhesTreinoScreen;
