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

// Opens with a customer's words, verbatim from a call: the ellipsis marks the cut.
// Don't tidy the wording.
export const About = () => (
  <Layout
    title="About Alex Price"
    description="What Alex Price's coaching does for people, and the side projects he builds: Airlock, BilletDB and Billet."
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
            <span className="productivity">“My productivity</span>{" "}
            <span className="tripled">has tripled.</span>
          </p>
          <p className="rest">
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

      <section>
        <h2>Side projects</h2>
        <ul className="projects">
          {PROJECTS.map(({ name, description, href }) => (
            <li key={name} className="project">
              <h3>{name}</h3>
              <div>
                <p>{description}</p>
                <a href={href}>{new URL(href).host}</a>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  </Layout>
);
