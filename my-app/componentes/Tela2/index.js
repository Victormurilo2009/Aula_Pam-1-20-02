import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image, ScrollView } from 'react-native';

export default function TelaInicial({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo}>Auto Mech+</Text>
      </View>

      <ScrollView contentContainerStyle={styles.conteudo}>
        <Text style={styles.subtitulo}>Nossos carros</Text>

        <Text style={styles.descricao}>Toyota Corolla</Text>
        <Image source={{uri: 'https://www.toyotacomunica.com.br/wp-content/uploads/2024/12/corollaGRS_1.jpeg'}} style={styles.imagem} resizeMode='contain' />

        <Text style={styles.descricao}>Ford Fiesta</Text>
        <Image source={{uri: 'https://tse4.mm.bing.net/th/id/OIP.ntYrA86JSNCfhsY66QM1ygHaE6?rs=1&pid=ImgDetMain&o=7&rm=3'}} style={styles.imagem} resizeMode='contain' />

        <Text style={styles.descricao}>Honda Civic</Text>
        <Image source={{uri: 'https://th.bing.com/th/id/OIP.4hvnrLyFnxQ_bT-lB60sxQHaEb?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3'}} style={styles.imagem} resizeMode='contain' />
      </ScrollView>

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

  tituloRodape: {
    fontSize: 12,
    color: '#FFFFFF',
  },

  titulo: {
    fontSize: 30,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  conteudo: {
    marginTop: 90,
    alignItems: 'center',
    padding: 20,
  },

  subtitulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20, 
    color: '#0A2A43',
  },

  descricao: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 70,
    color: '#333',
  },

  imagem: {
    width: 300,
    height: 180,
  },

});