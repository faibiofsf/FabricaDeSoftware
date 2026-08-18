import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  // Rastro de inicialização para depuração
  console.log('Iniciando componente App da Fábrica de Software!');

  return (
    <View style={styles.containerExterno}>
      <View style={styles.containerInterno}>
        <Text style={styles.tituloApp}>Mentoria de Extensão - Aula 3</Text>
        <Text style={styles.descricao}>
          Nesta aula estamos aprendendo a estruturar componentes funcionais com
          Views e Texts aninhadas.
        </Text>
      </View>

      <View style={styles.containerDica}>
        <Text style={styles.textoDica}>
          💡 Dica de Debug: Sacuda o smartphone para abrir o menu oculto!
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  containerExterno: {
    flex: 1,
    backgroundColor: '#eef2f3',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  containerInterno: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    marginBottom: 20,
  },
  tituloApp: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
    textAlign: 'center',
  },
  descricao: {
    fontSize: 15,
    color: '#7f8c8d',
    lineHeight: 22,
    textAlign: 'justify',
  },
  containerDica: {
    backgroundColor: '#f39c12',
    padding: 12,
    borderRadius: 8,
    width: '100%',
  },
  textoDica: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
