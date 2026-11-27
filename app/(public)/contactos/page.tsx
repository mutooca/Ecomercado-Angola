import { Mail, Phone, MapPin, Send } from "lucide-react";
export default function Contactos() {
  return (
    <div className="min-h-screen pt-12">
      <div className="max-w-7xl mx-auto ">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 ">
          <div className="flex flex-col justify-center gap-4">
            <span className="bg-green-100 px-4 py-1.5 rounded-full w-fit text-xs text-green-800 font-semibold ">
              Contacto
            </span>
            <h1 className="text-4xl sm:text-6xl font-semibold leading-tight">
              Fale connosco. <br />
              <span className="text-green-600">
                Estamos aqui para <br /> ajudar.
              </span>
            </h1>
            <p className="text-zinc-900/50 max-w-md">
              Tem uma dúvida, uma sugestão ou quer colaborar com o EcoMercado?
              Entre em contacto connosco.
            </p>
            <div className="space-y-2 mt-2">
              <div className="flex items-center gap-2.5">
                <span className="bg-green-100 p-4 rounded-2xl text-sm">
                  <Mail size={20} />
                </span>
                <div>
                  <p className="text-zinc-500">Email</p>
                  <p className="">ola@ecomercado.ao</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="bg-green-100 p-4 rounded-2xl text-sm">
                  <Phone size={20} />
                </span>
                <div>
                  <p className="text-zinc-500">Telefone</p>
                  <p className="">945026678</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="bg-green-100 p-4 rounded-2xl text-sm">
                  <MapPin size={20} />
                </span>
                <div>
                  <p className="text-zinc-500">Localização</p>
                  <p className="">Luanda,Angola</p>
                </div>
              </div>
            </div>
          </div>
          <div className="py-4 px-6 mx-auto bg-gr rounded-lg w-full shadow-lg flex flex-col gap-4 border border-zinc-200 justify-center">
            <div className="mt-2 space-y-1">
              <h2 className="font-semibold text-4xl ">Enviar uma mensagem</h2>
              <p className="text-zinc-500">
                Preencha os seus dados e conta-nos como podemos ajudar
              </p>
            </div>
            <form action="" className="space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <div className="flex flex-col space-y-2">
                  <label
                    htmlFor="nome"
                    className="font-semibold text-zinc-700 text-xs"
                  >
                    Nome
                  </label>
                  <input
                    type="text"
                    className="border border-zinc-200 rounded-lg shadow px-2.5 py-2 outline-green-700 pl-1 text-zinc-500"
                    placeholder="Digita o seu nome"
                  />
                  <p className="text-xs text-zinc-400">
                    Não deve conter caracter especial
                  </p>
                </div>
                <div className="flex flex-col space-y-2">
                  <label
                    htmlFor=""
                    className="font-semibold text-zinc-700 text-xs"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    className="border border-zinc-200 shadow rounded-lg px-2.5 py-2 outline-green-700 pl-1 text-zinc-500"
                    placeholder="Digita o seu nome"
                  />
                  <p className="text-xs text-zinc-400">Deve conter:@ .</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4">
                <div className="flex flex-col space-y-2">
                  <label
                    htmlFor="nome"
                    className="font-semibold text-zinc-700 text-xs"
                  >
                    Telefone(Opcional)
                  </label>
                  <input
                    type="tel"
                    className="border border-zinc-200 rounded-lg px-2.5 py-2 shadow outline-green-700 pl-1 text-zinc-500"
                    placeholder="+944 945026678"
                  />
                </div>
                <div className="flex flex-col space-y-2">
                  <label
                    htmlFor=""
                    className="font-semibold text-zinc-700 text-xs"
                  >
                    Assunto
                  </label>
                  <select className="border border-zinc-200 rounded-lg px-2.5 py-2 shadow outline-green-700 pl-1 text-zinc-500">
                    <option value="Informacoes gerais">
                      Informações gerais
                    </option>
                    <option value="Problema com a compra">
                      Problema com a compra
                    </option>
                    <option value="Informacoes gerais">
                      Informações gerais
                    </option>
                    <option value="Problema com a compra">
                      Problema com a compra
                    </option>
                  </select>
                </div>
              </div>
              <div className="flex flex-col gap-2 mt-2">
                <label
                  htmlFor=""
                  className="font-semibold text-zinc-700 text-xs"
                >
                  Mensagem
                </label>
                <textarea
                  name=""
                  id=""
                  className="border border-zinc-200 rounded-lg  shadow px-2.5 py-2 h-30 outline-green-700 pl-1 text-zinc-500"
                ></textarea>
              </div>
              <button
                type="submit"
                className="rounded-2xl bg-green-700 py-2 px-2 text-white shadow-lg mt-1 cursor-pointer"
              >
                Enviar mensagem
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
