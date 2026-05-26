import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function TelaInicial({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo}>Auto Mech+</Text>
      </View>

      <View style={styles.conteudo}>
        <Text style={styles.subtitulo}>Bem-vindo à Auto Mech+</Text>
        <Text style={styles.descricao}>Aqui você encontra qualidade, confiança e as melhores soluções em autopeças e veículos.</Text>
      </View>

      <View style={styles.links}>
        <TouchableOpacity style={styles.botao} onPress={() => navigation.navigate('Tela1')}>
          <Text style={styles.textobotao}>Serviços</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botao} onPress={() => navigation.navigate('Tela2')}>
          <Text style={styles.textobotao}>Veículos</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botao} onPress={() => navigation.navigate('Tela3')}>
          <Text style={styles.textobotao}>Localização</Text>
        </TouchableOpacity>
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
    marginTop: 90,
    alignItems: 'center',
    padding: 20,
  },

  subtitulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 2,
    color: '#0A2A43',
  },

  descricao: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 70,
    color: '#333',
  },

  links: {
    alignItems: 'center',
    marginBottom: 90,
    gap: 12,

  },

  botao: {
    backgroundColor: '#0A2A43',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 8,
    marginBottom: 12,
  },

  textobotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

});