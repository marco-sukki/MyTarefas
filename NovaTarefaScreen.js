import { colors, glow } from './theme';
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';

import axios from 'axios';

// para dar certo, iniciar com php artisan serve --host=0.0.0.0
const API_URL = 'http://192.168.1.11.8:8000/api/addTarefa'; 

export default function NovaTarefaScreen({ navigation }) {

  const [tituloTarefa, setTituloTarefa] = useState('');
  const [descTarefa, setDescTarefa] = useState('');
  const [statusTarefa, setStatusTarefa] = useState('Pendente');
  const [prioridadeTarefa, setPrioridadeTarefa] = useState('Baixa');
  const [prazoTarefa, setPrazoTarefa] = useState('');
  const [tb_usuario_id, setTbUsuarioId] = useState('');

   const handleEnviar = () => {
     // Validação simples
     if (!tituloTarefa || !descTarefa || !statusTarefa || !prioridadeTarefa|| !prazoTarefa ||!tb_usuario_id ) {
       Alert.alert('Atenção', 'Por favor, preencha todos os campos.');
       return;
     }
     const dadosTarefa = {
     tituloTarefa: tituloTarefa,
     descTarefa: descTarefa,
     statusTarefa: statusTarefa,
     prioridadeTarefa: prioridadeTarefa,
     prazoTarefa: prazoTarefa,
     tb_usuario_id: tb_usuario_id
   };
     axios.post(API_URL, dadosTarefa)
       .then((response) => {
         Alert.alert('Sucesso', 'Cadastro realizado com sucesso!');
   //limpa o form
         setTituloTarefa('');
         setDescTarefa('');
         setPrazoTarefa('');
         setPrioridadeTarefa('');
         setStatusTarefa('');
         setTbUsuarioId('');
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

    <View style={styles.container}>

      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
      >

        {/* HEADER */}
        <View style={styles.header}>

          <Text style={styles.titulo}>
            Nova Tarefa
          </Text>

          <Text style={styles.subtitulo}>
            Crie uma nova tarefa
          </Text>

        </View>

        {/* FORM */}
        <View style={styles.formulario}>

          {/* TITULO */}
          <View style={styles.campo}>

            <Text style={styles.label}>
              Título da tarefa
            </Text>

            <TextInput
 placeholderTextColor={colors.placeholder}
              style={styles.input}
              placeholder="Digite o título"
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
              style={[
                styles.input,
                styles.textArea
              ]}
              placeholder="Descrição da tarefa"
              multiline={true}
              numberOfLines={4}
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
              style={styles.select}
              onPress={() => {

                if (statusTarefa === 'Pendente') {
                  setStatusTarefa('Em andamento');
                }

                else if (
                  statusTarefa === 'Em andamento'
                ) {
                  setStatusTarefa('Concluido');
                }

                else {
                  setStatusTarefa('Pendente');
                }

              }}
            >

              <Text style={styles.selectTexto}>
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
              style={styles.select}
              onPress={() => {

                if (prioridadeTarefa === 'Baixa') {
                  setPrioridadeTarefa('Média');
                }

                else if (
                  prioridadeTarefa === 'Média'
                ) {
                  setPrioridadeTarefa('Alta');
                }

                else {
                  setPrioridadeTarefa('Baixa');
                }

              }}
            >

              <Text style={styles.selectTexto}>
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
              placeholder="2026-05-24"
              value={prazoTarefa}
              onChangeText={setPrazoTarefa}
            />

          </View>

          {/* ID */}
          <View style={styles.campo}>

            <Text style={styles.label}>
              Id do Usuario
            </Text>

            <TextInput
 placeholderTextColor={colors.placeholder}
              style={styles.input}
              placeholder="Digite o id"
              value={tb_usuario_id}
              onChangeText={setTbUsuarioId}
            />

          </View>

          {/* BOTÃO CRIAR */}
          <TouchableOpacity
            style={styles.botao}
            onPress={handleEnviar}
          >

            <Text style={styles.textoBotao}>
              Criar tarefa
            </Text>

          </TouchableOpacity>

          {/* BOTÃO VOLTAR */}
          <TouchableOpacity
            style={styles.botao2}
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

  scroll: {
    flex: 1,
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
