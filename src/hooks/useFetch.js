import { useCallback, useEffect, useRef, useState } from 'react';

// Hook genérico para requisições assíncronas com cancelamento via AbortController
export function useFetch(funcao, dependencias = []) {
  const [dados, setDados] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [gatilho, setGatilho] = useState(0);
  const funcaoRef = useRef(funcao);
  funcaoRef.current = funcao;

  const recarregar = useCallback(() => {
    setGatilho((valor) => valor + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setCarregando(true);
    setErro(null);

    (async () => {
      try {
        const resultado = await funcaoRef.current(controller.signal);
        if (!controller.signal.aborted) {
          setDados(resultado);
          setCarregando(false);
        }
      } catch (error) {
        if (error?.name === 'AbortError' || controller.signal.aborted) {
          return;
        }
        setErro(error?.message || 'Erro ao carregar informações.');
        setCarregando(false);
      }
    })();

    return () => {
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...dependencias, gatilho]);

  return { dados, carregando, erro, recarregar };
}
