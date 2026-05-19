import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import { Sparkles, Mail, Lock, User, Home, Loader2 } from "lucide-react";
import { motion } from "motion/react";

const TERREIROS = [
  { id: '1', name: 'Terreiro Axé Ilê Obá' },
  { id: '2', name: 'Terreiro Ilê Asé' },
  { id: '3', name: 'Casa de Oxalá' },
  { id: '4', name: 'Terreiro Oxóssi' },
  { id: '5', name: 'Ilê Axé Opó Afonjá' },
];

export function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [terreiroId, setTerreiroId] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await register(name, email, password, terreiroId);
      navigate("/inicio");
    } catch (error) {
      console.error("Erro ao registrar:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left side - Decorative */}
      <motion.div
        className="hidden lg:block flex-1 bg-gradient-to-br from-accent via-sidebar to-primary relative overflow-hidden"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="register-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                <path d="M50 10 L90 50 L50 90 L10 50 Z" fill="none" stroke="white" strokeWidth="2" />
                <circle cx="50" cy="50" r="25" fill="none" stroke="white" strokeWidth="2" />
                <circle cx="50" cy="50" r="10" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#register-pattern)" />
          </svg>
        </div>

        <div className="relative z-10 h-full flex items-center justify-center p-12 text-white">
          <div className="text-center">
            <h2 className="text-6xl mb-6" style={{ fontFamily: 'var(--font-display)' }}>
              JUNTE-SE À COMUNIDADE
            </h2>
            <p className="text-xl text-white/80 max-w-md mx-auto">
              Faça parte da rede que preserva e fortalece nossa ancestralidade
            </p>
          </div>
        </div>
      </motion.div>

      {/* Right side - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div
          className="w-full max-w-md"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-8">
            <Link to="/" className="inline-flex items-center gap-2 text-primary hover:opacity-80 transition-opacity mb-6">
              <Sparkles className="w-6 h-6" />
              <span className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>AXÉ</span>
            </Link>
            <h1 className="text-5xl mb-3" style={{ fontFamily: 'var(--font-display)' }}>
              CONECTE-SE
            </h1>
            <p className="text-muted-foreground text-lg">
              Crie sua conta e participe
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="name" className="block mb-2 text-foreground">
                Nome completo
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome"
                  required
                  className="w-full pl-12 pr-4 py-4 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block mb-2 text-foreground">
                E-mail
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  required
                  className="w-full pl-12 pr-4 py-4 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block mb-2 text-foreground">
                Senha
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  minLength={6}
                  className="w-full pl-12 pr-4 py-4 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                />
              </div>
            </div>

            <div>
              <label htmlFor="terreiro" className="block mb-2 text-foreground">
                Seu terreiro
              </label>
              <div className="relative">
                <Home className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                <select
                  id="terreiro"
                  value={terreiroId}
                  onChange={(e) => setTerreiroId(e.target.value)}
                  required
                  className="w-full pl-12 pr-4 py-4 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all appearance-none cursor-pointer"
                >
                  <option value="">Selecione seu terreiro</option>
                  {TERREIROS.map((terreiro) => (
                    <option key={terreiro.id} value={terreiro.id}>
                      {terreiro.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-white py-4 rounded-xl hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Criando conta...
                </>
              ) : (
                'Criar conta'
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-muted-foreground">
              Já tem uma conta?{' '}
              <Link to="/entrar" className="text-primary hover:underline">
                Entre aqui
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
