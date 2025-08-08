interface Props {
  label: string;
  value: string | number;
  change: number;
  type: "positive" | "negative";
}

export default function SummaryCard({ label, value, change, type }: Props) {
  return (
    <div className="bg-white shadow rounded-lg p-4">
      <p className="text-sm text-gray-500">{label}</p>
      <h3 className="text-lg font-bold">{value}</h3>
      <p className={type === "positive" ? "text-green-500" : "text-red-500"}>
        {type === "positive" ? "+" : ""}
        {change}%
      </p>
    </div>
  );
}
