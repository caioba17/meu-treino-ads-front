import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/Ionicons'; // Importando a biblioteca de ícones

const Perfil = ({ navigation }) => {
  const [perfil, setPerfil] = useState(null);

  useEffect(() => {
    const obterPerfil = async () => {
      const token = await AsyncStorage.getItem('token');
      console.log('Token obtido:', token);
      if (token) {
        try {
          const response = await fetch('https://ads-backend-zd3d.onrender.com/perfil', {
            method: 'GET',
            headers: {
              'Authorization': `Bearer ${token}`,
            },
          });

          const data = await response.json();
          console.log('Resposta da API:', data);
          setPerfil(data);
        } catch (error) {
          console.error('Erro ao obter perfil:', error);
        }
      }
    };

    obterPerfil();
  }, []);

  if (!perfil) {
    return (
      <View style={styles.container}>
        <Text style={styles.carregandoTexto}>Carregando...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollViewContent}>
      <View style={styles.card}>
        <Text style={styles.title}>{perfil.nome}</Text>

        <View style={styles.infoSection}>
          <Icon name="mail-outline" style={styles.icon} />
          <Text style={styles.subtitle}>Email: {perfil.email}</Text>
        </View>

        <View style={styles.infoSection}>
          <Icon name="man-outline" style={styles.icon} />
          <Text style={styles.subtitle}>Gênero: {perfil.genero}</Text>
        </View>

        <View style={styles.infoSection}>
          <Icon name="timer-outline" style={styles.icon} />
          <Text style={styles.subtitle}>Idade: {perfil.idade}</Text>
        </View>

        <View style={styles.infoSection}>
          <Icon name="fitness-outline" style={styles.icon} />
          <Text style={styles.subtitle}>Objetivo: {perfil.objetivo}</Text>
        </View>

        <View style={styles.infoSection}>
          <Icon name="body" style={styles.icon} />
          <Text style={styles.subtitle}>Tipo de Corpo: {perfil.tipo_corpo}</Text>
        </View>

        <View style={styles.infoSection}>
          <Icon name="people" style={styles.icon} />
          <Text style={styles.subtitle}>Meta de Corpo: {perfil.meta_corpo}</Text>
        </View>

        <View style={styles.infoSection}>
          <Icon name="flag-outline" style={styles.icon} />
          <Text style={styles.subtitle}>Motivações: {perfil.motivacoes}</Text>
        </View>

        <View style={styles.infoSection}>
          <Icon name="walk" style={styles.icon} />
          <Text style={styles.subtitle}>Áreas Alvo: {perfil.areas_alvo}</Text>
        </View>

        <View style={styles.infoSection}>
          <Icon name="barbell-outline" style={styles.icon} />
          <Text style={styles.subtitle}>Nível de Condicionamento: {perfil.nivel_condicionamento}</Text>
        </View>

        <View style={styles.infoSection}>
          <Icon name="location-outline" style={styles.icon} />
          <Text style={styles.subtitle}>Local de Treinamento: {perfil.local_treinamento}</Text>
        </View>

        <View style={styles.infoSection}>
          <Icon name="ribbon-outline" style={styles.icon} />
          <Text style={styles.subtitle}>Altura: {perfil.altura} cm</Text>
        </View>

        <View style={styles.infoSection}>
          <Icon name="scale" style={styles.icon} />
          <Text style={styles.subtitle}>Peso: {perfil.peso} kg</Text>
        </View>

        <View style={styles.infoSection}>
          <Icon name="scale" style={styles.icon} />
          <Text style={styles.subtitle}>Meta de Peso: {perfil.meta_peso} kg</Text>
        </View>
      </View>

      {/* Ajustando a posição do botão para o final da tela */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Formulario')}
        >
          <Text style={styles.buttonText}>Preencher Formulário</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.button}
        >
          <Text style={styles.buttonText}>Cadastrar CREF</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ecf0f1',
    padding: 20,
  },
  scrollViewContent: {
    paddingBottom: 100, // Garante que o botão não sobreponha o conteúdo
  },
  carregandoTexto: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 20,
    color: '#7f8c8d',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 25,
    marginBottom: 20,
    shadowColor: '#2c3e50',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 5,
    borderLeftWidth: 8,
    borderLeftColor: '#3498db',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#34495e',
    marginBottom: 12,
    textTransform: 'uppercase',
  },
  subtitle: {
    fontSize: 18,
    color: '#2c3e50',
    marginBottom: 8,
    fontWeight: '300',
    marginLeft: 8,
  },
  icon: {
    width: 24,
    height: 24,
    marginRight: 10,
    tintColor: '#3498db',
  },
  infoSection: {
    flexDirection: 'row',
    marginBottom: 10,
    alignItems: 'center',
  },
  buttonContainer: {
    alignItems: 'center',
    marginTop: 20,
    paddingHorizontal: 20,
  },
  button: {
    backgroundColor: '#3498db',
    borderRadius: 25,
    paddingVertical: 15,
    paddingHorizontal: 50,
    shadowColor: '#2c3e50',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default Perfil;
