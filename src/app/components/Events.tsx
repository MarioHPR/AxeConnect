import { Link } from "react-router";
import { Calendar, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { getEventsByTerreiro } from "../data/mockData";
import { motion } from "motion/react";
import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";

export function Events() {
  const { user } = useAuth();
  const [filter, setFilter] = useState<string>("all");

  const events = user ? getEventsByTerreiro(user.terreiro.id) : [];
  const categories = ["all", ...new Set(events.map(e => e.category))];

  const filteredEvents = filter === "all"
    ? events
    : events.filter(e => e.category === filter);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-primary to-accent text-white py-20 px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="event-pattern" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <circle cx="40" cy="40" r="20" fill="none" stroke="white" strokeWidth="2" />
                <rect x="20" y="20" width="40" height="40" fill="none" stroke="white" strokeWidth="2" transform="rotate(45 40 40)" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#event-pattern)" />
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
            EVENTOS
          </motion.h1>
          <motion.p
            className="text-xl text-white/90 max-w-2xl"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Participe das celebrações, cerimônias e workshops que fortalecem nossa comunidade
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
                    ? 'bg-primary text-white shadow-lg'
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

      {/* Events List */}
      <section className="py-12 px-8 max-w-7xl mx-auto">
        <div className="space-y-6">
          {filteredEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <Link to={`/eventos/${event.id}`} className="group">
                <div className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col md:flex-row">
                  <div className="relative w-full md:w-80 h-64 md:h-auto overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-secondary text-foreground px-4 py-2 rounded-lg font-medium shadow-lg">
                      {event.category}
                    </div>
                  </div>

                  <div className="flex-1 p-8 flex flex-col justify-between">
                    <div>
                      <h3 className="text-3xl mb-4 group-hover:text-primary transition-colors" style={{ fontFamily: 'var(--font-display)' }}>
                        {event.title}
                      </h3>
                      <p className="text-muted-foreground mb-6">
                        {event.description}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-foreground">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Calendar className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Data</p>
                          <p className="font-medium">
                            {new Date(event.date).toLocaleDateString('pt-BR', {
                              day: 'numeric',
                              month: 'long',
                              year: 'numeric'
                            })}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-foreground">
                        <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                          <Clock className="w-5 h-5 text-accent" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Horário</p>
                          <p className="font-medium">{event.time}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-foreground">
                        <div className="w-10 h-10 bg-secondary/20 rounded-lg flex items-center justify-center">
                          <MapPin className="w-5 h-5 text-secondary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Local</p>
                          <p className="font-medium">{event.location}</p>
                        </div>
                      </div>

                      {event.checklist && event.checklist.length > 0 && (
                        <div className="flex items-center gap-3 text-foreground pt-3 border-t border-border">
                          <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                            <CheckCircle2 className="w-5 h-5 text-accent" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm text-muted-foreground">Checklist</p>
                            <div className="flex items-center gap-2">
                              <div className="flex-1 bg-muted rounded-full h-2 overflow-hidden">
                                <div
                                  className="bg-accent h-full transition-all duration-300"
                                  style={{
                                    width: `${(event.checklist.filter(item => item.claimedBy).length / event.checklist.length) * 100}%`
                                  }}
                                />
                              </div>
                              <p className="text-sm font-medium">
                                {event.checklist.filter(item => item.claimedBy).length}/{event.checklist.length}
                              </p>
                            </div>
                          </div>
                        </div>
                      )}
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
