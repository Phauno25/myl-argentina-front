import { strapiFetch } from "@/services/strapi";
import type { Category, EntityType } from "@/types/types";

export async function getCategories(): Promise<Category[]> {
  const res = await fetch(
    `${process.env.BACKEND_API_URL}/categorias?&populate=*`,
    {
      headers: {
        Authorization: `Bearer ${process.env.BACKEND_API_GET_TOKEN}`,
      },
      next: { revalidate: 60 },
    },
  );

  if (!res.ok) throw new Error("Error fetching categories");

  const json = await res.json();
  return json.data;
}

export async function getCategoryBySlug(slug: string): Promise<Category> {
  const res = await fetch(
    `${
      process.env.BACKEND_API_URL
    }/categorias?filters[slug][$eq]=${slug}&[populate][entidades][populate]=*`,
    {
      headers: {
        Authorization: `Bearer ${process.env.BACKEND_API_GET_TOKEN}`,
      },
      next: { revalidate: 60 },
    },
  );

  if (!res.ok) throw new Error("Error fetching category");

  const json = await res.json();
  return json.data[0];
}
