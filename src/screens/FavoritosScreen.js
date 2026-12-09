import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CORES } from '../components/cores';
import Foto from '../components/Foto';
import { ALL_ANIMALS } from '../data/biomas';
import { useFavoritos } from '../hooks/useFavoritos';

// Tela com a lista de espécies favoritadas no Firestore
export default function FavoritosScreen({ navigation }) {
  const { favoritos, carregando, alternarFavorito } = useFavoritos();

  const resolverFoto = (item) => {
    if (item.origem === 'local') {
      const local = ALL_ANIMALS.find((animal) => animal.id === item.id);
      return local?.image || null;
    }
    return item.foto ? { uri: item.foto } : null;
  };

  if (carregando) {
    return (
      <View style={styles.estadoContainer}>
        <ActivityIndicator color={CORES.verde} size="large" />
        <Text style={styles.estadoTexto}>Carregando favoritos...</Text>
      </View>
    );
  }

  return (
    <FlatList
      contentContainerStyle={styles.listaConteudo}
      data={favoritos}
      keyExtractor={(item) => item.id}
      ListEmptyComponent={
        <View style={styles.vazioCard}>
          <Ionicons color={CORES.textoSecundario} name="heart-outline" size={34} />
          <Text style={styles.vazioTitulo}>Nenhum favorito ainda</Text>
          <Text style={styles.estadoTexto}>
            Explore as espécies no Início e toque no coração para salvar suas favoritas.
          </Text>
        </View>
      }
      renderItem={({ item }) => (
        <View style={styles.card}>
          <TouchableOpacity
            accessibilityRole="button"
            onPress={() => navigation.navigate('Detalhes', { especie: item })}
            style={styles.cardPrincipal}
          >
            <Foto label={item.nome} source={resolverFoto(item)} style={styles.miniatura} />
            <View style={styles.textos}>
              <Text style={styles.titulo}>{item.nome}</Text>
              {item.nomeCientifico ? (
                <Text style={styles.cientifico}>{item.nomeCientifico}</Text>
              ) : null}
              <Text style={styles.origem}>
                {item.origem === 'local' ? 'Catálogo local' : 'API iNaturalist'}
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            accessibilityLabel={`Remover ${item.nome} dos favoritos`}
            accessibilityRole="button"
            onPress={() => alternarFavorito(item)}
            style={styles.removerBotao}
          >
            <Ionicons color={CORES.erro} name="trash-outline" size={20} />
          </TouchableOpacity>
        </View>
      )}
      style={styles.container}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: CORES.fundo,
  },
  listaConteudo: {
    flexGrow: 1,
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 28,
  },
  estadoContainer: {
    flex: 1,
    backgroundColor: CORES.fundo,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  estadoTexto: {
    color: CORES.textoSecundario,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
  },
  vazioCard: {
    backgroundColor: CORES.branco,
    borderColor: CORES.borda,
    borderWidth: 1,
    borderRadius: 14,
    padding: 24,
    alignItems: 'center',
    marginTop: 12,
  },
  vazioTitulo: {
    color: CORES.texto,
    fontSize: 17,
    fontWeight: '700',
    marginTop: 10,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: CORES.branco,
    borderColor: CORES.borda,
    borderWidth: 1,
    borderRadius: 14,
    marginBottom: 12,
    padding: 10,
  },
  cardPrincipal: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  miniatura: {
    width: 78,
    height: 78,
    borderRadius: 10,
    marginRight: 12,
  },
  textos: {
    flex: 1,
  },
  titulo: {
    color: CORES.texto,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 3,
  },
  cientifico: {
    color: CORES.textoSecundario,
    fontSize: 12,
    fontStyle: 'italic',
    marginBottom: 3,
  },
  origem: {
    color: CORES.verde,
    fontSize: 11,
    fontWeight: '700',
  },
  removerBotao: {
    padding: 10,
    marginLeft: 4,
  },
});
