import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import api from '../services/api'; // Supondo que você tenha configurado a API corretamente

const HomeScreen = ({ navigation }) => {
  const [treinos, setTreinos] = useState([]); // Todos os treinos
  const [pesquisa, setPesquisa] = useState(''); // Texto da pesquisa
  const [resultadosPesquisa, setResultadosPesquisa] = useState([]); // Resultados da pesquisa

  // Função para buscar todos os treinos
  const buscarTreinos = async () => {
    try {
      const response = await api.get('/treinos');
      setTreinos(response.data);
    } catch (error) {
      console.error('Erro ao buscar treinos:', error);
    }
  };

  // Função para buscar treinos com base na pesquisa
  const buscarTreinosPesquisa = async (query) => {
    try {
      const response = await api.get(`/treinos/pesquisa?query=${query}`);
      setResultadosPesquisa(response.data);
    } catch (error) {
      console.error('Erro ao buscar treinos:', error);
    }
  };

  // Função que será chamada sempre que o texto da pesquisa mudar
  const handlePesquisaChange = (text) => {
    setPesquisa(text);
    buscarTreinosPesquisa(text);
  };

  // Carregar os 4 treinos principais ao iniciar a tela
  useEffect(() => {
    buscarTreinos();
  }, []);

  // Função para renderizar os treinos (usada para os 4 principais ou os resultados de pesquisa)
  const renderTreino = ({ item }) => (
    <TouchableOpacity
      style={styles.treinoCard}
      onPress={() => navigation.navigate('Detalhes do Treino', { treinoId: item.id })} // Navega para a tela de detalhes do treino
    >
      <Text style={styles.treinoNome}>{item.nome}</Text>
      <Text style={styles.treinoDescricao}>{item.descricao}</Text>
      <Text style={styles.treinoIntensidade}>{item.intensidade}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Pesquisar treino"
        value={pesquisa}
        onChangeText={handlePesquisaChange} // Atualiza a pesquisa
      />

      {/* Exibe os treinos pesquisados ou os 4 principais treinos */}
      <FlatList
        data={pesquisa ? resultadosPesquisa : treinos.slice(0, 4)} // Se há pesquisa, exibe resultados; caso contrário, exibe os 4 primeiros
        renderItem={renderTreino}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2} // Coloca 2 treinos por linha
      />

      <TouchableOpacity
        style={styles.criarTreinoButton}
        onPress={() => navigation.navigate('Criar Treino')} // Navega para a tela de Criar Treino
      >
        <Text style={styles.buttonText}>Criar Meu Treino</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.perfilButton}
        onPress={() => navigation.navigate('Perfil')} // Navega para a tela de Perfil
      >
        <Text style={styles.buttonText}>Ver Perfil</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.perfilButton}
        onPress={() => navigation.navigate('Treinos Favoritados')} // Navega para a tela de Perfil
      >
        <Text style={styles.buttonText}>Meus Treinos</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.perfilButton}
        onPress={() => navigation.navigate('Historico')} // Navega para a tela de Perfil
      >
        <Text style={styles.buttonText}>Hitórico dos Treinos</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.perfilButton}
        onPress={() => navigation.navigate('Grafico')} // Navega para a tela de Perfil
      >
        <Text style={styles.buttonText}>Gráfico</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f0f0f0',
  },
  searchInput: {
    height: 50,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 25,
    marginBottom: 20,
    paddingLeft: 20,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  treinoCard: {
    flex: 1,
    margin: 10,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  treinoNome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  treinoDescricao: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 5,
  },
  treinoIntensidade: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#007BFF',
  },
  criarTreinoButton: {
    marginTop: 30,
    padding: 15,
    backgroundColor: '#007BFF',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  perfilButton: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#007BFF',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#007BFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default HomeScreen;
