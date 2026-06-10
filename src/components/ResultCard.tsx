interface Props {
  title: string;
  value: string;
}

export default function ResultCard({
  title,
  value,
}: Props) {
  return (
    <div
      className="
      rounded-xl
      border
      p-6
      shadow-sm
      bg-white
    "
    >
      <p
        className="
        text-sm
        text-gray-500
      "
      >
        {title}
      </p>

      <p
        className="
        text-2xl
        font-bold
        mt-2
      "
      >
        {value}
      </p>
    </div>
  );
}