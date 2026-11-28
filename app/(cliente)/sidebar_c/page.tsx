"use client";
import {
  Leaf,
  Search,
  LayoutDashboard,
  ShoppingBag,
  Settings,
  Star,
  Heart,
  User,
  Bell,
} from "lucide-react";
import Link from "next/link";
export default function SidebarCliente() {
  const userName = "Maria Mutoca";
  const menuItemas = [
    {
      label: "Visão geral",
      href: "/painel_c",
      icon: <LayoutDashboard size={24} />,
    },
    {
      label: "Encomendas",
      href: "/encomendas",
      icon: <ShoppingBag size={20} />,
    },
    { label: "Avaliações", href: "/avaliacoes", icon: <Star size={20} /> },
    { label: "Favoritos", href: "/favoritos", icon: <Heart size={20} /> },
    { label: "Perfil", href: "/perfil", icon: <User size={20} /> },
    { label: "Notificações", href: "/notificacoes", icon: <Bell size={20} /> },
    {
      label: "Configurações",
      href: "/configuracoes",
      icon: <Settings size={20} />,
    },
  ];
  return (
    <div className="">
      <header className="flex items-center bg-white fixed right-0 top-0 left-64 z-30 justify-between px-8 h-20 border border-zinc-200">
        <span className="text-green-800 font-semibold">EcoMercado Angola</span>
        <div className="maw-w-md relative">
          <input
            type="text"
            className="rounded-full border border-zinc-300 pl-8 pr-4 px-4 py-2 outline-green-800 text-zinc-500 w-full"
          />
          <Search
            size={20}
            className="absolute top-1/2 -translate-y-1/2 left-2 text-zinc-400"
          />
        </div>
        <div className="flex items-center gap-4">
          <div className="gap-2 text-xs">
            <p className="text-zinc-800 font-semibold">{userName}</p>
            <p className="text-zinc-500">Cliente</p>
          </div>

          <div className="flex items-center shadow-2xl justify-center rounded-2xl font-semibold text-white bg-green-800 p-2.5">
            <span className="text-xs">MM</span>
          </div>
        </div>
      </header>
      <aside className="bg-green-800 rounded-r-4xl w-64 h-screen top-0 left-0 fixed flex flex-col p-4 z-40 text-white">
        <div className="flex gap-3 items-center border-b border-b-green-700/60 py-3.5">
          <div className="rounded-2xl p-2 bg-amber-500">
            <Leaf />
          </div>
          <div>
            <p className="text-white font-semibold text-sm">EMA</p>
            <p className="text-white/80 text-xs">CLIENTE</p>
          </div>
        </div>

        <nav className="space-y-2 mt-4">
          {menuItemas.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className="flex gap-3 items-center px-2 py-2 rounded-lg group hover:bg-white/50"
            >
              <span className="text-white group-hover:text-white/40 transition-colors">
                {item.icon}
              </span>
              <span className="text-sm font-medium ">{item.label}</span>
            </Link>
          ))}
        </nav>
      </aside>
    </div>
  );
}
