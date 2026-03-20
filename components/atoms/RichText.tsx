import {
  type BlocksContent,
  BlocksRenderer,
} from "@strapi/blocks-react-renderer";
import Image from "next/image";

export type RichTextProps = {
  text: BlocksContent;
  paragraphClassName?: string;
  imageClassName?: string;
};

export function RichText({
  text,
  paragraphClassName,
  imageClassName,
}: RichTextProps) {
  return (
    <BlocksRenderer
      content={text}
      blocks={{
        paragraph: ({ children }) => (
          <p
            className={[
              paragraphClassName,
              "text-foreground font-sans leading-relaxed mt-2",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {children}
          </p>
        ),
        heading: ({ children, level }) => {
          switch (level) {
            case 1:
              return (
                <h1 className="font-display text-6xl text-foreground font-bold">
                  {children}
                </h1>
              );
            case 2:
              return (
                <h2 className="font-display text-5xl text-foreground font-bold">
                  {children}
                </h2>
              );
            case 3:
              return (
                <h3 className="font-display text-4xl text-foreground font-bold">
                  {children}
                </h3>
              );
            case 4:
              return (
                <h4 className="font-display text-3xl text-foreground font-bold">
                  {children}
                </h4>
              );
            case 5:
              return (
                <h5 className="font-display text-2xl text-foreground font-bold">
                  {children}
                </h5>
              );
            case 6:
              return (
                <h6 className="font-display text-xl text-foreground font-bold">
                  {children}
                </h6>
              );
            default:
              return (
                <h3 className="font-display text-4xl text-foreground font-bold">
                  {children}
                </h3>
              );
          }
        },
        list: ({ format, children }) =>
          format === "ordered" ? (
            <ol className="my-4 ml-6 list-decimal space-y-1">{children}</ol>
          ) : (
            <ul className="my-4 ml-6 text-left list-disc space-y-1 font-sans text-lg leading-relaxed">
              {children}
            </ul>
          ),
        quote: ({ children }) => (
          <blockquote className="my-6 border-l-4 border-primary-500/50 pl-4 italic text-gray-600 dark:text-gray-300">
            {children}
          </blockquote>
        ),
        code: ({ children }) => (
          <pre className="my-4 overflow-x-auto rounded-lg bg-zinc-900 p-4 text-zinc-100">
            <code>{children}</code>
          </pre>
        ),
        image: ({ image }) => {
          const src = image.url.startsWith("http")
            ? image.url
            : `${process.env.NEXT_PUBLIC_STRAPI_URL}${image.url}`;
          const alt = image.alternativeText || "";
          return (
            <div className="my-6">
              <Image
                width={600}
                height={800}
                src={src}
                alt={alt}
                className={imageClassName}
              />
              {alt && <p className="mt-2 text-sm text-gray-500">{alt}</p>}
            </div>
          );
        },
        link: ({ children, url }) => {
          const external = /^https?:\/\//i.test(url);
          return (
            <a
              href={url}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="text-primary-600 underline decoration-primary-300 hover:decoration-2 dark:text-primary-400"
            >
              {children}
            </a>
          );
        },
      }}
      modifiers={{
        bold: ({ children }) => (
          <strong className="font-semibold">{children}</strong>
        ),
        italic: ({ children }) => <em className="italic">{children}</em>,
        underline: ({ children }) => (
          <span className="underline underline-offset-2">{children}</span>
        ),
        code: ({ children }) => (
          <code className="rounded bg-zinc-100 px-1 py-0.5 text-[0.92em] dark:bg-zinc-800">
            {children}
          </code>
        ),
      }}
    />
  );
}
