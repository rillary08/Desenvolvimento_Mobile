import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../../firebaseConfig';

// Contexto que compartilha o estado de autenticação pelo aplicativo
const AuthContext = createContext({ usuario: null, carregando: true });

// Provedor que observa alterações de login/logout no Firebase Auth
export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUsuario(user);
      setCarregando(false);
    });
    return unsubscribe;
  }, []);

  return (
    <AuthContext.Provider value={{ usuario, carregando }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook customizado para acessar usuário autenticado e estado de carregamento
export function useAuth() {
  return useContext(AuthContext);
}
