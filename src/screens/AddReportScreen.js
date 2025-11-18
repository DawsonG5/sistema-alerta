import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Location from 'expo-location'; // Para pegar a localização atual
import { db } from '../config/firebaseConfig';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'; // Funções do Firestore

const AddReportScreen = ({ navigation }) => {
  const [incidentType, setIncidentType] = useState('');
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false); // Para mostrar feedback de carregamento

  const handleSubmitReport = async () => {
    if (!incidentType.trim() || !description.trim()) {
      Alert.alert("Campos obrigatórios", "Por favor, preencha o tipo de incidente e a descrição.");
      return;
    }

    setIsLoading(true); // Inicia o carregamento

    try {
      // Obter a localização atual do usuário
      let currentLocation = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = currentLocation.coords;

      // Adicionar o documento ao Firestore
      await addDoc(collection(db, "reports"), {
        type: incidentType,
        description: description,
        location: {
          latitude: latitude,
          longitude: longitude,
        },
        createdAt: serverTimestamp(), // Pega a hora do servidor do Firebase
      });

      setIsLoading(false); // Finaliza o carregamento
      Alert.alert("Relato Enviado!", "Obrigado pela sua colaboração.");
      navigation.goBack(); // Volta para a tela do mapa

    } catch (error) {
      setIsLoading(false); // Finaliza o carregamento
      console.error("Erro ao salvar o relato: ", error);
      Alert.alert("Erro", "Não foi possível enviar seu relato. Tente novamente.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Adicionar Novo Alerta</Text>
        <Text style={styles.subtitle}>Descreva a ocorrência que você presenciou.</Text>

        <TextInput
          style={styles.input}
          placeholder="Tipo de Incidente (ex: Assalto, Furto)"
          value={incidentType}
          onChangeText={setIncidentType}
        />

        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Descrição do que aconteceu..."
          value={description}
          onChangeText={setDescription}
          multiline={true}
          numberOfLines={4}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleSubmitReport}
          disabled={isLoading} // Desabilita o botão durante o envio
        >
          <Text style={styles.buttonText}>
            {isLoading ? "Enviando..." : "Enviar Alerta"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

// Os estilos (styles) continuam os mesmos, não precisa mudar.
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    content: {
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        textAlign: 'center',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginBottom: 30,
    },
    input: {
        width: '100%',
        backgroundColor: '#fff',
        borderRadius: 8,
        paddingHorizontal: 16,
        fontSize: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#ddd',
        paddingVertical: 12,
    },
    textArea: {
        height: 120,
        textAlignVertical: 'top',
    },
    button: {
        width: '100%',
        height: 50,
        backgroundColor: '#e74c3c',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default AddReportScreen;