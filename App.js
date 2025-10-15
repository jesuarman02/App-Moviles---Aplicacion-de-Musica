import { StatusBar } from "expo-status-bar";
import { useState, useEffect, useRef } from "react";
import { StyleSheet, Text, View, Image, TouchableOpacity, Dimensions, ScrollView, Modal, TextInput, Alert, KeyboardAvoidingView, Platform } from "react-native";
import { Audio, Video, ResizeMode } from "expo-av";
import Slider from "@react-native-community/slider";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

import haasImg from "./assets/haas.webp";
import mercedesImg from "./assets/mercedes.webp";
import ferrariImg from "./assets/ferrari.webp";
import mclarenImg from "./assets/mclaren.webp";
import astonImg from "./assets/aston.webp";
import alpineImg from "./assets/alpine.webp";
import williamsImg from "./assets/williams.avif";
import sauberImg from "./assets/sauber.webp";
import redbullImg from "./assets/redbull.webp";
import visaImg from "./assets/visa.webp";

import redbullLogo from "./assets/logos/redbull-logo.png";
import ferrariLogo from "./assets/logos/ferrari-logo.png";
import mercedesLogo from "./assets/logos/mercedes-logo.png";
import mclarenLogo from "./assets/logos/mclaren-logo.png";
import astonLogo from "./assets/logos/aston-logo.png";
import sauberLogo from "./assets/logos/sauber-logo.png";
import visaLogo from "./assets/logos/visa-logo.png";
import williamsLogo from "./assets/logos/williams-logo.png";
import haasLogo from "./assets/logos/haas-logo.png";
import alpineLogo from "./assets/logos/alpine-logo.png";

import alpineAudio from "./assets/audio/alpine.mp3";
import astonAudio from "./assets/audio/aston.mp3";
import ferrariAudio from "./assets/audio/ferrari.mp3";
import haasAudio from "./assets/audio/haas.mp3";
import mclarenAudio from "./assets/audio/mclaren.mp3";
import mercedesAudio from "./assets/audio/mercedes.mp3";
import redbullAudio from "./assets/audio/redbull.mp3";
import sauberAudio from "./assets/audio/sauber.mp3";
import visaAudio from "./assets/audio/visa.mp3";
import williamsAudio from "./assets/audio/williams.mp3";

import ferrariVideo from "./assets/video/ferrari.mp4";
import redbullVideo from "./assets/video/redbull.mp4";
import alpineVideo from "./assets/video/alpine.mp4";
import astonVideo from "./assets/video/aston.mp4";
import haasVideo from "./assets/video/haas.mp4";
import mclarenVideo from "./assets/video/mclaren.mp4";
import mercedesVideo from "./assets/video/mercedes.mp4";
import sauberVideo from "./assets/video/sauber.mp4";
import visaVideo from "./assets/video/visa.mp4";
import williamsVideo from "./assets/video/williams.mp4";

const listaInicial = [
  { image: redbullImg, title: "Oracle Red Bull Racing", audio: redbullAudio, video: redbullVideo, colors: ["#1a3378ff", "#010008ff"] },
  { image: mercedesImg, title: "Mercedes-AMG PETRONAS F1 Team", audio: mercedesAudio, video: mercedesVideo, colors: ["#00d2be", "#273238"] },
  { image: ferrariImg, title: "Scuderia Ferrari", audio: ferrariAudio, video: ferrariVideo, colors: ["#dc0000", "#111003db"] },
  { image: mclarenImg, title: "McLaren Formula 1 Team", audio: mclarenAudio, video: mclarenVideo, colors: ["#f4962bff", "#352411ff"] },
  { image: astonImg, title: "Aston Martin Aramco F1 Team", audio: astonAudio, video: astonVideo, colors: ["#039887ff", "#0d211cff"] },
  { image: alpineImg, title: "BWT Alpine F1 Team", audio: alpineAudio, video: alpineVideo, colors: ["#0090ff", "#f890c7"] },
  { image: williamsImg, title: "Williams Racing", audio: williamsAudio, video: williamsVideo, colors: ["#0026ffff", "#1c3160ff"] },
  { image: sauberImg, title: "Stake F1 Team Kick Sauber", audio: sauberAudio, video: sauberVideo, colors: ["#000000", "#2bee2bff"] },
  { image: haasImg, title: "MoneyGram Haas F1 Team", audio: haasAudio, video: haasVideo, colors: ["#e72525ff", "#9a9a9a"] },
  { image: visaImg, title: "Visa Cash App RB", audio: visaAudio, video: visaVideo, colors: ["#1868c3ff", "#b0afafff"] },
];

