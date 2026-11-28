import { colors, glow } from './theme';
import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
  ActivityIndicator,
  Alert,
  TextInput,
} from 'react-native';
import axios from 'axios';

import Header from './header';

// para dar certo, iniciar com php artisan serve --host=0.0.0.0
const API_URL = 'http://192.168.1.11.:8000/api/Usuario'; 

export default function UsuarioScreen({ navigation }) {

  const [usuario, setUsuario] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {

      axios.get(API_URL)
      .then((response) => {
        setUsuario(response.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erro na requisição Axios:", err);
        setError('Não foi possível carregar seu perfil.');
        setLoading(false);
      });

  }, []);

  
  const excluirUsuario = (id) =>{
    const API_URL_EXCLUIR = `http://192.168.1.11:8000/api/deletarUsuario/${id}`;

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

    const editarUsuario = (id) => {
          const API_URL_EDITAR = `http://192.168.1.11:8000/api/alterarTUsuario/${id}`; 

    // Validação simples
    if (
        !usuario?.nomeUsuario ||
        !usuario?.emailUsuario ||
        !usuario?.datanascUsuario ||
        !usuario?.cepUsuario ||
        !usuario?.logradouroUsuario ||
        !usuario?.numlogradouroUsuario ||
        !usuario?.complementoUsuario ||
        !usuario?.bairroUsuario ||
        !usuario?.cidadeUsuario ||
        !usuario?.estadoUsuario
    ) {
      Alert.alert('Atenção', 'Por favor, preencha todos os campos.');
      return;
    }
    const dadosUsuario = {
        nomeUsuario: usuario.nomeUsuario,
        emailUsuario: usuario.emailUsuario,
        senhaUsuario: usuario.senhaUsuario,
        datanascUsuario: usuario.datanascUsuario,
        cepUsuario: usuario.cepUsuario,
        logradouroUsuario: usuario.logradouroUsuario,
        numlogradouroUsuario: usuario.numlogradouroUsuario,
        complementoUsuario: usuario.complementoUsuario,
        bairroUsuario: usuario.bairroUsuario,
        cidadeUsuario: usuario.cidadeUsuario,
        estadoUsuario: usuario.estadoUsuario
  };
  axios.put(API_URL_EDITAR, dadosUsuario)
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

 

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Carregando contatos...</Text>
      </View>
    );
  }
  
  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (

    <View style={styles.container}>

      <Header navigation={navigation} />

{usuario && (

<View style={styles.main}>

  <View style={styles.item}>

    <View style={styles.partefoto}>

      <Image
        source={require('./assets/Perfil2.jpeg')}
        style={styles.foto}
      />

      <Text style={styles.alterarFoto}>
        Alterar
      </Text>

      <Text style={styles.textFoto}>
        Foto de perfil
      </Text>

    </View>

    <View style={styles.infosUsuario}>

<View style={styles.infosUsuario}>

    <Text style={styles.tituloInfo}>
        Nome:
    </Text>

    <TextInput
 placeholderTextColor={colors.placeholder}
        style={styles.input}
        value={usuario.nomeUsuario || ''}
        onChangeText={(texto) =>
            setUsuario({
                ...usuario,
                nomeUsuario: texto
            })
        }
    />

</View>

<View style={styles.infosUsuario}>

    <Text style={styles.tituloInfo}>
        Email:
    </Text>

    <TextInput
 placeholderTextColor={colors.placeholder}
        style={styles.input}
        value={usuario.emailUsuario || ''}
        onChangeText={(texto) =>
            setUsuario({
                ...usuario,
                emailUsuario: texto
            })
        }
        keyboardType="email-address"
        autoCapitalize="none"
    />

</View>

    </View>

    <View style={styles.infosUsuario}>

      <Text style={styles.tituloInfo}>
        Nascimento:
      </Text>

<TextInput
 placeholderTextColor={colors.placeholder}
    style={styles.input}
    value={usuario.datanascUsuario || ''}
    onChangeText={(texto) =>
        setUsuario({
            ...usuario,
            datanascUsuario: texto
        })
    }
    placeholder="Data de nascimento"
    keyboardType="numeric"
/>

    </View>

    <View style={styles.areaBotoes}>

  <TouchableOpacity
    style={styles.botaoEditar}
  >

    <Text style={styles.textoBotao} onPress={(event) => {event.stopPropagation(); editarUsuario(usuario.id);}}>
       alterar
    </Text>

  </TouchableOpacity>

  <TouchableOpacity
    style={styles.botaoExcluir}
  >

    <Text style={styles.textoBotao} onPress={() => excluirUsuario(usuario.id)}>
      Excluir
    </Text>

  </TouchableOpacity>

    <TouchableOpacity
    style={styles.botaoSair}
    onPress={() =>
      navigation.navigate(
        'Login'
      )
    }
  >

    <Text style={styles.textoBotaoSair}>
      Sair
    </Text>

  </TouchableOpacity>

</View> 

  </View>

</View>

)}

    </View>

  );

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },

  foto: {
    width: 144,
    height: 160,
    resizeMode: 'contain',
    alignSelf: 'center',
    borderWidth: 3,
    borderColor: colors.primary,
    borderRadius: 100,
    opacity: 0.5,
  },

  main: {
    flex: 1,
  },

  item: {
    flexDirection: 'column',
    gap: 24,
    alignItems: 'stretch',
  },

  textUsuario: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.text,
  },

  partefoto: {
    backgroundColor: colors.surface,
    borderBottomWidth: 3,
    borderBottomColor: colors.primary,
    width: '100%',
    padding: 30,
    gap: 70,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'stretch',
  },

  infosUsuario: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    marginBottom: 6,
    backgroundColor: colors.bg,
  },

  tituloInfo: {
    fontSize: 13,
    color: colors.textMuted,
    marginBottom: 6,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },

  alterarFoto: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: -160,
  },

  textFoto: {
    color: colors.textMuted,
    fontSize: 16,
    textAlign: 'center',
  },

  areaBotoes: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginTop: 24,
    marginBottom: 40,
  },

  botaoEditar: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 26,
    borderRadius: 12,
    ...glow,
  },

  botaoExcluir: {
    backgroundColor: colors.primaryDark,
    paddingVertical: 12,
    paddingHorizontal: 26,
    borderRadius: 12,
  },

  botaoSair: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 26,
    borderRadius: 12,
  },

  textoBotao: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '800',
  },

  textoBotaoSair: {
    color: colors.primaryLight,
    fontSize: 16,
    fontWeight: '800',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.bg,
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

  input: {
    width: '100%',
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 16,
    backgroundColor: colors.surface,
    color: colors.text,
  },

  inputDescricao: {
    height: 90,
    textAlignVertical: 'top',
  },
});
