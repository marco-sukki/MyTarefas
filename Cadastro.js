import { colors, cardShadow, glow } from './theme';
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Alert
} from 'react-native';

import axios from 'axios';

// para dar certo, iniciar com php artisan serve --host=0.0.0.0
const API_URL = 'http://192.168.1.11:8000/api/addUsuario'; 

export default function EnderecoScreen({ navigation }) {
  const [nomeUsuario, setNome] = useState('');
  const [emailUsuario, setEmail] = useState('');
  const [senhaUsuario, setSenha] = useState('');
  const [datanascUsuario, setDataNascimento] = useState('');
  const [cepUsuario, setCep] = useState('');
  const [logradouroUsuario, setRua] = useState('');
  const [numlogradouroUsuario, setNumEndereco] = useState('');
  const [complementoUsuario, setComplemento] = useState('');
  const [bairroUsuario, setBairro] = useState('');
  const [cidadeUsuario, setCidade] = useState('');
  const [estadoUsuario, setEstado] = useState('');
  const [loading, setLoading] = useState(false);
  
  const handleEnviar = () => {
    // Validação simples
    if (!nomeUsuario || !emailUsuario || !senhaUsuario || !datanascUsuario|| !cepUsuario ||!logradouroUsuario||!numlogradouroUsuario||!complementoUsuario||!bairroUsuario||!cidadeUsuario||!estadoUsuario ) {
      Alert.alert('Atenção', 'Por favor, preencha todos os campos.');
      return;
    }
    const dadosUsuario = {
    nomeUsuario: nomeUsuario,
    emailUsuario: emailUsuario,
    senhaUsuario: senhaUsuario,
    datanascUsuario: datanascUsuario,
    cepUsuario: cepUsuario,
    logradouroUsuario: logradouroUsuario,
    numlogradouroUsuario: numlogradouroUsuario,
    complementoUsuario: complementoUsuario,
    bairroUsuario: bairroUsuario,
    cidadeUsuario: cidadeUsuario,
    estadoUsuario: estadoUsuario
  };
  axios.post(API_URL, dadosUsuario)
    .then((response) => {
      Alert.alert('Sucesso', 'Cadastro realizado com sucesso!');
//limpa o form
      setNome('');
      setEmail('');
      setSenha('');
      setDataNascimento('');
      setCep('');
      setRua('');
      setNumEndereco('');
      setComplemento('');
      setBairro('');
      setCidade('');
      setEstado('');
    })
    .catch((err) => {
      console.error("Erro na requisição POST Axios:", err);
      Alert.alert('Erro' ,"Não foi possível realizar o cadastro.");
    })
    .finally(() => {
      setLoading(false);
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <View style={styles.card}>

        <View style={{ alignItems: 'center' }}>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Image
              source={require('./assets/logo.png')}
              style={styles.img}
            />
          </TouchableOpacity>
        </View>

        <Text style={styles.titulo}>
          Faça seu Cadastro
        </Text>

        {/* Informações pessoais */}
        <Text style={styles.subTitle}>
          Informações pessoais
        </Text>

        <Text style={styles.tituloInput}>Nome</Text>
        <TextInput
 placeholderTextColor={colors.placeholder}
          style={styles.input}
          placeholder="Digite seu nome"
          value={nomeUsuario}
          onChangeText={setNome}
        />

        <Text style={styles.tituloInput}>Email</Text>
        <TextInput
 placeholderTextColor={colors.placeholder}
          style={styles.input}
          placeholder="Digite seu email"
          value={emailUsuario}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <Text style={styles.tituloInput}>Data de nascimento</Text>
        <TextInput
 placeholderTextColor={colors.placeholder}
          style={styles.input}
          placeholder="AAAA-MM-DD"
          value={datanascUsuario}
          onChangeText={setDataNascimento}
        />

        <Text style={styles.tituloInput}>Senha</Text>
        <TextInput
 placeholderTextColor={colors.placeholder}
          style={styles.input}
          placeholder="Digite sua senha"
          value={senhaUsuario}
          onChangeText={setSenha}
          secureTextEntry
        />

        {/* Endereço */}
        <Text style={styles.subTitle}>
          Informações de endereço
        </Text>

        <Text style={styles.tituloInput}>CEP</Text>
        <TextInput
 placeholderTextColor={colors.placeholder}
          style={styles.input}
          placeholder="Digite o CEP"
          value={cepUsuario}
          onChangeText={setCep}
          keyboardType="numeric"
        />





<Text style={styles.tituloInput}>Logradouro</Text>
<TextInput
 placeholderTextColor={colors.placeholder}
  style={styles.input}
  value={logradouroUsuario}
  onChangeText={setRua}
/>

<Text style={styles.tituloInput}>Número</Text>
<TextInput
 placeholderTextColor={colors.placeholder}
  style={styles.input}
  value={numlogradouroUsuario}
  onChangeText={setNumEndereco}
/>

<Text style={styles.tituloInput}>Complemento</Text>
<TextInput
 placeholderTextColor={colors.placeholder}
  style={styles.input}
  value={complementoUsuario}
  onChangeText={setComplemento}
/>

<Text style={styles.tituloInput}>Bairro</Text>
<TextInput
 placeholderTextColor={colors.placeholder}
  style={styles.input}
  value={bairroUsuario}
  onChangeText={setBairro}
/>

<Text style={styles.tituloInput}>Cidade</Text>
<TextInput
 placeholderTextColor={colors.placeholder}
  style={styles.input}
  value={cidadeUsuario}
  onChangeText={setCidade}
/>

<Text style={styles.tituloInput}>Estado</Text>
<TextInput
 placeholderTextColor={colors.placeholder}
  style={styles.input}
  value={estadoUsuario}
  onChangeText={setEstado}
/>
 

        {/* Botão cadastrar */}
        <TouchableOpacity
          style={styles.botao}
          onPress={handleEnviar}
          disabled={loading}
        >
          <Text style={styles.textoBotao}>
            Cadastrar
          </Text>
        </TouchableOpacity>

        {/* Link login */}
        <TouchableOpacity
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.link}>
            Já tem uma conta? Faça seu login.
          </Text>
        </TouchableOpacity>

      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: colors.bg,
  },

  card: {
    backgroundColor: colors.surface,
    padding: 26,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.border,
    borderTopWidth: 3,
    borderTopColor: colors.primary,
    ...cardShadow,
  },

  titulo: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 28,
    textAlign: 'center',
    letterSpacing: 0.3,
  },

  subTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.primaryLight,
    marginBottom: 12,
    marginTop: 14,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },

  tituloInput: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textMuted,
    marginBottom: 6,
    marginTop: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },

  input: {
    backgroundColor: colors.surfaceAlt,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 14,
    marginBottom: 14,
    borderWidth: 1.5,
    borderColor: colors.border,
    color: colors.text,
    fontSize: 16,
  },

  botao: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 14,
    ...glow,
  },

  botaoSecundario: {
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1.5,
    borderColor: colors.primary,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 10,
  },

  textoBotao: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.5,
  },

  link: {
    marginTop: 22,
    textAlign: 'center',
    color: colors.primaryLight,
    fontSize: 15,
    fontWeight: '600',
  },

  img: {
    height: 150,
    width: 250,
    marginBottom: 6,
    resizeMode: 'contain',
  },
});
