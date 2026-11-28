import { Star, Heart, ShoppingBag, Clock } from "lucide-react";
export default function PainelCliente() {
  const card = [
    {
      icon: <ShoppingBag />,
      status: "Atualizado",
      h: "Compras realizadas",
      nota: 14,
      p: "3 compras nos últimos 90 dias",
    },
    {
      icon: <Clock />,
      status: "Atualizado",
      h: "Encomendas em curso",
      nota: 1,
      p: "Entrega prevista para 12 de setembro",
    },
    {
      icon: <Heart />,
      status: "Atualizado",
      h: "Produtos favoritos",
      nota: 4,
      p: "Guardados para consultar depois",
    },
    {
      icon: <Star />,
      status: "Atualizado",
      h: "Avaliações publicadas",
      nota: 6,
      p: `Média atribuída de ${"4,9"}`,
    },
  ];
  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="pt-28 flex flex-col gap-1 px-6">
        <span className="text-green-800 text-xs font-semibold">
          Área do cliente
        </span>
        <h2 className="font-semibold text-4xl">Olá, Maria Mutoca</h2>
        <p className="text-zinc-500 text-xs">
          Veja num só lugar as suas compras, entregas, favoritos e novidades da
          conta.
        </p>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {card.map((item, index) => (
            <div
              key={index}
              className="border border-zinc-200 rounded-2xl shadow bg-white p-4"
            >
              <div className="flex justify-between">
                <div className="p-2 rounded-2xl bg-green-50 text-zinc-600">
                  {item.icon}
                </div>
                <span className="rounded-2xl px-2 py-1 justify-center flex items-center bg-green-50 text-xs font-semibold">
                  {item.status}
                </span>
              </div>
              <div className="mt-2 text-zinc-500 text-xs space-y-1">
                <h4 className="">{item.h}</h4>
                <p className="font-semibold text-xl text-zinc-800">
                  {item.nota}
                </p>
                <span className="">{item.p}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
