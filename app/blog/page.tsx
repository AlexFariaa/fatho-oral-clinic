import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import PostGrid from "@/app/blog/PostGrid";
import { getAllPosts, type Post } from "@/lib/cms";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Dicas, mitos e verdades sobre saúde bucal. Conteúdo educacional da Fatho Oral Clinic em Moema, SP.",
  openGraph: {
    url: "/blog"
  }
};

async function getBlogPosts(): Promise<Post[]> {
  try {
    return await getAllPosts();
  } catch {
    return [];
  }
}

function EmptyState() {
  return (
    <div className="rounded-none border border-gold/10 bg-white px-6 py-24 text-center shadow-card">
      <BookOpen size={48} className="mx-auto text-gold/30" aria-hidden="true" />
      <h2 className="mt-5 font-display text-2xl text-charcoal">Novos artigos em breve</h2>
      <p className="mt-2 font-body text-sm text-slate">Estamos preparando conteúdo sobre saúde bucal para você.</p>
    </div>
  );
}

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <main className="min-h-screen bg-champagne">
      <section className="bg-charcoal px-6 py-32">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 font-body text-xs uppercase tracking-[0.3em] text-gold">Fatho Oral Clinic</p>
          <h1 className="font-display text-display-lg font-light text-white">Saúde Bucal em Pauta</h1>
          <p className="mx-auto mt-4 max-w-xl font-body text-lg text-white/60">
            Dicas, mitos e verdades sobre odontologia para você cuidar do seu sorriso.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-0 pt-8">
        <nav aria-label="Breadcrumb" className="font-body text-xs text-slate">
          <Link href="/" className="transition-colors duration-300 hover:text-gold">
            Início
          </Link>{" "}
          / <span>Blog</span>
        </nav>
      </section>

      <section className="px-6 py-section">
        <div className="mx-auto max-w-6xl">
          {posts.length === 0 ? (
            <EmptyState />
          ) : (
            <PostGrid posts={posts} />
          )}
        </div>
      </section>
    </main>
  );
}
