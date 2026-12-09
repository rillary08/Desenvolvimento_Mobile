import { StyleSheet, Text, TextInput, View } from 'react-native';
import { CORES } from './cores';

// Campo de formulário com rótulo, entrada de texto e mensagem de erro opcional
export default function CampoTexto({ label, erro, style, multiline, ...inputProps }) {
  return (
    <View style={styles.field}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput
        accessibilityLabel={label}
        multiline={multiline}
        placeholderTextColor={CORES.textoSecundario}
        style={[
          styles.input,
          multiline ? styles.multiline : null,
          erro ? styles.inputErro : null,
          style,
        ]}
        textAlignVertical={multiline ? 'top' : 'center'}
        {...inputProps}
      />
      {erro ? <Text style={styles.erro}>{erro}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    marginBottom: 14,
  },
  label: {
    color: CORES.texto,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 7,
  },
  input: {
    minHeight: 48,
    backgroundColor: CORES.branco,
    borderColor: CORES.borda,
    borderWidth: 1,
    borderRadius: 10,
    color: CORES.texto,
    fontSize: 15,
    paddingHorizontal: 13,
    paddingVertical: 11,
  },
  multiline: {
    minHeight: 100,
  },
  inputErro: {
    borderColor: CORES.erro,
  },
  erro: {
    color: CORES.erro,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 5,
  },
});
