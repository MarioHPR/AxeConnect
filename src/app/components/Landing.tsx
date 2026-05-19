import { Link } from "react-router";
import { Sparkles } from "lucide-react";
import { motion } from "motion/react";

export function Landing() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-primary via-accent to-sidebar">
      {/* Decorative patterns */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="landing-pattern" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
              <circle cx="60" cy="60" r="40" fill="none" stroke="white" strokeWidth="2" />
              <path d="M60 20 L100 60 L60 100 L20 60 Z" fill="none" stroke="white" strokeWidth="2" />
              <circle cx="60" cy="60" r="8" fill="white" />
              <circle cx="60" cy="20" r="4" fill="white" />
              <circle cx="100" cy="60" r="4" fill="white" />
              <circle cx="60" cy="100" r="4" fill="white" />
              <circle cx="20" cy="60" r="4" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#landing-pattern)" />
        </svg>
      </div>

      <div className="relative z-10 text-center px-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div className="w-32 h-32 bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center border-4 border-white/20 shadow-2xl">
              <Sparkles className="w-20 h-20 text-white" />
            </div>
          </div>

          {/* Title */}
          <h1 className="text-9xl mb-6 text-white tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
            AXÉ
          </h1>

          <p className="text-2xl text-white/90 mb-4 max-w-2xl mx-auto">
            Plataforma de Conexão e Cultura
          </p>

          <p className="text-lg text-white/70 mb-12 max-w-2xl mx-auto">
            Participe dos eventos e acesse conhecimentos do seu terreiro. Uma comunidade unida pela ancestralidade e tradição afro-brasileira.
          </p>

          {/* CTA Buttons */}
          <div className="flex gap-6 justify-center flex-col sm:flex-row">
            <Link
              to="/entrar"
              className="px-10 py-5 bg-white text-primary rounded-xl hover:bg-white/90 transition-all shadow-2xl hover:shadow-3xl hover:scale-105 duration-200 text-lg"
            >
              Entrar
            </Link>
            <Link
              to="/conectar"
              className="px-10 py-5 bg-transparent border-3 border-white text-white rounded-xl hover:bg-white hover:text-primary transition-all duration-200 text-lg"
            >
              Conecte-se
            </Link>
          </div>

          {/* Features */}
          <motion.div
            className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl text-white mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                EVENTOS
              </h3>
              <p className="text-white/70 text-sm">
                Acompanhe celebrações, cerimônias e workshops do seu terreiro
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl text-white mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                CONHECIMENTO
              </h3>
              <p className="text-white/70 text-sm">
                Acesse dicas, rituais e sabedoria ancestral compartilhada
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl text-white mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                COMUNIDADE
              </h3>
              <p className="text-white/70 text-sm">
                Conecte-se com membros da sua casa e fortaleça os laços
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
