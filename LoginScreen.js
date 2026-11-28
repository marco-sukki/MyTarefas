import { colors, cardShadow, glow } from './theme';
import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image
} from 'react-native';

export default function LoginScreen({ navigation }) {
  return (
    <View style={styles.container}>

      <View style={styles.card}>

        <View style={{ alignItems:'center' }}>
          <Image
            source={require('./assets/logo.png')}
            style={styles.img}
          />
        </View>

        <Text style={styles.titulo}>
          Faça seu Login
        </Text>

        <Text style={styles.tituloInput}>
          Email
        </Text>

        <TextInput
 placeholderTextColor={colors.placeholder}
          style={styles.input}
          placeholder="Email"
          keyboardType="email-address"
        />

        <Text style={styles.tituloInput}>
          Senha
        </Text>

        <TextInput
 placeholderTextColor={colors.placeholder}
          style={styles.input}
          placeholder="Senha"
          secureTextEntry
        />

        <TouchableOpacity
          style={styles.botao}
          onPress={() => navigation.navigate('Drawer')}
        >
          <Text style={styles.textoBotao}>
            Entrar
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate('Cadastro')}
        >
          <Text style={styles.link}>
            Ainda não tem uma conta? Cadastre-se.
          </Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
    fontSize: 32,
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
    width: 300,
    marginBottom: 6,
    resizeMode: 'contain',
  },
});
