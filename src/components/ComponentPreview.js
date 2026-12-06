import React, {useEffect, useState} from 'react';
import Head from '@docusaurus/Head';
import useBaseUrl from '@docusaurus/useBaseUrl';
import gallery from '../../static/component-gallery/examples.json';
import styles from './ComponentPreview.module.css';

const specimens = gallery.flatMap(group => group.examples);
const examples = new Map(specimens.map(example => [example.id, example]));
const galleryAnchors = new Set([...gallery.map(({id}) => id), ...specimens.map(({id}) => id)]);

export function ComponentPreviewAssets({instance}) {
  const stylesheet = useBaseUrl('/component-gallery/components.css');
  const scriptURL = useBaseUrl('/component-gallery/components.js');

  useEffect(() => {
    const initialize = () => document.dispatchEvent(new Event('gojang:components:ready'));
    let script = document.querySelector('script[data-gojang-gallery-assets]');
    if (script?.dataset.loaded === 'true') {
      initialize();
      return undefined;
    }
    if (!script) {
      script = document.createElement('script');
      script.src = scriptURL;
      script.dataset.gojangGalleryAssets = '';
      script.addEventListener('load', () => { script.dataset.loaded = 'true'; }, {once: true});
      document.head.appendChild(script);
    }
    script.addEventListener('load', initialize, {once: true});
    return () => script.removeEventListener('load', initialize);
  }, [scriptURL, instance]);

  return <Head><link rel="stylesheet" href={stylesheet} /></Head>;
}

export function ComponentPreview({id, standalone = false}) {
  const [pending, setPending] = useState(true);
  const galleryURL = useBaseUrl('/components');
  const example = examples.get(id);
  if (!example) throw new Error('Missing component preview: ' + id);

  const isLoading = id === 'loading';
  const isToast = id === 'toast';
  const inline = id === 'button' || id === 'badge';
  const html = standalone
    ? example.html.replace(/href="#([^"]+)"/g, (link, anchor) =>
        galleryAnchors.has(anchor) ? 'href="' + galleryURL + '#' + anchor + '"' : link)
    : example.html;

  function showToast(event) {
    if (!event.target.closest('#show-gallery-toast')) return;
    const demo = event.currentTarget;
    if (demo.querySelector('.gj-toast')) return;
    demo.append(demo.querySelector('template[data-gallery-toast]').content.cloneNode(true));
  }

  return (
    <div
      className={[styles.preview, standalone && styles.standalone].filter(Boolean).join(' ')}
      role={standalone ? 'region' : undefined}
      aria-label={standalone ? example.name + ' live example' : undefined}
    >
      <div
        className={[styles.demo, inline && styles.inline, isLoading && pending && 'htmx-request'].filter(Boolean).join(' ')}
        onClick={isToast ? showToast : undefined}
        dangerouslySetInnerHTML={{__html: html}}
      />
      {isLoading && (
        <button type="button" className="gj-button gj-button--secondary"
          aria-pressed={pending} onClick={() => setPending(!pending)}>
          Pending request
        </button>
      )}
    </div>
  );
}

export default function ComponentExample({id}) {
  return (
    <>
      <ComponentPreviewAssets instance={id} />
      <ComponentPreview key={id} id={id} standalone />
    </>
  );
}
