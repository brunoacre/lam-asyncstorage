import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Switch, Text, TextInput, View } from 'react-native';
//importar a biblioteca de armazenamento
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

export default function App() {

  const [temaDark, setTemaDark] = useState(false);

  //hook chamado quando abre a app ou temaDark sofre alterações
  useEffect(() => {
    carregarTema();
  }, []);

  const trocarTema = () => {
    setTemaDark(!temaDark);
    salvarTema(!temaDark);
  };

  const salvarTema = async (isDark: boolean) => {
    try {
      await AsyncStorage.setItem('@tema', JSON.stringify(isDark));
    } catch (error) {
      console.log("ERRO: ", error);
    }
  };

  const carregarTema = async () => {
    try {
      const stored = await AsyncStorage.getItem('@tema');
      if (stored != null) {
        setTemaDark(JSON.parse(stored));
      }
    } catch (error) {
      console.log("ERRO", error);
    }
  }


  const styles = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      padding: 10,
      marginTop: 50,
      marginBottom: 20,
      backgroundColor: temaDark ? '#000' : '#fff',
    },
    temaContainer: {
      flexDirection: 'row',
      alignContent: 'center',
      margin: 10,
    },
    temaText: {
      fontSize: 15,
      marginRight: 20,
      color: temaDark ? '#fff' : '#000',
    },
    temaInput: {
      fontSize: 15,
      marginRight: 20,
      backgroundColor: 'yellow',
      width: '50%',
      color: temaDark ? '#fff' : '#000',
    },
    temaTitle: {
      fontSize: 25,
      color: temaDark ? '#fff' : '#000',
    }
  });


  return (
    <View style={styles.container}>
      <View style={styles.temaContainer}>
        <Text style={styles.temaText}>{temaDark ? "Modo Dark" : "Modo Claro"}</Text>
        <Switch value={temaDark} onValueChange={trocarTema} />
      </View>
      <View style={styles.temaContainer}>
        <Text style={styles.temaText}>Usuário</Text>
      </View>

      <Text style={styles.temaTitle}>Anotações Gerais</Text>

    </View>
  );
}


