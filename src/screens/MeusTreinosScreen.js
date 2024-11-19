import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

const MeusTreinosScreen = () => {
  const [favoritos, setFavoritos] = useState([]);
  const navigation = useNavigation();

  useEffect(() => {
    const fetchFavoritos = async () => {
      try {
        const token = await AsyncStorage.getItem('token');
        const response = await fetch('https://ads-backend-zd3d.onrender.com/treinos/favoritos', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });
        const data = await response.json();
        setFavoritos(data);
      } catch (error) {
        console.error('Erro ao buscar treinos favoritos:', error);
      }
    };
    fetchFavoritos();
  }, []);

  const handleDesfavoritar = async (treinoId) => {
    try {
      const token = await AsyncStorage.getItem('token');
      const response = await fetch('https://ads-backend-zd3d.onrender.com/treinos/desfavoritar', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ treino_id: treinoId }),
      });

      if (!response.ok) {
        const errorMessage = await response.text();
        throw new Error(errorMessage);
      }

      if (response.status === 200) {
        setFavoritos(favoritos.filter(treino => treino.id !== treinoId));
        Alert.alert('Sucesso', 'Treino desfavoritado com sucesso!');
      } else {
        Alert.alert('Erro', 'Erro ao desfavoritar treino');
      }
    } catch (error) {
      console.error('Erro ao desfavoritar treino:', error);
      Alert.alert('Erro', 'Erro ao desfavoritar treino: ' + error.message);
    }
  };

  const renderTreino = ({ item }) => (
    <TouchableOpacity
      style={styles.treinoCard}
      onPress={() => navigation.navigate('Detalhes do Treino', { treinoId: item.id })}
    >
      <View style={styles.cardContent}>
        <Text style={styles.treinoNome}>{item.nome}</Text>
        <Text style={styles.treinoDescricao}>{item.descricao}</Text>
      </View>
      <TouchableOpacity
        style={styles.desfavoritarButton}
        onPress={() => handleDesfavoritar(item.id)}
      >
        <Text style={styles.desfavoritarText}>Desfavoritar</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Meus Treinos Favoritos</Text>
      <FlatList
        data={favoritos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderTreino}
        ListEmptyComponent={<Text style={styles.emptyText}>Nenhum treino favoritado.</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 10,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  treinoCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardContent: {
    flex: 1,
  },
  treinoNome: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2c3e50',
  },
  treinoDescricao: {
    fontSize: 14,
    color: '#7f8c8d',
    marginTop: 5,
  },
  desfavoritarButton: {
    backgroundColor: '#e74c3c',
    padding: 8,
    borderRadius: 5,
  },
  desfavoritarText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  emptyText: {
    textAlign: 'center',
    color: '#95a5a6',
    marginTop: 20,
  },
});

export default MeusTreinosScreen;
