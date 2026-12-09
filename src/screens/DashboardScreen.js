import { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import CampoTexto from '../components/CampoTexto';
import CardDestaque from '../components/CardDestaque';
import CardInfo from '../components/CardInfo';
import { CORES } from '../components/cores';
import ItemLista from '../components/ItemLista';
import { BIOMES, IMAGE_ASPECT_RATIOS } from '../data/biomas';
import { useDebounce } from '../hooks/useDebounce';
import { useFetch } from '../hooks/useFetch';
import { GRUPOS_FAUNA, listarEspecies } from '../services/api';

// Tela inicial com destaque, resumo, lista de biomas e catálogo da API iNaturalist
export default function DashboardScreen({ navigation }) {
  const [busca, setBusca] = useState('');
  const [grupoSelecionado, setGrupoSelecionado] = useState('');
  const termoDebounced = useDebounce(busca, 450);

  const { dados, carregando, erro, recarregar } = useFetch(
    (signal) => listarEspecies({ termo: termoDebounced, grupo: grupoSelecionado }, signal),
    [termoDebounced, grupoSelecionado],
  );

  const especies = Array.isArray(dados) ? dados : [];

  const resumoInicial = [
    { label: 'Total de biomas', value: '6' },
    { label: 'Animais catalogados', value: '12' },
    { label: 'Espécies carregadas da API', value: carregando ? '...' : String(especies.length) },
  ];

  const cabecalhoLista = (
    <View>
      <CardDestaque
        aspectRatio={IMAGE_ASPECT_RATIOS.amazonia}
        description="O Brasil reúne paisagens diversas, de florestas úmidas a campos e áreas alagadas. Cada bioma abriga espécies adaptadas às suas condições naturais."
        eyebrow="NATUREZA BRASILEIRA"
        imageLabel="Paisagem da Amazônia"
        source={BIOMES[0].image}
        title="Biomas do Brasil"
      />

      <CardInfo items={resumoInicial} />

      <Text style={styles.sectionHeading}>Biomas</Text>
      {BIOMES.map((biome) => (
        <ItemLista
          description={biome.description}
          image={biome.image}
          key={biome.id}
          onPress={() => navigation.navigate('Bioma', { biome })}
          title={biome.name}
        />
      ))}

      <Text style={styles.sectionHeadingApi}>Espécies da API</Text>
      <CampoTexto
        autoCapitalize="none"
        label="Buscar espécie"
        onChangeText={setBusca}
        placeholder="Ex.: onça, arara, lobo..."
        value={busca}
      />

      <View style={styles.filtrosRow}>
        {GRUPOS_FAUNA.map((grupo) => {
          const ativo = grupoSelecionado === grupo.id;
          return (
            <TouchableOpacity
              accessibilityRole="button"
              key={grupo.id || 'todos'}
              onPress={() => setGrupoSelecionado(grupo.id)}
              style={[styles.filtroBotao, ativo ? styles.filtroBotaoAtivo : null]}
            >
              <Text style={[styles.filtroTexto, ativo ? styles.filtroTextoAtivo : null]}>
                {grupo.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );

  const renderEstadoVazio = () => {
    if (carregando) {
      return (
        <View style={styles.estadoBox}>
          <ActivityIndicator color={CORES.verde} size="large" />
          <Text style={styles.estadoTexto}>Carregando espécies do iNaturalist...</Text>
        </View>
      );
    }

    if (erro) {
      return (
        <View style={styles.estadoBox}>
          <Text accessibilityRole="alert" style={styles.erroTexto}>
            {erro}
          </Text>
          <TouchableOpacity
            accessibilityRole="button"
            onPress={recarregar}
            style={styles.tentarNovamenteBotao}
          >
            <Text style={styles.tentarNovamenteTexto}>Tentar de novo</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return (
      <View style={styles.estadoBox}>
        <Text style={styles.estadoTexto}>Nenhuma espécie encontrada para os filtros atuais.</Text>
      </View>
    );
  };

  return (
    <FlatList
      contentContainerStyle={styles.scrollContent}
      data={!carregando && !erro ? especies : []}
      keyExtractor={(item) => item.id}
      keyboardShouldPersistTaps="handled"
      ListEmptyComponent={renderEstadoVazio}
      ListHeaderComponent={cabecalhoLista}
      renderItem={({ item }) => (
        <ItemLista
          description={item.grupo ? `Grupo: ${item.grupo}` : 'Registro do iNaturalist'}
          image={item.foto ? { uri: item.foto } : null}
          numberOfLines={2}
          onPress={() => navigation.navigate('Detalhes', { especie: item })}
          subtitle={item.nomeCientifico}
          thumbnailSize={80}
          title={item.nome}
        />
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
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 28,
  },
  sectionHeading: {
    color: CORES.texto,
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
  },
  sectionHeadingApi: {
    color: CORES.texto,
    fontSize: 20,
    fontWeight: '700',
    marginTop: 10,
    marginBottom: 12,
  },
  filtrosRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  filtroBotao: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: CORES.borda,
    backgroundColor: CORES.branco,
  },
  filtroBotaoAtivo: {
    backgroundColor: CORES.verde,
    borderColor: CORES.verde,
  },
  filtroTexto: {
    color: CORES.texto,
    fontSize: 13,
    fontWeight: '600',
  },
  filtroTextoAtivo: {
    color: CORES.branco,
    fontWeight: '700',
  },
  estadoBox: {
    backgroundColor: CORES.branco,
    borderColor: CORES.borda,
    borderWidth: 1,
    borderRadius: 14,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  estadoTexto: {
    color: CORES.textoSecundario,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
  },
  erroTexto: {
    color: CORES.erro,
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 12,
  },
  tentarNovamenteBotao: {
    backgroundColor: CORES.verde,
    borderRadius: 10,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  tentarNovamenteTexto: {
    color: CORES.branco,
    fontSize: 14,
    fontWeight: '700',
  },
});
