import qs from "qs";
import { strapiFetch } from "@/services/strapi";
import type { EntitySearchItem, EntityType } from "@/types/types";

const ENTITY_RELATIONS_POPULATE = {
  categorias: {
    fields: ["nombre", "slug"],
  },
  clases: {
    fields: ["nombre", "slug"],
  },
  regiones: {
    fields: ["nombre", "slug"],
  },
};

const ENTITY_LIST_FIELDS = [
  "nombre",
  "slug",
  "subtitulo",
  "description",
  "destacado",
];
const ENTITY_SEARCH_FIELDS = ["nombre", "slug", "subtitulo"];
const ENTITY_DETAIL_FIELDS = [
  ...ENTITY_LIST_FIELDS,
  "contenido_principal",
  "trivia",
  "tipo_interaccion",
  "origen",
];

export async function getEntityByName(
  name: string,
  limit = 8,
): Promise<EntitySearchItem[]> {
  const query = name.trim();

  if (query.length < 2) {
    return [];
  }

  return strapiFetch<EntitySearchItem[]>("/entidades", {
    query: {
      fields: ENTITY_SEARCH_FIELDS,
      filters: {
        nombre: {
          $containsi: query,
        },
      },
      populate: {
        portada: {
          fields: ["url", "alternativeText", "formats"],
        },
      },
      pagination: {
        pageSize: limit,
      },
      sort: ["nombre:asc"],
    },
    next: {
      revalidate: 120,
    },
  });
}

export async function getEntityBySlug(slug: string): Promise<EntityType> {
  const query = qs.stringify(
    {
      fields: [
        "nombre",
        "subtitulo",
        "descripcion",
        "contenido_principal",
        "trivia",
        "tipo_interaccion",
        "origen",
      ],
      filters: {
        slug: {
          $eq: slug,
        },
      },
      populate: {
        portada: {
          fields: ["url", "alternativeText"],
        },
        entidades_relacionadas: {
          fields: ["nombre", "subtitulo", "slug"],
          populate: "portada",
        },
        categorias: {
          populate: "*",
        },
        clases: {
          populate: "*",
        },
        regiones: {
          populate: "*",
        },
      },
    },
    { encodeValuesOnly: true },
  );

  const res = await fetch(`${process.env.BACKEND_API_URL}/entidades?${query}`, {
    headers: {
      Authorization: `Bearer ${process.env.BACKEND_API_GET_TOKEN}`,
    },
    next: { revalidate: 60 },
  });

  if (!res.ok) throw new Error("Error fetching product by slug");

  const json = await res.json();
  return json.data[0];
}

export async function getEntityByClassAndSlug(
  classSlug: string,
  entitySlug: string,
): Promise<EntityType> {
  const entities = await strapiFetch<EntityType[]>("/entidades", {
    query: {
      filters: {
        slug: {
          $eq: entitySlug,
        },
        clases: {
          slug: {
            $eq: classSlug,
          },
        },
      },
      fields: ENTITY_DETAIL_FIELDS,
      populate: ENTITY_RELATIONS_POPULATE,
      pagination: {
        pageSize: 1,
      },
    },
    next: {
      revalidate: 300,
      tags: [`class:${classSlug}`, `entity:${entitySlug}`],
    },
  });

  const entity = entities[0];

  if (!entity) {
    throw new Error(
      `No se encontró la entidad "${entitySlug}" dentro de la clase "${classSlug}".`,
    );
  }

  return entity;
}

export async function getEnttiesHighligted(): Promise<EntityType[]> {
  const res = await fetch(
    `${
      process.env.BACKEND_API_URL
    }/entidades?filters[destacado][$eq]=true&populate=*`,
    {
      headers: {
        Authorization: `Bearer ${process.env.BACKEND_API_GET_TOKEN}`,
      },
      next: { revalidate: 60 },
    },
  );

  if (!res.ok) throw new Error("Error fetching lite products");

  const json = await res.json();
  return json.data;
}
