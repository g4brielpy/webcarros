import { Input } from "../../components/UI/Input";
import { Button } from "../../components/UI/Button";
import { CarCard } from "../../components/CarCard";

export default function Home() {
  return (
    <div className="my-20">
      <section className="max-w-250 mx-auto flex flex-col sm:flex-row gap-4 mb-20">
        <Input placeholder="Digite o nome do carro..." className="flex-1" />
        <Button variant="red" className="w-full sm:max-w-50">
          Buscar
        </Button>
      </section>

      <main className="bg-neutral-50 py-10 rounded-sm sm:py-14">
        <h1 className="mb-8 text-center text-xl font-semibold text-neutral-900 sm:mb-10 sm:text-2xl">
          Carros novos e usados em todo Brasil
        </h1>

        <section className="mx-auto grid w-full max-w-7xl grid-cols-1 justify-items-center gap-6 px-4 sm:grid-cols-2 sm:gap-8 sm:px-6 xl:grid-cols-3">
          <CarCard />
          <CarCard />
          <CarCard />
          <CarCard />
          <CarCard />
        </section>
      </main>
    </div>
  );
}
