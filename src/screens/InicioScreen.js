import { ScrollView, StyleSheet, Text } from 'react-native';
import CardDestaque from '../components/CardDestaque';
import CardInfo from '../components/CardInfo';
import { CORES } from '../components/cores';
import ItemLista from '../components/ItemLista';
import { BIOMES, IMAGE_ASPECT_RATIOS } from '../data/biomas';

// Itens resumidos da página inicial
const RESUMO_INICIAL = [
  { label: 'Total de biomas', value: '6' },
  { label: 'Animais catalogados', value: '12' },
  { label: 'Região', value: 'Brasil' },
  { label: 'Tema', value: 'Fauna dos biomas brasileiros' },
];

// Tela inicial com destaque e listagem dos biomas brasileiros
export default function InicioScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.scrollContent} style={styles.container}>
      <CardDestaque
        aspectRatio={IMAGE_ASPECT_RATIOS.amazonia}
        description="O Brasil reúne paisagens diversas, de florestas úmidas a campos e áreas alagadas. Cada bioma abriga espécies adaptadas às suas condições naturais."
        eyebrow="NATUREZA BRASILEIRA"
        imageLabel="Paisagem da Amazônia"
        source={BIOMES[0].image}
        title="Biomas do Brasil"
      />

      <CardInfo items={RESUMO_INICIAL} />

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
  sectionHeading: {
    color: CORES.texto,
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
  },
});
