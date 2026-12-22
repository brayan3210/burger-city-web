/** Se monta de nuevo en cada ruta: la página entra subiendo con suavidad. */
export default function PageTransition({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
