import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Dimensions, ScrollView } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import api from '../services/api'; // Supondo que você tenha configurado seu serviço de API
import AsyncStorage from '@react-native-async-storage/async-storage'; // Para obter o token armazenado

const GraficoScreen = () => {
  const [dadosGrafico, setDadosGrafico] = useState([]);
  const [loading, setLoading] = useState(true);  // Para indicar quando os dados estão carregando

  // Função para buscar dados da API Python
  const buscarDadosGrafico = async () => {
    try {
      // Obter o token JWT armazenado no AsyncStorage
      const token = await AsyncStorage.getItem('token');
      
      if (!token) {
        console.error('Token JWT não encontrado');
        setLoading(false);
        return;
      }

      // Configurar o cabeçalho Authorization com o token JWT
      const response = await api.get('/treinos/frequencia', {
        headers: {
          Authorization: `Bearer ${token}`,
        }
      });

      // Transformar os dados no formato esperado pelo gráfico
      const dadosTransformados = response.data.map(item => ({
        label: item.label,
        valor: item.valor,
      }));

      setDadosGrafico(dadosTransformados);
      setLoading(false); // Atualiza para falso quando os dados estiverem carregados
    } catch (error) {
      console.error('Erro ao buscar dados do gráfico:', error);
      setLoading(false); // Mesmo em caso de erro, queremos parar o loading
    }
  };

  useEffect(() => {
    buscarDadosGrafico();
  }, []); // Chama a função apenas uma vez quando o componente for montado

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Carregando dados...</Text>
      </View>
    );
  }

  if (dadosGrafico.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.emptyText}>Nenhum dado disponível para o gráfico.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Gráfico de Frequência</Text>
      
      {/* Exibindo o gráfico */}
      <LineChart
        data={{
          labels: dadosGrafico.map(item => item.label),
          datasets: [{
            data: dadosGrafico.map(item => item.valor),
          }],
        }}
        width={Dimensions.get('window').width - 40} // Ajuste o tamanho do gráfico
        height={250}
        chartConfig={{
          backgroundColor: '#ffffff',
          backgroundGradientFrom: '#e0e0e0', // Cor suave de fundo
          backgroundGradientTo: '#f5f5f5', // Outro tom suave
          decimalPlaces: 0, // Mudança para exibir valores inteiros
          color: (opacity = 1) => `rgba(52, 152, 219, ${opacity})`, // Azul suave
          labelColor: (opacity = 1) => `rgba(33, 33, 33, ${opacity})`, // Cor escura para os rótulos
          style: {
            borderRadius: 16,
            borderWidth: 2,
            borderColor: '#ddd', // Cor mais suave para bordas
            paddingRight: 16,
          },
          propsForDots: {
            r: '6',
            strokeWidth: '2',
            stroke: '#2980b9', // Azul mais forte para os pontos
          }
        }}
        bezier
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 40,
    backgroundColor: '#f1f1f1', // Cor de fundo suave
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#333', // Texto escuro para boa legibilidade
    marginBottom: 20,
    textAlign: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#007BFF',
    fontWeight: 'bold',
  },
  emptyText: {
    fontSize: 18,
    color: '#BDBDBD',
    fontWeight: 'bold',
  },
});

export default GraficoScreen;
