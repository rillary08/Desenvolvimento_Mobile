import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import Slider from '@react-native-community/slider';
import CampoTexto from '../components/CampoTexto';
import CardInfo from '../components/CardInfo';
import { CORES } from '../components/cores';
import { ALL_ANIMALS, BIOMES } from '../data/biomas';
import { useAuth } from '../hooks/useAuth';
import { observarDiario, salvarRegistroDiario } from '../services/firestoreService';

const FORMULARIO_INICIAL = {
  name: '',
  email: '',
  city: '',
  observation: '',
  favoriteBiome: BIOMES[0].id,
  favoriteAnimal: ALL_ANIMALS[0].id,
  sightings: 0,
  rating: 5,
  visited: false,
  conservationTips: false,
};

// Formata timestamp do Firestore para exibição legível
function formatarData(criadoEm) {
  if (!criadoEm?.toDate) return 'Agora mesmo';
  return criadoEm.toDate().toLocaleString('pt-BR');
}

// Tela do diário com 4 inputs, 2 pickers, 2 sliders, 2 switches, 2 botões e histórico no Firestore
export default function DiarioScreen() {
  const { usuario } = useAuth();
  const [form, setForm] = useState(FORMULARIO_INICIAL);
  const [formError, setFormError] = useState('');
  const [salvando, setSalvando] = useState(false);
  const [mensagemSucesso, setMensagemSucesso] = useState('');
  const [historico, setHistorico] = useState([]);
  const [carregandoHistorico, setCarregandoHistorico] = useState(true);

  useEffect(() => {
    if (!usuario?.uid) {
      setHistorico([]);
      setCarregandoHistorico(false);
      return undefined;
    }

    setCarregandoHistorico(true);
    const unsubscribe = observarDiario(
      usuario.uid,
      (registros) => {
        setHistorico(registros);
        setCarregandoHistorico(false);
      },
      () => {
        setCarregandoHistorico(false);
      },
    );

    return unsubscribe;
  }, [usuario?.uid]);

  const updateForm = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    if (field === 'name' && value.trim()) setFormError('');
  };

  const clearForm = () => {
    setForm({ ...FORMULARIO_INICIAL });
    setFormError('');
    setMensagemSucesso('');
  };

  const submitForm = async () => {
    if (!form.name.trim()) {
      setFormError('Informe seu nome para enviar o registro.');
      setMensagemSucesso('');
      return;
    }

    setFormError('');
    setMensagemSucesso('');
    setSalvando(true);
    try {
      await salvarRegistroDiario(usuario.uid, {
        ...form,
        name: form.name.trim(),
        email: form.email.trim(),
        city: form.city.trim(),
        observation: form.observation.trim(),
      });
      setMensagemSucesso('Registro salvo no seu diário.');
      setForm({ ...FORMULARIO_INICIAL });
    } catch {
      setFormError('Não foi possível salvar o registro. Tente novamente.');
    } finally {
      setSalvando(false);
    }
  };

  const nomeBioma = (id) => BIOMES.find((biome) => biome.id === id)?.name ?? id;
  const nomeAnimal = (id) => ALL_ANIMALS.find((animal) => animal.id === id)?.name ?? id;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.flex}
    >
      <ScrollView
        contentContainerStyle={styles.diaryContent}
        keyboardShouldPersistTaps="handled"
        style={styles.flex}
      >
        <Text style={styles.diaryLead}>Registre um passeio e suas observações da natureza.</Text>

        <CampoTexto
          label="Nome"
          onChangeText={(value) => updateForm('name', value)}
          placeholder="Seu nome"
          value={form.name}
        />

        <CampoTexto
          autoCapitalize="none"
          keyboardType="email-address"
          label="E-mail"
          onChangeText={(value) => updateForm('email', value)}
          placeholder="voce@exemplo.com"
          value={form.email}
        />

        <CampoTexto
          label="Cidade"
          onChangeText={(value) => updateForm('city', value)}
          placeholder="Sua cidade"
          value={form.city}
        />

        <CampoTexto
          label="Observação"
          multiline
          onChangeText={(value) => updateForm('observation', value)}
          placeholder="O que chamou sua atenção?"
          value={form.observation}
        />

        <View style={styles.formField}>
          <Text style={styles.formLabel}>Bioma favorito</Text>
          <View style={styles.pickerWrap}>
            <Picker
              onValueChange={(value) => updateForm('favoriteBiome', value)}
              selectedValue={form.favoriteBiome}
              style={styles.picker}
            >
              {BIOMES.map((biome) => (
                <Picker.Item key={biome.id} label={biome.name} value={biome.id} />
              ))}
            </Picker>
          </View>
        </View>

        <View style={styles.formField}>
          <Text style={styles.formLabel}>Animal favorito</Text>
          <View style={styles.pickerWrap}>
            <Picker
              onValueChange={(value) => updateForm('favoriteAnimal', value)}
              selectedValue={form.favoriteAnimal}
              style={styles.picker}
            >
              {ALL_ANIMALS.map((animal) => (
                <Picker.Item
                  key={animal.id}
                  label={`${animal.name} · ${animal.biomeName}`}
                  value={animal.id}
                />
              ))}
            </Picker>
          </View>
        </View>

        <View style={styles.sliderBlock}>
          <Text style={styles.formLabel}>
            Animais avistados: <Text style={styles.sliderValue}>{form.sightings}</Text>
          </Text>
          <Slider
            maximumTrackTintColor={CORES.borda}
            maximumValue={20}
            minimumTrackTintColor={CORES.verde}
            minimumValue={0}
            onValueChange={(value) => updateForm('sightings', Math.round(value))}
            step={1}
            thumbTintColor={CORES.verde}
            value={form.sightings}
          />
        </View>

        <View style={styles.sliderBlock}>
          <Text style={styles.formLabel}>
            Nota do passeio: <Text style={styles.sliderValue}>{form.rating.toFixed(1)}</Text>
          </Text>
          <Slider
            maximumTrackTintColor={CORES.borda}
            maximumValue={10}
            minimumTrackTintColor={CORES.verde}
            minimumValue={0}
            onValueChange={(value) => updateForm('rating', Math.round(value * 2) / 2)}
            step={0.5}
            thumbTintColor={CORES.verde}
            value={form.rating}
          />
        </View>

        <View style={styles.toggleRow}>
          <Text style={styles.toggleLabel}>Já visitei esse bioma?</Text>
          <Switch
            onValueChange={(value) => updateForm('visited', value)}
            thumbColor={form.visited ? CORES.verde : '#F8FAF8'}
            trackColor={{ false: '#C9D2C8', true: '#A5C8A6' }}
            value={form.visited}
          />
        </View>

        <View style={styles.toggleRow}>
          <Text style={styles.toggleLabel}>Quero receber dicas de conservação</Text>
          <Switch
            onValueChange={(value) => updateForm('conservationTips', value)}
            thumbColor={form.conservationTips ? CORES.verde : '#F8FAF8'}
            trackColor={{ false: '#C9D2C8', true: '#A5C8A6' }}
            value={form.conservationTips}
          />
        </View>

        {formError ? (
          <Text accessibilityRole="alert" style={styles.errorText}>
            {formError}
          </Text>
        ) : null}
        {mensagemSucesso ? <Text style={styles.successText}>{mensagemSucesso}</Text> : null}

        <View style={styles.actionRow}>
          <TouchableOpacity
            accessibilityRole="button"
            disabled={salvando}
            onPress={submitForm}
            style={styles.primaryButton}
          >
            {salvando ? (
              <ActivityIndicator color={CORES.branco} />
            ) : (
              <Text style={styles.primaryButtonText}>Enviar</Text>
            )}
          </TouchableOpacity>
          <TouchableOpacity
            accessibilityRole="button"
            disabled={salvando}
            onPress={clearForm}
            style={styles.secondaryButton}
          >
            <Text style={styles.secondaryButtonText}>Limpar</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.historyTitle}>Histórico de registros</Text>

        {carregandoHistorico ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator color={CORES.verde} size="large" />
          </View>
        ) : historico.length === 0 ? (
          <Text style={styles.emptyText}>Nenhum registro enviado ainda.</Text>
        ) : (
          historico.map((registro) => (
            <CardInfo
              items={[
                { label: 'Data', value: formatarData(registro.criadoEm) },
                { label: 'Nome', value: registro.name || '—' },
                { label: 'E-mail', value: registro.email || '—' },
                { label: 'Cidade', value: registro.city || '—' },
                { label: 'Observação', value: registro.observation || '—' },
                { label: 'Bioma favorito', value: nomeBioma(registro.favoriteBiome) },
                { label: 'Animal favorito', value: nomeAnimal(registro.favoriteAnimal) },
                { label: 'Animais avistados', value: String(registro.sightings ?? 0) },
                { label: 'Nota do passeio', value: Number(registro.rating ?? 0).toFixed(1) },
                { label: 'Já visitou', value: registro.visited ? 'Sim' : 'Não' },
                { label: 'Quer dicas', value: registro.conservationTips ? 'Sim' : 'Não' },
              ]}
              key={registro.id}
              style={styles.summaryCard}
              title={registro.name || 'Registro'}
            />
          ))
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: CORES.fundo,
  },
  diaryContent: {
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 30,
  },
  diaryLead: {
    color: CORES.textoSecundario,
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 18,
  },
  formField: {
    marginBottom: 14,
  },
  formLabel: {
    color: CORES.texto,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 7,
  },
  pickerWrap: {
    minHeight: 52,
    overflow: 'hidden',
    borderColor: CORES.borda,
    borderWidth: 1,
    borderRadius: 10,
    backgroundColor: CORES.branco,
    justifyContent: 'center',
  },
  picker: {
    color: CORES.texto,
    height: 52,
    width: '100%',
  },
  sliderBlock: {
    marginBottom: 13,
  },
  sliderValue: {
    color: CORES.verde,
    fontWeight: '800',
  },
  toggleRow: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomColor: CORES.borda,
    borderBottomWidth: StyleSheet.hairlineWidth,
    marginBottom: 5,
  },
  toggleLabel: {
    flex: 1,
    color: CORES.texto,
    fontSize: 14,
    fontWeight: '600',
    paddingRight: 10,
  },
  errorText: {
    color: CORES.erro,
    fontSize: 13,
    fontWeight: '600',
    marginVertical: 10,
  },
  successText: {
    color: CORES.verde,
    fontSize: 13,
    fontWeight: '600',
    marginVertical: 10,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
    marginBottom: 20,
  },
  primaryButton: {
    flex: 1,
    minHeight: 48,
    borderRadius: 10,
    backgroundColor: CORES.verde,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: CORES.branco,
    fontSize: 15,
    fontWeight: '800',
  },
  secondaryButton: {
    flex: 1,
    minHeight: 48,
    borderRadius: 10,
    borderColor: CORES.verde,
    borderWidth: 1,
    backgroundColor: CORES.branco,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    color: CORES.verde,
    fontSize: 15,
    fontWeight: '800',
  },
  historyTitle: {
    color: CORES.texto,
    fontSize: 19,
    fontWeight: '800',
    marginBottom: 12,
  },
  loadingBox: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  emptyText: {
    color: CORES.textoSecundario,
    fontSize: 14,
    textAlign: 'center',
    paddingVertical: 12,
  },
  summaryCard: {
    marginBottom: 14,
  },
});