const datosInicialesEquipos = [
    { logo: redbullLogo, carName: "RB21", pilots: "Max Verstappen\nYuki Tsunoda", highlightColor: "#3671C6" },
    { logo: mercedesLogo, carName: "W16", pilots: "George Russell\nKimi Antonelli", highlightColor: "#6CD3BF" },
    { logo: ferrariLogo, carName: "SF-25", pilots: "Charles Leclerc\nLewis Hamilton", highlightColor: "#F91536" },
    { logo: mclarenLogo, carName: "MCL39", pilots: "Lando Norris\nOscar Piastri", highlightColor: "#F58020" },
    { logo: astonLogo, carName: "AMR25", pilots: "Fernando Alonso\nLance Stroll", highlightColor: "#358C75" },
    { logo: alpineLogo, carName: "A525", pilots: "Pierre Gasly\nFranco Colapinto", highlightColor: "#2293D1" },
    { logo: williamsLogo, carName: "FW47", pilots: "Alex Albon\nCarlos Sainz", highlightColor: "#37BEDD" },
    { logo: sauberLogo, carName: "C45", pilots: "Nico Hülkenberg\nGabriel Bortoleto", highlightColor: "#52E252" },
    { logo: haasLogo, carName: "VF-25", pilots: "Oliver Bearman\nEsteban Ocon", highlightColor: "#B6BABD" },
    { logo: visaLogo, carName: "VCARB 02", pilots: "Liam Lawson\nIsack Hadjar", highlightColor: "#6692FF" },
];

