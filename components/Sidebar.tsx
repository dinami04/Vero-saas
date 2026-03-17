import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-slate-900 text-white p-6">
      <h2 className="text-2x1 font-bold mb-8">PsicoSistema</h2>
      <nav className="flex flex-col gap-4">
        <Link href="/dashboard" className="hover:text-blue-400">
          Dashboard
        </Link>
        <Link href="/pacientes" className="hover:text-blue-400">
          Pacientes
        </Link>
        <Link href="/citas" className="hover:text-blue-400">
          Citas
        </Link>
        <Link href="/configuracion" className="hover:text-blue-400">
          Configuracion
        </Link>
      </nav>
    </aside>
  );
}
