import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://yourdomain.com",
      lastModified: new Date(),
    },
    {
      url: "https://yourdomain.com/loan-calculator",
      lastModified: new Date(),
    },
    {
      url: "https://yourdomain.com/mortgage-calculator",
      lastModified: new Date(),
    },
    {
      url: "https://yourdomain.com/personal-loan-calculator",
      lastModified: new Date(),
    },
    {
      url: "https://yourdomain.com/auto-loan-calculator",
      lastModified: new Date(),
    },
    {
      url: "https://yourdomain.com/interest-calculator",
      lastModified: new Date(),
    },
    {
      url: "https://yourdomain.com/amortization-calculator",
      lastModified: new Date(),
    },
  ];
}