import React from 'react';
import { StyleSheet, Text, View, Image, ScrollView } from 'react-native';

export default function Tela1({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo}>Auto Mech+</Text>
      </View>

      <ScrollView contentContainerStyle={styles.conteudo}>
        <Text style={styles.subtitulo}>Nossos serviços</Text>

        <Image source={{uri: 'https://www.remaza.com.br/uploads/5cc85036-072a-485b-94f6-a487d471940c/troca-de-oleo-do-carro-remaza-consorcio_730x295.png'}} style={styles.imagem} resizeMode='contain' />
        <Text style={styles.descricao}>Troca de óleo e filtro</Text>

        <Image source={{uri: 'https://cdn.dealerspace.ai/sudoeste/Mantenha%20Seu%20Carro%20Seguro%20-%20Import%C3%A2ncia%20do%20Alinhamento%20e%20Balanceamento.png'}} style={styles.imagem} resizeMode='contain' />
        <Text style={styles.descricao}>Alinhamento e balanceamento</Text>

        <Image source={{uri: 'https://blog.dellavia.com.br/wp-content/uploads/2023/07/Manutencao-dos-Freios.jpg'}} style={styles.imagem} resizeMode='contain' />
        <Text style={styles.descricao}>Revisão dos freios</Text>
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
    marginTop: 8,
    marginBottom: 24,
    color: '#333',
  },

  imagem: {
    width: 300,
    height: 180,
  },
  
});