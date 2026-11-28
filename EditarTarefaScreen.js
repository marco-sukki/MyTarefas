import { colors, glow } from './theme';
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';

export default function EditarTarefaScreen({ route, navigation }) {

  // PEGA A TAREFA
  const { tarefa } = route.params;

  // STATES
  const [tituloTarefa, setTituloTarefa] = useState('');
  const [descTarefa, setDescTarefa] = useState('');
  const [statusTarefa, setStatusTarefa] = useState(tarefa.statusTarefa);
  const [prioridadeTarefa, setPrioridadeTarefa] = useState(tarefa.prioridadeTarefa);
  const [prazoTarefa, setPrazoTarefa] = useState('');

  // EDITAR
  async function editarTarefa() {

    try {

      const response = await fetch(
        `http://127.0.0.1:8000/api/tarefas/${tarefa.id}`,
        {
          method: 'PUT',

          headers: {
            'Content-Type': 'application/json',
          },

          body: JSON.stringify({

            tituloTarefa:
              tituloTarefa || tarefa.tituloTarefa,

            descTarefa:
              descTarefa || tarefa.descTarefa,

            statusTarefa,

            prioridadeTarefa,

            prazoTarefa:
              prazoTarefa || tarefa.prazoTarefa,
          }),
        }
      );

      const data = await response.json();

      Alert.alert(
        'Sucesso',
        data.mensagem
      );

      navigation.goBack();

    } catch (error) {

      console.log(error);

      Alert.alert(
        'Erro',
        'Não foi possível editar a tarefa'
      );
    }
  }

  return (

    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
    >

      {/* HEADER */}
      <View style={styles.header}>

        <Text style={styles.titulo}>
          Editar Tarefa
        </Text>

        <Text style={styles.subtitulo}>
          Atualize as informações da sua tarefa
        </Text>

      </View>

      {/* FORM */}
      <View style={styles.form}>

        {/* TITULO */}
        <View style={styles.campo}>

          <Text style={styles.label}>
            Título da tarefa
          </Text>

          <TextInput
 placeholderTextColor={colors.placeholder}
            style={styles.input}
            placeholder={tarefa.tituloTarefa}
            value={tituloTarefa}
            onChangeText={setTituloTarefa}
          />

        </View>

        {/* DESCRIÇÃO */}
        <View style={styles.campo}>

          <Text style={styles.label}>
            Descrição
          </Text>

          <TextInput
 placeholderTextColor={colors.placeholder}
            style={styles.input}
            placeholder={tarefa.descTarefa}
            value={descTarefa}
            onChangeText={setDescTarefa}
          />

        </View>

        {/* STATUS */}
        <View style={styles.campo}>

        <Text style={styles.label}>
            Status
        </Text>

        <TouchableOpacity
            style={styles.input}
            onPress={() => {

            if (statusTarefa === 'Pendente') {
                setStatusTarefa('Em andamento');

            } else if (statusTarefa === 'Em andamento') {
                setStatusTarefa('Concluido');

            } else {
                setStatusTarefa('Pendente');
            }
            }}
        >

            <Text style={{ fontSize: 15, color: colors.text, fontWeight: '600' }}>
            {statusTarefa}
            </Text>

        </TouchableOpacity>

        </View>

        {/* PRIORIDADE */}
        <View style={styles.campo}>

        <Text style={styles.label}>
            Prioridade
        </Text>

        <TouchableOpacity
            style={styles.input}
            onPress={() => {

            if (prioridadeTarefa === 'Baixa') {
                setPrioridadeTarefa('Média');

            } else if (prioridadeTarefa === 'Média') {
                setPrioridadeTarefa('Alta');

            } else {
                setPrioridadeTarefa('Baixa');
            }
            }}
        >

            <Text style={{ fontSize: 15, color: colors.text, fontWeight: '600' }}>
            {prioridadeTarefa}
            </Text>

        </TouchableOpacity>

        </View>

        {/* PRAZO */}
        <View style={styles.campo}>

          <Text style={styles.label}>
            Prazo
          </Text>

          <TextInput
 placeholderTextColor={colors.placeholder}
            style={styles.input}
            placeholder={tarefa.prazoTarefa}
            value={prazoTarefa}
            onChangeText={setPrazoTarefa}
          />

        </View>

        {/* BOTÃO */}
        <TouchableOpacity
          style={styles.botao}
          onPress={editarTarefa}
        >

          <Text style={styles.textoBotao}>
            Salvar Alterações
          </Text>

        </TouchableOpacity>

        {/* VOLTAR */}
        <TouchableOpacity
          style={styles.botaoVoltar}
          onPress={() => navigation.goBack()}
        >

          <Text style={styles.textoBotao}>
            Voltar
          </Text>

        </TouchableOpacity>

      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  form: {
    padding: 22,
    gap: 18,
  },

  header: {
    backgroundColor: colors.primary,
    paddingTop: 64,
    paddingBottom: 40,
    paddingHorizontal: 25,
    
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
