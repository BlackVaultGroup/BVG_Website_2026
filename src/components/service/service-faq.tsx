import { Plus } from "lucide-react"

export function ServiceFaq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section className="faq">
      <div className="wrap">
        <h2>Common questions</h2>
        <div>
          {items.map((item) => (
            <details key={item.q}>
              <summary>{item.q}<Plus size={20} aria-hidden="true" /></summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
