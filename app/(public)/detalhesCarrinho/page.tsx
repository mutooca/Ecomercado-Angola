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
import vasos from "../../../public/img/vaso.jpg";
import { ItemCarrinho } from "@/app/types";
import { carrinhoMock } from "@/app/date/mocks";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function DetalhesCarrinho() {
  const [itens, setItens] = useState<ItemCarrinho[]>([]);

  useEffect(() => {
    setTimeout(() => {
      setItens(carrinhoMock);
    }, 500);
  }, []);
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 pt-6 ">
        <Link
          href={"/"}
          className="text-zinc-500 text-sm font-semibold inline-flex gap-1 items-center"
        >
          Voltar
          <ArrowRight size={16} />
        </Link>
        <div className="pt-10 ">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-[400px]">
            <div className="relative overflow-hidden rounded-2xl bg-zinc-200 flex ">
              <Image
                alt={"Vaso"}
                src={vasos}
                fill
                sizes="(max-width:640px, 100vw), (max-width:100px, 50vw)"
                className="object-cover hover:scale-105 transition-transform duration-100 ease-out"
              />
            </div>

            <div className="flex flex-col gap-4 ">
              <button className="bg-green-200 px-2 py-1 items-center flex justify-center rounded-full w-[200px] gap-1 text-green-700 text-sm">
                <Recycle size={14} /> Vidro reciclado
              </button>
              <div className="flex flex-col gap-3">
                <h1 className="font-semibold leading-tight text-2xl md:text-4xl">
                  Vaso de vidro reciclado
                </h1>
                <div className="flex gap-6 ">
                  <span className="inline-flex gap-1 text-sm text-zinc-500">
                    <Star size={16} className="fill-amber-600 text-amber-600" />
                    4.8 . 4.2 avaliações
                  </span>
                  <span className="inline-flex gap-1 text-sm text-zinc-500 ">
                    <MapPin size={16} />
                    Luanda
                  </span>
                </div>
                <span className="text-4xl font-semibold text-green-700 mt-2">
                  4500 KZ
                </span>
                <p className="max-w-md text-xl text-zinc-500 leading-relaxed">
                  Vaso decorativo feito a partir de garrafas de vidro
                  reaproveitadas, moldado por cooperativas locais.
                </p>
                <div className="flex gap-2 mt-2">
                  <button className="px-6 py-3 inline-flex bg-green-700 rounded-lg text-white font-semibold cursor-pointer gap-1 items-center shadow hover:bg-green-800 transform">
                    <ShoppingCart size={18} />
                    Adicionar ao Carrinho
                  </button>
                  <button className="px-4 py-1 border border-zinc-200 cursor-pointer rounded-lg">
                    <Heart
                      size={18}
                      className="fill-amber-600 text-amber-600"
                    />
                  </button>
                </div>
                <div className="border border-zinc-200 rounded-lg bg-white px-6 py-4 flex justify-between items-center">
                  <div className="flex gap-2">
                    <span className="bg-green-200 rounded-full px-4 py-2 text-green-700">
                      C
                    </span>
                    <div>
                      <p className="text-zinc-500 text-sm ">
                        Vendedor Verificado
                      </p>
                      <h3 className="text-zinc-800 font-semibold text-xl">
                        Coperativa Kilamba
                      </h3>
                    </div>
                  </div>
                  <button className="border border-zinc-200 px-4 py-2 inline-flex rounded-2xl gap-2 items-center">
                    <Star size={14} />
                    <span className="font-semibold text-xl text-zinc-800">
                      Contactar
                    </span>
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2 text-zinc-600">
                  <span className="text-sm font-normal gap-1 inline-flex items-center">
                    <Star size={12} />
                    Envio para todo o país
                  </span>
                  <span className="text-sm font-normal inline-flex gap-1  items-center">
                    <Star size={12} />
                    Pagamento seguro
                  </span>
                  <span className="text-sm font-normal gap-1  inline-flex items-center">
                    <Recycle size={12} />
                    Feito de material reciclado
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
