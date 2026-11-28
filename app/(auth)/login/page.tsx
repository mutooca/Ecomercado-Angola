import { Heart, ArrowRight, Dot } from "lucide-react";
import Link from "next/link";
export default function Login() {
  return (
    <div className="flex min-h-screen overflow-hidden">
      <div className="hidden bg-green-800 md:flex flex-col  md:w-1/2">
        <div className="flex  gap-4 pt-8 px-6 ">
          <div className="bg-white/50 rounded-xl  p-3">
            <Heart size={26} className="text-white fill-amber-500" />
          </div>
          <h2 className="text-white text-xl mt-2 font-semibold">
            EcoMercado Angola
          </h2>
        </div>
        <div className="flex flex-col gap-2 mt-18 ml-6">
          <h2 className="font-semibold text-xl text-white px-6">
            Basta seguir os passos
          </h2>
          <ul className="mt-2 text-white">
            <li className="gap-2 flex text-white">
              <Dot size={28} />
              Email
            </li>
            <li className="gap-2 flex text-white">
              <Dot size={28} />
              Palavra-Passe
            </li>
            <li className="gap-2 flex text-white">
              <Dot size={28} />
              Clicar em entrar
            </li>
          </ul>
        </div>
      </div>
      <div className="flex flex-col justify-between items-center md:w-1/2 pt-34  mx-auto px-6   border-zinc-200 ">
        <div className="max-w-md w-full rounded-2xl shadow-2xl border border-zinc-200 p-8">
          <div className="mt-2 flex justify-between items-center">
            <div>
              <h4 className="text-2xl font-semibold">Entrar na sua conta</h4>
              <p className="text-zinc-500 leading-relaxed">
                Bem-vindo de volta
              </p>
            </div>
            <Link href="/" className="p-2 text-white rounded-2xl bg-green-700">
              <ArrowRight size={12} />
            </Link>
          </div>
          <form action="" className="mt-4">
            <div className="flex flex-col gap-2">
              <label
                htmlFor=""
                className="font-semibold text-zinc-800  text-sm"
              >
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                className="border border-zinc-200 rounded-lg px-4 py-2 outline-green-600 shadow-lg "
                placeholder="email@gmail.com"
              />
            </div>
            <div className="flex flex-col gap-2 mt-4">
              <label htmlFor="" className="font-semibold text-zinc-800 text-sm">
                Palavra-passe<span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                className="border border-zinc-200 rounded-lg px-4 py-2 outline-green-800 shadow-lg "
                placeholder="••••••••"
              />
            </div>
            <Link href={"/painel_c"}>
              <button className="rounded-lg mt-4 w-full px-4 py-2 text-white font-semibold shadow-2xl bg-green-800 cursor-pointer">
                Entrar
              </button>
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
}
