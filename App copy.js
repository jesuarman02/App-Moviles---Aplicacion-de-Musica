import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, TouchableHighlight, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import img1 from "./assets/favicon.png";

export default function App() {
  const [fondo, setFondo] = useState("#fff");
  const [texto, setTexto] = useState("#000");
  const [contador, setContador] = useState(0);

  const cambioFondo = () => {
    if (fondo === "#fff") {
      setFondo("#000");
      setTexto("#fff");
    } else {
      setFondo("#fff");
      setTexto("#000");
    }
  };

  const incrementar = () => {
    setContador(prev => (prev === 10 ? 0 : prev + 1));
  };

  const decrementar = () => {
    setContador(prev => (prev === 0 ? 10 : prev - 1));
  };

  return (
    <View style={[styles.container, { backgroundColor: fondo }]}>
      <StatusBar style="auto" />

      <Text style={[styles.textPrimary, { color: texto }]}>
        Contador: {contador}
      </Text>

      {/* Botón modo nocturno/diurno */}
      <TouchableOpacity style={styles.boton} onPress={cambioFondo}>
        {fondo === "#fff" ? (
          <Ionicons name="moon" size={28} color={texto} />
        ) : (
          <Ionicons name="sunny" size={28} color={texto} />
        )}
      </TouchableOpacity>

      {/* Botón de + */}
      <TouchableOpacity style={styles.boton} onPress={incrementar}>
        <Text style={{ color: texto, fontSize: 28 }}>+</Text>
      </TouchableOpacity>

      {/* Botón de - */}
      <TouchableOpacity style={styles.boton} onPress={decrementar}>
        <Text style={{ color: texto, fontSize: 28 }}>-</Text>
      </TouchableOpacity>

      {/* Botón con imagen */}
      <TouchableHighlight style={[styles.btn_primary, {width: 100, height: 100 }]}>
        <View>
          <Text>Tocar</Text>
          <Image source={img1} />
        </View>
      </TouchableHighlight>w
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#00b7ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textPrimary: {
    fontSize: 40,
    margin: 10,
  },
  boton: {
    margin: 10,
    padding: 15,
    borderRadius: 10,
    backgroundColor: "rgba(136,136,136,0.3)",
    alignItems: "center",
  },
  btn_primary: {
    backgroundColor: '#fff',
    padding: 10,
    borderWidth: 2,
    borderColor: '#000',
    borderRadius: 5,
    marginTop: 10,
  },
});
