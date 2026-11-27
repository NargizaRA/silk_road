import type { TextCardItem } from '@/types/navigation';

interface NumberedGridProps {
  items: TextCardItem[];
}

export function NumberedGrid({ items }: NumberedGridProps) {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      {items.map((item, index) => (
        <article key={item.title} className="min-w-0 border-t border-[#c2c3aa] pt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#65734B]">
            0{index + 1}
          </p>
          <h3 className="mb-3 mt-4 font-serif text-3xl">{item.title}</h3>
          <p className="text-sm leading-7">{item.text}</p>
        </article>
      ))}
    </div>
  );
}

