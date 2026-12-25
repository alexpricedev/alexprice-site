import { Layout } from "@server/components/layouts";

const PROJECTS = [
  {
    name: "Glassbase",
    description:
      "A backend for your artefacts. Give something you made with Claude or ChatGPT a real database, a link of its own and people you invite by email.",
    href: "https://glassbase.dev",
  },
  {
    name: "Billet",
    description:
      "The open-source TypeScript starter that keeps coding agents on the rails. This site is built on it.",
    href: "https://billet.alexprice.dev",
  },
  {
    name: "Airlock",
    description:
      "The changelog you can play. Watch what changed in your app, before and after, as each person who uses it.",
    href: "https://airlock.build",
  },
  {
    name: "Oversight",
    description:
      "A Mac app that shows every GitHub repo you own in one window: the latest workflow runs, open pull requests and issues.",
    href: "https://github.com/alexpricedev/oversight",
  },
];

export const About = () => (
  <Layout
    title="About Alex Price · Ecologi co-founder and former CTO"
    description="Alex Price co-founded Ecologi and took it from zero to £20M a year. Now he coaches, builds side projects and travels full time."
    page="about"
    canonicalPath="/about"
  >
    <main className="about">
      <header className="about-top">
        <a href="/">Alex Price</a>
        <h1>About</h1>
      </header>

      <figure className="praise">
        <blockquote>
          <p className="boast">
            <span className="fitted productivity">“My productivity</span>{" "}
            <span className="fitted tripled">has tripled.</span>
          </p>
          <p className="lead">
            … I’ve been able to invoice twice the amount as I did last month,
            and the customer’s happy.”
          </p>
        </blockquote>
        <figcaption>
          <p className="credit">
            Andrew Robinson, AI consultant, on a coaching call
          </p>
          <a href="mailto:alex@chptrs.tech?subject=Coaching">
            Ask me about coaching
          </a>
        </figcaption>
      </figure>

      <section className="story">
        <h2 className="fitted scaled">
          Zero to £<span className="count">20</span>M
        </h2>
        <p className="lead">
          I co-founded{" "}
          <a href="https://ecologi.com" target="_blank" rel="noopener">
            Ecologi
          </a>
          , the climate action platform, and was its CTO. Our best year brought
          in £20M, our community has funded over 100 million trees, and in 2022
          we made LinkedIn’s top 10 UK startups, alongside Monzo and Revolut.
        </p>
      </section>

      <section>
        <h2 className="projects-title">Dev tools</h2>
        <ul className="projects">
          {PROJECTS.map(({ name, description, href }) => (
            <li key={name} className={`project ${name.toLowerCase()}`}>
              <h3>{name}</h3>
              <div>
                <p>{description}</p>
                <a href={href} target="_blank" rel="noopener">
                  {new URL(href).host}
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="travels">
        <h2 className="fitted travel">Now I travel full time</h2>
        <p className="lead">
          For the skydiving, the adventure sports and the long distances, like
          cycling from Land’s End to John O’Groats.
        </p>
        <div className="jump">
          <img
            className="sky"
            src="/jump-sky.webp"
            width="1368"
            height="1860"
            loading="lazy"
            alt=""
          />
          <img
            className="plane"
            src="/jump-plane.webp"
            width="374"
            height="300"
            loading="lazy"
            alt=""
          />
          <img
            className="diver"
            src="/jump-diver.webp"
            width="475"
            height="762"
            loading="lazy"
            alt="A skydiver, arms spread wide, falling away from the plane"
          />
        </div>
      </section>
    </main>
  </Layout>
);
