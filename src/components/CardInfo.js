import { StyleSheet, Text, View } from 'react-native';
import { CORES } from './cores';

// Cartão de informações estruturadas em linhas rótulo/valor
export default function CardInfo({ title, items = [], style }) {
  return (
    <View style={[styles.card, title ? styles.cardWithTitle : null, style]}>
      {title ? <Text style={styles.title}>{title}</Text> : null}
      {items.map((item, index) => (
        <View
          key={`${item.label}-${index}`}
          style={[styles.row, index === items.length - 1 ? styles.lastRow : null]}
        >
          <Text style={styles.label}>{item.label}</Text>
          <Text style={styles.value}>{item.value}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: CORES.branco,
    borderColor: CORES.borda,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 4,
    marginBottom: 22,
  },
  cardWithTitle: {
    paddingTop: 16,
  },
  title: {
    color: CORES.verde,
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 8,
  },
  row: {
    paddingVertical: 11,
    borderBottomColor: CORES.divisor,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  label: {
    color: CORES.textoSecundario,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 3,
  },
  value: {
    color: CORES.texto,
    fontSize: 14,
    lineHeight: 20,
  },
});
