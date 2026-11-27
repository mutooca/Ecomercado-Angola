// app/(cliente)/perfil/page.tsx
export default function Perfil() {
  return (
    <div className="bg-white border border-zinc-200 rounded-2xl p-6 md:p-8 shadow-sm">
      <h1 className="text-2xl font-bold text-zinc-900 mb-6">Dados Pessoais</h1>

      <form className="space-y-6">
        {/* Linha 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700">
              Nome Completo
            </label>
            <input
              type="text"
              defaultValue="João Silva"
              className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700">Email</label>
            <input
              type="email"
              defaultValue="joao@email.com"
              className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
            />
          </div>
        </div>

        {/* Linha 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700">
              Telefone
            </label>
            <input
              type="tel"
              defaultValue="+244 923 000 000"
              className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700">
              Data de Nascimento
            </label>
            <input
              type="date"
              className="w-full px-4 py-2 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 text-zinc-700"
            />
          </div>
        </div>

        {/* Botão */}
        <div className="flex justify-end pt-4 border-t border-zinc-100">
          <button
            type="button"
            className="bg-green-700 hover:bg-green-800 text-white font-semibold px-6 py-2.5 rounded-lg transition"
          >
            Guardar Alterações
          </button>
        </div>
      </form>
    </div>
  );
}
