import { Outlet } from "react-router";

export default function RegisterLayout() {
  return (
    <div className="bg-gray-200 min-h-dvh flex items-center justify-center">
      <main className="mx-auto w-full max-w-7xl px-4 sm:px-6 flex-1">
        <Outlet />
      </main>
    </div>
  );
}
