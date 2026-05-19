import { Link } from "react-router";
import { Calendar, BookOpen, ArrowRight, CheckCircle2 } from "lucide-react";
import { getEventsByTerreiro, getTipsByTerreiro } from "../data/mockData";
import { motion } from "motion/react";
import { useAuth } from "../contexts/AuthContext";

export function Home() {
  const { user } = useAuth();
  const terreiroEvents = user ? getEventsByTerreiro(user.terreiro.id) : [];
  const terreiroTips = user ? getTipsByTerreiro(user.terreiro.id) : [];
  const upcomingEvents = terreiroEvents.slice(0, 3);
  const recentTips = terreiroTips.slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary via-accent to-sidebar">
        {/* Decorative patterns */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hero-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                <circle cx="50" cy="50" r="30" fill="none" stroke="white" strokeWidth="2" />
                <path d="M50 20 L80 50 L50 80 L20 50 Z" fill="none" stroke="white" strokeWidth="2" />
                <circle cx="50" cy="50" r="5" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hero-pattern)" />
          </svg>
        </div>

        <div className="relative z-10 text-center px-8 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="text-lg text-white/70 mb-3 uppercase tracking-wider">
              Bem-vindo de volta, {user?.name}
            </p>
            <h1 className="text-7xl mb-4 text-white tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
              {user?.terreiro.name || 'AXÉ'}
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Participe dos eventos e acesse o conhecimento da sua comunidade
            </p>
            <div className="flex gap-4 justify-center">
              <Link
                to="/eventos"
                className="px-8 py-4 bg-white text-primary rounded-lg hover:bg-white/90 transition-all shadow-xl hover:shadow-2xl hover:scale-105 duration-200"
              >
                Ver Eventos
              </Link>
              <Link
                to="/dicas"
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg hover:bg-white hover:text-primary transition-all duration-200"
              >
                Explorar Dicas
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Wave decoration */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 120 L0 40 Q300 0 600 40 T1200 40 L1200 120 Z" fill="#FBF7F0" />
          </svg>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20 px-8 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-5xl mb-2" style={{ fontFamily: 'var(--font-display)' }}>
              PRÓXIMOS EVENTOS
            </h2>
            <div className="w-24 h-1 bg-primary rounded-full"></div>
          </div>
          <Link to="/eventos" className="flex items-center gap-2 text-primary hover:gap-4 transition-all">
            Ver todos <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {upcomingEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link to={`/eventos/${event.id}`} className="group block">
                <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 bg-secondary text-foreground px-3 py-1 rounded-full text-sm font-medium">
                      {event.category}
                    </div>
                    {event.checklist && event.checklist.length > 0 && (
                      <div className="absolute bottom-4 right-4 bg-accent text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 shadow-lg">
                        <CheckCircle2 className="w-3 h-3" />
                        Checklist
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl mb-2 group-hover:text-primary transition-colors">
                      {event.title}
                    </h3>
                    <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
                      <Calendar className="w-4 h-4" />
                      {new Date(event.date).toLocaleDateString('pt-BR', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })}
                    </div>
                    <p className="text-muted-foreground text-sm line-clamp-2">
                      {event.description}
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Recent Tips */}
      <section className="py-20 px-8 max-w-7xl mx-auto bg-muted/30 -mx-8">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-5xl mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                DICAS RECENTES
              </h2>
              <div className="w-24 h-1 bg-accent rounded-full"></div>
            </div>
            <Link to="/dicas" className="flex items-center gap-2 text-accent hover:gap-4 transition-all">
              Ver todas <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentTips.map((tip, index) => (
              <motion.div
                key={tip.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link to={`/dicas/${tip.id}`} className="group block">
                  <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 h-full">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={tip.image}
                        alt={tip.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1 rounded-full text-sm font-medium">
                        {tip.category}
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl mb-2 group-hover:text-accent transition-colors">
                        {tip.title}
                      </h3>
                      <p className="text-muted-foreground text-sm line-clamp-3">
                        {tip.excerpt}
                      </p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
