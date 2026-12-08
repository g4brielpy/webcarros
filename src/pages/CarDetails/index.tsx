import { Button } from "../../components/UI/Button";

export default function CarDetails() {
  return (
    <article className="space-y-6 py-6 sm:py-10">
      <section className="flex aspect-16/8 items-center justify-center overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 text-sm font-medium text-neutral-400 sm:min-h-80">
        Fotos do veículo
      </section>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="space-y-6">
          <section className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-7">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-[#E11138]">
              Veículo anunciado
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
              JAGUAR F-PACE
            </h1>
            <p className="mt-2 text-sm leading-6 text-neutral-500 sm:text-base">
              2.0 16V TURBO DIESEL PRESTIGE AWD 4P AUTOMÁTICO
            </p>
          </section>

          <section className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-7">
            <h2 className="mb-4 text-lg font-bold text-neutral-900">
              Informações do veículo
            </h2>
            <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-lg bg-neutral-50 p-4">
                <dt className="text-sm text-neutral-500">Cidade</dt>
                <dd className="mt-1 font-semibold text-neutral-900">
                  São Paulo - SP
                </dd>
              </div>
              <div className="rounded-lg bg-neutral-50 p-4">
                <dt className="text-sm text-neutral-500">Ano</dt>
                <dd className="mt-1 font-semibold text-neutral-900">
                  2016/2017
                </dd>
              </div>
              <div className="rounded-lg bg-neutral-50 p-4">
                <dt className="text-sm text-neutral-500">Câmbio</dt>
                <dd className="mt-1 font-semibold text-neutral-900">
                  Automático
                </dd>
              </div>
            </dl>
          </section>

          <section className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-7">
            <h2 className="mb-3 text-lg font-bold text-neutral-900">
              Descrição
            </h2>
            <p className="text-sm leading-7 text-neutral-600">
              ENCONTRE VEÍCULOS SEMINOVO, NOVOS E BLINDADOS COM GARANTIA E
              PROCEDÊNCIA. O GRUPO AUTOSTAR COMERCIALIZA AS MARCAS BMW, LAND
              ROVER, VOLVO, JEEP, JAGUAR, MINI E BLINDAGEM. AQUI VOCÊ ENCONTRA
              SEGURANÇA E QUALIDADE EM UM SÓ LUGAR. ACEITAMOS SEU VEÍCULO USADO
              COMO PARTE DE PAGAMENTO COM ÓTIMA AVALIAÇÃO. E RESERVAMO-NOS O
              DIREITO DE CORRIGIR POSSÍVEIS ERROS DE DIGITAÇÃO E INFORMAÇÕES.
              Outros opcionais: farol de neblina, direção elétrica, comando de
              áudio no volante, controle de estabilidade, distribuição
              eletrônica de frenagem, kit multimídia e para-choques na cor do
              veículo.
            </p>
          </section>
        </div>

        <aside className="h-fit rounded-xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="text-lg font-bold text-neutral-900">
            Interessado neste veículo?
          </h2>
          <div className="my-5 border-t border-neutral-200 pt-4">
            <p className="text-sm text-neutral-500">Telefone</p>
            <p className="mt-1 text-lg font-semibold text-neutral-900">
              (31) 9 9999-9999
            </p>
          </div>
          <Button variant="green" className="w-full">
            Enviar mensagem WhatsApp
          </Button>
        </aside>
      </div>
    </article>
  );
}
