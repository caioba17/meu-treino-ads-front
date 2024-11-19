import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const FormularioPerfil = ({ navigation }) => {
  const [formData, setFormData] = useState({
    genero: '',
    idade: '',
    objetivo: '',
    tipo_corpo: '',
    meta_corpo: '',
    motivacoes: '',
    areas_alvo: '',
    nivel_condicionamento: '',
    local_treinamento: '',
    altura: '',
    peso: '',
    meta_peso: '',
  });

  const handleChange = (field, value) => {
    setFormData(prevState => ({
      ...prevState,
      [field]: value,
    }));
  };

  const handleSubmit = async () => {
    const token = await AsyncStorage.getItem('token');
    if (token) {
      try {
        const response = await fetch('https://ads-backend-zd3d.onrender.com/atualizar-perfil', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        });

        const data = await response.json();
        if (response.status === 200) {
          alert('Perfil atualizado com sucesso!');
          navigation.goBack(); // Volta para a tela anterior
        } else {
          alert(data.error || 'Erro ao atualizar perfil');
        }
      } catch (error) {
        console.error('Erro ao atualizar perfil:', error);
      }
    }
  };

  return (
    <View style={styles.container}>
      <Text>Preencha os dados do seu perfil:</Text>

      <TextInput
        style={styles.input}
        placeholder="Gênero"
        value={formData.genero}
        onChangeText={(value) => handleChange('genero', value)}
      />
      <TextInput
        style={styles.input}
        placeholder="Idade"
        value={formData.idade}
        onChangeText={(value) => handleChange('idade', value)}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        placeholder="Objetivo"
        value={formData.objetivo}
        onChangeText={(value) => handleChange('objetivo', value)}
      />
      <TextInput
        style={styles.input}
        placeholder="Tipo de corpo"
        value={formData.tipo_corpo}
        onChangeText={(value) => handleChange('tipo_corpo', value)}
      />
      <TextInput
        style={styles.input}
        placeholder="Meta de corpo"
        value={formData.meta_corpo}
        onChangeText={(value) => handleChange('meta_corpo', value)}
      />
      <TextInput
        style={styles.input}
        placeholder="Motivações"
        value={formData.motivacoes}
        onChangeText={(value) => handleChange('motivacoes', value)}
      />
      <TextInput
        style={styles.input}
        placeholder="Áreas alvo"
        value={formData.areas_alvo}
        onChangeText={(value) => handleChange('areas_alvo', value)}
      />
      <TextInput
        style={styles.input}
        placeholder="Nível de condicionamento"
        value={formData.nivel_condicionamento}
        onChangeText={(value) => handleChange('nivel_condicionamento', value)}
      />
      <TextInput
        style={styles.input}
        placeholder="Local de treinamento"
        value={formData.local_treinamento}
        onChangeText={(value) => handleChange('local_treinamento', value)}
      />
      <TextInput
        style={styles.input}
        placeholder="Altura"
        value={formData.altura}
        onChangeText={(value) => handleChange('altura', value)}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        placeholder="Peso"
        value={formData.peso}
        onChangeText={(value) => handleChange('peso', value)}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        placeholder="Meta de peso"
        value={formData.meta_peso}
        onChangeText={(value) => handleChange('meta_peso', value)}
        keyboardType="numeric"
      />

      <Button title="Salvar" onPress={handleSubmit} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 15,
    paddingLeft: 10,
  },
});

export default FormularioPerfil;
