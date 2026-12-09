import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import CampoTexto from '../components/CampoTexto';
import { CORES } from '../components/cores';
import { entrar, traduzirErro } from '../services/authService';

// Valida formato básico de e-mail
const EMAIL_REGEX = /^\S+@\S+\.\S+$/;

// Tela de login com e-mail e senha
export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  const handleLogin = async () => {
    if (!EMAIL_REGEX.test(email.trim())) {
      setErro('Informe um endereço de e-mail válido.');
      return;
    }
    if (senha.length < 6) {
      setErro('A senha deve ter no mínimo 6 caracteres.');
      return;
    }

    setErro('');
    setCarregando(true);
    try {
      await entrar(email, senha);
    } catch (error) {
      setErro(traduzirErro(error?.code));
    } finally {
      setCarregando(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.flex}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <Text style={styles.eyebrow}>FAUNA DOS BIOMAS BRASILEIROS</Text>
          <Text style={styles.title}>Entrar</Text>
          <Text style={styles.subtitle}>Acesse sua conta para explorar biomas e registrar observações.</Text>

          <CampoTexto
            autoCapitalize="none"
            keyboardType="email-address"
            label="E-mail"
            onChangeText={setEmail}
            placeholder="voce@exemplo.com"
            value={email}
          />

          <CampoTexto
            label="Senha"
            onChangeText={setSenha}
            placeholder="Mínimo 6 caracteres"
            secureTextEntry
            value={senha}
          />

          {erro ? (
            <Text accessibilityRole="alert" style={styles.errorText}>
              {erro}
            </Text>
          ) : null}

          <TouchableOpacity
            accessibilityRole="button"
            disabled={carregando}
            onPress={handleLogin}
            style={[styles.primaryButton, carregando ? styles.buttonDisabled : null]}
          >
            {carregando ? (
              <ActivityIndicator color={CORES.branco} />
            ) : (
              <Text style={styles.primaryButtonText}>Entrar</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            accessibilityRole="button"
            disabled={carregando}
            onPress={() => navigation.navigate('Registro')}
            style={styles.linkButton}
          >
            <Text style={styles.linkText}>Não tem conta? Cadastre-se</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: CORES.fundo,
  },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: CORES.branco,
    borderColor: CORES.borda,
    borderWidth: 1,
    borderRadius: 16,
    padding: 20,
  },
  eyebrow: {
    color: CORES.verde,
    fontSize: 11,
    fontWeight: '800',
    marginBottom: 6,
  },
  title: {
    color: CORES.texto,
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 6,
  },
  subtitle: {
    color: CORES.textoSecundario,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 18,
  },
  errorText: {
    color: CORES.erro,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 12,
  },
  primaryButton: {
    minHeight: 48,
    borderRadius: 10,
    backgroundColor: CORES.verde,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  primaryButtonText: {
    color: CORES.branco,
    fontSize: 15,
    fontWeight: '800',
  },
  linkButton: {
    marginTop: 16,
    alignItems: 'center',
  },
  linkText: {
    color: CORES.verde,
    fontSize: 14,
    fontWeight: '700',
  },
});
