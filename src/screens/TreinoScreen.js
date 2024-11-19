import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, Image } from 'react-native';
import api from '../services/api'; // Supondo que você tenha configurado a API corretamente
import AsyncStorage from '@react-native-async-storage/async-storage';

const TreinoScreen = ({ route, navigation }) => {
  const { treino } = route.params || {};

  if (!treino) {
    return <Text style={styles.errorMessage}>Dados do treino não encontrados.</Text>;
  }

  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [exerciseTime, setExerciseTime] = useState(600); // 10 minutos em segundos (600s)
  const [totalTime, setTotalTime] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const currentExercise = treino.exercicios[currentExerciseIndex];

  const toggleTimer = () => {
    setIsTimerRunning(!isTimerRunning);
    setIsPaused(false);
  };

  const nextExercise = () => {
    if (currentExerciseIndex < treino.exercicios.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1);
      setExerciseTime(600);
    }
  };

  const prevExercise = () => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex(currentExerciseIndex - 1);
      setExerciseTime(600);
    }
  };

  const finalizarTreino = async () => {
    try {
      const token = await AsyncStorage.getItem('token'); // Obtém o token JWT
      const response = await fetch('https://ads-backend-zd3d.onrender.com/treinos/finalizar', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          treino_id: treino.id,
          total_time: totalTime
        }),
      });

      const data = await response.json();
      if (response.ok) {
        alert(data.mensagem); // Exibe mensagem de sucesso
        navigation.goBack(); // Volta para a tela anterior
      } else {
        alert(data.error); // Exibe mensagem de erro, caso tenha
      }
    } catch (error) {
      console.error('Erro ao finalizar treino:', error);
      alert('Erro ao finalizar treino. Tente novamente.');
    }
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
  };

  useEffect(() => {
    let timer;
    if (isTimerRunning && exerciseTime > 0 && !isPaused) {
      timer = setInterval(() => {
        setExerciseTime((prevTime) => {
          if (prevTime > 0) {
            setTotalTime((prevTotalTime) => prevTotalTime + 1);
            return prevTime - 1;
          } else {
            clearInterval(timer);
            return prevTime;
          }
        });
      }, 1000);
    }
  
    return () => clearInterval(timer);
  }, [isTimerRunning, isPaused]);

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <View style={styles.container}>
          <Text style={styles.title}>{currentExercise ? currentExercise.nome : 'Carregando...'}</Text>
          <Text style={styles.categoryText}>Categoria: {currentExercise ? currentExercise.categoria : 'Carregando...'}</Text>
          
          {/* Exibe o GIF do exercício se houver um link de descrição */}
          {currentExercise && currentExercise.descricao ? (
            <Image source={{ uri: currentExercise.descricao }} style={styles.exerciseImage} />
          ) : (
            <Text style={styles.descriptionText}>Descrição: {currentExercise ? currentExercise.descricao : 'Carregando...'}</Text>
          )}
          <Text style={styles.detailsText}>Séries: {currentExercise.series}</Text>
          <Text style={styles.detailsText}>Repetições: {currentExercise.repeticoes}</Text>
          <Text style={styles.detailsText}>Equipamento: {currentExercise ? currentExercise.equipamento : 'Carregando...'}</Text>
          <Text style={styles.timeText}>Tempo do exercício: {formatTime(exerciseTime)}</Text>
          <Text style={styles.timeText}>Tempo total: {formatTime(totalTime)}</Text>
        </View>
      </ScrollView>

      <View style={styles.buttonContainer}>
        <View style={styles.buttonWrapper}>
          <Button title={isTimerRunning ? "Pausar Treino" : "Iniciar Treino"} onPress={toggleTimer} color="#007BFF" />
        </View>
        <View style={styles.buttonWrapper}>
          <Button title="Próximo Exercício" onPress={nextExercise} disabled={currentExerciseIndex >= treino.exercicios.length - 1} color="#007BFF" />
        </View>
        <View style={styles.buttonWrapper}>
          <Button title="Exercício Anterior" onPress={prevExercise} disabled={currentExerciseIndex <= 0} color="#007BFF" />
        </View>
        {currentExerciseIndex === treino.exercicios.length - 1 && (
          <View style={styles.buttonWrapper}>
            <Button title="Finalizar" onPress={finalizarTreino} color="#DC3545" />
          </View>
        )}
      </View>
    </KeyboardAvoidingView>
  );
};


const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f9f9f9',
    borderRadius: 15,
    margin: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  scrollViewContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 30,
    fontWeight: '600',
    marginBottom: 15,
    color: '#333',
  },
  categoryText: {
    fontSize: 18,
    color: '#888',
    marginBottom: 10,
  },
  descriptionText: {
    fontSize: 16,
    color: '#444',
    marginBottom: 15,
  },
  detailsText: {
    fontSize: 16,
    color: '#555',
    marginBottom: 5,
  },
  timeText: {
    fontSize: 18,
    marginVertical: 10,
    color: '#444',
    fontWeight: '500',
  },
  exerciseImage: {
    width: 250,
    height: 250,
    marginVertical: 15,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ddd',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    marginHorizontal: 20,
    marginBottom: 30,
  },
  buttonWrapper: {
    flex: 1,
    margin: 5,
    borderRadius: 10,
    overflow: 'hidden',
  },
  errorMessage: {
    color: 'red',
    textAlign: 'center',
    fontSize: 18,
    marginTop: 20,
  }
});

export default TreinoScreen;
