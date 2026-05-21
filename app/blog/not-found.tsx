import Link from "next/link";

export default function BlogPostNotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-champagne px-6">
      <div className="text-center">
        <p className="font-display text-8xl font-light text-gold/20">404</p>
        <h1 className="mt-2 font-display text-3xl text-charcoal">Artigo não encontrado</h1>
        <p className="mt-2 font-body text-slate">O artigo que você procura não existe ou foi removido.</p>

        <Link
          href="/blog"
          className="mt-8 inline-flex border border-gold px-8 py-3 font-body text-gold transition-all duration-300 hover:bg-gold hover:text-white"
        >
          Voltar para o Blog
        </Link>
      </div>
    </main>
  );
}
