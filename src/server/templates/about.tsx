import { Layout } from "@server/components/layouts";

const PROJECTS = [
  {
    name: "Airlock",
    description:
      "The changelog you can play. Watch what changed in your app, before and after, as each person who uses it.",
    href: "https://airlock.build",
  },
  {
    name: "BilletDB",
    description:
      "A backend for your artefacts. Give something you made with Claude or ChatGPT a real database and a link of its own.",
    href: "https://billetdb.com",
  },
  {
    name: "Billet",
    description:
      "The open-source TypeScript starter that keeps coding agents on the rails. This site is built on it.",
    href: "https://billet.alexprice.dev",
  },
];

// Land's End to John O'Groats as ridden, traced from the map. North is up.
const RIDE_ROUTE =
  "M12 1556 30 1551 54 1552 90 1515 132 1491 150 1473 180 1467 204 1468 222 1451 232 1447 239 1438 272 1417 285 1396 276 1375 278 1354 299 1326 279 1270 285 1242 272 1221 258 1179 259 1172 279 1137 271 1102 279 1081 273 1067 273 1039 294 1018 300 1004 298 962 286 927 280 892 284 864 282 850 293 822 294 801 263 745 260 731 223 696 212 675 208 654 201 640 178 619 175 612 176 591 162 549 168 521 163 500 170 458 178 437 191 416 188 409 146 374 136 360 137 346 156 311 164 304 167 290 160 283 151 262 133 241 129 227 157 192 155 185 118 164 112 157 100 101 114 60 129 40 150 31 192 28 206 18 224 14 252 12";

// Opens with a customer's words, verbatim from a call: the ellipsis marks the cut.
// Don't tidy the wording.
export const About = () => (
  <Layout
    title="About Alex Price"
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
        <h2 className="projects-title">Side projects</h2>
        <ul className="projects">
          {PROJECTS.map(({ name, description, href }) => (
            <li key={name} className="project">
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
          For the skydiving, the adventure sports and the long distances.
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

      <section className="ride">
        <p className="fitted north" aria-hidden="true">
          John O’Groats
        </p>
        <p className="lead">
          And cycling the length of Britain, from Land’s End to John O’Groats.
        </p>
        <svg viewBox="0 0 312 1568" aria-hidden="true">
          <path d={RIDE_ROUTE} pathLength="1" />
        </svg>
        <p className="fitted south" aria-hidden="true">
          Land’s End
        </p>
      </section>
    </main>
  </Layout>
);
