import { Metadata }
from "next";

export function createPageMetadata(
  title: string,
  description: string
): Metadata {

  return {
    title,

    description,

    openGraph: {
      title,
      description,

      images: [
        "/og-image.jpg",
      ],
    },

    twitter: {
      card:
        "summary_large_image",

      title,

      description,
    },
  };
}