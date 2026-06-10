type PageHeroProps = {
  title: string;
  description: string;
};

export default function PageHero({
  title,
  description,
}: PageHeroProps) {
    console.log("PageHero Loaded");
  return (
    <section className="py-12">
      <h1 className="text-4xl font-bold">
        {title}
      </h1>

      <p className="mt-4 text-lg text-gray-600">
        {description}
      </p>
    </section>
  );
}