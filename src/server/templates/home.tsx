import { Layout } from "@server/components/layouts";

// One screen, and no client JavaScript: the words resize on hover in CSS alone
// (pages/home.css). The source order is the reading order on a phone.
export const Home = () => (
  <Layout
    title="Alex Price · Ecologi co-founder, software studio and coaching"
    page="home"
    canonicalPath="/"
  >
    <main className="landing">
      <div className="poster">
        <h1 className="signature">Alex Price</h1>
        <a className="about-link" href="/about">
          About
        </a>
        <div className="software" role="img" aria-label="Software">
          <span className="word soft">SOFT</span>
          <span className="word ware">WARE</span>
        </div>
        <img
          className="portrait"
          src="/alex-price.webp"
          width="955"
          height="1105"
          alt="Alex Price in a white shirt and glasses, looking over the top of a coffee mug mid-sip"
        />
        <div className="word built">BUILT</div>
        <section className="offer chptrs">
          <h2>CHPTRS</h2>
          <p>
            My studio with Annette Lyn O’Neil. We help early-stage founders test
            ideas, build fast and scale.
          </p>
          <a href="https://chptrs.tech" target="_blank" rel="noopener">
            chptrs.tech
          </a>
        </section>
        <div className="word taught">TAUGHT</div>
        <section className="offer coaching">
          <h2>Coaching</h2>
          <p>
            One to one, for people building their own software with AI. Weekly
            calls, your project, homework in between.
          </p>
          <a href="mailto:alex@chptrs.tech?subject=Coaching">
            alex@chptrs.tech
          </a>
        </section>
      </div>
    </main>
  </Layout>
);
