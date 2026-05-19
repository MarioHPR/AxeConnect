import { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  terreiro: {
    id: string;
    name: string;
  };
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, terreiroId: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string) => {
    // Simulação de autenticação
    await new Promise(resolve => setTimeout(resolve, 800));

    // Mock user - em produção, viria do backend
    setUser({
      id: '1',
      name: 'Maria Silva',
      email: email,
      terreiro: {
        id: '1',
        name: 'Terreiro Axé Ilê Obá'
      }
    });
  };

  const register = async (name: string, email: string, password: string, terreiroId: string) => {
    // Simulação de registro
    await new Promise(resolve => setTimeout(resolve, 800));

    const terreiros = [
      { id: '1', name: 'Terreiro Axé Ilê Obá' },
      { id: '2', name: 'Terreiro Ilê Asé' },
      { id: '3', name: 'Casa de Oxalá' },
    ];

    const selectedTerreiro = terreiros.find(t => t.id === terreiroId) || terreiros[0];

    setUser({
      id: '1',
      name: name,
      email: email,
      terreiro: selectedTerreiro
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      register,
      logout,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
