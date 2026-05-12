import { StyleSheet, Text, View } from 'react-native';

export default function TelaInicial() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo}>Prime Motors</Text>
      </View>

      <View style={styles.conteudo}>
        <Text style={styles.subtitulo}>Bem-vindo à Prime Motors</Text>
        <Text style={styles.descricao}>Aqui você encontra qualidade, confiança e as melhores soluções em autopeças e veículos.</Text>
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

  titulo: {
    fontSize: 30,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  conteudo: {
    flex: 1,
    justifyContent: 'center',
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
    color: '#333',
  },
});