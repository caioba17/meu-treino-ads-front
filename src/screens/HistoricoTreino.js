import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import api from '../services/api'; // Supondo que você tenha configurado a API corretamente
import AsyncStorage from '@react-native-async-storage/async-storage'; // Para recuperar o token JWT

const HistoricoTreino = ({ navigation }) => {
  const [treinosFinalizados, setTreinosFinalizados] = useState([]);
  
  useEffect(() => {
    // Função para buscar os treinos finalizados
    const fetchTreinosFinalizados = async () => {
      try {
        // Recuperar o token JWT do AsyncStorage
        const token = await AsyncStorage.getItem('token');
        
        if (!token) {
          console.error("Token JWT não encontrado.");
          return;
        }

        // Adiciona o token no cabeçalho da requisição
        const response = await api.get('/treinos/finalizados', {
          headers: {
            Authorization: `Bearer ${token}` // Envia o token no cabeçalho
          }
        });
        
        setTreinosFinalizados(response.data);  // Atualiza o estado com os treinos recebidos
      } catch (error) {
        console.error("Erro ao buscar treinos finalizados:", error);
      }
    };

    fetchTreinosFinalizados();  // Chama a função ao carregar o componente
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Treinos Finalizados</Text>
      {treinosFinalizados.length > 0 ? (
        treinosFinalizados.map((treino) => (
          <TouchableOpacity
            style={styles.treinoCard}
            key={treino.id}
            onPress={() => navigation.navigate('Detalhes do Treino', { treinoId: treino.treino_id })} // Navegação
          >
            <Text style={styles.treinoNome}>{treino.nome}</Text>
            <Text style={styles.text}>Descrição: {treino.descricao}</Text>
            <Text style={styles.text}>Data de Finalização: {new Date(treino.data_finalizacao).toLocaleDateString()}</Text>
            <Text style={styles.text}>Tempo: {treino.total_time >= 60 ? `${Math.floor(treino.total_time / 60)} minuto(s) e ${treino.total_time % 60} segundo(s)` 
            : `${treino.total_time} segundo(s)`}</Text>
          </TouchableOpacity>
        ))
      ) : (
        <Text style={styles.noTreinos}>Não há treinos finalizados.</Text>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f0f0f0',
    minHeight: '100%',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
  },
  treinoCard: {
    marginBottom: 20,
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  treinoNome: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    color: '#555',
    marginBottom: 8,
  },
  noTreinos: {
    fontSize: 18,
    fontWeight: '500',
    color: '#777',
    textAlign: 'center',
    marginTop: 20,
  },
});

export default HistoricoTreino;
