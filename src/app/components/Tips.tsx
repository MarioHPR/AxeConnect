import { Link } from "react-router";
import { BookOpen, ArrowRight } from "lucide-react";
import { getTipsByTerreiro } from "../data/mockData";
import { motion } from "motion/react";
import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";

export function Tips() {
  const { user } = useAuth();
  const [filter, setFilter] = useState<string>("all");

  const tips = user ? getTipsByTerreiro(user.terreiro.id) : [];
  const categories = ["all", ...new Set(tips.map(t => t.category))];

  const filteredTips = filter === "all"
    ? tips
    : tips.filter(t => t.category === filter);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-accent to-sidebar text-white py-20 px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="tips-pattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M30 10 L50 30 L30 50 L10 30 Z" fill="none" stroke="white" strokeWidth="2" />
                <circle cx="30" cy="30" r="15" fill="none" stroke="white" strokeWidth="2" />
                <circle cx="30" cy="30" r="3" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#tips-pattern)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.h1
            className="text-6xl mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            DICAS & CONHECIMENTO
          </motion.h1>
          <motion.p
            className="text-xl text-white/90 max-w-2xl"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Aprenda sobre rituais, tradições e sabedoria ancestral das religiões de matriz africana
          </motion.p>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 px-8 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-3 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`
                  px-6 py-2 rounded-full transition-all duration-200
                  ${filter === cat
                    ? 'bg-accent text-white shadow-lg'
                    : 'bg-muted text-foreground hover:bg-muted/70'
                  }
                `}
              >
                {cat === "all" ? "Todos" : cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Tips Grid */}
      <section className="py-12 px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTips.map((tip, index) => (
            <motion.div
              key={tip.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <Link to={`/dicas/${tip.id}`} className="group block h-full">
                <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 h-full flex flex-col">
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={tip.image}
                      alt={tip.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent"></div>
                    <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1 rounded-full text-sm font-medium">
                      {tip.category}
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-2xl text-white" style={{ fontFamily: 'var(--font-display)' }}>
                        {tip.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-muted-foreground mb-4 flex-1">
                      {tip.excerpt}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        {new Date(tip.date).toLocaleDateString('pt-BR', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric'
                        })}
                      </span>
                      <div className="flex items-center gap-2 text-accent group-hover:gap-3 transition-all">
                        Ler mais <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
