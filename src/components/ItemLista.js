import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CORES } from './cores';
import Foto from './Foto';

// Item de lista clicável com miniatura, título, subtítulo opcional e descrição
export default function ItemLista({
  title,
  subtitle,
  description,
  image,
  onPress,
  numberOfLines = 3,
  thumbnailSize = 92,
}) {
  return (
    <TouchableOpacity accessibilityRole="button" onPress={onPress} style={styles.card}>
      <Foto
        label={title}
        source={image}
        style={[styles.thumbnail, { width: thumbnailSize, height: thumbnailSize }]}
      />
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        <Text numberOfLines={numberOfLines} style={styles.description}>
          {description}
        </Text>
      </View>
      <Text style={styles.chevron}>&gt;</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 110,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: CORES.branco,
    borderColor: CORES.borda,
    borderWidth: 1,
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 12,
    padding: 10,
  },
  thumbnail: {
    borderRadius: 10,
    marginRight: 12,
    overflow: 'hidden',
  },
  content: {
    flex: 1,
    alignSelf: 'center',
  },
  title: {
    color: CORES.texto,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitle: {
    color: CORES.textoSecundario,
    fontSize: 12,
    fontStyle: 'italic',
    marginBottom: 5,
  },
  description: {
    color: CORES.textoSecundario,
    fontSize: 12,
    lineHeight: 17,
  },
  chevron: {
    color: CORES.verde,
    fontSize: 25,
    fontWeight: '500',
    paddingHorizontal: 5,
  },
});
