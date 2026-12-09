import { StyleSheet, Text, View } from 'react-native';
import { CORES } from './cores';
import Foto from './Foto';

// Cartão principal de destaque exibido no topo da tela inicial
export default function CardDestaque({ source, aspectRatio, imageLabel, eyebrow, title, description }) {
  return (
    <View style={styles.featureCard}>
      <Foto
        aspectRatio={aspectRatio}
        label={imageLabel}
        source={source}
        style={styles.featureImage}
      />
      <View style={styles.featureContent}>
        <Text style={styles.eyebrow}>{eyebrow}</Text>
        <Text style={styles.introTitle}>{title}</Text>
        <Text style={styles.bodyText}>{description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  featureCard: {
    backgroundColor: CORES.branco,
    borderColor: CORES.borda,
    borderWidth: 1,
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 14,
  },
  featureImage: {
    width: '100%',
  },
  featureContent: {
    padding: 16,
  },
  eyebrow: {
    color: CORES.verde,
    fontSize: 11,
    fontWeight: '800',
    marginBottom: 8,
  },
  introTitle: {
    color: CORES.texto,
    fontSize: 22,
    lineHeight: 29,
    fontWeight: '700',
    marginBottom: 9,
  },
  bodyText: {
    color: CORES.textoSecundario,
    fontSize: 15,
    lineHeight: 23,
  },
});
