import { ScrollView, StyleSheet, Text } from 'react-native';
import CardInfo from '../components/CardInfo';
import { CORES } from '../components/cores';
import Foto from '../components/Foto';
import { IMAGE_ASPECT_RATIOS } from '../data/biomas';

// Tela com ficha completa da espécie selecionada
export default function AnimalScreen({ route }) {
  const { animal } = route.params;

  const fichaAnimal = [
    animal.diet ? { label: 'Alimentação', value: animal.diet } : null,
    animal.habitat ? { label: 'Habitat', value: animal.habitat } : null,
    animal.conservation ? { label: 'Estado de conservação', value: animal.conservation } : null,
    { label: 'Bioma em destaque', value: animal.biomeName },
  ].filter(Boolean);

  return (
    <ScrollView contentContainerStyle={styles.scrollContent} style={styles.container}>
      <Foto
        aspectRatio={IMAGE_ASPECT_RATIOS[animal.id]}
        label={animal.name}
        source={animal.image}
        style={styles.heroPhoto}
      />

      <Text style={styles.detailTitle}>{animal.name}</Text>
      <Text style={styles.scientificName}>{animal.scientific}</Text>
      <Text style={styles.bodyText}>{animal.description}</Text>

      <CardInfo items={fichaAnimal} style={styles.infoCard} />

      <Text style={styles.sourceNote}>
        Fonte: {animal.source} — consultado em 17/10/2026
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
  scientificName: {
    color: CORES.textoSecundario,
    fontSize: 15,
    fontStyle: 'italic',
    marginTop: -4,
    marginBottom: 12,
  },
  bodyText: {
    color: CORES.textoSecundario,
    fontSize: 15,
    lineHeight: 23,
  },
  infoCard: {
    marginTop: 17,
  },
  sourceNote: {
    color: CORES.textoSecundario,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 8,
    marginBottom: 14,
  },
});
