export default function registar() {
  return (
    <div className="min-h-screen flex overflow-hidden">
      <div className=" hidden md:flex flex-col md:w-1/2 bg-green-800"></div>
      <div className="flex flex-col w-full justify-center items-center md:w-1/2 px-6 ">
        <div className="max-w-md w-full border border-zinc-200 rounded-2xl   p-8 shadow-2xl">
          <div>
            <h2 className="text-zinc-800 text-xl">Criar conta</h2>
            <p className="text-zinc-500">
              Junta-se a economia circular angolana
            </p>
          </div>
          <form
            action=""
            className="
           gap-3 "
          >
            <div className="flex flex-col space-y-2 mt-4">
              <label htmlFor="" className="text-zinc-800 text-xs font-semibold">
                Nome completo
              </label>
              <input
                type="text"
                className="border border-zinc-200 px-4 py-2 rounded outline-green-800 text-xs text-zinc-500"
                placeholder="Digite o teu nome"
              />
            </div>
            <div className="flex flex-col space-y-2  mt-2">
              <label htmlFor="" className="text-zinc-800 text-xs font-semibold">
                E-mail
              </label>
              <input
                type="email"
                className="border border-zinc-200 px-4 py-2 rounded outline-green-800 text-xs text-zinc-500"
                placeholder="Digite o teu nome"
              />
            </div>
            <div className="flex flex-col space-y-2  mt-2">
              <label htmlFor="" className="text-zinc-800 text-xs font-semibold">
                Palavra-passe
              </label>
              <input
                type="password"
                className="border border-zinc-200 px-4 py-2 rounded outline-green-800 text-xs text-zinc-500"
                placeholder="Digite o teu nome"
              />
            </div>
            <div className="flex gap-1  mt-2">
              <input type="checkbox" className="" />
              <span className="text-zinc-500 text-xs">
                Concordo com os termos e a politica do EcoMercado
              </span>
            </div>
            <button
              type="submit"
              className="px-4 py-2 mt-4 rounded-lg shadow w-full bg-green-800 text-white font-semibold cursor-pointer"
            >
              Criar conta
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
