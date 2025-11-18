import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, Image } from 'react-native'; // <--- Importamos o Alert
import { SafeAreaView } from 'react-native-safe-area-context';
// Importando o 'auth' do nosso arquivo de configuração do Firebase
import { auth } from '../config/firebaseConfig';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import Logo from '../../assets/Logo.png';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

   const handleSignUp = () => {
    if (email === '' || password === '') {
      Alert.alert("Erro", "Por favor, preencha e-mail e senha.");
      return;
    }
    createUserWithEmailAndPassword(auth, email, password)
      .then(userCredentials => {
        const user = userCredentials.user;
        console.log('Usuário cadastrado com sucesso:', user.email);
        Alert.alert("Sucesso!", "Sua conta foi criada com sucesso.");
        navigation.navigate('Map');
      })
      .catch(error => {
        // Tratamento de erros
        let friendlyMessage = "Ocorreu um erro ao tentar cadastrar.";
        if (error.code === 'auth/email-already-in-use') {
          friendlyMessage = "Este e-mail já está em uso.";
        } else if (error.code === 'auth/invalid-email') {
          friendlyMessage = "O formato do e-mail é inválido.";
        } else if (error.code === 'auth/weak-password') {
          friendlyMessage = "A senha precisa ter no mínimo 6 caracteres.";
        }
        Alert.alert("Erro de Cadastro", friendlyMessage);
      });
  };
  const handleLogin = () => {
    if (email === '' || password === '') {
        Alert.alert("Erro", "Por favor, preencha e-mail e senha.");
        return;
      }
    signInWithEmailAndPassword(auth, email, password)
      .then(userCredentials => {
        const user = userCredentials.user;
        console.log('Usuário logado com sucesso:', user.email);
        navigation.navigate('Map');
      })
      .catch(error => {
        let friendlyMessage = "Ocorreu um erro ao tentar fazer login.";
        if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
            friendlyMessage = "E-mail ou senha incorretos.";
        }
        Alert.alert("Erro de Login", friendlyMessage);
      });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Bem-vindo!</Text>
        <Text style={styles.subtitle}>Faça login ou cadastre-se</Text>
        <Image source={Logo} style={styles.logo} />

        <TextInput
          style={styles.input}
          placeholder="Digite seu e-mail"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput
          style={styles.input}
          placeholder="Digite sua senha"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {/* Botão de Entrar (Login) */}
        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.buttonOutline]} onPress={handleSignUp}>
          <Text style={styles.buttonOutlineText}>Cadastrar</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 32,
  },
  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  logo: {
  width: 150, // Largura da imagem
  height: 150, // Altura da imagem (ajuste conforme a proporção da sua logo)
  resizeMode: 'contain', // Garante que a imagem se ajuste sem cortar
  marginBottom: 30, // Espaçamento abaixo da logo
  },
  button: {
    width: '100%',
    height: 50,
    backgroundColor: '#3498db',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  // Estilo para o botão secundário (Cadastro)
  buttonOutline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#3498db',
  },
  // Estilo para o texto do botão secundário
  buttonOutlineText: {
    color: '#3498db',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default LoginScreen;