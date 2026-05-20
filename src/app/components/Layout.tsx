import { useState } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router";
import { Calendar, BookOpen, Home, Sparkles, Menu, X, LogOut, User } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

export function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const navItems = [
    { path: "/inicio", icon: Home, label: "Início" },
    { path: "/eventos", icon: Calendar, label: "Eventos" },
    { path: "/dicas", icon: BookOpen, label: "Dicas" },
  ];

  const isActive = (path: string) => {
    if (path === "/inicio") return location.pathname === "/inicio";
    return location.pathname.startsWith(path);
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen flex">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex w-72 bg-sidebar text-sidebar-foreground flex-col relative overflow-hidden">
        {/* Decorative pattern */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="pattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M30 0 L60 30 L30 60 L0 30 Z" fill="currentColor" />
                <circle cx="30" cy="30" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#pattern)" />
          </svg>
        </div>

        <div className="relative z-10 p-8">
          {/* Logo/Title */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
                  AXÉ
                </h1>
                <p className="text-xs text-sidebar-foreground/70 tracking-wide">CULTURA & TRADIÇÃO</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200
                    ${active
                      ? 'bg-primary text-white shadow-lg shadow-primary/30'
                      : 'text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User info */}
        <div className="mt-auto p-8 relative z-10">
          <div className="border-t border-sidebar-foreground/10 pt-6 space-y-4">
            {user && (
              <div className="bg-sidebar-accent rounded-xl p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-sidebar-foreground truncate">{user.name}</p>
                    <p className="text-xs text-sidebar-foreground/60 truncate">{user.terreiro.name}</p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-sidebar-foreground/10 hover:bg-sidebar-foreground/20 rounded-lg transition-colors text-sidebar-foreground/80 text-sm"
                >
                  <LogOut className="w-4 h-4" />
                  Sair
                </button>
              </div>
            )}
            <p className="text-xs text-sidebar-foreground/50 text-center">
              Preservando a ancestralidade e cultura afro-brasileira
            </p>
          </div>
        </div>
      </aside>

      <main className="flex-1 overflow-auto relative">
        {/* Mobile header */}
        <div className="md:hidden sticky top-0 z-30 bg-sidebar text-sidebar-foreground border-b border-sidebar-foreground/10 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
                AXÉ
              </h1>
            </div>
          </div>
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="inline-flex items-center justify-center rounded-lg border border-sidebar-foreground/10 bg-sidebar-accent/80 p-2 text-sidebar-foreground transition hover:bg-sidebar-accent"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden fixed inset-0 z-40 overflow-y-auto bg-sidebar/95 text-sidebar-foreground backdrop-blur-sm">
            <div className="p-4">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-lg font-semibold">AXÉ</span>
                </div>
                <button
                  type="button"
                  aria-label="Fechar menu"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center rounded-lg border border-sidebar-foreground/10 bg-sidebar-accent/80 p-2 text-sidebar-foreground transition hover:bg-sidebar-accent"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.path);

                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`
                        flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200
                        ${active
                          ? 'bg-primary text-white shadow-lg shadow-primary/30'
                          : 'text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent'
                        }
                      `}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-8 border-t border-sidebar-foreground/10 pt-6 space-y-4">
                {user && (
                  <div className="bg-sidebar-accent rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-sidebar-foreground truncate">{user.name}</p>
                        <p className="text-xs text-sidebar-foreground/60 truncate">{user.terreiro.name}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        handleLogout();
                        setMobileMenuOpen(false);
                      }}
                      className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-sidebar-foreground/10 hover:bg-sidebar-foreground/20 rounded-lg transition-colors text-sidebar-foreground/80 text-sm"
                    >
                      <LogOut className="w-4 h-4" />
                      Sair
                    </button>
                  </div>
                )}
                <p className="text-xs text-sidebar-foreground/50 text-center">
                  Preservando a ancestralidade e cultura afro-brasileira
                </p>
              </div>
            </div>
          </div>
        )}

        <Outlet />
      </main>
    </div>
  );
}
