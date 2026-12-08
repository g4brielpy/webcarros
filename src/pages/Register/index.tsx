import { Link } from "react-router";
import { Input } from "../../components/UI/Input";
import { Button } from "../../components/UI/Button";

import logoWebCarros from "../../assets/logoWebCarros.svg";

export default function Register() {
  return (
    <main className="mx-auto w-full max-w-md rounded-2xl border border-neutral-100 bg-white px-6 py-8 shadow-xl sm:px-10 sm:py-10">
      <img
        src={logoWebCarros}
        alt="WebCarros"
        className="mx-auto mb-8 h-11 w-auto"
      />

      <header className="mb-7 text-center">
        <h1 className="text-2xl font-bold tracking-tight text-neutral-900">
          Crie sua conta
        </h1>
      </header>

      <form className="space-y-4">
        <label className="block space-y-1.5 text-sm font-medium text-neutral-700">
          Nome completo
          <Input
            type="text"
            className="w-full"
            placeholder="Digite seu nome completo"
          />
        </label>
        <label className="block space-y-1.5 text-sm font-medium text-neutral-700">
          E-mail
          <Input
            type="email"
            className="w-full"
            placeholder="Digite seu e-mail"
          />
        </label>
        <label className="block space-y-1.5 text-sm font-medium text-neutral-700">
          Senha
          <Input
            type="password"
            className="w-full"
            placeholder="Digite sua senha"
          />
        </label>

        <Button type="submit" variant="red" className="mt-2 w-full">
          Cadastrar
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-neutral-600">
        Já possui uma conta?{" "}
        <Link
          to={"/login"}
          className="font-semibold text-[#E11138] transition-colors hover:text-[#C80E31]"
        >
          Faça login
        </Link>
      </p>
    </main>
  );
}
