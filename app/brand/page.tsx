import type { Metadata } from 'next'
import { FluenLogo, FluenMark } from '@/components/fluen-mark'
import { MarketplaceHeader } from '@/components/marketplace'
import { getPublishedCatalog } from '@/lib/catalog'

export const metadata: Metadata = {
  title: 'Brand assets',
  description: 'Fluen logo artwork, app icon, clear-space rules, and approved colors.',
}

export default async function BrandPage() {
  const entries = await getPublishedCatalog()

  return (
    <main className="market-shell brand-page">
      <MarketplaceHeader entries={entries} />
      <section className="brand-intro" aria-labelledby="brand-title">
        <span className="market-overline"><i /> FLUEN / BRAND SYSTEM</span>
        <h1 id="brand-title">The Fluen <em>mark.</em></h1>
        <p>Use the supplied artwork as-is. Keep it flat, undistorted, and clear of effects.</p>
      </section>

      <section className="brand-specimens" aria-labelledby="brand-specimens-title">
        <div className="brand-section-heading">
          <div>
            <span className="brand-kicker">APPROVED APPLICATIONS</span>
            <h2 id="brand-specimens-title">One mark, three grounds.</h2>
          </div>
        </div>
        <div className="brand-specimen-grid">
          <article className="brand-specimen brand-specimen-dark">
            <FluenMark className="brand-specimen-mark" />
            <h3>On near-black</h3>
            <p>Off-white mark · #F3F2EE</p>
          </article>
          <article className="brand-specimen brand-specimen-light">
            <FluenMark className="brand-specimen-mark" />
            <h3>On off-white</h3>
            <p>Near-black mark · #111210</p>
          </article>
          <article className="brand-specimen brand-specimen-lime">
            <FluenMark className="brand-specimen-mark" />
            <h3>In lime</h3>
            <p>Lime mark · #BEF264</p>
          </article>
        </div>
      </section>

      <section className="brand-icon-section" aria-labelledby="brand-icon-title">
        <div>
          <span className="brand-kicker">APP ICON</span>
          <h2 id="brand-icon-title">The app tile.</h2>
          <p>The supplied square artwork stays intact at every exported size.</p>
        </div>
        <div className="brand-app-icon-stage">
          <img
            className="brand-app-icon"
            src="/brand/fluen-app-icon.svg"
            alt="Fluen lime mark on a near-black rounded square"
            width="160"
            height="160"
          />
        </div>
      </section>

      <section className="brand-rules" aria-labelledby="brand-rules-title">
        <div className="brand-section-heading">
          <div>
            <span className="brand-kicker">SPACING & SCALE</span>
            <h2 id="brand-rules-title">Give the mark room.</h2>
          </div>
        </div>
        <div className="brand-rules-grid">
          <article className="brand-rule-card">
            <div className="brand-clearspace-zone" aria-hidden="true">
              <FluenMark className="brand-clearspace-mark" />
            </div>
            <div>
              <h3>Clear space</h3>
              <p>Keep clear space equal to half the mark&apos;s height on every side. The 96px example shown uses 48px of space.</p>
            </div>
          </article>
          <article className="brand-rule-card brand-size-rule">
            <div className="brand-size-examples" aria-hidden="true">
              <div><img className="brand-minimum-favicon" src="/brand/fluen-favicon-dark.svg" alt="" width="16" height="16" /><span>16px</span></div>
              <div><FluenMark className="brand-minimum-full" /><span>28px</span></div>
            </div>
            <div>
              <h3>Minimum size</h3>
              <p>Favicon mark: 16px high minimum. Full mark: 28px high minimum.</p>
            </div>
          </article>
        </div>
      </section>

      <section className="brand-colors" aria-labelledby="brand-colors-title">
        <div className="brand-section-heading">
          <div>
            <span className="brand-kicker">COLOR TOKENS</span>
            <h2 id="brand-colors-title">Three colors. No effects.</h2>
          </div>
        </div>
        <div className="brand-color-list">
          <div><span className="brand-color-swatch brand-swatch-background" /><span>Background</span><code>#111210</code></div>
          <div><span className="brand-color-swatch brand-swatch-text" /><span>Text</span><code>#F3F2EE</code></div>
          <div><span className="brand-color-swatch brand-swatch-accent" /><span>Accent</span><code>#BEF264</code></div>
        </div>
      </section>

      <section className="brand-downloads" aria-labelledby="brand-downloads-title">
        <div>
          <span className="brand-kicker">ORIGINAL ARTWORK</span>
          <h2 id="brand-downloads-title">Download the SVGs.</h2>
        </div>
        <div className="brand-download-list">
          <a href="/brand/fluen-mark.svg" download>Download mark SVG</a>
          <a href="/brand/fluen-favicon.svg" download>Download favicon SVG</a>
          <a href="/brand/fluen-app-icon.svg" download>Download app icon SVG</a>
        </div>
      </section>

      <footer className="brand-footer">
        <FluenLogo size={22} />
        <span>Use the mark only in off-white, near-black, or lime.</span>
      </footer>
    </main>
  )
}
