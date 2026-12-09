import { Image, Platform, StyleSheet, Text, View } from 'react-native';
import { CORES } from './cores';

// Componente para exibir foto local com proporção preservada ou placeholder
export default function Foto({ source, style, label, aspectRatio, resizeMode = 'cover' }) {
  const frameStyle = [styles.photoFrame, style, aspectRatio ? { aspectRatio } : null];

  if (source) {
    return (
      <View style={frameStyle}>
        <Image
          accessibilityLabel={label}
          resizeMode={resizeMode}
          source={source}
          style={[styles.photoFill, Platform.OS === 'web' ? { objectFit: resizeMode } : null]}
        />
      </View>
    );
  }

  return (
    <View style={[frameStyle, styles.photoPlaceholder]}>
      <Text style={styles.placeholderTitle}>Foto indisponível</Text>
      <Text style={styles.placeholderSubtitle}>Imagem local ainda não adicionada</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  photoFrame: {
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: CORES.fundoFoto,
  },
  photoFill: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  photoPlaceholder: {
    backgroundColor: CORES.fundoPlaceholder,
    borderColor: CORES.borda,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  placeholderTitle: {
    color: CORES.verde,
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
  },
  placeholderSubtitle: {
    color: CORES.textoSecundario,
    fontSize: 10,
    textAlign: 'center',
    marginTop: 4,
  },
});
