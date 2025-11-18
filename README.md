# 🛡️ Sistema de Alerta Comunitário - Fortaleza

<div align="center">
  <img src="./assets/Logo.png" alt="Logo do Projeto" width="150">
</div>

<br>

> 📍 Um aplicativo móvel para mapeamento colaborativo de áreas de risco e fomento à segurança pública em Fortaleza-CE.

## 📖 Sobre o Projeto

Este projeto foi desenvolvido como parte de uma **Atividade de Extensão Universitária**. O objetivo principal é empoderar a comunidade de Fortaleza através da tecnologia, permitindo que cidadãos relatem incidentes de segurança e visualizem áreas de risco em tempo real.

A solução utiliza a inteligência coletiva para criar **mapas de calor (heatmaps)** que ajudam a identificar zonas críticas, servindo como ferramenta complementar aos dados oficiais de segurança pública.

## 🚀 Funcionalidades

- **Autenticação Segura:** Cadastro e Login de usuários via E-mail/Senha.
- **Mapa Interativo:** Visualização da cidade utilizando Google Maps.
- **Geolocalização:** Identificação automática da posição do usuário.
- **Relato de Incidentes:** Formulário para envio de alertas (Tipo de ocorrência e Descrição).
- **Visualização de Dados:**
  - Marcadores de incidentes em tempo real.
  - **Heatmaps (Mapas de Calor)** indicando densidade de ocorrências (Verde -> Vermelho).
- **Banco de Dados em Tempo Real:** Sincronização instantânea de novos relatos entre todos os usuários conectados.

## 🛠️ Tecnologias Utilizadas

Este projeto foi construído utilizando as seguintes tecnologias:

- **Mobile:** [React Native](https://reactnative.dev/) com [Expo](https://expo.dev/)
- **Linguagem:** JavaScript (ES6+)
- **Navegação:** React Navigation (Stack)
- **Mapas:** react-native-maps & Google Maps API
- **Backend & Database:** Google Firebase (Authentication & Firestore)
- **Localização:** expo-location

## 📱 Screenshots

<div align="center">
  <img src="https://github.com/user-attachments/assets/35a56d69-7898-418f-b0b2-85c747367fa1" width="200" alt="Tela de Login">
  <img src="https://github.com/user-attachments/assets/56793065-c58d-4733-b084-83edddb88fdf" width="200" alt="Tela do Mapa">
  <img src="https://github.com/user-attachments/assets/bfe5756d-52e2-4a5a-87f9-eb90daf82355" width="200" alt="Heatmap">
</div>

## ⚙️ Como rodar o projeto localmente

Siga os passos abaixo para executar o aplicativo no seu ambiente de desenvolvimento.

### Pré-requisitos

- Node.js instalado.
- Conta no Google Cloud (para Google Maps API).
- Conta no Firebase (para Auth e Firestore).
- Aplicativo **Expo Go** instalado no celular (Android ou iOS).

### Instalação

1. **Clone o repositório**
   ```bash
   git clone [https://github.com/DawsonG5/sistema-alerta.git](https://github.com/DawsonG5/sistema-alerta.git)
   cd sistema-alerta
2. **Instale as dependências**
  npm install
3. **Configuração das Chaves de API**
  OBS: As chaves da API não foram incluidas, você precisará criar os proprios arquviso

4. **Firebase**

  Crie um arquivo em src/config/firebaseConfig.js com suas credenciais:

```bash
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "SUA_API_KEY",
  authDomain: "SEU_DOMINIO",
  projectId: "SEU_PROJECT_ID",
  storageBucket: "SEU_BUCKET",
  messagingSenderId: "SEU_SENDER_ID",
  appId: "SEU_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
```
5. **Google Maps**

  Adicione sua chave no arquivo app.json dentro de android.config.googleMaps.apiKey.

7. **Execute o Projeto**

  npx expo start -c

9.  **Teste**

  Escaneie o QR Code gerado no terminal com o app Expo Go.
