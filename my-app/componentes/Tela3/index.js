import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import { WebView } from 'react-native-webview';

export default function TelaInicial({ navigation }) {
  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.titulo}>Auto Mech+</Text>
      </View>

      <View style={styles.conteudo}>
        <Text style={styles.subtitulo}>Nossa localização</Text>
        <Text style={styles.descricao}>Av. Paulista, 1000 - São Paulo/SP</Text>
      </View>

      <View style={styles.rodape}>
        <Text style={styles.tituloRodape}>📞 (15) 99999-9999 ✉ contato@autoMech+.com</Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EDEDED',
  },

  header: {
    width: '100%',
    height: 80,
    backgroundColor: '#0A2A43',
    justifyContent: 'center',
    alignItems: 'center',
  },

  rodape: {
    width: '100%',
    height: 80,
    backgroundColor: '#0A2A43',      
    justifyContent: 'center',
    alignItems: 'center',
  },

  titulo: {
    fontSize: 30,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  tituloRodape: {
    fontSize: 12,
    color: '#FFFFFF',
  },

  conteudo: {
    flex: 1,                         
    alignItems: 'center',
    padding: 20,
  },

  subtitulo: {
    fontSize: 28,
    marginTop: 130,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#0A2A43',
  },

  descricao: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 20,                  
    color: '#333',
  },

});