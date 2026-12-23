import { Icon } from "@/app/components/brand-icon";

export function Checks({ items }: { items: readonly string[] }) {
  return (
    <ul className="checks">
      {items.map((item) => (
        <li key={item}>
          <Icon name="check" size={13} />
          {item}
        </li>
      ))}
    </ul>
  );
}
