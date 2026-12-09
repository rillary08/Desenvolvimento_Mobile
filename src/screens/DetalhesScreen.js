import { useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CardInfo from '../components/CardInfo';
import { CORES } from '../components/cores';
import Foto from '../components/Foto';
import { ALL_ANIMALS, IMAGE_ASPECT_RATIOS } from '../data/biomas';
import { useFavoritos } from '../hooks/useFavoritos';
import { useFetch } from '../hooks/useFetch';
import { obterEspecie } from '../services/api';

// Tela de detalhes de espécie vinda da API, dos favoritos ou do catálogo local
export default function DetalhesScreen({ route }) {
  const itemRecebido = route.params?.especie || route.params?.animal || {};
  const origem = itemRecebido.origem || (itemRecebido.scientific ? 'local' : 'api');
  const id = String(itemRecebido.id || '');
  const isLocal = origem === 'local';

  const { ehFavorito, alternarFavorito } = useFavoritos();
  const [salvandoFavorito, setSalvandoFavorito] = useState(false);

  const { dados, carregando, erro, recarregar } = useFetch(
    (signal) => {
      if (isLocal || !id) return Promise.resolve(null);
      return obterEspecie(id, signal);
    },
    [id, isLocal],
  );

  const animalLocal = isLocal
    ? ALL_ANIMALS.find((animal) => animal.id === id) || itemRecebido
    : null;

  const especieAtual = isLocal
    ? {
        id,
        nome: animalLocal?.name || itemRecebido.nome || 'Espécie',
        nomeCientifico: animalLocal?.scientific || itemRecebido.nomeCientifico || '',
        descricao: animalLocal?.description || 'Descrição não disponível.',
        foto: animalLocal?.image || null,
        origem: 'local',
        diet: animalLocal?.diet,
        habitat: animalLocal?.habitat,
        conservation: animalLocal?.conservation,
        biomeName: animalLocal?.biomeName,
      }
    : {
        id,
        nome: dados?.nome || itemRecebido.nome || 'Espécie',
        nomeCientifico: dados?.nomeCientifico || itemRecebido.nomeCientifico || '',
        descricao: dados?.descricao || 'Carregando descrição...',
        foto: dados?.foto || itemRecebido.foto || null,
        grupo: dados?.grupo || itemRecebido.grupo || '',
        observacoes: dados?.observacoes ?? null,
        origem: 'api',
      };

  const favoritado = ehFavorito(id);

  const handleFavoritar = async () => {
    setSalvandoFavorito(true);
    try {
      await alternarFavorito({
        id: especieAtual.id,
        nome: especieAtual.nome,
        nomeCientifico: especieAtual.nomeCientifico,
        foto: typeof especieAtual.foto === 'string' ? especieAtual.foto : null,
        origem: especieAtual.origem,
      });
    } finally {
      setSalvandoFavorito(false);
    }
  };

  const infoExtra = isLocal
    ? [
        especieAtual.diet ? { label: 'Alimentação', value: especieAtual.diet } : null,
        especieAtual.habitat ? { label: 'Habitat', value: especieAtual.habitat } : null,
        especieAtual.conservation
          ? { label: 'Estado de conservação', value: especieAtual.conservation }
          : null,
        especieAtual.biomeName ? { label: 'Bioma', value: especieAtual.biomeName } : null,
      ].filter(Boolean)
    : [
        especieAtual.grupo ? { label: 'Grupo taxonômico', value: especieAtual.grupo } : null,
        especieAtual.observacoes !== null
          ? { label: 'Observações registradas', value: String(especieAtual.observacoes) }
          : null,
        { label: 'Fonte', value: 'API iNaturalist' },
      ].filter(Boolean);

  const sourceFoto =
    typeof especieAtual.foto === 'string'
      ? { uri: especieAtual.foto }
      : especieAtual.foto || null;

  const aspectRatio = isLocal ? IMAGE_ASPECT_RATIOS[id] || 1.4 : 1.4;

  return (
    <ScrollView contentContainerStyle={styles.scrollContent} style={styles.container}>
      <Foto
        aspectRatio={aspectRatio}
        label={especieAtual.nome}
        source={sourceFoto}
        style={styles.heroPhoto}
      />

      <View style={styles.topoRow}>
        <View style={styles.titulos}>
          <Text style={styles.detailTitle}>{especieAtual.nome}</Text>
          {especieAtual.nomeCientifico ? (
            <Text style={styles.scientificName}>{especieAtual.nomeCientifico}</Text>
          ) : null}
        </View>

        <TouchableOpacity
          accessibilityLabel={favoritado ? 'Desfavoritar espécie' : 'Favoritar espécie'}
          accessibilityRole="button"
          disabled={salvandoFavorito}
          onPress={handleFavoritar}
          style={[styles.favBotao, favoritado ? styles.favBotaoAtivo : null]}
        >
          <Ionicons
            color={favoritado ? CORES.branco : CORES.verde}
            name={favoritado ? 'heart' : 'heart-outline'}
            size={22}
          />
          <Text style={[styles.favTexto, favoritado ? styles.favTextoAtivo : null]}>
            {favoritado ? 'Favoritado' : 'Favoritar'}
          </Text>
        </TouchableOpacity>
      </View>

      {!isLocal && carregando ? (
        <View style={styles.loadingBox}>
          <ActivityIndicator color={CORES.verde} size="large" />
          <Text style={styles.loadingTexto}>Buscando detalhes da espécie...</Text>
        </View>
      ) : !isLocal && erro ? (
        <View style={styles.erroBox}>
          <Text accessibilityRole="alert" style={styles.erroTexto}>
            {erro}
          </Text>
          <TouchableOpacity accessibilityRole="button" onPress={recarregar} style={styles.retryBotao}>
            <Text style={styles.retryTexto}>Tentar de novo</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <Text style={styles.bodyText}>{especieAtual.descricao}</Text>
      )}

      {infoExtra.length > 0 ? <CardInfo items={infoExtra} style={styles.infoCard} /> : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: CORES.fundo,
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 28,
  },
  heroPhoto: {
    width: '100%',
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: CORES.fundoFoto,
    marginBottom: 16,
  },
  topoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 12,
  },
  titulos: {
    flex: 1,
  },
  detailTitle: {
    color: CORES.texto,
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 4,
  },
  scientificName: {
    color: CORES.textoSecundario,
    fontSize: 15,
    fontStyle: 'italic',
  },
  favBotao: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: CORES.verde,
    backgroundColor: CORES.branco,
    borderRadius: 24,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  favBotaoAtivo: {
    backgroundColor: CORES.verde,
  },
  favTexto: {
    color: CORES.verde,
    fontSize: 13,
    fontWeight: '700',
  },
  favTextoAtivo: {
    color: CORES.branco,
  },
  bodyText: {
    color: CORES.textoSecundario,
    fontSize: 15,
    lineHeight: 23,
  },
  loadingBox: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  loadingTexto: {
    color: CORES.textoSecundario,
    fontSize: 13,
    marginTop: 8,
  },
  erroBox: {
    backgroundColor: CORES.branco,
    borderColor: CORES.borda,
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  erroTexto: {
    color: CORES.erro,
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 10,
  },
  retryBotao: {
    backgroundColor: CORES.verde,
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 9,
  },
  retryTexto: {
    color: CORES.branco,
    fontSize: 14,
    fontWeight: '700',
  },
  infoCard: {
    marginTop: 18,
  },
});
