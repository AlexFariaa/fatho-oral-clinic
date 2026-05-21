'use client';

import { motion } from "framer-motion";
import PostCard from "@/components/blog/PostCard";
import type { Post } from "@/lib/cms";

interface PostGridProps {
  posts: Post[];
}

export default function PostGrid({ posts }: PostGridProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      {posts.map((post, index) => (
        <PostCard key={post.id} post={post} index={index} />
      ))}
    </motion.div>
  );
}
