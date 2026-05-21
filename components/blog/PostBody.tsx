interface PostBodyProps {
  content: string;
}

export default function PostBody({ content }: PostBodyProps) {
  return (
    <article
      className="prose prose-lg w-full max-w-none prose-headings:font-display prose-headings:font-normal prose-headings:text-charcoal prose-p:font-body prose-p:leading-relaxed prose-p:text-slate prose-a:text-gold prose-a:no-underline hover:prose-a:text-gold-light prose-strong:text-charcoal prose-img:w-full prose-img:rounded-none prose-blockquote:border-l-gold prose-blockquote:text-slate prose-li:text-slate"
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}
