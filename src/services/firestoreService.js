import { updateProfile } from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { auth, db } from '../../firebaseConfig';

// Lê o documento de perfil do usuário autenticado
export async function obterPerfil(uid) {
  const snap = await getDoc(doc(db, 'users', uid));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
}

// Atualiza campos do perfil do usuário em users/{uid}
export async function atualizarPerfil(uid, dados) {
  await setDoc(doc(db, 'users', uid), dados, { merge: true });
}

// Atualiza o nome no Firestore e no displayName do Firebase Auth
export async function atualizarNomePerfil(uid, nome) {
  const nomeLimpo = nome.trim();
  if (auth.currentUser) {
    await updateProfile(auth.currentUser, { displayName: nomeLimpo });
  }
  await atualizarPerfil(uid, { nome: nomeLimpo });
}

// Observa em tempo real o documento de perfil do usuário
export function observarPerfil(uid, aoAtualizar, aoErrar) {
  return onSnapshot(
    doc(db, 'users', uid),
    (snap) => {
      aoAtualizar(snap.exists() ? { id: snap.id, ...snap.data() } : null);
    },
    aoErrar,
  );
}

// Observa em tempo real a subcoleção users/{uid}/favoritos
export function observarFavoritos(uid, aoAtualizar, aoErrar) {
  const ref = collection(db, 'users', uid, 'favoritos');
  return onSnapshot(
    ref,
    (snapshot) => {
      const lista = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
      aoAtualizar(lista);
    },
    aoErrar,
  );
}

// Adiciona ou atualiza um item na subcoleção de favoritos
export async function adicionarFavorito(uid, item) {
  const id = String(item.id);
  await setDoc(doc(db, 'users', uid, 'favoritos', id), {
    id,
    nome: item.nome || item.name || '',
    nomeCientifico: item.nomeCientifico || item.scientific || '',
    foto: typeof item.foto === 'string' ? item.foto : null,
    origem: item.origem === 'local' ? 'local' : 'api',
  });
}

// Remove um item da subcoleção de favoritos
export async function removerFavorito(uid, id) {
  await deleteDoc(doc(db, 'users', uid, 'favoritos', String(id)));
}

// Salva um novo registro do diário em users/{uid}/diario
export async function salvarRegistroDiario(uid, registro) {
  await addDoc(collection(db, 'users', uid, 'diario'), {
    ...registro,
    criadoEm: serverTimestamp(),
  });
}

// Observa os registros do diário ordenados do mais recente ao mais antigo
export function observarDiario(uid, aoAtualizar, aoErrar) {
  const consulta = query(
    collection(db, 'users', uid, 'diario'),
    orderBy('criadoEm', 'desc'),
  );
  return onSnapshot(
    consulta,
    (snapshot) => {
      const registros = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
      aoAtualizar(registros);
    },
    aoErrar,
  );
}

// Lista todos os registros do diário para contagem pontual
export async function listarDiario(uid) {
  const consulta = query(
    collection(db, 'users', uid, 'diario'),
    orderBy('criadoEm', 'desc'),
  );
  const snapshot = await getDocs(consulta);
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
}
