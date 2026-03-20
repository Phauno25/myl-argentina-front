import EntityDetail from "@/components/EntityDetail";
import { getEntityBySlug } from "@/services";
import type { PageProps } from "@/types/types";

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const entity = await getEntityBySlug(slug);

  return (
    entity && (
      <div className="min-h-screen bg-background w-full">
        {<EntityDetail entity={entity} />}
      </div>
    )
  );
}
