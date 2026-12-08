import type { HTMLAttributes } from "react";
import { Link } from "react-router";

interface CarCardProps extends HTMLAttributes<HTMLDivElement> {
  id?: string;
  banner?: string;
  title?: string;
  year?: string;
  km?: string;
  price?: number;
  location?: string;
}

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function CarCard({
  id = "jaguar",
  banner = "",
  title = "JAGUAR F-PACE",
  year = "2016/2017",
  km = "26999km",
  price = 239000,
  location = "São Paulo - SP",
  className = "",
}: CarCardProps) {
  return (
    <div
      className={` w-full max-w-100 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-lg ${className}`}
    >
      <Link to={`/details/${id}`} className="block text-inherit no-underline">
        <div className="aspect-16/10 overflow-hidden bg-neutral-100">
          {banner ? (
            <img
              src={banner}
              alt={`${title} - ${year}`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-neutral-400">
              Imagem indisponível
            </div>
          )}
        </div>

        <div className="space-y-4 p-4 sm:p-5">
          <section>
            <h2 className="text-base font-bold text-neutral-900">{title}</h2>
            <p className="mt-1 text-sm text-neutral-500">
              {year} <span aria-hidden="true">·</span> {km}
            </p>
          </section>

          <strong className="block text-xl font-bold text-neutral-900">
            {currencyFormatter.format(price)}
          </strong>

          <div className="border-t border-neutral-200 pt-3">
            <small className="text-sm text-neutral-600">{location}</small>
          </div>
        </div>
      </Link>
    </div>
  );
}
