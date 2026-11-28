import { colors, glow } from './theme';
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image
} from 'react-native';

export default function EnderecoScreen({ navigation }) {
  const [cep, setCep] = useState('');

  return (
    <ScrollView contentContainerStyle={styles.container}>
      
    <TouchableOpacity onPress={() => navigation.navigate('Home')}>
              <View style={{ display:'flex', alignItems:'center'}}>
        <Image source={require('./assets/logo.png')}style={styles.img}/>
      </View>
    </TouchableOpacity>

      <Text style={styles.title}>Consulta por CEP</Text>

  
      <Text style={styles.label}>CEP:</Text>
      <TextInput
 placeholderTextColor={colors.placeholder}
        style={styles.input}
        placeholder="Digite o CEP"
        value={cep}
        onChangeText={setCep}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Logradouro:</Text>
      <TextInput
 placeholderTextColor={colors.placeholder} style={styles.input} editable={false} />

      <Text style={styles.label}>Número:</Text>
      <TextInput
 placeholderTextColor={colors.placeholder} style={styles.input} editable={false} />

      <Text style={styles.label}>Complemento:</Text>
      <TextInput
 placeholderTextColor={colors.placeholder} style={styles.input} editable={false} />

      <Text style={styles.label}>Bairro:</Text>
      <TextInput
 placeholderTextColor={colors.placeholder} style={styles.input} editable={false} />

      <Text style={styles.label}>Cidade:</Text>
      <TextInput
 placeholderTextColor={colors.placeholder} style={styles.input} editable={false} />

      <Text style={styles.label}>Estado:</Text>
      <TextInput
 placeholderTextColor={colors.placeholder} style={styles.input} editable={false} />

            <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Buscar</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: colors.bg,
    padding: 22,
    justifyContent: 'center',
  },

  logo: {
    textAlign: 'center',
    fontSize: 28,
    fontWeight: '800',
    color: colors.primary,
    marginBottom: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 18,
    textAlign: 'center',
    marginTop: 14,
  },

  label: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 6,
    marginTop: 10,
  },

  input: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
    color: colors.text,
    borderRadius: 14,
    paddingVertical: 13,
    paddingHorizontal: 16,
    marginBottom: 4,
  },

  button: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 14,
    marginTop: 18,
    marginBottom: 10,
    alignItems: 'center',
    ...glow,
  },

  buttonText: {
    color: colors.white,
    fontWeight: '800',
    fontSize: 16,
    letterSpacing: 0.5,
  },

  img: {
    height: 150,
    width: 150,
    resizeMode: 'contain',
  },
});
