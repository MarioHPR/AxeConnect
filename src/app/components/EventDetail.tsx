import { useParams, Link } from "react-router";
import { Calendar, MapPin, Clock, ArrowLeft, Share2 } from "lucide-react";
import { getEventsByTerreiro, ChecklistItem } from "../data/mockData";
import { motion } from "motion/react";
import { useAuth } from "../contexts/AuthContext";
import { EventChecklist } from "./EventChecklist";
import { useState } from "react";

export function EventDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const events = user ? getEventsByTerreiro(user.terreiro.id) : [];
  const event = events.find(e => e.id === id);

  // Estado local para o checklist (em produção seria sincronizado com backend)
  const [checklist, setChecklist] = useState<ChecklistItem[]>(event?.checklist || []);

  const handleChecklistChange = (updatedChecklist: ChecklistItem[]) => {
    setChecklist(updatedChecklist);
    // Aqui você faria a sincronização com o backend
    console.log("Checklist atualizado:", updatedChecklist);
  };

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl mb-4">Evento não encontrado</h2>
          <Link to="/eventos" className="text-primary hover:underline">
                Voltar para eventos
              </Link>
            </div>
          </div>
        );
      }

  return (
    <div className="min-h-screen">
      {/* Hero Image */}
      <div className="relative h-[60vh] overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-transparent"></div>

        <div className="absolute top-8 left-8">
          <Link
            to="/eventos"
            className="flex items-center gap-2 text-white hover:text-secondary transition-colors bg-foreground/30 backdrop-blur-sm px-4 py-2 rounded-lg"
          >
            <ArrowLeft className="w-5 h-5" />
            Voltar
          </Link>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block bg-secondary text-foreground px-4 py-2 rounded-lg font-medium mb-4">
                {event.category}
              </div>
              <h1 className="text-6xl text-white mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                {event.title}
              </h1>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Content */}
      <section className="py-16 px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <motion.div
              className="bg-white rounded-xl p-6 shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Calendar className="w-6 h-6 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground mb-1">Data</p>
              <p className="text-lg">
                {new Date(event.date).toLocaleDateString('pt-BR', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}
              </p>
            </motion.div>

            <motion.div
              className="bg-white rounded-xl p-6 shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-accent" />
              </div>
              <p className="text-sm text-muted-foreground mb-1">Horário</p>
              <p className="text-lg">{event.time}</p>
            </motion.div>

            <motion.div
              className="bg-white rounded-xl p-6 shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-secondary" />
              </div>
              <p className="text-sm text-muted-foreground mb-1">Local</p>
              <p className="text-lg">{event.location}</p>
            </motion.div>
          </div>

          <motion.div
            className="bg-white rounded-xl p-8 shadow-lg mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
          >
            <h2 className="text-3xl mb-6" style={{ fontFamily: 'var(--font-display)' }}>
              SOBRE O EVENTO
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {event.description}
            </p>
          </motion.div>

          {checklist.length > 0 && (
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
            >
              <EventChecklist
                checklist={checklist}
                onChecklistChange={handleChecklistChange}
              />
            </motion.div>
          )}

          <motion.div
            className="flex gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.6 }}
          >
            <button className="flex-1 bg-primary text-white py-4 rounded-xl hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl hover:scale-105 duration-200">
              Confirmar Presença
            </button>
            <button className="px-6 py-4 border-2 border-border rounded-xl hover:bg-muted transition-all">
              <Share2 className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
