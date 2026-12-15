import type { ReactNode } from "react"
import "./demos.css"

/** Heading and band shared by the interactive section on each service page. */
export function DemoSection({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <section className="walk" id="example">
      <div className="wrap">
        <h2>{title}</h2>
        <p className="intro">{intro}</p>
        {children}
      </div>
    </section>
  )
}
