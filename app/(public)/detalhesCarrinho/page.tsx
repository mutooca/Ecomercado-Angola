"use client";
import {
  Heart,
  Recycle,
  Star,
  MapPin,
  ArrowRight,
  ShoppingCart,
  X,
} from "lucide-react";
import Image from "next/image";
import vasos from "../../../public/img/vaso.jpg";
import { ItemCarrinho } from "@/app/types";
import { carrinhoMock } from "@/app/date/mocks";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function DetalhesCarrinho() {
  const [itens, setItens] = useState<ItemCarrinho[]>([]);
  const [comentar, setComentar] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setItens(carrinhoMock);
    }, 500);
  }, []);
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 pt-6 ">
        <div className="flex justify-between  items-center">
          <Link
            href={"/"}
            className="text-zinc-500 text-sm font-semibold inline-flex gap-1 items-center"
          >
            Voltar
            <ArrowRight size={16} />
          </Link>
          <button
            onClick={() => setComentar(!comentar)}
            className="rounded-2xl bg-green-700 text-white px-4 py-2"
          >
            Adicionar comentario
          </button>
        </div>
        {comentar && (
          <div
            onClick={() => setComentar(false)}
            className="bg-black/60  fixed inset-0 z-50 h-screen w-full mx-auto flex justify-center  pt-10 md:pt-20"
          >
            <div
              onClick={(e) => e.stopPropagation()} // Impede que o clique dentro do cartão feche o modal
              className="mt-2 rounded-2xl bg-white shadow-lg px-6 py-6 border max-w-2xl w-full mb-8  "
            >
              <button
                onClick={() => setComentar(false)}
                className="flex justify-between items-start mb-2 text-zinc-500 hover:text-red-500 transition-colors"
              >
                <X size={24} />
              </button>
              <div className="flex justify-between items-start mb-4 mt-4">
                <div>
                  <h2 className="font-semibold text-zinc-800 text-3xl mb-1">
                    Para melhor interação com o Produtor
                  </h2>
                  <p className="text-zinc-500 ">Escreva o seu comentário</p>
                </div>
              </div>
              <form action="" className="space-y-2 mt-4">
                <div className="flex flex-col space-y-2">
                  <label
                    htmlFor=""
                    className="font-semibold text-zinc-700 text-xs"
                  >
                    Mensagem
                  </label>
                  <textarea
                    name=""
                    id=""
                    className="border  h-30 border-zinc-200 rounded-lg pl-4 outline-green-600 px-2 py-1"
                  ></textarea>
                  <button
                    type="submit"
                    className="rounded-2xl mt-2 px-4 py-2 bg-green-700 text-white font-medium w-full hover:text-amber-500 transition-colors  "
                  >
                    Enviar Comentário
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
        <div className="pt-10 ">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 ">
            <div className="relative aspect-square  overflow-hidden rounded-2xl bg-zinc-200 flex ">
              <Image
                alt={"Vaso"}
                src={vasos}
                fill
                sizes="(max-width:640px, 100vw), (max-width:100px, 50vw)"
                className="object-cover hover:scale-105 transition-transform duration-300 ease-out"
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
        <div className="mt-4 flex flex-col gap-2 pt-6">
          <h2 className="text-zinc-800 text-xl font-semibold leading-tight">
            Produtos relacionados
          </h2>
          <div className="grid gid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-2">
            {itens.map((prl) => (
              <div
                key={prl.id}
                className="border border-zinc-200 rounded-lg group flex flex-col overflow-hidden shadow-2xl hover:shadow-xl transform cursor-pointer"
              >
                <div className="relative overflow-hidden aspect-square">
                  <Image
                    alt={prl.nome}
                    src={prl.imagem}
                    fill
                    sizes="(max-width:640px, 100vw), (max-width:100px, 33vw, 20vw)"
                    className="object-cover group-hover:scale-115 transition-transform ease-in-out duration-300"
                  />
                  <span className="absolute rounded-full text-sm flex items-center px-4 py-1 bg-white top-2 left-2 gap-2 text-green-700">
                    <Recycle size={14} />
                    {prl.categoria}
                  </span>
                  <span className="absolute rounded-full flex items-center  bg-white p-2 gap-2 top-2 right-2 text-zinc-500 cursor-pointer hover:text-red-500">
                    <Heart size={14} />
                  </span>
                </div>
                <div className="flex flex-col flex-1 px-2 pt-4">
                  <div className="flex justify-between">
                    <span className="gap-1 items-center flex text-zinc-500 text-xs">
                      <MapPin size={12} />
                      {prl.local}
                    </span>
                    <span className="gap-1 flex items-center text-zinc-500 text-xs">
                      <Star
                        size={14}
                        className="fill-amber-600 text-amber-600"
                      />
                      {prl.quantidade}
                    </span>
                  </div>
                  <div className="gap-1 flex flex-col">
                    <h3 className="text-xl text-zinc-800 font-semibold">
                      {prl.nome}
                    </h3>
                    <span className="text-xs text-zinc-500">
                      {prl.vendedor}
                    </span>
                  </div>
                  <div className="flex justify-between px-1 pt-2">
                    <p className="text-xl text-green-800 font-semibold">
                      {prl.precoUnitaio} KZ
                    </p>
                    <button className="rounded-full p-3 bg-green-800 text-white">
                      <ShoppingCart size={16} />
                    </button>
                  </div>
                  <Link
                    href={"/"}
                    className="text-amber-600 flex py-2 items-center hover:underline"
                  >
                    Ver detalhes <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
