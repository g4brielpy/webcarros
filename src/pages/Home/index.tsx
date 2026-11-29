import { Input } from "../../components/UI/Input";
import { Button } from "../../components/UI/Button";

export default function Home() {
  return (
    <div className="my-20">
      <section className="max-w-250 mx-auto flex gap-4">
        <Input placeholder="Digite o nome do carro..." className="flex-1" />
        <Button variant="red" className="w-full max-w-50">
          Buscar
        </Button>
      </section>
    </div>
  );
}
