import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import CampoTexto from '../components/CampoTexto';
import CardInfo from '../components/CardInfo';
import { CORES } from '../components/cores';
import { useAuth } from '../hooks/useAuth';
import { useFavoritos } from '../hooks/useFavoritos';
import { sair } from '../services/authService';
import {
  atualizarNomePerfil,
  atualizarPerfil,
  observarDiario,
  observarPerfil,
} from '../services/firestoreService';

// Tela de perfil com edição de nome, estatísticas e preferências no Firestore
export default function PerfilScreen() {
  const { usuario } = useAuth();
  const { favoritos } = useFavoritos();

  const [nomeInput, setNomeInput] = useState(usuario?.displayName || '');
  const [emailPerfil, setEmailPerfil] = useState(usuario?.email || '');
  const [notificacoes, setNotificacoes] = useState(false);
  const [totalDiario, setTotalDiario] = useState(0);
  const [salvandoNome, setSalvandoNome] = useState(false);
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');

  useEffect(() => {
    if (!usuario?.uid) return undefined;

    const unsubPerfil = observarPerfil(usuario.uid, (perfil) => {
      if (perfil) {
        if (perfil.nome) setNomeInput(perfil.nome);
        if (perfil.email) setEmailPerfil(perfil.email);
        setNotificacoes(Boolean(perfil.notificacoes));
      }
    });

    const unsubDiario = observarDiario(usuario.uid, (registros) => {
      setTotalDiario(registros.length);
    });

    return () => {
      unsubPerfil();
      unsubDiario();
    };
  }, [usuario?.uid]);

  const handleSalvarNome = async () => {
    if (!nomeInput.trim()) {
      setErro('Informe um nome válido.');
      setMensagem('');
      return;
    }

    setErro('');
    setMensagem('');
    setSalvandoNome(true);
    try {
      await atualizarNomePerfil(usuario.uid, nomeInput);
      setMensagem('Nome atualizado com sucesso.');
    } catch {
      setErro('Não foi possível atualizar o nome.');
    } finally {
      setSalvandoNome(false);
    }
  };

  const handleAlternarNotificacoes = async (valor) => {
    setNotificacoes(valor);
    try {
      await atualizarPerfil(usuario.uid, { notificacoes: valor });
    } catch {
      setNotificacoes(!valor);
      setErro('Não foi possível salvar a preferência.');
    }
  };

  const estatisticas = [
    { label: 'E-mail', value: emailPerfil || usuario?.email || '—' },
    { label: 'Espécies favoritas', value: String(favoritos.length) },
    { label: 'Registros no diário', value: String(totalDiario) },
  ];

  return (
    <ScrollView contentContainerStyle={styles.scrollContent} style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.titulo}>Dados da conta</Text>

        <CampoTexto
          label="Nome"
          onChangeText={setNomeInput}
          placeholder="Seu nome"
          value={nomeInput}
        />

        {erro ? (
          <Text accessibilityRole="alert" style={styles.erroTexto}>
            {erro}
          </Text>
        ) : null}
        {mensagem ? <Text style={styles.sucessoTexto}>{mensagem}</Text> : null}

        <TouchableOpacity
          accessibilityRole="button"
          disabled={salvandoNome}
          onPress={handleSalvarNome}
          style={styles.primaryButton}
        >
          {salvandoNome ? (
            <ActivityIndicator color={CORES.branco} />
          ) : (
            <Text style={styles.primaryButtonText}>Salvar nome</Text>
          )}
        </TouchableOpacity>
      </View>

      <CardInfo items={estatisticas} title="Resumo da atividade" />

      <View style={styles.card}>
        <View style={styles.toggleRow}>
          <Text style={styles.toggleLabel}>Receber dicas de conservação</Text>
          <Switch
            onValueChange={handleAlternarNotificacoes}
            thumbColor={notificacoes ? CORES.verde : '#F8FAF8'}
            trackColor={{ false: '#C9D2C8', true: '#A5C8A6' }}
            value={notificacoes}
          />
        </View>
      </View>

      <TouchableOpacity accessibilityRole="button" onPress={sair} style={styles.sairButton}>
        <Text style={styles.sairButtonText}>Sair</Text>
      </TouchableOpacity>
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
    paddingTop: 12,
    paddingBottom: 30,
  },
  card: {
    backgroundColor: CORES.branco,
    borderColor: CORES.borda,
    borderWidth: 1,
    borderRadius: 14,
    padding: 16,
    marginBottom: 18,
  },
  titulo: {
    color: CORES.verde,
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 12,
  },
  erroTexto: {
    color: CORES.erro,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 10,
  },
  sucessoTexto: {
    color: CORES.verde,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 10,
  },
  primaryButton: {
    minHeight: 46,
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
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  toggleLabel: {
    flex: 1,
    color: CORES.texto,
    fontSize: 14,
    fontWeight: '600',
    paddingRight: 10,
  },
  sairButton: {
    minHeight: 48,
    borderRadius: 10,
    borderColor: CORES.erro,
    borderWidth: 1,
    backgroundColor: CORES.branco,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sairButtonText: {
    color: CORES.erro,
    fontSize: 15,
    fontWeight: '800',
  },
});
