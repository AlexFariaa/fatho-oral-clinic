import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import PostBody from "@/components/blog/PostBody";
import { formatPostDate, getAllPosts, getPostBySlug, getPostExcerpt } from "@/lib/cms";

type BlogPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const revalidate = 60;

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  if (!post) {
    return {
      title: "Artigo não encontrado"
    };
  }

  return {
    title: post.seo_title ?? post.title,
    description: post.seo_description ?? getPostExcerpt(post.content, 160),
    alternates: {
      canonical: siteUrl ? `${siteUrl}/blog/${slug}` : undefined
    },
    openGraph: {
      title: post.seo_title ?? post.title,
      description: post.seo_description ?? getPostExcerpt(post.content, 160),
      images: post.cover_image_url ? [post.cover_image_url] : [],
      type: "article",
      publishedTime: post.published_at,
      siteName: "Fatho Oral Clinic"
    }
  };
}

function truncateTitle(title: string, maxLength = 40): string {
  if (title.length <= maxLength) {
    return title;
  }

  return `${title.slice(0, maxLength).trim()}...`;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const breadcrumbTitle = truncateTitle(post.title);
  const blogWhatsappMessage = encodeURIComponent(
    "Olá! Li um artigo no blog da Fatho Oral Clinic e gostaria de agendar uma consulta."
  );
  const blogWhatsappUrl = `https://wa.me/5511966181448?text=${blogWhatsappMessage}`;

  return (
    <main className="min-h-screen bg-champagne">
      <section className="mx-auto max-w-4xl px-6 py-6">
        <nav aria-label="Breadcrumb" className="font-body text-xs text-slate">
          <Link href="/" className="transition-colors duration-300 hover:text-gold">
            Início
          </Link>{" "}
          /{" "}
          <Link href="/blog" className="transition-colors duration-300 hover:text-gold">
            Blog
          </Link>{" "}
          / <span>{breadcrumbTitle}</span>
        </nav>
      </section>

      <section className="bg-charcoal px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-6 font-body text-xs uppercase tracking-[0.3em] text-gold">{formatPostDate(post.published_at)}</p>
          <h1 className="mx-auto max-w-[20ch] font-display text-display-lg font-light leading-tight text-white">{post.title}</h1>
        </div>
      </section>

      {post.cover_image_url ? (
        <section className="my-12 w-full px-6">
          <div className="mx-auto w-full max-w-5xl">
            <Image
              src={post.cover_image_url}
              alt={`Capa do artigo: ${post.title}`}
              width={1200}
              height={480}
              priority
              sizes="(max-width: 768px) 100vw, 1200px"
              className="h-auto w-full rounded-none object-cover"
            />
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-[65ch] px-6 pb-16">
        <PostBody content={post.content} />

        <Link
          href="/blog"
          className="mb-4 mt-12 inline-flex items-center gap-2 font-body text-sm text-slate transition-colors duration-300 hover:text-gold"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          Voltar para o Blog
        </Link>
      </section>

      <section className="mt-16 border-t border-gold/20 bg-cream px-6 py-12">
        <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-8 md:flex-row">
          <div>
            <h2 className="font-display text-2xl text-charcoal">Cuide do seu sorriso com quem entende.</h2>
            <p className="mt-2 font-body text-sm text-slate">Agende sua avaliação na Fatho Oral Clinic em Moema, SP.</p>
          </div>

          <Link
            href={blogWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full shrink-0 bg-gold px-8 py-4 text-center font-body text-white transition-colors duration-300 hover:bg-gold-light md:w-auto"
          >
            Agendar pelo WhatsApp
          </Link>
        </div>
      </section>
    </main>
  );
}
