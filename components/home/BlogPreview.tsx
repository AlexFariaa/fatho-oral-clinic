'use client';
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { BookOpen, ArrowRight } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import type { Post } from "@/lib/cms";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" }
  }
};

function formatDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);
}

function PostImage({ post }: { post: Post }) {
  const [imageError, setImageError] = useState(false);
  const imageUrl = post.thumb_image_url ?? post.cover_image_url;

  if (!imageUrl || imageError) {
    return (
      <div className="flex aspect-[16/9] items-center justify-center bg-cream">
        <BookOpen size={40} className="text-gold/40" aria-hidden="true" />
      </div>
    );
  }

  return (
    <Image
      src={imageUrl}
      alt={post.title}
      fill
      loading="lazy"
      className="object-cover transition-transform duration-500 group-hover:scale-105"
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      onError={() => setImageError(true)}
    />
  );
}

function PostCard({ post }: { post: Post }) {
  return (
    <motion.article variants={cardVariants} whileHover={{ y: -4 }} className="rounded-none border border-gold/10 bg-white shadow-card transition-all duration-300 hover:border-gold/30 hover:shadow-card-hover">
      <Link href={`/blog/${post.slug}`} className="group block h-full">
        <div className="relative aspect-[16/9] overflow-hidden rounded-none">
          <PostImage post={post} />
        </div>

        <div className="p-6">
          <p className="font-body text-xs uppercase tracking-[0.25em] text-gold">{formatDate(post.published_at)}</p>
          <h3 className="mt-1 font-display text-xl leading-snug text-charcoal group-hover:text-gold transition-colors duration-300">{post.title}</h3>
          <p className="mt-2 line-clamp-2 font-body text-sm text-slate">
            {post.seo_description ?? "Conteúdo em breve."}
          </p>
          <span className="mt-4 inline-flex items-center gap-2 font-body text-sm text-gold transition-colors duration-300 group-hover:text-gold-light">
            Ler artigo
            <ArrowRight size={14} aria-hidden="true" />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}

function EmptyState() {
  return (
    <div className="rounded-none border border-gold/10 bg-white px-6 py-16 text-center shadow-card">
      <BookOpen size={40} className="mx-auto text-gold/40" aria-hidden="true" />
      <h3 className="mt-5 font-display text-2xl text-charcoal">Novos artigos em breve</h3>
      <p className="mt-2 font-body text-sm text-slate">Estamos preparando conteúdo sobre saúde bucal para você.</p>
    </div>
  );
}

export default function BlogPreview({ posts }: { posts: Post[] }) {
  const visiblePosts = posts.slice(0, 3);

  return (
    <section className="bg-champagne px-6 py-section">
      <div className="mx-auto w-full max-w-6xl">
        <SectionTitle
          supertitle="Blog"
          title="Saúde Bucal em Pauta"
          subtitle="Dicas, mitos e verdades sobre odontologia para você cuidar do seu sorriso."
          align="center"
          showDivider
        />

        {visiblePosts.length === 0 ? (
          <div className="mt-12">
            <EmptyState />
          </div>
        ) : (
          <>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
            >
              {visiblePosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </motion.div>

            <div className="mt-10 text-center">
              <Link
                href="/blog"
                className="inline-flex items-center justify-center border border-gold px-8 py-3 font-body text-sm text-gold transition-all duration-300 hover:bg-gold hover:text-white"
              >
                Ver todos os artigos
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
