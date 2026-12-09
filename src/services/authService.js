import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, db } from '../../firebaseConfig';

// Mensagens em português para códigos de erro comuns do Firebase Auth
const MENSAGENS_ERRO = {
  'auth/invalid-credential': 'E-mail ou senha inválidos.',
  'auth/email-already-in-use': 'Este e-mail já está cadastrado.',
  'auth/weak-password': 'A senha deve ter pelo menos 6 caracteres.',
  'auth/invalid-email': 'Informe um endereço de e-mail válido.',
  'auth/network-request-failed': 'Sem conexão com a internet. Tente novamente.',
  'auth/too-many-requests': 'Muitas tentativas. Aguarde alguns instantes e tente novamente.',
};

// Traduz o código de erro do Firebase para português
export function traduzirErro(code) {
  return MENSAGENS_ERRO[code] || 'Ocorreu um erro na autenticação. Tente novamente.';
}

// Cria conta, atualiza o nome de exibição e salva o perfil inicial no Firestore
export async function registrar(nome, email, senha) {
  const credencial = await createUserWithEmailAndPassword(auth, email.trim(), senha);
  await updateProfile(credencial.user, { displayName: nome.trim() });

  await setDoc(doc(db, 'users', credencial.user.uid), {
    nome: nome.trim(),
    email: email.trim(),
    criadoEm: serverTimestamp(),
    notificacoes: false,
  });

  return credencial.user;
}

// Autentica usuário existente com e-mail e senha
export async function entrar(email, senha) {
  const credencial = await signInWithEmailAndPassword(auth, email.trim(), senha);
  return credencial.user;
}

// Encerra a sessão do usuário autenticado
export async function sair() {
  await signOut(auth);
}
