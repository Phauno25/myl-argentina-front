import { BlocksContent } from "@strapi/blocks-react-renderer";

export type Category = {
  id?: number;
  slug: string;
  nombre: string;
  descripcion: string;
  clases: Clase[];
  entidades?: EntityType[];
  thumbnail?: ImageType;
};

export type Clase = {
  id?: number;
  slug: string;
  nombre: string;
  descripcion: string;
  categorias: Category[];
  entidades?: EntityType[];
  thumbnail?: ImageType;
};

export type Region = {
  nombre: string;
};

export type EntityListItem = {
  id?: number;
  documentId?: string;
  nombre: string;
  slug: string;
  subtitulo: string;
  descripcion: string;
  destacado: boolean;
  clases: Clase[];
  categorias: Category[];
  regiones: Region[];
  habitat_predilecto: string;
  portada?: ImageType;
  multimedia?: ImageType[];
  entidades_relacionadas?: RelatedEntity[];
};

export type EntityType = EntityListItem & {
  contenido_principal: BlocksContent;
  trivia: string;
  tipo_interaccion: string;
  origen: string;
};

export type RelatedEntity = {
  slug: string;
  nombre: string;
  subtitulo: string;
  portada?: ImageType;
};

export type EntitySearchItem = Pick<
  EntityListItem,
  "id" | "slug" | "nombre" | "subtitulo" | "portada"
>;

export type ImageFormat = {
  name: string;
  hash: string;
  ext: string;
  mime: string;
  path?: string;
  width: number;
  height: number;
  size: number;
  sizeInBytes: number;
  url: string;
};
export type ImageType = {
  id: number;
  name: string;
  alternativeText?: string;
  caption?: string;
  width: number;
  height: number;
  formats: {
    thumbnail: ImageFormat;
    small: ImageFormat;
    medium: ImageFormat;
    large: ImageFormat;
  };
  hash: string;
  ext: string;
  mime: string;
  size: string;
  url: string;
  previewUrl?: null;
  provider: string;
  createdAt: string;
  updatedAt: string;
};

export type BackendMetadata = {
  updatedAt: string;
  updatedBy: string;
  createdAt: string;
  createdBy: string;
  publishedAt: string;
};

export type PageProps = {
  params: Promise<{ slug: string }>;
};
