export function generateBreadcrumbSchema(
  title: string,
  url: string
) {
  return {
    "@context":
      "https://schema.org",

    "@type":
      "BreadcrumbList",

    itemListElement: [
      {
        "@type":
          "ListItem",

        position: 1,

        name: "Home",

        item:
          "https://yourdomain.com",
      },

      {
        "@type":
          "ListItem",

        position: 2,

        name: title,

        item:
          url,
      },
    ],
  };
}