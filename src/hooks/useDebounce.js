import { useEffect, useState } from 'react';

// Atrasa a propagação de um valor para evitar chamadas excessivas durante digitação
export function useDebounce(valor, atraso = 400) {
  const [valorDebounced, setValorDebounced] = useState(valor);

  useEffect(() => {
    const timer = setTimeout(() => {
      setValorDebounced(valor);
    }, atraso);

    return () => clearTimeout(timer);
  }, [valor, atraso]);

  return valorDebounced;
}
