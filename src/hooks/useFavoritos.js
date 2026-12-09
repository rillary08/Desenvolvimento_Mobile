import { useCallback, useEffect, useState } from 'react';
import {
  adicionarFavorito,
  observarFavoritos,
  removerFavorito,
} from '../services/firestoreService';
import { useAuth } from './useAuth';

// Hook que sincroniza os favoritos do usuário com o Firestore em tempo real
export function useFavoritos() {
  const { usuario } = useAuth();
  const [favoritos, setFavoritos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    if (!usuario?.uid) {
      setFavoritos([]);
      setCarregando(false);
      return;
    }

    setCarregando(true);
    const unsubscribe = observarFavoritos(
      usuario.uid,
      (lista) => {
        setFavoritos(lista);
        setCarregando(false);
      },
      () => {
        setCarregando(false);
      },
    );

    return unsubscribe;
  }, [usuario?.uid]);

  const ehFavorito = useCallback(
    (id) => favoritos.some((item) => String(item.id) === String(id)),
    [favoritos],
  );

  const alternarFavorito = useCallback(
    async (item) => {
      if (!usuario?.uid || !item?.id) return;
      const id = String(item.id);
      if (ehFavorito(id)) {
        await removerFavorito(usuario.uid, id);
      } else {
        await adicionarFavorito(usuario.uid, item);
      }
    },
    [usuario?.uid, ehFavorito],
  );

  return { favoritos, carregando, alternarFavorito, ehFavorito };
}
