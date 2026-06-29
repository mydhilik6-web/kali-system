import { categoryColors, categoryLabels, type Category } from "@/lib/constants";

export default function StatBadge({ category }: { category: string }) {
  const key = (category === "order_stat" ? "order" : category) as Category;
  const color = categoryColors[key] || "#888";
  return (
    <span className="inline-flex items-center border px-2 py-1 font-mono text-[10px] uppercase" style={{ color, borderColor: `${color}66`, backgroundColor: `${color}1f` }}>
      {categoryLabels[key] || category}
    </span>
  );
}
