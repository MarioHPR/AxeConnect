import { useState } from "react";
import { ChecklistItem } from "../data/mockData";
import { useAuth } from "../contexts/AuthContext";
import { Check, User } from "lucide-react";
import { motion } from "motion/react";

interface EventChecklistProps {
  checklist: ChecklistItem[];
  onChecklistChange: (updatedChecklist: ChecklistItem[]) => void;
}

export function EventChecklist({ checklist, onChecklistChange }: EventChecklistProps) {
  const { user } = useAuth();

  // Agrupar itens por categoria
  const groupedItems = checklist.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, ChecklistItem[]>);

  const handleToggleItem = (itemId: string) => {
    if (!user) return;

    const updatedChecklist = checklist.map(item => {
      if (item.id === itemId) {
        // Se o item não está marcado, marcar para o usuário atual
        if (!item.claimedBy) {
          return {
            ...item,
            claimedBy: {
              userId: user.id,
              userName: user.name
            }
          };
        }
        // Se o item foi marcado pelo usuário atual, desmarcar
        if (item.claimedBy.userId === user.id) {
          const { claimedBy, ...rest } = item;
          return rest;
        }
      }
      return item;
    });

    onChecklistChange(updatedChecklist);
  };

  const canToggle = (item: ChecklistItem) => {
    if (!user) return false;
    // Pode marcar se não está marcado ou se foi marcado pelo próprio usuário
    return !item.claimedBy || item.claimedBy.userId === user.id;
  };

  return (
    <div className="bg-white rounded-xl p-8 shadow-lg">
      <h2 className="text-3xl mb-6" style={{ fontFamily: 'var(--font-display)' }}>
        LISTA DE CONTRIBUIÇÕES
      </h2>
      <p className="text-muted-foreground mb-8">
        Clique nos itens abaixo para se comprometer a trazê-los para o evento
      </p>

      <div className="space-y-8">
        {Object.entries(groupedItems).map(([category, items], categoryIndex) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: categoryIndex * 0.1 }}
          >
            <h3 className="text-xl mb-4 text-primary" style={{ fontFamily: 'var(--font-display)' }}>
              {category.toUpperCase()}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {items.map((item, itemIndex) => {
                const isClaimed = !!item.claimedBy;
                const isClaimedByCurrentUser = item.claimedBy?.userId === user?.id;
                const toggleEnabled = canToggle(item);

                return (
                  <motion.button
                    key={item.id}
                    onClick={() => toggleEnabled && handleToggleItem(item.id)}
                    disabled={!toggleEnabled}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: categoryIndex * 0.1 + itemIndex * 0.05 }}
                    className={`
                      flex items-center justify-between p-4 rounded-lg border-2 transition-all duration-200
                      ${isClaimed
                        ? isClaimedByCurrentUser
                          ? 'border-primary bg-primary/5 hover:bg-primary/10'
                          : 'border-muted bg-muted/30 cursor-not-allowed'
                        : 'border-border hover:border-primary hover:bg-primary/5 cursor-pointer'
                      }
                      ${toggleEnabled ? 'active:scale-95' : ''}
                    `}
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <div
                        className={`
                          w-6 h-6 rounded-md border-2 flex items-center justify-center flex-shrink-0
                          ${isClaimed
                            ? 'bg-primary border-primary'
                            : 'border-muted-foreground/30'
                          }
                        `}
                      >
                        {isClaimed && <Check className="w-4 h-4 text-white" />}
                      </div>
                      <span className={`text-left ${isClaimed ? 'text-foreground' : 'text-foreground'}`}>
                        {item.name}
                      </span>
                    </div>

                    {isClaimed && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground ml-2">
                        <User className="w-4 h-4" />
                        <span className="truncate max-w-[120px]">{item.claimedBy.userName}</span>
                      </div>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-muted/30 rounded-lg">
        <p className="text-sm text-muted-foreground">
          <strong>Dica:</strong> Você pode desmarcar os itens que selecionou clicando neles novamente.
          Itens marcados por outros membros não podem ser selecionados.
        </p>
      </div>
    </div>
  );
}
