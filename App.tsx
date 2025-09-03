import { StatusBar } from 'expo-status-bar';
import { Button, FlatList, Pressable, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
//importar a biblioteca de armazenamento
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

//modelar um tipo para o dado que será armazenado
type Nota = {
  id: string;
  nota: string;
  data: string;
}

export default function App() {

  const [temaDark, setTemaDark] = useState(false);
  const [anotacao, setAnotacao] = useState('');
  const [notas, setNotas] = useState<Nota[]>([]);

  //hook chamado quando abre a app ou temaDark sofre alterações
  useEffect(() => {
    carregarTema();
    carregarNotas();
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

  const salvarNotas = async (novasNotas: Nota[]) => {
    try {
      await AsyncStorage.setItem
        ('@notas', JSON.stringify(novasNotas));
    } catch (error) {
      console.log("Erro ao salvar notas", error);
    }
  }

  const carregarNotas = async () => {
    try {
      const stored = await AsyncStorage.getItem('@notas');
      if (stored) {
        setNotas(JSON.parse(stored) as Nota[]);
      }
    } catch (error) {
      console.log("Erro ao carregar notas", error);
    }
  }

  const limparNotas = async () => {
    await AsyncStorage.removeItem('@notas');
    setNotas([]);
  }

  const adicionarNota = () => {
    if (anotacao.trim().length > 0) {
      const novoArrayNotas: Nota[] = [
        ...notas,
        {
          id: Date.now.toString(), nota: anotacao,
          data: new Date().toLocaleDateString()
        }
      ];
      setNotas(novoArrayNotas);
      salvarNotas(novoArrayNotas);
      setAnotacao('');//limpar o campo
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
    },
    entrada: {
      borderWidth: 1,
      borderColor: temaDark ? '#aaa' : '#333',
      backgroundColor: temaDark ? '#333' : '#aaa',
      color: temaDark ? '#fff' : '#000',
      padding: 10,
      marginBottom: 10,
    },
    nota : {
      fontSize: 16,
      padding: 6,
      borderBottomColor: '#ccc',
      borderBottomWidth: 1,
      color: temaDark ? '#fff' : '#000',
    },
    data: {
      fontSize: 12,
      color: temaDark ? '#bbb' : '#555',
    },
    botao: {
      backgroundColor: 'yellow',
      padding: 15,
      borderRadius: 5,
      alignItems: 'center',
      marginBottom: 40,
    }
  });


  return (
    <View style={styles.container}>
      <View style={styles.temaContainer}>
        <Text style={styles.temaText}>{temaDark ? "Modo Dark" : "Modo Claro"}</Text>
        <Switch value={temaDark} onValueChange={trocarTema} />
      </View>
      <Text style={styles.temaTitle}>Anotações Gerais</Text>
      <TextInput
        style={styles.entrada}
        placeholder='Digite sua anotação'
        placeholderTextColor={temaDark ? '#fff' : "#000"}
        value={anotacao}
        onChangeText={setAnotacao}
      />
      <Button
        title='Adicionar nota'
        onPress={adicionarNota}
      />

      <FlatList
        data={notas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View>
            <Text style={styles.nota}>
              {item.nota}
            </Text>
            <Text style={styles.data}>
              {item.data}
            </Text>
          </View>
        )}
      />

      <Pressable 
        onPress={limparNotas}
        style={styles.botao}>
        <Text>Apagar Notas</Text>
      </Pressable>

    </View>
  );
}


