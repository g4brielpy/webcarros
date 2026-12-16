import { Link } from "react-router";
import { Button } from "../../components/UI/Button";
import { Input } from "../../components/UI/Input";

const labelClassName = "block space-y-1.5 text-sm font-medium text-neutral-700";

export default function NewCars() {
  return (
    <div className="mx-auto my-6 w-full max-w-5xl sm:my-10">
      <nav className="mb-10 space-x-5 bg-[#E11138] text-white font-semibold px-8 py-3 rounded-xl">
        <Link to="/dashboard" className="transition-colors hover:text-black">
          Dashboard
        </Link>
        <Link to="/dashboard/new-cars" className="transition-colors opacity-75">
          Novo carro
        </Link>
      </nav>

      <section className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-8">
        <header className="mb-7">
          <h1 className="text-2xl font-bold tracking-tight text-neutral-900">
            Cadastrar carro
          </h1>
        </header>

        <form className="space-y-10">
          <section aria-labelledby="car-photos-title">
            <h2
              id="car-photos-title"
              className="mb-4 text-base font-semibold text-neutral-900"
            >
              Fotos do veículo
            </h2>
            <div className="rounded-lg border border-dashed border-neutral-300 bg-neutral-50 p-4 transition-colors hover:border-[#E11138]/60 sm:p-5">
              <label className={`${labelClassName} space-y-3`}>
                <input
                  type="file"
                  className="block w-full cursor-pointer text-sm text-neutral-600 file:mr-4 file:cursor-pointer file:rounded-md file:border-0 file:bg-white file:px-6 file:py-2 file:font-semibold file:text-neutral-700 file:shadow-sm file:ring-1 file:ring-neutral-200 file:transition-colors hover:file:bg-neutral-100"
                />
              </label>
            </div>
          </section>

          <section aria-labelledby="car-details-title">
            <h2
              id="car-details-title"
              className="mb-4 text-base font-semibold text-neutral-900"
            >
              Informações do veículo
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <label className={labelClassName}>
                Nome do carro
                <Input className="w-full" placeholder="Ex.: Honda Civic" />
              </label>
              <label className={labelClassName}>
                Modelo
                <Input className="w-full" placeholder="Ex.: EXL 2.0" />
              </label>
              <label className={labelClassName}>
                Ano
                <Input className="w-full" placeholder="Ex.: 2022" />
              </label>
              <label className={labelClassName}>
                Quilometragem
                <Input className="w-full" placeholder="Ex.: 35.000 km" />
              </label>
              <label className={labelClassName}>
                Valor em R$
                <Input className="w-full" placeholder="Ex.: 120.000" />
              </label>
              <label className={labelClassName}>
                Cidade
                <Input
                  className="w-full"
                  placeholder="Ex.: Minas Gerais - MG"
                />
              </label>
              <label className={labelClassName}>
                WhatsApp
                <Input
                  type="tel"
                  className="w-full"
                  placeholder="(11) 99999-9999"
                />
              </label>
              <label className={`${labelClassName} sm:col-span-2`}>
                Descrição
                <textarea
                  rows={5}
                  className="w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-[#444444] transition-[border-color,box-shadow] duration-200 placeholder:text-neutral-400 hover:border-neutral-400 focus-visible:border-[#E11138] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11138]/20"
                  placeholder="Conte mais sobre o estado e os diferenciais do veículo"
                />
              </label>
            </div>
          </section>

          <div className="flex justify-end">
            <Button type="submit" variant="red" className="flex-1 sm:w-auto">
              Cadastrar carro
            </Button>
          </div>
        </form>
      </section>
    </div>
  );
}
