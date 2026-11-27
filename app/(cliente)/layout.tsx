import Link from "next/link";
import { User, ShoppingBag, MapPin, Heart, LogOut } from "lucide-react";

export default function ClienteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Links para o menu lateral
  const menuItems = [
    { name: "O meu Perfil", href: "/perfil", icon: User },
    { name: "Encomendas", href: "/encomendas", icon: ShoppingBag },
    { name: "Favoritos", href: "/favoritos", icon: Heart },
    { name: "Moradas", href: "/moradas", icon: MapPin },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50">
      {/* Container principal com espaçamento para o Header fixo */}
      <main className="flex-1 pt-28 pb-16 max-w-7xl mx-auto w-full px-4">
        {/* Grid: 1 coluna no mobile, 4 colunas no PC (1 para menu, 3 para conteúdo) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* ================= BARRA LATERAL (ASIDE) ================= */}
          <aside className="md:col-span-1">
            <div className="bg-white border border-zinc-200 rounded-2xl p-4 shadow-sm sticky top-28">
              {/* Avatar Simples */}
              <div className="flex flex-col items-center py-4 border-b border-zinc-100 mb-4">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-700 font-bold text-2xl mb-2">
                  JS
                </div>
                <h2 className="font-bold text-zinc-900">João Silva</h2>
                <p className="text-xs text-zinc-500">Cliente desde 2024</p>
              </div>

              {/* Menu de Navegação */}
              <nav className="flex flex-col gap-1">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-600 hover:bg-green-50 hover:text-green-700 font-medium transition-colors"
                    >
                      <Icon size={20} />
                      {item.name}
                    </Link>
                  );
                })}

                <hr className="my-2 border-zinc-100" />

                {/* Botão Sair */}
                <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 font-medium transition-colors w-full text-left">
                  <LogOut size={20} />
                  Terminar Sessão
                </button>
              </nav>
            </div>
          </aside>

          {/* ================= CONTEÚDO DA PÁGINA ================= */}
          <div className="md:col-span-3">
            {children}{" "}
            {/* Aqui é onde as páginas de perfil, encomendas, etc., vão aparecer */}
          </div>
        </div>
      </main>
    </div>
  );
}