export default function App() {
  const [listaDeReproduccion, setListaDeReproduccion] = useState(listaInicial);
  const [datosDeEquipos, setDatosDeEquipos] = useState(datosInicialesEquipos);
  
  const [sonido, setSonido] = useState(null);
  const [estaReproduciendo, setEstaReproduciendo] = useState(false);
  const [indiceActual, setIndiceActual] = useState(0);
  const [posicion, setPosicion] = useState(0);
  const [duracion, setDuracion] = useState(1);
  const [modoAleatorio, setModoAleatorio] = useState(false);
  const [modoRepetir, setModoRepetir] = useState(false);
  const referenciaVideo = useRef(null);
  const [mostrandoVideo, setMostrandoVideo] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);
  const [nuevoNombreEquipo, setNuevoNombreEquipo] = useState('');
  const [nuevaUrlImagen, setNuevaUrlImagen] = useState('');
  const [nuevaUrlVideo, setNuevaUrlVideo] = useState('');
  const [nuevaUrlAudio, setNuevaUrlAudio] = useState('');
  const [nuevaUrlLogo, setNuevaUrlLogo] = useState('');
  const [nuevoNombreAuto, setNuevoNombreAuto] = useState('');
  const [nuevosPilotos, setNuevosPilotos] = useState('');

  const formatearTiempo = (milisegundos) => {
    if (!milisegundos) return "0:00";
    const minutos = Math.floor(milisegundos / 60000);
    const segundos = Math.floor((milisegundos % 60000) / 1000);
    return `${minutos}:${segundos < 10 ? "0" : ""}${segundos}`;
  };

  const cargarYReproducir = async (indice) => {
    if (sonido) {
      await sonido.unloadAsync();
      setSonido(null);
    }
    const { sound: nuevoSonido } = await Audio.Sound.createAsync(
      listaDeReproduccion[indice].audio,
      { shouldPlay: estaReproduciendo },
    );
    setSonido(nuevoSonido);
  };
  
  useEffect(() => {
    if (!sonido) return;
    const subscripcionDeEstado = sonido.setOnPlaybackStatusUpdate((estado) => {
      if (estado.isLoaded) {
        setPosicion(estado.positionMillis);
        setDuracion(estado.durationMillis || 1);
      }
      if (estado.didJustFinish) {
        if (modoRepetir) {
          sonido.replayAsync(); 
        } else {
          reproducirSiguiente();
        }
      }
    });
    return () => {
      if (subscripcionDeEstado) {
        sonido.setOnPlaybackStatusUpdate(null);
      }
    };
  }, [sonido, modoRepetir, modoAleatorio, listaDeReproduccion]); 

  useEffect(() => {
    if(listaDeReproduccion.length > 0){
        cargarYReproducir(indiceActual);
    }
    return () => {
      sonido?.unloadAsync();
    };
  }, [indiceActual, listaDeReproduccion]);

  const alternarReproduccion = async () => {
    if (!sonido) {
      if (listaDeReproduccion.length > 0) {
        await cargarYReproducir(indiceActual);
        setEstaReproduciendo(true);
      }
      return;
    }
    if (estaReproduciendo) {
      await sonido.pauseAsync();
      setEstaReproduciendo(false);
    } else {
      await sonido.playAsync();
      setEstaReproduciendo(true);
    }
  };
  
  const reproducirSiguiente = async () => {
    if (listaDeReproduccion.length <= 1) return;
    setMostrandoVideo(false);
    await sonido?.stopAsync();
    await sonido?.unloadAsync(); 
    let proximoIndice;
    if (modoAleatorio) {
        do {
            proximoIndice = Math.floor(Math.random() * listaDeReproduccion.length);
        } while (listaDeReproduccion.length > 1 && proximoIndice === indiceActual);
    } else {
        proximoIndice = (indiceActual + 1) % listaDeReproduccion.length;
    }
    setIndiceActual(proximoIndice);
  };

  const reproducirAnterior = async () => {
    if (listaDeReproduccion.length <= 1) return;
    setMostrandoVideo(false);
    await sonido?.stopAsync();
    await sonido?.unloadAsync();
    let indicePrevio;
    if (modoAleatorio) {
        do {
            indicePrevio = Math.floor(Math.random() * listaDeReproduccion.length);
        } while (listaDeReproduccion.length > 1 && indicePrevio === indiceActual);
    } else {
        indicePrevio = (indiceActual - 1 + listaDeReproduccion.length) % listaDeReproduccion.length;
    }
    setIndiceActual(indicePrevio);
  };

  const alternarModoAleatorio = () => {
    if (!modoAleatorio) setModoRepetir(false);
    setModoAleatorio(!modoAleatorio);
  };

  const alternarModoRepetir = () => {
    if (!modoRepetir) setModoAleatorio(false);
    setModoRepetir(!modoRepetir);
  };
  
  const alternarImagenVideo = () => {
    setMostrandoVideo(!mostrandoVideo);
  };

  const esUrlValida = (cadena) => {
    try {
        new URL(cadena);
        return true;
    } catch (_) {
        return false;
    }
  };

  const esTextoSimpleValido = (cadena) => {
    const regex = /^[a-zA-Z0-9\s]+$/;
    return regex.test(cadena);
  };
  
  const gestionarAgregarEquipo = () => {
    const campos = [nuevoNombreEquipo, nuevaUrlImagen, nuevaUrlVideo, nuevaUrlAudio, nuevaUrlLogo, nuevoNombreAuto, nuevosPilotos];
    if (campos.some(campo => campo.trim() === '')) {
        Alert.alert("Error", "Todos los campos son obligatorios.");
        return;
    }

    if (!esUrlValida(nuevaUrlImagen) || !esUrlValida(nuevaUrlVideo) || !esUrlValida(nuevaUrlAudio) || !esUrlValida(nuevaUrlLogo)) {
        Alert.alert("Error de URL", "Por favor, introduce URLs válidas para la imagen, video, audio y logo.");
        return;
    }

    if (!esTextoSimpleValido(nuevoNombreEquipo)) {
        Alert.alert("Error de Formato", "El nombre del equipo solo puede contener letras y números.");
        return;
    }
    if (!esTextoSimpleValido(nuevoNombreAuto)) {
        Alert.alert("Error de Formato", "El nombre del auto solo puede contener letras y números.");
        return;
    }


    const coloresAleatorios = listaDeReproduccion[Math.floor(Math.random() * listaDeReproduccion.length)].colors;

    const nuevoElementoLista = {
        image: { uri: nuevaUrlImagen },
        title: nuevoNombreEquipo,
        audio: { uri: nuevaUrlAudio },
        video: { uri: nuevaUrlVideo },
        colors: coloresAleatorios,
    };

    const nuevoDatoEquipo = {
        logo: { uri: nuevaUrlLogo },
        carName: nuevoNombreAuto,
        pilots: nuevosPilotos.replace(/\\n/g, '\n'),
        highlightColor: coloresAleatorios[1]
    };

    setListaDeReproduccion([...listaDeReproduccion, nuevoElementoLista]);
    setDatosDeEquipos([...datosDeEquipos, nuevoDatoEquipo]);

    setNuevoNombreEquipo('');
    setNuevaUrlImagen('');
    setNuevaUrlVideo('');
    setNuevaUrlAudio('');
    setNuevaUrlLogo('');
    setNuevoNombreAuto('');
    setNuevosPilotos('');
    setModalVisible(false);
  };

  if (listaDeReproduccion.length === 0) {
      return (
        <View style={styles.emptyContainer}>
            <Text style={styles.songTitle}>No hay elementos en la lista</Text>
            <TouchableOpacity style={styles.addButton} onPress={() => setModalVisible(true)}>
                <Text style={styles.addButtonText}>Agregar Nuevo</Text>
            </TouchableOpacity>
        </View>
      )
  }

  return (
    <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"} 
        style={{flex: 1}}
    >
    <ScrollView style={{flex: 1, backgroundColor: '#000'}}>
        <View style={styles.container}>
            <StatusBar style="light" />
            <LinearGradient
                colors={listaDeReproduccion[indiceActual].colors}
                style={StyleSheet.absoluteFillObject}
            />

            <Text style={styles.songTitle}>{listaDeReproduccion[indiceActual].title}</Text>
            
            <TouchableOpacity onPress={alternarImagenVideo} activeOpacity={0.9}>
                {mostrandoVideo ? (
                <Video
                    ref={referenciaVideo}
                    source={listaDeReproduccion[indiceActual].video}
                    style={styles.albumThumbnail}
                    resizeMode={ResizeMode.COVER}
                    isLooping
                    shouldPlay
                    isMuted
                />
                ) : (
                <Image
                    source={listaDeReproduccion[indiceActual].image}
                    style={styles.albumThumbnail}
                />
                )}
            </TouchableOpacity>

            <View style={styles.controlsAndSliderWrapper}>
                <View style={styles.timeWrapper}>
                    <Text style={styles.timeText}>{formatearTiempo(posicion)}</Text>
                    <Slider
                        style={styles.slider}
                        minimumValue={0}
                        maximumValue={duracion}
                        value={posicion}
                        minimumTrackTintColor="#fff"
                        maximumTrackTintColor="rgba(255,255,255,0.5)"
                        thumbTintColor="#fff"
                        onSlidingComplete={async (value) => {
                        await sonido?.setPositionAsync(value);
                        }}
                    />
                    <Text style={styles.timeText}>{formatearTiempo(duracion)}</Text>
                </View>

                <View style={styles.controlesWrapper}>
                    <TouchableOpacity onPress={alternarModoAleatorio}>
                        <Ionicons name="shuffle" size={30} color={modoAleatorio ? "#1DB954" : "#fff"} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={reproducirAnterior}>
                        <Ionicons name="play-skip-back" size={30} color="#fff" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.playButton} onPress={alternarReproduccion}>
                        <Ionicons name={estaReproduciendo ? "pause" : "play"} size={40} color="#000" />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={reproducirSiguiente}>
                        <Ionicons name="play-skip-forward" size={30} color="#fff" />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={alternarModoRepetir}>
                        <Ionicons name="repeat" size={30} color={modoRepetir ? "#1DB954" : "#fff"} />
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.tableContainer}>
                <View style={styles.tableHeader}>
                    <Text style={[styles.tableCell, styles.headerText, {flex: 2}]}>Logo</Text>
                    <Text style={[styles.tableCell, styles.headerText, {flex: 1}]}>Nombre</Text>
                    <Text style={[styles.tableCell, styles.headerText, {flex: 2}]}>Pilotos</Text>
                </View>
                {datosDeEquipos.map((team, index) => (
                    <View 
                        key={index} 
                        style={[
                            styles.tableRow,
                            index === indiceActual && { backgroundColor: team.highlightColor }
                        ]}
                    >
                        <Image source={team.logo} style={styles.logoImage} />
                        <Text style={[styles.tableCell, styles.carNameText, {flex: 1}]}>{team.carName}</Text>
                        <Text style={[styles.tableCell, {flex: 2}]}>{team.pilots}</Text>
                    </View>
                ))}
            </View>
            
            <TouchableOpacity style={styles.addButton} onPress={() => setModalVisible(true)}>
                <Text style={styles.addButtonText}>Agregar Nuevo</Text>
            </TouchableOpacity>

        </View>
    </ScrollView>

    <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
    >
        <View style={styles.centeredView}>
            <View style={styles.modalView}>
                <Text style={styles.modalTitle}>Agregar nuevo equipo</Text>

                <TextInput placeholder="Nombre del equipo" style={styles.input} value={nuevoNombreEquipo} onChangeText={setNuevoNombreEquipo} placeholderTextColor="#999" />
                <TextInput placeholder="Imagen del Auto (URL)" style={styles.input} value={nuevaUrlImagen} onChangeText={setNuevaUrlImagen} placeholderTextColor="#999" keyboardType="url" />
                <TextInput placeholder="Video del Auto (URL)" style={styles.input} value={nuevaUrlVideo} onChangeText={setNuevaUrlVideo} placeholderTextColor="#999" keyboardType="url" />
                <TextInput placeholder="Canción (URL)" style={styles.input} value={nuevaUrlAudio} onChangeText={setNuevaUrlAudio} placeholderTextColor="#999" keyboardType="url" />
                
                <View style={styles.separator} />

                <TextInput placeholder="Logo del equipo (URL)" style={styles.input} value={nuevaUrlLogo} onChangeText={setNuevaUrlLogo} placeholderTextColor="#999" keyboardType="url" />
                <TextInput placeholder="Nombre del Auto" style={styles.input} value={nuevoNombreAuto} onChangeText={setNuevoNombreAuto} placeholderTextColor="#999" />
                <TextInput placeholder="Pilotos (ej: Piloto1\\nPiloto2)" style={styles.input} value={nuevosPilotos} onChangeText={setNuevosPilotos} placeholderTextColor="#999" />

                <View style={styles.modalButtonContainer}>
                    {/* --- CAMBIO DE ESTILO APLICADO AQUÍ --- */}
                    <TouchableOpacity style={[styles.modalButton, {backgroundColor: '#fff'}]} onPress={() => setModalVisible(false)}>
                        <Text style={[styles.modalButtonText, {color: '#000'}]}>Cancelar</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity style={[styles.modalButton, {backgroundColor: '#1DB954'}]} onPress={gestionarAgregarEquipo}>
                        <Text style={styles.modalButtonText}>Agregar</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    </Modal>
    </KeyboardAvoidingView>
  );
}

