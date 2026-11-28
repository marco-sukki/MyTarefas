import { colors, cardShadow, glow } from './theme';
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Modal,
  TouchableOpacity,
  ActivityIndicator,
  SafeAreaView,
  Image,
  Alert,
  TextInput,
} from 'react-native';
import axios from 'axios';

import Header from './header';

// para dar certo, iniciar com php artisan serve --host=0.0.0.0
const API_URL = 'http://192.168.1.11:8000/api/ExibirTarefas'; 

export default function HomeScreen({ navigation }) {

  const [tarefas, setTarefas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [visivel, setVisivel] = useState(false);
  const [tarefaSelecionada, setTarefaSelecionada] = useState(null);

  useEffect(() => {

      axios.get(API_URL)
      .then((response) => {
        setTarefas(response.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erro na requisição Axios:", err);
        setError('Não foi possível carregar suas tarefas.');
        setLoading(false);
      });

  }, []);

  const excluirTarefa = (id) =>{
    const API_URL_EXCLUIR = `http://192.168.1.11:8000/api/deletarTarefas/${id}`;

      axios.delete(API_URL_EXCLUIR)
             .then((response) => {
               Alert.alert('Sucesso', 'Delete realizado com sucesso!');
                           setTarefas(tarefas => tarefas.filter(tarefa => tarefa.id !== id));

                })
                       .catch((err) => {
                         console.error("Erro na requisição POST Axios:", err);
                         Alert.alert('Erro' ,"Não foi possível realizar o cadastro.");
                       })
                       .finally(() => {
                         setLoading(false);
                       });
  };

  const abrirModal = (tarefa) => {
    setTarefaSelecionada(tarefa);
    setVisivel(true);
};

   const editarTarefa = (id) => {
    const API_URL_EDITAR = `http://192.168.1.11:8000/api/alterarTarefa/${id}`; 
     // Validação simples
     if (!tarefaSelecionada?.tituloTarefa || !tarefaSelecionada?.descTarefa || !tarefaSelecionada?.statusTarefa || !tarefaSelecionada?.prioridadeTarefa || !tarefaSelecionada?.prazoTarefa) {
       Alert.alert('Atenção', 'Por favor, preencha todos os campos.');
       return;
     }
     const dadosTarefa = {
        tituloTarefa: tarefaSelecionada.tituloTarefa,
        descTarefa: tarefaSelecionada.descTarefa,
        statusTarefa: tarefaSelecionada.statusTarefa,
        prioridadeTarefa: tarefaSelecionada.prioridadeTarefa,
        prazoTarefa: tarefaSelecionada.prazoTarefa,
        tb_usuario_id: tarefaSelecionada.tb_usuario_id
   };
  
     axios.put(API_URL_EDITAR, dadosTarefa)
       .then((response) => {
         Alert.alert('Sucesso', 'Edição realizado com sucesso!');

       })
       .catch((err) => {
         console.error("Erro na requisição POST Axios:", err);
         Alert.alert('Erro' ,"Não foi possível realizar o cadastro.");
       })
       .finally(() => {
         setLoading(false);
       });
     };

  const getCorPrioridade = (prioridade) => {

    if (prioridade === 'Alta') return colors.primaryLight;

    if (prioridade === 'Média') return colors.warning;

    if (prioridade === 'Baixa') return colors.success;

    return colors.textMuted;
  };

  const getCorStatus = (status) => {

    if (status === 'Pendente') return colors.textMuted;

    if (status === 'Em andamento') return colors.warning;

    if (status === 'Concluido') return colors.success;

    return colors.text;
  };


  if (loading) {
    return (
      <View style={styles.centerLoading}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Carregando tarefas...</Text>
      </View>
    );
  }
  
  if (error) {
    return (
          <View style={styles.container}>

      <Header navigation={navigation} />

      <View style={styles.main}>

        <View style={styles.topo}>

          <Text style={styles.boasVindas}>
            Olá, o que planeja para hoje?
          </Text>

          <Text style={styles.subtitulo}>
            Você tem tarefas em andamento.
          </Text>

          <View style={styles.linha} />

          <Text style={styles.tituloSecao}>
            Tarefas:
          </Text>
        
        </View>
        </View>
    
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      <Header navigation={navigation} />

      <View style={styles.main}>

        <View style={styles.topo}>

          <Text style={styles.boasVindas}>
            Olá, o que planeja para hoje?
          </Text>

          <Text style={styles.subtitulo}>
            Você tem tarefas em andamento.
          </Text>

          <View style={styles.linha} />

          {/* <Text style={styles.tituloSecao}>
            Tarefa
          </Text> */}

        </View>

        <FlatList
          data={tarefas}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}

          renderItem={({ item }) => (



              <TouchableOpacity
                  onPress={() => abrirModal(item)}
                style={[
                  styles.item,

                  item.statusTarefa === 'Concluido' &&
                  styles.tarefaRealizadaColuna
                ]}
              >

                <Text
                  style={[
                    styles.coluna,

                    item.statusTarefa === 'Concluido' &&
                    styles.tarefaRealizada
                  ]}
                >

                  {item.tituloTarefa}

                </Text>

                <View style={styles.statusContainer}>

                  <Text
                    style={[
                      styles.ultimaColuna,
                      {
                        color: getCorStatus(
                          item.statusTarefa
                        )
                      }
                    ]}
                  >

                    {item.statusTarefa}

                  </Text>

                  <View
                    style={[
                      styles.statusBolinha,
                      {
                        backgroundColor: getCorStatus(
                          item.statusTarefa
                        )
                      }
                    ]}
                  />

                </View>

                {/* <TouchableOpacity onPress={() => navigation.navigate('Comentar')}>
                    <Image
                      source={require('./assets/comentar.png')}
                      style={styles.img}
                    />
                </TouchableOpacity>  */}

                  {/* <TouchableOpacity onPress={() => navigation.navigate('Comentar')}>
                    <Image
                      source={require('./assets/editar.png')}
                      style={styles.img}
                    />
                </TouchableOpacity>  */}

                  <TouchableOpacity onPress={(event) => {event.stopPropagation(); excluirTarefa(item.id);}}>
                    <Image
                      source={require('./assets/lixo.png')}
                      style={styles.img}
                    />
                </TouchableOpacity> 

              </TouchableOpacity>

          )}

          contentContainerStyle={{
            paddingBottom: 120
          }}
        />
      </View> 

      <Modal
    visible={visivel}
    transparent={true}
    animationType="fade"
    onRequestClose={() => setVisivel(false)}
>
    <View style={styles.overlay}>

        <View style={styles.modalBox}>

            <Text style={styles.tituloModal}>
                Detalhes da tarefa
            </Text>

            {tarefaSelecionada && (
                <>
              <TextInput
 placeholderTextColor={colors.placeholder}
                  style={styles.input}
                  value={tarefaSelecionada?.tituloTarefa || ''}
                  placeholder="Título da tarefa"
                  onChangeText={(texto) =>
                      setTarefaSelecionada({
                          ...tarefaSelecionada,
                          tituloTarefa: texto
                      })
                  }
              />

        <TextInput
 placeholderTextColor={colors.placeholder}
            style={[styles.input, styles.inputDescricao]}
            value={tarefaSelecionada.descTarefa || ''}
            placeholder="Descrição da tarefa"
            multiline
            onChangeText={(texto) =>
                setTarefaSelecionada({
                    ...tarefaSelecionada,
                    descTarefa: texto
                })
            }
        />

        <TextInput
 placeholderTextColor={colors.placeholder}
            style={styles.input}
            value={tarefaSelecionada.statusTarefa || ''}
            placeholder="Status"
            onChangeText={(texto) =>
                setTarefaSelecionada({
                    ...tarefaSelecionada,
                    statusTarefa: texto
                })
            }
        />

        <TextInput
 placeholderTextColor={colors.placeholder}
            style={styles.input}
            value={tarefaSelecionada.prioridadeTarefa || ''}
            placeholder="Prioridade"
            onChangeText={(texto) =>
                setTarefaSelecionada({
                    ...tarefaSelecionada,
                    prioridadeTarefa: texto
                })
            }
        />

        <TextInput
 placeholderTextColor={colors.placeholder}
            style={styles.input}
            value={tarefaSelecionada.prazoTarefa || ''}
            placeholder="Prazo"
            onChangeText={(texto) =>
                setTarefaSelecionada({
                    ...tarefaSelecionada,
                    prazoTarefa: texto
                })
            }
        />
    </>
            )}

            <View style={styles.botoesModal}>

            <TouchableOpacity
                style={styles.botaoComentar}
                onPress={() => navigation.navigate('Comentar')}
            >
                <Text style={styles.textoBotaoAcao}>Comentar</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.botaoFechar}
                onPress={() => setVisivel(false)}
            >
                <Text style={styles.textoBotaoFechar}>Fechar</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.botaoEditar}
                 onPress={(event) => {event.stopPropagation(); editarTarefa(tarefaSelecionada?.id);}}
            >
                <Text style={styles.textoBotaoAcao}>Alterar</Text>
            </TouchableOpacity>

            </View>



        </View>

    </View>
</Modal>

      <TouchableOpacity style={styles.botaoAdicionar} onPress={() => navigation.navigate('NovaTarefa')}>

        <Text style={styles.mais}>
          +
        </Text>

      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  main: {
    flex: 1,
    marginTop: 10,
  },

  topo: {
    paddingHorizontal: 20,
    marginBottom: 18,
  },

  boasVindas: {
    fontSize: 30,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 10,
    letterSpacing: 0.2,
  },

  subtitulo: {
    fontSize: 16,
    color: colors.textMuted,
    marginBottom: 18,
  },

  linha: {
    height: 3,
    width: 56,
    borderRadius: 2,
    backgroundColor: colors.primary,
    marginBottom: 6,
  },

  tituloSecao: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.text,
  },

  titulo: {
    fontSize: 25,
    color: colors.text,
    textAlign: 'center',
  },

  item: {
    padding: 18,
    marginBottom: 12,
    marginHorizontal: 16,
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,

    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    ...cardShadow,
  },

  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginRight: 6,
  },

  statusBolinha: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },

  coluna: {
    flex: 1,
    paddingHorizontal: 5,
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },

  ultimaColuna: {
    paddingHorizontal: 5,
    fontWeight: '700',
    fontSize: 13,
  },

  tarefaRealizada: {
    textDecorationLine: 'line-through',
    color: colors.placeholder,
  },

  tarefaRealizadaColuna: {
    backgroundColor: colors.bg,
    borderLeftColor: colors.success,
    opacity: 0.75,
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalBox: {
    width: '86%',
    backgroundColor: colors.surface,
    padding: 22,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    borderTopWidth: 3,
    borderTopColor: colors.primary,
    alignItems: 'center',
    gap: 16,
  },

  botaoAdicionar: {
    position: 'absolute',
    bottom: 25,
    right: 25,
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...glow,
  },

  mais: {
    color: colors.white,
    fontSize: 38,
    fontWeight: '700',
    marginTop: -3,
  },

  botoesModal: {
    flexDirection: 'row',
    gap: 10,
  },

  botaoExcluir: {
    backgroundColor: colors.primaryDark,
    paddingVertical: 11,
    paddingHorizontal: 18,
    borderRadius: 10,
  },

  botaoEditar: {
    backgroundColor: colors.primary,
    paddingVertical: 11,
    paddingHorizontal: 18,
    borderRadius: 10,
  },

  botaoComentar: {
    backgroundColor: colors.primaryDark,
    paddingVertical: 11,
    paddingHorizontal: 18,
    borderRadius: 10,
  },

  botaoFechar: {
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 11,
    paddingHorizontal: 18,
    borderRadius: 10,
  },

  textoBotaoAcao: {
    color: colors.white,
    fontWeight: '700',
  },

  textoBotaoFechar: {
    color: colors.textMuted,
    fontWeight: '700',
  },

  center: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: colors.bg,
    flexDirection: 'column',
  },

  centerLoading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.bg,
    flexDirection: 'column',
  },

  loadingText: {
    marginTop: 12,
    color: colors.textMuted,
  },

  errorText: {
    color: colors.primaryLight,
    fontSize: 16,
    fontWeight: '700',
  },

  img: {
    height: 26,
    width: 26,
  },

  input: {
    width: '100%',
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 16,
    backgroundColor: colors.surfaceAlt,
    color: colors.text,
  },

  inputDescricao: {
    height: 90,
    textAlignVertical: 'top',
  },

  tituloModal: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.primaryLight,
  },
});
