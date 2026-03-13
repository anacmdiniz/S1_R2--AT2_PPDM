// importa o componente da barra de status do expo
import { StatusBar } from 'expo-status-bar';
// importa componentes básicos do react native para montar a interface
import { StyleSheet, Text, View, ScrollView, TextInput, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';

export default function App() {
  //  p/ armazenar os valores digitados
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [dataNascimento, setDataNascimento] = useState('');
  const [mensagem, setMensagem] = useState('');

  // função chamada quando o botão salvar é pressionado
  const salvarCadastro = () => {
    if (!nome || !email || !telefone || !dataNascimento) {
      setMensagem('preencha todos os campos1');
    } else {
      setMensagem('registro salvo com sucesso!');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <StatusBar style="auto" />

        {/* titulo da tela */}
        <Text style={styles.titulo}>cadastro de usuário</Text>

        {/* card do formulario */}
        <View style={styles.card}>

          {/* nome */}
          <Text>nome</Text>
          <TextInput
            style={styles.input}
            value={nome}
            onChangeText={setNome}
            placeholder="digite seu nome"
          />

          {/* email */}
          <Text>email</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="digite seu email"
          />

          {/* telefone */}
          <Text>telefone</Text>
          <TextInput
            style={styles.input}
            value={telefone}
            onChangeText={setTelefone}
            placeholder="digite seu telefone"
          />

          {/* data de nascimento */}
          <Text>data de nascimento</Text>
          <TextInput
            style={styles.input}
            value={dataNascimento}
            onChangeText={setDataNascimento}
            placeholder="dd/mm/aaaa"
          />

          {/* botão salvar */}
          <Pressable style={styles.botao} onPress={salvarCadastro}>
            <Text style={styles.textoBotao}>salvar</Text>
          </Pressable>

          {/* mensagem */}
          {mensagem !== '' && (
            <Text style={styles.mensagem}>{mensagem}</Text>
          )}

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// estilizaçao
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#ffb5b5',
  },

  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },

  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    marginBottom: 10,
  },

  botao: {
    backgroundColor: '#ff961e',
    padding: 10,
    alignItems: 'center',
    marginTop: 10,
  },

  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
  },

  mensagem: {
    marginTop: 10,
    textAlign: 'center',
  },
});