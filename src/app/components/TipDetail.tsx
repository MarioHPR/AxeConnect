import { useParams, Link } from "react-router";
import { ArrowLeft, BookOpen, Calendar, Share2 } from "lucide-react";
import { getTipsByTerreiro } from "../data/mockData";
import { motion } from "motion/react";
import { useAuth } from "../contexts/AuthContext";

export function TipDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const tips = user ? getTipsByTerreiro(user.terreiro.id) : [];
  const tip = tips.find(t => t.id === id);

  if (!tip) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl mb-4">Dica não encontrada</h2>
          <Link to="/dicas" className="text-accent hover:underline">
            Voltar para dicas
          </Link>
        </div>
      </div>
    );
  }

  const relatedTips = tips
    .filter(t => t.category === tip.category && t.id !== tip.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative h-[50vh] overflow-hidden">
        <img
          src={tip.image}
          alt={tip.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/50 to-transparent"></div>

        <div className="absolute top-8 left-8">
          <Link
            to="/dicas"
            className="flex items-center gap-2 text-white hover:text-secondary transition-colors bg-foreground/30 backdrop-blur-sm px-4 py-2 rounded-lg"
          >
            <ArrowLeft className="w-5 h-5" />
            Voltar
          </Link>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block bg-accent text-white px-4 py-2 rounded-lg font-medium mb-4">
                {tip.category}
              </div>
              <h1 className="text-5xl md:text-6xl text-white mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                {tip.title}
              </h1>
              <div className="flex items-center gap-4 text-white/80">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {new Date(tip.date).toLocaleDateString('pt-BR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Content */}
      <section className="py-16 px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="bg-white rounded-xl p-8 md:p-12 shadow-xl mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-muted-foreground mb-8 italic border-l-4 border-accent pl-6">
                {tip.excerpt}
              </p>
              <div className="text-foreground leading-relaxed whitespace-pre-line">
                {tip.content}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="flex gap-4 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
          >
            <button className="flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-xl hover:bg-accent/90 transition-all">
              <BookOpen className="w-5 h-5" />
              Salvar para ler depois
            </button>
            <button className="px-6 py-3 border-2 border-border rounded-xl hover:bg-muted transition-all flex items-center gap-2">
              <Share2 className="w-5 h-5" />
              Compartilhar
            </button>
          </motion.div>

          {/* Related Tips */}
          {relatedTips.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <h2 className="text-4xl mb-8" style={{ fontFamily: 'var(--font-display)' }}>
                DICAS RELACIONADAS
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedTips.map((relatedTip, index) => (
                  <motion.div
                    key={relatedTip.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                  >
                    <Link to={`/dicas/${relatedTip.id}`} className="group block">
                      <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                        <div className="relative h-40 overflow-hidden">
                          <img
                            src={relatedTip.image}
                            alt={relatedTip.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>
                        <div className="p-4">
                          <h3 className="text-lg mb-2 group-hover:text-accent transition-colors line-clamp-2">
                            {relatedTip.title}
                          </h3>
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {relatedTip.excerpt}
                          </p>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
