import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <span className="eyebrow">404</span>
      <h1>Página não encontrada.</h1>
      <p>O conteúdo que você procurou não está disponível nesta nova versão do projeto.</p>
      <Link className="button" href="/">
        Voltar para o início
      </Link>
    </main>
  );
}

