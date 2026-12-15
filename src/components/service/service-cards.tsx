import { Link } from "react-router-dom"
import { SERVICE_LINKS, type ServiceKey } from "@/content/service-links"

export function ServiceCards({ title, services }: { title: string; services: ServiceKey[] }) {
  return (
    <section className="svc">
      <div className="wrap">
        <div className="head"><h2>{title}</h2></div>
        <div className="grid">
          {services.map((key) => {
            const item = SERVICE_LINKS[key]
            return (
              <Link key={key} to={item.path} className="card">
                <img src={item.image} alt="" loading="lazy" decoding="async" />
                <div>
                  <item.icon size={26} aria-hidden="true" />
                  <h3>{item.label}</h3>
                  <p>{item.desc}</p>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
