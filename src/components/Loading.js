import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { CORES } from './cores';

// Tela de carregamento exibida enquanto a autenticação inicializa
export default function Loading({ mensagem = 'Carregando...' }) {
  return (
    <View style={styles.container}>
      <ActivityIndicator color={CORES.verde} size="large" />
      {mensagem ? <Text style={styles.texto}>{mensagem}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: CORES.fundo,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  texto: {
    color: CORES.textoSecundario,
    fontSize: 14,
    marginTop: 12,
  },
});
