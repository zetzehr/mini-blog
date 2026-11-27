import { getPost } from "@/lib/posts";

export async function GET(
  _request: Request,
  { params }: RouteContext<"/api/posts/[slug]">,
) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return Response.json({ error: "No existe" }, { status: 404 });
  }

  return Response.json(post);
}
