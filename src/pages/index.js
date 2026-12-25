import React, {useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import packageInfo from '../../package.json';
import gallery from '../../static/component-gallery/examples.json';
import styles from './index.module.css';

const {version} = packageInfo;

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <p className={styles.version}>v{version} documentation</p>
        <h1 className="hero__title">{siteConfig.title}</h1>
        <p className={clsx('hero__subtitle', styles.heroSubtitle)}>{siteConfig.tagline}</p>
        <p className={styles.heroDescription}>
          Build public pages with reusable components, define models with Ent, and manage records and user access in Gojang’s admin workspace.
        </p>
        <div className={styles.buttons}>
          <Link className="button button--secondary button--lg" to="/docs/quick-start">
            Get Started
          </Link>
          <Link className="button button--outline button--lg" to="/components">
            Browse Components
          </Link>
          <Link className="button button--outline button--lg" to="#admin-workspace">
            See the Admin Workspace
          </Link>
          <Link className="button button--outline button--lg" to="/docs/authorization">
            Roles & Permissions
          </Link>
          <Link className="button button--outline button--lg" to="/docs/ai-skills/overview">
            AI Skills
          </Link>
        </div>
      </div>
    </header>
  );
}

const homepageExamples = ['badge', 'alert', 'progress'].map((id) =>
  gallery.flatMap(({examples}) => examples).find((example) => example.id === id)
);

function ComponentShowcase() {
  const stylesheet = useBaseUrl('/component-gallery/components.css');
  return (
    <section className={styles.componentShowcase} aria-labelledby="component-showcase-title">
      <Head><link rel="stylesheet" href={stylesheet} /></Head>
      <div className="container">
        <div className={styles.showcaseHeader}>
          <div>
            <h2 id="component-showcase-title">Reusable components for public sites</h2>
            <p>Compose Go templates for forms, page layouts, and server-rendered interactions with HTMX and plain CSS.</p>
          </div>
          <Link to="/components">Explore the component gallery <span aria-hidden="true">→</span></Link>
        </div>
        <div className={styles.componentSamples}>
          {homepageExamples.map(({name, id, html}) => (
            <article key={id} className={styles.componentSample}>
              <h3><Link to={'/components#' + id}>{name}</Link></h3>
              <div dangerouslySetInnerHTML={{__html: html}} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const adminScreenshots = [
  {
    label: 'Project grid',
    path: 'img/admin-projects-grid.png',
    alt: 'Gojang admin grid with twelve demo projects and controls for searching, filtering, and sorting records.',
    caption: 'Edit project fields in the grid, search configured text fields, or filter and sort records.',
  },
  {
    label: 'Record drawer',
    path: 'img/admin-project-record.png',
    alt: 'The Client onboarding record drawer beside the project grid, with editable fields and a link to related milestones.',
    caption: 'Open a row to edit project details and follow its linked milestones.',
  },
];

function AdminShowcase() {
  const [selectedScreenshot, setSelectedScreenshot] = useState(0);
  const screenshot = adminScreenshots[selectedScreenshot];
  const screenshotUrl = useBaseUrl(`${screenshot.path}?v=${version}`);

  return (
    <section id="admin-workspace" className={styles.adminShowcase} aria-labelledby="admin-workspace-title">
      <div className="container">
        <div className={styles.showcaseHeader}>
          <div>
            <h2 id="admin-workspace-title">An Airtable-style admin workspace</h2>
            <p>
              <strong>Gojang automatically discovers your generated Ent models and displays their records.</strong>
              {' '}With the required role grants, users can search configured text fields, filter and
              sort records, and edit data in the grid or a record drawer.
            </p>
          </div>
          <Link to="/docs/admin-workspace">
            Explore admin features <span aria-hidden="true">→</span>
          </Link>
        </div>

        <figure className={styles.showcaseFigure}>
          <div className={styles.screenshotBar}>
            <div className={styles.screenshotSelector} role="group" aria-label="Admin workspace screenshots">
              {adminScreenshots.map(({label}, index) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={index === selectedScreenshot}
                  onClick={() => setSelectedScreenshot(index)}>
                  {label}
                </button>
              ))}
            </div>
            <a href={screenshotUrl} target="_blank" rel="noopener" aria-label={`View ${screenshot.label.toLowerCase()} full size (opens in a new tab)`}>
              View full size <span aria-hidden="true">↗</span>
            </a>
          </div>
          <img
            className={styles.adminScreenshot}
            src={screenshotUrl}
            width={2160}
            height={1350}
            alt={screenshot.alt}
            loading="lazy"
            decoding="async"
          />
          <figcaption className={styles.screenshotCaption} aria-live="polite">
            {screenshot.caption}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

const FeatureList = [
  {
    title: 'AI-native workflow',
    description: (
      <>
        Built-in skills help agents add data models, public pages, admin behavior,
        auth changes, tests, and HTMX UI using Gojang conventions.
      </>
    ),
  },
  {
    title: 'Batteries included',
    description: (
      <>
        Authentication, sessions, CSRF, Ent models, admin CRUD, logging, email,
        rate limiting, and deployment guidance are ready from the start.
      </>
    ),
  },
  {
    title: 'Built-in HTMX 4',
    description: (
      <>
        Build server-rendered interfaces with Go templates and locally bundled
        HTMX 4.0.2. Update post lists and admin grids with partials and morphing.
        {' '}<Link to="/docs/htmx4-migration">Upgrade to HTMX 4</Link>.
      </>
    ),
  },
  {
    title: 'Type-safe data models',
    description: (
      <>
        Define schemas in Go and use the generated Ent API to query records and
        relationships on SQLite or PostgreSQL.
      </>
    ),
  },
  {
    title: 'Role-based access control',
    description: (
      <>
        Manage roles, per-model CRUD grants, custom actions, and optional assignment expiration.
        {' '}<Link to="/docs/authorization">Explore roles and permissions</Link>.
        {' '}Email verification, password resets, and reCAPTCHA are integrated.
      </>
    ),
  },
  {
    title: 'Production ready',
    description: (
      <>
        Security headers, HTTPS enforcement, structured logging, deployment
        guides, backups, monitoring, and distributed deployment patterns are covered.
      </>
    ),
  },
];

function Feature({title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className={styles.feature}>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props) => (
            <Feature key={props.title} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CodeExample() {
  return (
    <section className={styles.codeExample}>
      <div className="container">
        <div className="row">
          <div className="col">
            <h2>Run Gojang locally</h2>
            <p>
              Use Go 1.26.0 or newer and Task. The default SQLite setup runs without a C compiler.
            </p>
            <pre>
              <code>{`git clone https://github.com/gojangframework/gojang
cd gojang
cp .env.example .env
# Set SESSION_KEY in .env to a generated secret.
task run

# After the server starts, open a second terminal in gojang:
task seed`}</code>
            </pre>
            <div className={styles.codeActions}>
              <Link className="button button--primary button--lg" to="/docs/quick-start">
                Full Quick Start
              </Link>
              <Link className="button button--secondary button--lg" to="/docs/creating-data-models">
                Build With Data
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`${siteConfig.title} - Data-friendly Go and HTMX framework`}
      description="Gojang is a data-friendly, AI-native web framework for Go and HTMX with reusable public components, type-safe Ent models, and a built-in admin workspace with role-based access control.">
      <HomepageHeader />
      <main>
        <ComponentShowcase />
        <AdminShowcase />
        <HomepageFeatures />
        <CodeExample />
      </main>
    </Layout>
  );
}
