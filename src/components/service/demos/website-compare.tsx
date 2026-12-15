import { useState } from "react"
import { MoveHorizontal } from "lucide-react"
import { DemoSection } from "./demo-section"

export function WebsiteCompare() {
  const [split, setSplit] = useState(50)

  return (
    <DemoSection title="Same business, clearer page" intro="Drag across the page to compare. It's a made-up kitchen company, but the problems are common ones.">
      <div className="compare">
        <div className="bar" aria-hidden="true"><i /><i /><i /><span>Example homepage</span></div>
        <div className="stage">
          <div className="site after" aria-hidden="true">
            <div className="top"><b>Kitchen Co.</b><span>Work</span><span>Prices</span><em>Book a visit</em></div>
            <div className="lead-in">
              <strong>New kitchens, fitted by one local team.</strong>
              <p>Tell us about your kitchen and we'll come and measure up.</p>
              <em>Book a visit</em>
            </div>
            <div className="tiles"><span>See our work</span><span>What it costs</span><span>How it goes</span></div>
          </div>
          <div className="site before" aria-hidden="true" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
            <div className="top"><b>KITCHEN CO.</b><span>Home</span><span>About</span><span>News</span><span>Gallery</span><span>Links</span></div>
            <div className="lead-in">
              <strong>Welcome to our website!</strong>
              <p>We are a company that is passionate about providing quality solutions for all of our valued customers. Our dedicated team has a commitment to excellence in everything we do and we look forward to welcoming you.</p>
              <p>Please browse our website to find out more about our company, our history, our values and our range of services.</p>
              <u>Click here to contact us</u>
            </div>
            <div className="news"><b>Latest news</b>Our new website is now live! Check back soon for updates.</div>
          </div>
          <div className="handle" style={{ left: `${split}%` }} aria-hidden="true"><MoveHorizontal size={20} /></div>
          <input type="range" min="4" max="96" value={split} onChange={(e) => setSplit(Number(e.target.value))} aria-label="Compare the page before and after" />
        </div>
      </div>
      <div className="notes">
        <div><h3>Before</h3><p>The headline says nothing about kitchens. The next step is a small link at the bottom, and it's easy to miss on a phone.</p></div>
        <div><h3>After</h3><p>You know what they do from the first line. There's one clear button, and the three things people ask about are right below it.</p></div>
      </div>
    </DemoSection>
  )
}
