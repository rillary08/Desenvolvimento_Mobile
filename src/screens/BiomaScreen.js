import { ScrollView, StyleSheet, Text } from 'react-native';
import CardInfo from '../components/CardInfo';
import { CORES } from '../components/cores';
import Foto from '../components/Foto';
import ItemLista from '../components/ItemLista';
import { IMAGE_ASPECT_RATIOS } from '../data/biomas';

// Tela de detalhes do bioma selecionado e seus animais
export default function BiomaScreen({ route, navigation }) {
  const { biome } = route.params;

  const infoBioma = [
    { label: 'Região principal', value: biome.region },
    { label: 'Clima', value: biome.climate },
    { label: 'Área territorial', value: biome.territory },
  ];

  return (
    <ScrollView contentContainerStyle={styles.scrollContent} style={styles.container}>
      <Foto
        aspectRatio={IMAGE_ASPECT_RATIOS[biome.id]}
        label={biome.name}
        source={biome.image}
        style={styles.heroPhoto}
      />

      <Text style={styles.detailTitle}>{biome.name}</Text>
      <Text style={styles.bodyText}>{biome.description}</Text>

      <CardInfo items={infoBioma} style={styles.infoCard} />

      <Text style={styles.animalsHeading}>Animais</Text>
      {biome.animals.map((animal) => (
        <ItemLista
          description={animal.description}
          image={animal.image}
          key={animal.id}
          numberOfLines={4}
          onPress={() =>
            navigation.navigate('Animal', {
              animal: { ...animal, biomeName: biome.name },
            })
          }
          subtitle={animal.scientific}
          thumbnailSize={84}
          title={animal.name}
        />
      ))}

      <Text style={styles.sourceNote}>
        Fonte: IBGE, Biomas e Sistema Costeiro-Marinho do Brasil, edição 2025 — consultado em 17/10/2026
      </Text>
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
    marginBottom: 18,
  },
  detailTitle: {
    color: CORES.texto,
    fontSize: 25,
    fontWeight: '800',
    marginBottom: 8,
  },
  bodyText: {
    color: CORES.textoSecundario,
    fontSize: 15,
    lineHeight: 23,
  },
  infoCard: {
    marginTop: 17,
  },
  animalsHeading: {
    color: CORES.verde,
    fontSize: 20,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 13,
  },
  sourceNote: {
    color: CORES.textoSecundario,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 8,
    marginBottom: 14,
  },
});
