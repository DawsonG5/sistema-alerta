import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Alert, TouchableOpacity } from 'react-native';
import MapView, { PROVIDER_GOOGLE, Marker, Callout, Heatmap } from 'react-native-maps';
import * as Location from 'expo-location';
import { db } from '../config/firebaseConfig';
import { collection, onSnapshot, query } from 'firebase/firestore';

const MapScreen = ({ navigation }) => {
  const [location, setLocation] = useState(null);
  const [reports, setReports] = useState([]);
  const [initialRegion, setInitialRegion] = useState({
    latitude: -3.731862,
    longitude: -38.526669,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });

  // Efeito para buscar a localização do usuário (continua o mesmo)
  useEffect(() => {
    const getLocation = async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permissão negada', 'Não é possível obter a localização sem sua permissão.');
        return;
      }
      try {
        let currentLocation = await Location.getCurrentPositionAsync({});
        const userLocation = {
          latitude: currentLocation.coords.latitude,
          longitude: currentLocation.coords.longitude,
        };
        setLocation(userLocation);
        setInitialRegion({
          ...userLocation,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        });
      } catch (error) {
        console.log("Erro ao obter localização", error);
      }
    };
    getLocation();
  }, []);

  // Efeito para buscar os relatos do Firestore (continua o mesmo)
  useEffect(() => {
    const q = query(collection(db, "reports"));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const reportsData = [];
      querySnapshot.forEach((doc) => {
        reportsData.push({ id: doc.id, ...doc.data() });
      });
      setReports(reportsData);
    });
    return () => unsubscribe();
  }, []);

  const handleAddReport = () => {
    navigation.navigate('AddReport');
  };
  // Preparar os dados para o Heatmap //
  const heatmapPoints = reports.map(report => report.location);

  return (
    <View style={styles.container}>
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        region={initialRegion}
        showsUserLocation={true}
      >
        {heatmapPoints.length > 0 && (
          <Heatmap
            points={heatmapPoints}
            radius={40}
            opacity={0.7}
            gradient={{
              colors: ["#2ECC71", "#F1C40F", "#E67E22", "#E74C3C"], // Verde -> Amarelo -> Laranja -> Vermelho
              startPoints: [0.01, 0.25, 0.5, 0.75], // Onde cada cor começa a predominar
              colorMapSize: 256
            }}
          />
        )}
      </MapView>

      <TouchableOpacity style={styles.fab} onPress={handleAddReport}>
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

// Os estilos (styles) continuam os mesmos, não precisa mudar nada neles.
const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { width: '100%', height: '100%' },
  fab: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#3498db',
    justifyContent: 'center',
    alignItems: 'center',
    bottom: 30,
    right: 30,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  fabIcon: { fontSize: 30, color: '#fff' },
  calloutTitle: {
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default MapScreen;