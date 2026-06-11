type Props = {
  label: string;
  value: number;
  onChange: (v: number) => void;
};

export default function InputField({
  label,
  value,
  onChange,
}: Props) {
  return (
    <div>
      <label className="block mb-2 text-sm font-medium">
        {label}
      </label>

      <input
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full border rounded-lg px-4 py-3"
      />
    </div>
  );
}