const { width } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  songTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 20,
  },
  albumThumbnail: {
    width: width * 0.9,
    height: width * 0.55,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.2)'
  },
  controlsAndSliderWrapper: {
    width: "100%",
    alignItems: "center",
    marginTop: 20,
  },
  timeWrapper: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
  },
  timeText: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 14,
    width: 45,
    textAlign: "center",
  },
  slider: {
    flex: 1,
    marginHorizontal: 10,
  },
  controlesWrapper: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    width: "100%",
    marginTop: 20,
  },
  playButton: {
    backgroundColor: "#fff",
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
  },
  tableContainer: {
    width: '100%',
    marginTop: 30,
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: 8,
    padding: 10,
  },
  tableHeader: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.5)',
    paddingBottom: 10,
    marginBottom: 5,
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: 5,
  },
  tableCell: {
    color: '#fff',
    fontSize: 12,
    textAlign: 'center',
    paddingHorizontal: 2,
  },
  headerText: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  carNameText: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  logoImage: {
    flex: 2,
    height: 35,
    resizeMode: 'contain',
  },
  addButton: {
    marginTop: 30,
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
  },
  addButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  modalView: {
    width: width * 0.9,
    backgroundColor: "#2c2c2c",
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    backgroundColor: '#3e3e3e',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    color: '#fff',
    marginBottom: 10,
  },
  separator: {
    height: 1,
    width: '100%',
    backgroundColor: '#555',
    marginVertical: 15,
  },
  modalButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 20,
  },
  modalButton: {
    flex: 1,
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  modalButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  }
});