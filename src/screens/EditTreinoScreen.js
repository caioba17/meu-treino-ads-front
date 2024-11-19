import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  FlatList, 
  TouchableOpacity, 
  StyleSheet, 
  Alert, 
  Keyboard, 
} from 'react-native';
import api from '../services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Picker } from '@react-native-picker/picker';

const EditTreinoScreen = ({ route, navigation }) => {
  const { treinoId } = route.params;
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [intensidade, setIntensidade] = useState('');
  const [tipoSelecionado, setTipoSelecionado] = useState('');
  const [exerciciosDisponiveis, setExerciciosDisponiveis] = useState([]);
  const [exerciciosSelecionados, setExerciciosSelecionados] = useState([]);

  // Função para buscar treino específico
  const buscaTreino = async () => {
    try {
      const response = await api.get(`/treinos/${treinoId}`);
      const treino = response.data;
      setNome(treino.nome);
      setDescricao(treino.descricao);
      setIntensidade(treino.intensidade);
      setExerciciosSelecionados(treino.exercicios || []);
    } catch (error) {
      console.error('Erro ao buscar treino:', error);
    }
  };

  // Função para buscar exercícios por tipo
  const buscaExercicios = async (tipo) => {
    try {
      const response = await api.get('/exercicios', { params: { tipo } });
      setExerciciosDisponiveis(response.data);
    } catch (error) {
      console.error('Erro ao buscar exercícios:', error);
    }
  };

  // Chamada inicial
  useEffect(() => {
    buscaTreino();
  }, [treinoId]);

  // Chamada para buscar os exercícios quando o tipo mudar
  useEffect(() => {
    if (tipoSelecionado) {
      buscaExercicios(tipoSelecionado);
    }
  }, [tipoSelecionado]);

  // Função para atualizar o treino
  const handleUpdate = async () => {
    const exerciciosValidos = exerciciosSelecionados.filter(ex => ex.id);

    const treinoData = {
      nome,
      descricao,
      intensidade,
      exercicios: exerciciosValidos,
    };

    try {
      const token = await AsyncStorage.getItem('token');

      if (!token) {
        console.error('Token JWT não encontrado');
        return;
      }

      const response = await api.put(`/treinos/editar/${treinoId}`, treinoData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.status === 200) {
        Alert.alert('Sucesso', 'Treino atualizado com sucesso!');
        navigation.goBack();
      }
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível atualizar o treino.');
    }
  };

  const handleSelecionarExercicio = (id) => {
    setExerciciosSelecionados((prev) => {
      if (prev.some((ex) => ex.id === id)) {
        return prev.filter((ex) => ex.id !== id);
      } else {
        return [...prev, { id, series: '', repeticoes: '' }];
      }
    });
  };

  const handleInputChange = (id, field, value) => {
    setExerciciosSelecionados((prev) =>
      prev.map((ex) => (ex.id === id ? { ...ex, [field]: value } : ex))
    );
  };

  return (
      <View style={styles.container}>
        <Text style={styles.title}>Editar Treino</Text>
        <TextInput
          placeholder="Nome do Treino"
          value={nome}
          onChangeText={setNome}
          style={styles.input}
        />
        <TextInput
          placeholder="Descrição"
          value={descricao}
          onChangeText={setDescricao}
          style={styles.input}
        />
        <TextInput
          placeholder="Intensidade"
          value={intensidade}
          onChangeText={setIntensidade}
          style={styles.input}
        />
        <Text style={styles.subTitle}>Escolha o Tipo de Exercício</Text>
         <Picker
           selectedValue={tipoSelecionado}
           onValueChange={setTipoSelecionado}
           style={styles.picker}
        >
          <Picker.Item label="Selecione o Tipo de Exercício" value="" />
          <Picker.Item label="Peito" value="chest" />
          <Picker.Item label="Costas" value="back" />
          <Picker.Item label="Pernas Superiores" value="upper legs" />
          <Picker.Item label="Pernas Inferiores" value="lower legs" />
          <Picker.Item label="Braços" value="upper arms" />
          <Picker.Item label="Antebraço" value="lower arms" />
          <Picker.Item label="Ombros" value="shoulders" />
          <Picker.Item label="Cintura" value="waist" />
          <Picker.Item label="Pescoço" value="neck" />
          <Picker.Item label="Cardio" value="cardio" />
        </Picker>
        <FlatList
          data={exerciciosDisponiveis}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.exercicioItem}>
              <TouchableOpacity onPress={() => handleSelecionarExercicio(item.id)}>
                <Text style={styles.exercicioText}>{item.nome}</Text>
              </TouchableOpacity>
              {exerciciosSelecionados.some((ex) => ex.id === item.id) && (
                <View style={styles.inputContainer}>
                  <TextInput
                    placeholder="Séries"
                    style={styles.inputExercicio}
                    keyboardType="numeric"
                    onChangeText={(value) => handleInputChange(item.id, 'series', value)}
                  />
                  <TextInput
                    placeholder="Repetições"
                    style={styles.inputExercicio}
                    keyboardType="numeric"
                    onChangeText={(value) => handleInputChange(item.id, 'repeticoes', value)}
                  />
                </View>
              )}
            </View>
          )}
          contentContainerStyle={styles.listContainer}
          keyboardShouldPersistTaps="handled"
        />
        <TouchableOpacity style={styles.button} onPress={handleUpdate}>
          <Text style={styles.buttonText}>Salvar Alterações</Text>
        </TouchableOpacity>
      </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f0f0f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  input: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
    borderColor: '#ddd',
    borderWidth: 1,
    marginBottom: 10,
  },
  picker: {
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 15,
  },
  listContainer: {
    paddingBottom: 20,
  },
  exercicioItem: {
    backgroundColor: '#e0e0e0',
    padding: 10,
    marginVertical: 5,
    borderRadius: 8,
  },
  exercicioText: {
    fontSize: 16,
    fontWeight: '600',
  },
  inputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
  },
  inputExercicio: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 8,
    borderRadius: 6,
    borderColor: '#ccc',
    borderWidth: 1,
    marginRight: 5,
  },
  button: {
    backgroundColor: '#007BFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default EditTreinoScreen;
