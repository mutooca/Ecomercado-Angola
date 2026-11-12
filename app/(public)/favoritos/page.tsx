"use client";
import {
  Heart,
  Recycle,
  Star,
  MapPin,
  ArrowRight,
  ShoppingCart,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Favorito } from "@/app/types";
import { favoritosMock } from "@/app/date/mocks";
import { useState, useEffect } from "react";
import relogio from "../../../public/img/relogio.jpg";

export default function Favoritos() {
  const [itens, setItens] = useState<Favorito[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  //Simulação da chamada a API
  useEffect(() => {
    setTimeout(() => {
      setItens(favoritosMock);
      setIsLoading(false);
    }, 500);
  }, []);

  const formatarKz = (valor: number) => {
    valor.toLocaleString("pt-AO", {
      style: "currency",
      currency: "AOA",
    });
  };

  if (isLoading) {
    return (
      <div className=" min-h-screen pt-32 text-zinc-500 flex justify-center">
        A carregar os favoritos...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 min-h-screen pt-8">
      <div className="mt-4 space-y-2">
        <h1 className="text-2xl md:text-4xl text-zinc-900 font-semibold">
          Os meus favoritos
        </h1>
        <p className="text-zinc-500">
          {itens.length} {itens.length === 1 ? "produto" : "favoritos"}
        </p>
      </div>
      {itens.length === 0 ? (
        <div className="mt-4 border border-zinc-200 rounded-lg gap-6 flex flex-col justify-center items-center p-8">
          <span className="text-zinc-600">
            <Heart size={50} />
          </span>
          <span className="text-zinc-700 text-base">
            Ainda não tem favoritos. Toque no coração de um produto para
            guardá-lo.
          </span>
          <Link href={"/produtos"}>
            <button className="px-6 py-4 cursor-pointer rounded-2xl bg-gradient-to-tr from-green-600 via-amber-600 to-green-700 text-white font-semibold items-center hover:scale-110 transition-transform duration-200 ease-in-out ">
              Explorar Produtos
            </button>
          </Link>
        </div>
      ) : (
        <div className="pt-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {itens.map((p) => (
              <div
                key={p.id}
                className="border border-zinc-200 rounded-2xl group overflow-hidden bg-white flex flex-col shadow-2xl hover:shadow-xl transform cursor-pointer"
              >
                <div className="relative overflow-hidden aspect-square bg-zinc-200">
                  <Image
                    alt={p.nome}
                    src={p.imagem}
                    fill
                    sizes="(max-width:640px, 100vw), (max-width:1024px, 33vw, 20vw)"
                    className="object-cover group-hover:scale-115 transition-transform duration-300 ease-out "
                  />
                  <span className="absolute top-2 left-2 font-semibold text-xs inline-flex rounded-full bg-white px-2 py-1 gap-1 text-green-700 items-center">
                    {" "}
                    <Recycle size={14} /> {p.categoria}
                  </span>
                  <span className="absolute bg-white rounded-full p-2 text-green-700 top-2 right-2 cursor-pointer hover:text-red-700 duration-200">
                    <Heart size={18} />
                  </span>
                </div>
                <div className="flex flex-col flex-1 gap-1 mt-2 px-4">
                  <div className="flex justify-between items-center">
                    <span className="gap-1 inline-flex items-center text-zinc-800 text-sm">
                      {" "}
                      <MapPin size={14} /> {p.local}
                    </span>
                    <span className=" text-sm inline-flex gap-1 items-center">
                      <Star
                        size={18}
                        className="fill-amber-500 text-amber-500"
                      />{" "}
                      {p.avaliacao}
                    </span>
                  </div>
                  <div className="mt-2">
                    <h3 className="text-xl text-zinc-900 leading-tight font-semibold">
                      {p.nome}
                    </h3>
                    <p className="text-zinc-600">{p.vendedor}</p>
                  </div>
                  <div className="mt-1 flex justify-between ">
                    <span className="text-green-700 text-xl font-semibold">
                      {p.preco} kz
                    </span>
                    <button className="rounded-full p-2.5  bg-green-800 cursor-pointer text-white font-semibold">
                      <ShoppingCart size={20} />
                    </button>
                  </div>
                  <Link
                    href={"/detalhesCarrinho"}
                    className=" text-amber-500 text-sm inline-flex mb-4 hover:underline transform"
                  >
                    Ver detalhes <ArrowRight size={18} />{" "}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
