import { colors, glow } from './theme';
import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';

export default function EditarUsuarioScreen({
  navigation,
}) {

  const [usuario, setUsuario] = useState(null);

  const [nomeUsuario, setNomeUsuario] = useState('');
  const [emailUsuario, setEmailUsuario] = useState('');
  const [senhaUsuario, setSenhaUsuario] = useState('');
  const [datanascUsuario, setDatanascUsuario] = useState('');

  const [cepUsuario, setCepUsuario] = useState('');
  const [logradouroUsuario, setLogradouroUsuario] = useState('');
  const [numlogradouroUsuario, setNumlogradouroUsuario] = useState('');
  const [complementoUsuario, setComplementoUsuario] = useState('');
  const [bairroUsuario, setBairroUsuario] = useState('');
  const [cidadeUsuario, setCidadeUsuario] = useState('');
  const [estadoUsuario, setEstadoUsuario] = useState('');

  useEffect(() => {

    fetch('http://127.0.0.1:8000/api/usuarios')
      .then((response) => response.json())
      .then((data) => {

        setUsuario(data);

        setNomeUsuario(data.nomeUsuario);
        setEmailUsuario(data.emailUsuario);
        setDatanascUsuario(data.datanascUsuario);

        setCepUsuario(data.cepUsuario);
        setLogradouroUsuario(data.logradouroUsuario);
        setNumlogradouroUsuario(data.numlogradouroUsuario);
        setComplementoUsuario(data.complementoUsuario);
        setBairroUsuario(data.bairroUsuario);
        setCidadeUsuario(data.cidadeUsuario);
        setEstadoUsuario(data.estadoUsuario);

      })
      .catch((error) => {
        console.log(error);
      });

  }, []);

  async function editarUsuario() {

    try {

      const response = await fetch(
        `http://127.0.0.1:8000/api/usuarios/${usuario.id}`,
        {
          method: 'PUT',

          headers: {
            'Content-Type': 'application/json',
          },

          body: JSON.stringify({

            nomeUsuario,
            emailUsuario,
            senhaUsuario,
            datanascUsuario,

            cepUsuario,
            logradouroUsuario,
            numlogradouroUsuario,
            complementoUsuario,
            bairroUsuario,
            cidadeUsuario,
            estadoUsuario,

          }),

        }
      );

      const data = await response.json();

      console.log(data);

      Alert.alert(
        'Sucesso',
        'Usuário atualizado com sucesso!'
      );

      navigation.navigate('Drawer');

    } catch (error) {

      console.log(error);

      Alert.alert(
        'Erro',
        'Erro ao atualizar usuário'
      );

    }

  }

  if (!usuario) {

    return (

      <View style={styles.loading}>

        <Text style={{ color: colors.textMuted }}>Carregando...</Text>

      </View>

    );

  }

  return (

    <View style={styles.container}>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >

        {/* HEADER */}
        <View style={styles.header}>

          <Text style={styles.titulo}>
            Editar Usuário
          </Text>

          <Text style={styles.subtitulo}>
            Atualize os dados do usuário
          </Text>

        </View>

        {/* FORM */}
        <View style={styles.formulario}>

          {/* NOME */}
          <View style={styles.campo}>

            <Text style={styles.label}>
              Nome
            </Text>

            <TextInput
 placeholderTextColor={colors.placeholder}
              style={styles.input}
              placeholder={usuario.nomeUsuario}
              value={nomeUsuario}
              onChangeText={setNomeUsuario}
            />

          </View>

          {/* EMAIL */}
          <View style={styles.campo}>

            <Text style={styles.label}>
              Email
            </Text>

            <TextInput
 placeholderTextColor={colors.placeholder}
              style={styles.input}
              placeholder={usuario.emailUsuario}
              value={emailUsuario}
              onChangeText={setEmailUsuario}
            />

          </View>

          {/* SENHA */}
          <View style={styles.campo}>

            <Text style={styles.label}>
              Senha
            </Text>

            <TextInput
 placeholderTextColor={colors.placeholder}
              style={styles.input}
              placeholder="Digite nova senha"
              secureTextEntry={true}
              value={senhaUsuario}
              onChangeText={setSenhaUsuario}
            />

          </View>

          {/* NASCIMENTO */}
          <View style={styles.campo}>

            <Text style={styles.label}>
              Data de nascimento
            </Text>

            <TextInput
 placeholderTextColor={colors.placeholder}
              style={styles.input}
              placeholder={usuario.datanascUsuario}
              value={datanascUsuario}
              onChangeText={setDatanascUsuario}
            />

          </View>

          {/* CEP */}
          <View style={styles.campo}>

            <Text style={styles.label}>
              CEP
            </Text>

            <TextInput
 placeholderTextColor={colors.placeholder}
              style={styles.input}
              placeholder={usuario.cepUsuario}
              value={cepUsuario}
              onChangeText={setCepUsuario}
            />

          </View>

          {/* LOGRADOURO */}
          <View style={styles.campo}>

            <Text style={styles.label}>
              Logradouro
            </Text>

            <TextInput
 placeholderTextColor={colors.placeholder}
              style={styles.input}
              placeholder={usuario.logradouroUsuario}
              value={logradouroUsuario}
              onChangeText={setLogradouroUsuario}
            />

          </View>

          {/* NÚMERO */}
          <View style={styles.campo}>

            <Text style={styles.label}>
              Número
            </Text>

            <TextInput
 placeholderTextColor={colors.placeholder}
              style={styles.input}
              placeholder={usuario.numlogradouroUsuario?.toString()}
              value={numlogradouroUsuario}
              onChangeText={setNumlogradouroUsuario}
            />

          </View>

          {/* COMPLEMENTO */}
          <View style={styles.campo}>

            <Text style={styles.label}>
              Complemento
            </Text>

            <TextInput
 placeholderTextColor={colors.placeholder}
              style={styles.input}
              placeholder={usuario.complementoUsuario}
              value={complementoUsuario}
              onChangeText={setComplementoUsuario}
            />

          </View>

          {/* BAIRRO */}
          <View style={styles.campo}>

            <Text style={styles.label}>
              Bairro
            </Text>

            <TextInput
 placeholderTextColor={colors.placeholder}
              style={styles.input}
              placeholder={usuario.bairroUsuario}
              value={bairroUsuario}
              onChangeText={setBairroUsuario}
            />

          </View>

          {/* CIDADE */}
          <View style={styles.campo}>

            <Text style={styles.label}>
              Cidade
            </Text>

            <TextInput
 placeholderTextColor={colors.placeholder}
              style={styles.input}
              placeholder={usuario.cidadeUsuario}
              value={cidadeUsuario}
              onChangeText={setCidadeUsuario}
            />

          </View>

          {/* ESTADO */}
          <View style={styles.campo}>

            <Text style={styles.label}>
              Estado
            </Text>

            <TextInput
 placeholderTextColor={colors.placeholder}
              style={styles.input}
              placeholder={usuario.estadoUsuario}
              value={estadoUsuario}
              onChangeText={setEstadoUsuario}
            />

          </View>

          {/* BOTÃO SALVAR */}
          <TouchableOpacity
            style={styles.botao}
            onPress={editarUsuario}
          >

            <Text style={styles.textoBotao}>
              Salvar alterações
            </Text>

          </TouchableOpacity>

          {/* BOTÃO VOLTAR */}
          <TouchableOpacity
            style={styles.botaoVoltar}
            onPress={() => navigation.navigate('Drawer')}
          >

            <Text style={styles.textoBotao}>
              Voltar
            </Text>

          </TouchableOpacity>

        </View>

      </ScrollView>

    </View>

  );

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.bg,
  },

  scroll: {
    paddingBottom: 50,
  },

  formulario: {
    padding: 22,
    gap: 18,
  },

  header: {
    backgroundColor: colors.primary,
    paddingTop: 64,
    paddingBottom: 40,
    paddingHorizontal: 25,
    alignItems: 'center',
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    ...glow,
  },

  titulo: {
    color: colors.white,
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 8,
    letterSpacing: 0.3,
  },

  subtitulo: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 16,
  },

  campo: {
    gap: 8,
  },

  label: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },

  input: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 14,
    paddingVertical: 15,
    paddingHorizontal: 16,
    fontSize: 15,
    color: colors.text,
  },

  select: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
    borderRadius: 14,
    padding: 15,
  },

  selectTexto: {
    fontSize: 15,
    color: colors.text,
    fontWeight: '600',
  },

  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },

  botao: {
    marginTop: 14,
    backgroundColor: colors.primary,
    padding: 17,
    borderRadius: 14,
    alignItems: 'center',
    ...glow,
  },

  botao2: {
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1.5,
    borderColor: colors.border,
    padding: 17,
    borderRadius: 14,
    alignItems: 'center',
  },

  botaoVoltar: {
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1.5,
    borderColor: colors.border,
    padding: 17,
    borderRadius: 14,
    alignItems: 'center',
  },

  textoBotao: {
    color: colors.white,
    fontWeight: '800',
    fontSize: 16,
    letterSpacing: 0.5,
  },
});
