import { getPosts } from "@/lib/posts";

export async function GET() {
  const posts = await getPosts();

  // Un <item> por post, todos pegados en un solo texto
  const items = posts
    .map(
      (post) =>
        `<item><title>${post.title}</title><description>${post.description}</description></item>`,
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Mini Blog</title>
    ${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml" },
  });
}
