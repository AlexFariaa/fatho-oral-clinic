import type { Metadata } from "next";
import dynamic from "next/dynamic";
import BlogPreview from "@/components/home/BlogPreview";
import FinalCTA from "@/components/home/FinalCTA";
import Hero from "@/components/home/Hero";
import SocialProofStrip from "@/components/home/SocialProofStrip";
import TreatmentsGrid from "@/components/home/TreatmentsGrid";
import AboutPreview from "@/components/home/AboutPreview";
import JsonLd from "@/components/JsonLd";
import { getAllPosts } from "@/lib/cms";

const BeforeAfterGallery = dynamic(() => import("@/components/home/BeforeAfterGallery"), { ssr: false });
const Testimonials = dynamic(() => import("@/components/home/Testimonials"));

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Fatho Oral Clinic — Odontologia Premium em Moema, São Paulo",
  description:
    "Sorrisos autênticos, cuidados de verdade. Clínica odontológica premium em Moema, SP. 4,9 ★ no Google. Agende sua consulta.",
  openGraph: {
    title: "Fatho Oral Clinic — Odontologia Premium em Moema, São Paulo",
    description: "Sorrisos autênticos, cuidados de verdade. Clínica odontológica premium em Moema, SP.",
    url: "/"
  }
};

async function getBlogPosts() {
  try {
    const posts = await getAllPosts();
    return posts.slice(0, 3);
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const posts = await getBlogPosts();

  return (
    <>
      <JsonLd />
      <Hero />
      <SocialProofStrip />
      <TreatmentsGrid />
      <AboutPreview />
      <BeforeAfterGallery />
      <Testimonials />
      <BlogPreview posts={posts} />
      <FinalCTA />
    </>
  );
}
