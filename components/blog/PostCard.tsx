'use client';

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen } from "lucide-react";
import { formatPostDate, getPostExcerpt, type Post } from "@/lib/cms";

interface PostCardProps {
  post: Post;
  index: number;
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" }
  })
};

export default function PostCard({ post, index }: PostCardProps) {
  const [imageError, setImageError] = useState(false);
  const imageUrl = post.thumb_image_url ?? post.cover_image_url;
  const excerptSource = post.seo_description ?? post.content;
  const excerpt = getPostExcerpt(excerptSource, 120);

  return (
    <motion.article
      variants={cardVariants}
      custom={index}
      whileHover={{ y: -4 }}
      className="overflow-hidden rounded-none border border-gold/10 bg-white shadow-card transition-shadow duration-300 hover:shadow-card-hover"
    >
      <Link href={`/blog/${post.slug}`} className="group block h-full">
        <div className="relative aspect-[16/9] overflow-hidden bg-cream">
          {!imageUrl || imageError ? (
            <div className="flex h-full items-center justify-center">
              <BookOpen size={40} className="text-gold/40" aria-hidden="true" />
            </div>
          ) : (
            <Image
              src={imageUrl}
              alt={post.title}
              fill
              loading="lazy"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              onError={() => setImageError(true)}
            />
          )}
        </div>

        <div className="p-6">
          <p className="font-body text-xs uppercase tracking-widest text-gold">{formatPostDate(post.published_at)}</p>
          <h2 className="mt-2 line-clamp-2 font-display text-xl leading-snug text-charcoal">{post.title}</h2>
          <p className="mt-2 line-clamp-3 font-body text-sm leading-relaxed text-slate">{excerpt}</p>

          <span className="mt-4 inline-flex items-center gap-1.5 font-body text-xs uppercase tracking-widest text-gold transition-colors duration-300 group-hover:text-gold-light">
            Ler artigo
            <ArrowRight
              size={12}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
