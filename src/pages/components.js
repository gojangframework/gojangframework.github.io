import React from 'react';
import Link from '@docusaurus/Link';
import {ComponentPreview, ComponentPreviewAssets} from '@site/src/components/ComponentPreview';
import Layout from '@theme/Layout';
import gallery from '../../static/component-gallery/examples.json';
import styles from './components.module.css';

function Demo({example}) {
  return (
    <article id={example.id} className={styles.specimen}>
      <h3><Link to={'/docs/components/' + example.id}>{example.name}</Link></h3>
      <ComponentPreview id={example.id} />
    </article>
  );
}

export default function Components() {
  return (
    <Layout title="Component gallery" description="Interactive examples of Gojang’s reusable public-site components.">
      <ComponentPreviewAssets />
      <main className={styles.gallery}>
        <header className={styles.galleryHeader}>
          <div className="container">
            <h1>HTMX UI Components Gallery</h1>
            <p>Try form controls, switch tabs, and open dialogs rendered from Gojang’s Go templates.</p>
            <div className={styles.galleryActions}>
              <Link className="button button--primary" to="/docs/public-components">Component API reference</Link>
              <nav className={styles.jumpLinks} aria-label="Component categories">
                {gallery.map(({id, name}) => <a key={id} href={'#' + id}>{name}</a>)}
              </nav>
            </div>
          </div>
        </header>
        <div className="container">
          {gallery.map(({id, name, examples}) => (
            <section key={id} id={id} className={styles.group} aria-labelledby={id + '-heading'}>
              <h2 id={id + '-heading'}>{name}</h2>
              <div className={styles.grid}>
                {examples.map((example) => <Demo key={example.id} example={example} />)}
              </div>
            </section>
          ))}
        </div>
      </main>
    </Layout>
  );
}
