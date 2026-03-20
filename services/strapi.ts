import "server-only";

type QueryValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | QueryValue[]
  | { [key: string]: QueryValue };

type StrapiResponse<T> = {
  data: T;
  meta?: Record<string, unknown>;
  error?: {
    status?: number;
    name?: string;
    message?: string;
  };
};

type StrapiFetchOptions = {
  query?: Record<string, QueryValue>;
  init?: RequestInit;
  next?: {
    revalidate?: number | false;
    tags?: string[];
  };
};

function getStrapiEnv() {
  const baseUrl = process.env.BACKEND_API_URL;
  const token = process.env.BACKEND_API_GET_TOKEN;

  if (!baseUrl) {
    throw new Error(
      "Falta configurar BACKEND_API_URL o STRAPI_URL para consumir Strapi.",
    );
  }

  return {
    baseUrl: baseUrl.replace(/\/$/, ""),
    token,
  };
}

function appendQueryParam(
  searchParams: URLSearchParams,
  key: string,
  value: QueryValue,
) {
  if (value === null || value === undefined) {
    return;
  }

  if (Array.isArray(value)) {
    value.forEach((item, index) => {
      appendQueryParam(searchParams, `${key}[${index}]`, item);
    });
    return;
  }

  if (typeof value === "object") {
    Object.entries(value).forEach(([nestedKey, nestedValue]) => {
      appendQueryParam(searchParams, `${key}[${nestedKey}]`, nestedValue);
    });
    return;
  }

  searchParams.append(key, String(value));
}

function buildQueryString(query?: Record<string, QueryValue>) {
  if (!query) {
    return "";
  }

  const searchParams = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    appendQueryParam(searchParams, key, value);
  });

  const result = searchParams.toString();
  return result ? `?${result}` : "";
}

function unwrapStrapiEntity<T>(value: unknown): T {
  if (Array.isArray(value)) {
    return value.map((item) => unwrapStrapiEntity(item)) as T;
  }

  if (!value || typeof value !== "object") {
    return value as T;
  }

  const record = value as Record<string, unknown>;

  if ("data" in record && Object.keys(record).length === 1) {
    return unwrapStrapiEntity(record.data);
  }

  if ("attributes" in record) {
    const { attributes, ...rest } = record;
    return unwrapStrapiEntity({
      ...rest,
      ...(attributes as Record<string, unknown>),
    });
  }

  return Object.fromEntries(
    Object.entries(record).map(([key, nestedValue]) => [
      key,
      unwrapStrapiEntity(nestedValue),
    ]),
  ) as T;
}

export async function strapiFetch<T>(
  path: string,
  options: StrapiFetchOptions = {},
): Promise<T> {
  const { baseUrl, token } = getStrapiEnv();
  const queryString = buildQueryString(options.query);
  const url = `${baseUrl}${path}${queryString}`;

  const headers = new Headers(options.init?.headers);
  headers.set("Content-Type", "application/json");

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(url, {
    ...options.init,
    headers,
    next: options.next,
  });

  if (!response.ok) {
    throw new Error(
      `Error al consultar Strapi (${response.status}) en ${path}.`,
    );
  }

  const json = (await response.json()) as StrapiResponse<T>;

  if (json.error) {
    throw new Error(json.error.message ?? "Strapi devolvió un error.");
  }

  return unwrapStrapiEntity<T>(json.data);
}
