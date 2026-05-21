export interface Post {
  id: string;
  title: string;
  slug: string;
  seo_title: string | null;
  seo_description: string | null;
  cover_image_url: string | null;
  thumb_image_url: string | null;
  content: string;
  published_at: string;
  created_at: string;
}

export interface PostsResponse {
  data: Post[];
  total: number;
  page: number;
  per_page: number;
  has_more: boolean;
}

interface CmsConfig {
  apiUrl: string;
  siteId: string;
  apiKey: string;
}

const EMPTY_POSTS_RESPONSE: PostsResponse = {
  data: [],
  total: 0,
  page: 1,
  per_page: 20,
  has_more: false
};

const CMS_REVALIDATE_SECONDS = 60;
const MAX_PAGES = 5;

function getCmsConfig(): CmsConfig | null {
  const apiUrl = process.env.CMS_API_URL?.trim();
  const siteId = process.env.CMS_SITE_ID?.trim();
  const apiKey = process.env.CMS_API_KEY?.trim();

  if (!apiUrl || !siteId || !apiKey) {
    console.error("[cms] Missing CMS environment variables.");
    return null;
  }

  try {
    const normalizedUrl = new URL(apiUrl).toString();
    return {
      apiUrl: normalizedUrl,
      siteId,
      apiKey
    };
  } catch {
    console.error("[cms] Invalid CMS_API_URL value.");
    return null;
  }
}

function createPostsUrl(page: number): URL | null {
  const config = getCmsConfig();

  if (!config) {
    return null;
  }

  const safePage = Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;
  const url = new URL("/api/posts", config.apiUrl);
  url.searchParams.set("site_id", config.siteId);
  url.searchParams.set("api_key", config.apiKey);
  url.searchParams.set("page", String(safePage));

  return url;
}

function isPost(value: unknown): value is Post {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.id === "string" &&
    typeof candidate.title === "string" &&
    typeof candidate.slug === "string" &&
    typeof candidate.content === "string" &&
    typeof candidate.published_at === "string" &&
    typeof candidate.created_at === "string"
  );
}

function normalizePost(value: unknown): Post | null {
  if (!isPost(value)) {
    return null;
  }

  return {
    id: value.id,
    title: value.title,
    slug: value.slug,
    seo_title: typeof value.seo_title === "string" && value.seo_title.trim().length > 0 ? value.seo_title : null,
    seo_description:
      typeof value.seo_description === "string" && value.seo_description.trim().length > 0
        ? value.seo_description
        : null,
    cover_image_url:
      typeof value.cover_image_url === "string" && value.cover_image_url.trim().length > 0
        ? value.cover_image_url
        : null,
    thumb_image_url:
      typeof value.thumb_image_url === "string" && value.thumb_image_url.trim().length > 0
        ? value.thumb_image_url
        : null,
    content: value.content,
    published_at: value.published_at,
    created_at: value.created_at
  };
}

function normalizePostsResponse(payload: unknown, page: number): PostsResponse {
  if (!payload || typeof payload !== "object") {
    return {
      ...EMPTY_POSTS_RESPONSE,
      page
    };
  }

  const candidate = payload as Record<string, unknown>;
  const rawData = Array.isArray(candidate.data)
    ? candidate.data
    : Array.isArray(candidate.posts)
      ? candidate.posts
      : [];
  const data = rawData.map(normalizePost).filter((post): post is Post => post !== null);
  const total = typeof candidate.total === "number" ? candidate.total : data.length;
  const perPage = typeof candidate.per_page === "number" ? candidate.per_page : EMPTY_POSTS_RESPONSE.per_page;
  const hasMore = typeof candidate.has_more === "boolean" ? candidate.has_more : data.length >= perPage;

  return {
    data,
    total,
    page: typeof candidate.page === "number" ? candidate.page : page,
    per_page: perPage,
    has_more: hasMore
  };
}

export function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function getPostExcerpt(content: string, maxLength = 120): string {
  const plainText = stripHtml(content);

  if (plainText.length <= maxLength) {
    return plainText;
  }

  return plainText.slice(0, maxLength).trim();
}

export function formatPostDate(date: string): string {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  return new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(parsedDate);
}

export async function getPostsPage(page: number): Promise<PostsResponse> {
  const url = createPostsUrl(page);

  if (!url) {
    return {
      ...EMPTY_POSTS_RESPONSE,
      page: Number.isFinite(page) && page > 0 ? Math.floor(page) : 1
    };
  }

  try {
    const response = await fetch(url.toString(), {
      next: {
        revalidate: CMS_REVALIDATE_SECONDS
      }
    });

    if (!response.ok) {
      console.error(`[cms] Posts request failed with status ${response.status}.`);
      return {
        ...EMPTY_POSTS_RESPONSE,
        page: Number.isFinite(page) && page > 0 ? Math.floor(page) : 1
      };
    }

    const payload = await response.json();
    return normalizePostsResponse(payload, page);
  } catch (error) {
    console.error("[cms] Failed to fetch posts page.", error);
    return {
      ...EMPTY_POSTS_RESPONSE,
      page: Number.isFinite(page) && page > 0 ? Math.floor(page) : 1
    };
  }
}

export async function getAllPosts(startPage = 1): Promise<Post[]> {
  const safeStartPage = Number.isFinite(startPage) && startPage > 0 ? Math.floor(startPage) : 1;

  if (safeStartPage > MAX_PAGES) {
    return [];
  }

  const collectedPosts: Post[] = [];

  for (let currentPage = safeStartPage; currentPage <= MAX_PAGES && collectedPosts.length < 100; currentPage += 1) {
    const postsResponse = await getPostsPage(currentPage);
    collectedPosts.push(...postsResponse.data);

    if (!postsResponse.has_more || postsResponse.data.length === 0) {
      break;
    }
  }

  return collectedPosts;
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  if (!slug.trim()) {
    return null;
  }

  const posts = await getAllPosts();
  return posts.find((post) => post.slug === slug) ?? null;
}
