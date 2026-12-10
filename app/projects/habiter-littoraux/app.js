/* ============================================================
   Habiter les littoraux — carnet interactif
   ============================================================ */
(() => {
  'use strict';

  const D = window.LittorauxData;
  const KEY = 'clio_littoraux_v1';
  const POS_KEY = KEY + '.pos';
  let lastAnswerKey = null;
  let posReady = false;
  let initialPos = null;
  try { initialPos = JSON.parse(localStorage.getItem(POS_KEY) || 'null'); } catch (e) { initialPos = null; }
  try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) {}
  document.documentElement.classList.add('js');
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (value) => String(value == null ? '' : value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const nl2br = (value) => esc(value).replace(/\n/g, '<br>');

  const state = {
    answers: {},
    image: null,
    savedAt: null,
    viewerItems: [],
    viewerIndex: 0,
    zoom: 1,
    fontScale: 1,
    fullPage: false,
    spot: null
  };

  const spots = {
    1: { x: 86.7, y: 52.0 },
    2: { x: 46.2, y: 54.1 },
    3: { x: 20.4, y: 57.2 },
    4: { x: 51.0, y: 22.5 },
    5: { x: 26.4, y: 13.0 },
    6: { x: 31.0, y: 77.0 }
  };

  /* ------------------------------------------------------------
     Stockage local
     ------------------------------------------------------------ */
  function loadStore() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (raw && typeof raw === 'object') {
        state.answers = raw.answers && typeof raw.answers === 'object' ? raw.answers : {};
        state.image = typeof raw.image === 'string' ? raw.image : null;
        state.savedAt = raw.savedAt || null;
      }
    } catch (e) {
      state.answers = {};
    }
  }

  let saveTimer = null;
  function persist() {
    try {
      state.savedAt = Date.now();
      localStorage.setItem(KEY, JSON.stringify({ answers: state.answers, image: state.image, savedAt: state.savedAt }));
      paintSaved();
    } catch (e) {
      toast('Mémoire pleine : ton carnet n’a pas pu être enregistré. Pense à exporter.');
    }
  }
  function saveSoon() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(persist, 420);
  }

  function savePosition() {
    try {
      localStorage.setItem(POS_KEY, JSON.stringify({ y: Math.round(window.scrollY), answer: lastAnswerKey, at: Date.now() }));
    } catch (e) {}
  }

  function restorePosition() {
    const pos = initialPos;
    if (!pos) return;
    const recent = !pos.at || Date.now() - pos.at < 1000 * 60 * 60 * 24;
    if (!recent) return;
    const target = pos.answer ? document.querySelector('[data-answer="' + pos.answer.replace(/"/g, '') + '"]') : null;
    if (target) {
      const rect = target.getBoundingClientRect();
      const y = Math.max(0, rect.top + window.scrollY - Math.min(window.innerHeight * .4, 300));
      window.scrollTo({ top: y, behavior: 'instant' });
      target.classList.add('is-resume');
      setTimeout(() => target.classList.remove('is-resume'), 2600);
      try { target.focus({ preventScroll: true }); } catch (e) {}
    } else if (pos.y) {
      window.scrollTo({ top: pos.y, behavior: 'instant' });
    }
  }

  function paintSaved() {
    const el = $('#save-state');
    if (!el) return;
    if (!state.savedAt) {
      el.textContent = 'Enregistrement local';
      return;
    }
    const time = new Date(state.savedAt).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    el.textContent = `Enregistré à ${time}`;
  }

  /* ------------------------------------------------------------
     Rendu : accueil
     ------------------------------------------------------------ */
  function renderHero() {
    const mosaic = $('#hero-mosaic');
    if (!mosaic) return;
    mosaic.innerHTML = D.sites.map((site, i) => `
      <div class="mosaic-tile tile-${i}" aria-label="${esc(site.label)}">
        <img src="${esc(site.image)}" alt="${esc(site.label)}" ${i === 0 ? '' : 'loading="lazy"'}>
        <span class="mosaic-caption"><strong>${esc(site.label)}</strong><small>${esc(site.place)}</small></span>
      </div>`).join('');
  }

  function renderSites() {
    const mount = $('#site-grid');
    if (!mount) return;
    mount.innerHTML = D.sites.map((site, i) => `
      <div class="site-card reveal">
        <span class="site-image"><img src="${esc(site.image)}" alt="${esc(site.label)}" loading="lazy"></span>
        <span class="site-body">
          <span class="site-place">${esc(site.place)}</span>
          <strong>${esc(site.label)}</strong>
          <span class="site-note">${esc(site.note)}</span>
        </span>
      </div>`).join('');
  }

  function renderCancun() {
    const mount = $('#cancun-figure');
    if (!mount) return;
    const pins = D.cancunLegend.map((item) => {
      const pos = spots[item.n];
      return `<button type="button" class="cancun-pin" style="left:${pos.x}%;top:${pos.y}%" data-spot="${item.n}" aria-label="${esc(item.n)}. ${esc(item.label)}">${item.n}</button>`;
    }).join('');
    mount.innerHTML = `
      <div class="cancun-photo">
        <img src="img/hero-cancun.jpg" alt="Vue aérienne de la station balnéaire de Cancún" loading="lazy">
        ${pins}
      </div>
      <div class="cancun-side">
        <p class="eyebrow">Lire la photographie</p>
        <h3>Cancún, une station balnéaire aménagée</h3>
        <ol class="cancun-legend" id="cancun-legend">
          ${D.cancunLegend.map((item) => `<li><button type="button" data-spot="${item.n}"><span class="legend-num">${item.n}</span><span><strong>${esc(item.label)}</strong>${item.detail ? ` <em>${esc(item.detail)}</em>` : ''}</span></button></li>`).join('')}
        </ol>
        <p class="cancun-hint" id="cancun-hint">Touche un numéro pour retrouver l’élément sur la photographie.</p>
      </div>`;
  }

  /* ------------------------------------------------------------
     Rendu : questions
     ------------------------------------------------------------ */
  function value(key) {
    return state.answers[key] == null ? '' : String(state.answers[key]);
  }


  function relatedGlossary(text) {
    const t = (text || '').toLowerCase();
    const map = [
      { key: ['conflit', 'usage'], term: "Conflit d'usage" },
      { key: ['terminal'], term: 'Terminal' },
      { key: ['érosion', 'erosion', 'recul du littoral'], term: 'Érosion côtière (ou littorale)' },
      { key: ['tourisme durable', 'durable'], term: 'Tourisme durable' },
      { key: ['changement climatique', 'climatique', 'niveau de la mer'], term: 'Changement ou réchauffement climatique' },
      { key: ['mangrove'], term: 'Mangrove' },
      { key: ['conteneur'], term: 'Conteneur' },
      { key: ['industrialo-portuaire', 'zip', 'portuaire'], term: 'Littoral industrialo-portuaire' },
    ];
    const out = [];
    for (const item of map) {
      if (item.key.some(k => t.includes(k.toLowerCase()))) {
        const g = D.glossary.find(x => x.term.toLowerCase().includes(item.term.toLowerCase().slice(0, 8)));
        if (g && !out.find(o => o.term === g.term)) out.push(g);
      }
    }
    return out.slice(0, 3);
  }
  function docChips(part, q) {
    if (!q.docs || !part || !part.docs) return '';
    const chips = q.docs.map((id) => part.docs.find((d) => d.id === id)).filter(Boolean)
      .filter((doc) => /^\d+$/.test(String(doc.num)))
      .map((doc) => `<button type="button" class="doc-chip" data-open-doc="${esc(doc.id)}"><span class="doc-chip-icon" aria-hidden="true">👆</span><span class="doc-chip-label">Doc ${esc(doc.num)}</span><span class="doc-chip-title">${esc(doc.title)}</span></button>`);
    return chips.length ? `<div class="doc-chips" aria-label="Documents à ouvrir"><span class="doc-chips-hint" aria-hidden="true">Cliquer pour ouvrir :</span>${chips.join('')}</div>` : '';
  }

  function answerHTML(q) {
    if (q.type === 'list') {
      const lines = Array.from({ length: q.count }, (_, i) => {
        const key = `${q.id}-${i}`;
        return `<label class="list-line"><span class="list-dash" aria-hidden="true">–</span><input type="text" data-answer="${esc(key)}" value="${esc(value(key))}" placeholder="Activité ${i + 1}" aria-label="${esc(q.text)} — activité ${i + 1}" autocomplete="off"></label>`;
      }).join('');
      return `<p class="list-intro">${esc(q.intro)}</p><div class="answer-list">${lines}</div>`;
    }

    if (q.type === 'places') {
      return `<div class="places">${q.places.map((p) => `
        <label class="place-field"><span>${esc(p.label)} :</span><input type="text" data-answer="${esc(p.id)}" value="${esc(value(p.id))}" placeholder="${esc(p.placeholder)}" aria-label="${esc(p.label)}" autocomplete="off"></label>`).join('')}</div>`;
    }

    if (q.type === 'article') {
      const schema = q.schema.map((branch, i) => {
        const key = `${q.id}-schema-${i}`;
        return `<div class="schema-branch">
          <span class="branch-label">${esc(branch.label)}</span>
          <span class="branch-docs">${esc(branch.docs)}</span>
          <textarea data-answer="${esc(key)}" rows="3" placeholder="Tes idées…" aria-label="${esc(branch.label)}" autocomplete="off">${esc(value(key))}</textarea>
        </div>`;
      }).join('');
      return `
        <p class="article-note">${esc(q.note || '')}</p>
        <div class="schema">
          <div class="schema-center"><span>Habiter le littoral<br>de Busan, c’est…</span></div>
          <div class="schema-branches">${schema}</div>
        </div>
        <div class="article-editor-wrap">
          <div class="article-toolbar">
            <span class="article-label">Ton reportage</span>
            <span class="word-count" id="article-count">0 mot</span>
          </div>
          <textarea class="article-editor" data-answer="${esc(q.id)}" rows="12" placeholder="Écris ton article pour la revue de géographie…" aria-label="${esc(q.text)}" autocomplete="off">${esc(value(q.id))}</textarea>
          <div class="article-tools">
            <button type="button" class="btn btn-small btn-ghost" data-image-pick>Ajouter une illustration</button>
            <span class="meta">L’image reste sur cet appareil.</span>
          </div>
          <div class="article-image" id="article-image" hidden>
            <img id="article-image-preview" alt="Illustration de l’article">
            <button type="button" class="btn btn-small btn-ghost" data-image-remove>Retirer l’image</button>
          </div>
          <input type="file" id="article-file" accept="image/*" hidden>
        </div>`;
    }

    return `<textarea class="answer" data-answer="${esc(q.id)}" rows="${q.rows || 4}" placeholder="${esc(q.placeholder || 'Écris ta réponse…')}" aria-label="${esc(q.text)}" autocomplete="off">${esc(value(q.id))}</textarea>`;
  }

  function questionHTML(q, part) {
    const docText = (q.docs && part) ? q.docs.map(id => { const d = part.docs.find(x => x.id === id); return d ? `${d.title} ${(d.terms || []).map(t => t.term).join(' ')} ${d.text || ''}` : ''; }).join(' ') : '';
    const gloss = relatedGlossary(q.text + ' ' + docText).map(g => `<div class="q-glossary-item"><strong>${esc(g.term)}</strong><span>${esc(g.def)}</span></div>`).join('');
    const glossBlock = gloss ? `<div class="q-glossary"><div class="q-glossary-title">📘 Lexique utile</div><div class="q-glossary-items">${gloss}</div></div>` : '';
    return `<article class="q-card" id="q-${esc(q.id)}">
      <div class="q-head">
        <span class="q-num">${esc(q.num)}</span>
        <div class="q-copy"><h3>${esc(q.text)}</h3>${docChips(part, q)}</div>
      </div>
      <div class="q-answer">${answerHTML(q)}${glossBlock}</div>
    </article>`;
  }

  function docStripHTML(part, group) {
    const docs = group.ids.map((id) => part.docs.find((d) => d.id === id)).filter(Boolean);
    return `<section class="doc-strip reveal" data-docgroup="${esc(group.id)}">
      <header class="doc-strip-head">
        <div><p class="eyebrow">${esc(group.title)}</p><h3>${esc(group.label)}</h3></div>
        <button type="button" class="btn btn-small btn-ghost" data-open-group="${esc(group.id)}" data-part-id="${esc(part.id)}">Parcourir <span aria-hidden="true">→</span></button>
      </header>
      <div class="doc-grid">${docs.map(docCardHTML).join('')}</div>
    </section>`;
  }

  function truncate(value, length) {
    const text = String(value || '').replace(/\s+/g, ' ').trim();
    return text.length > length ? `${text.slice(0, length).trim()}…` : text;
  }

  function docCardHTML(doc) {
    const kind = doc.kind || 'image';
    const kicker = /^\d+$/.test(String(doc.num)) ? `Document ${doc.num}` : doc.num;
    if (kind === 'image') {
      return `<button type="button" class="doc-card doc-card-image ${doc.fit === 'contain' ? 'is-contain' : ''}" data-open-doc="${esc(doc.id)}">
        <span class="doc-thumb"><img src="${esc(doc.image)}" alt="${esc(doc.title)}" loading="lazy"></span>
        <span class="doc-body"><span class="doc-kicker">${esc(kicker)}</span><strong>${esc(doc.title)}</strong><span class="doc-hint">Ouvrir et zoomer</span><span class="doc-source-line">Source : ${esc(doc.source || 'Manuel d’histoire-géographie 6e, Nathan 2016')}</span></span>
      </button>`;
    }
    let preview = '';
    if (kind === 'key') {
      preview = `<span class="mini-figures">${(doc.figures || []).slice(0, 4).map((f) => `<span><strong>${esc(f.value)}</strong><small>${esc(f.label)}</small></span>`).join('')}</span>`;
    } else if (kind === 'vocab') {
      preview = `<span class="mini-terms">${(doc.terms || []).map((t) => `<span><strong>${esc(t.term)}</strong><small>${esc(truncate(t.def, 64))}</small></span>`).join('')}</span>`;
    } else if (kind === 'measures') {
      preview = `<span class="mini-measures">${(doc.measures || []).map((m) => `<span><b>${esc(m.num)}</b>${esc(m.title)}</span>`).join('')}</span>`;
    } else if (kind === 'quote') {
      preview = `<span class="mini-quote"><span class="quote-mark">“</span><span>${esc(truncate(doc.text, 190))}</span></span>`;
    } else {
      preview = `<span class="mini-text">${esc(truncate(doc.text, 190))}</span>`;
    }
    return `<button type="button" class="doc-card doc-card-${esc(kind)}" data-open-doc="${esc(doc.id)}">
      <span class="doc-preview">${preview}</span>
      <span class="doc-body"><span class="doc-kicker">${esc(kicker)}</span><strong>${esc(doc.title)}</strong><span class="doc-hint">Lire le document</span><span class="doc-source-line">Source : ${esc(doc.source || 'Manuel d’histoire-géographie 6e, Nathan 2016')}</span></span>
    </button>`;
  }

  function chapterCarouselHTML(currentId) {
    const items = [
      { id: 'part-port', num: '1', label: 'Port de Busan', sub: 'Étude de cas' },
      { id: 'part-tourisme', num: '2', label: 'Île Maurice', sub: 'Étude de cas' },
      { id: 'part-monde', num: '3', label: 'Le monde', sub: 'Mise en perspective' },
    ];
    return `
      <div class="chapter-carousel" aria-label="Choisir un chapitre">
        <p class="chapter-carousel-label"><span class="carousel-hand" aria-hidden="true">👆</span> Aller à l'espace</p>
        <div class="chapter-carousel-track">
          ${items.map(it => `
            <a class="chapter-pill${it.id === currentId ? ' is-current' : ''}" href="#${it.id}" data-jump="${it.id}">
              <span class="chapter-pill-num">${it.num}</span>
              <span class="chapter-pill-text"><strong>${it.label}</strong><small>${it.sub}</small></span>
            </a>`).join('')}
        </div>
      </div>`;
  }

  function renderParts() {
    const mount = $('#parts');
    if (!mount) return;
    mount.innerHTML = D.parts.map((part, idx) => `
      ${idx > 0 ? chapterCarouselHTML(`part-${part.id}`) : ''}
      <section class="part part-${esc(part.color)}" id="part-${esc(part.id)}" data-spy>
        <header class="part-head reveal">
          <span class="part-kicker part-${esc(part.color)}">${esc(part.kicker)}</span>
          <div class="part-title"><h2>${esc(part.title)}</h2><p>${esc(part.subtitle)}</p></div>
          <span class="part-progress" data-part-progress="${esc(part.id)}">0 / ${countPartFields(part)}</span>
        </header>
        <p class="part-intro reveal">${esc(part.intro)}</p>
        <div class="doc-library">
          <header class="doc-library-head">
            <p class="eyebrow">Documents</p>
            <h3>Lis les documents avant de répondre.</h3>
            <p>Les textes sont retapés pour être lisibles. Les cartes et les photographies s'ouvrent en grand et se zooment.</p>
          </header>
          ${(part.docGroups || []).map((group) => docStripHTML(part, group)).join('')}
          <details class="doc-sources">
            <summary>Sources des documents</summary>
            <ul>${part.docs.map((doc) => `<li><strong>${esc(doc.title)}</strong> — ${esc(doc.source || "Manuel d'histoire-géographie 6e, Nathan 2016")}</li>`).join('')}</ul>
          </details>
        </div>
        <div class="questions-head">
          <p class="eyebrow">À toi de jouer</p>
          <h3>Les questions du cours</h3>
        </div>
        <div class="question-stack">
          ${part.questions.map((q) => questionHTML(q, part)).join('')}
        </div>
      </section>`).join('') + chapterCarouselHTML('part-monde');
  }
  /* ------------------------------------------------------------
     Rendu : mise en perspective
     ------------------------------------------------------------ */
  function renderPerspective() {
    const mount = $('#perspective');
    if (!mount) return;
    const p = D.perspective;
    mount.innerHTML = `
      <section class="part part-world" id="part-monde" data-spy>
        <header class="part-head reveal">
          <span class="part-kicker part-sun">${esc(p.kicker)}</span>
          <div class="part-title"><h2>${esc(p.title)}</h2><p>${esc(p.intro)}</p></div>
        </header>
        <div class="world-grid">
          <figure class="world-figure reveal">
            <button type="button" class="image-button" data-open-image="${esc(p.map)}" data-full-page="img/page-12.jpg" data-image-title="Les littoraux dans le monde" data-image-caption="Carte de mise en perspective : littoraux habités, aménagés et menacés.">
              <img src="${esc(p.map)}" alt="Carte des littoraux dans le monde" loading="lazy">
              <span class="image-zoom">Agrandir la carte</span>
            </button>
            <figcaption>Source : manuel d’histoire-géographie 6e, Nathan 2016.</figcaption>
          </figure>
          <aside class="map-legend reveal">
            <p class="eyebrow">Lire la carte</p>
            ${p.mapLegend.map((block) => `<div class="legend-block"><h3>${esc(block.title)}</h3><ul>${block.items.map((item) => `<li>${esc(item)}</li>`).join('')}</ul></div>`).join('')}
          </aside>
        </div>
        <div class="question-stack">
          ${p.questions.map((q) => questionHTML(q, null)).join('')}
        </div>

                <section class="map-task reveal">
          <div class="map-task-copy">
            <p class="eyebrow">Carte interactive</p>
            <h3>Les littoraux dans le monde</h3>
            <p>Observe la carte. Clique sur un élément de la légende pour le faire apparaître en couleur sur la carte. Sur ton cahier, tu pourras reproduire la carte et la légende.</p>
            <div class="map-layer-controls" id="map-layer-controls">
              <button type="button" class="map-layer-btn is-on" data-map-layer="tourisme">
                <span class="layer-swatch swatch-red"></span>
                <span><strong>Principaux littoraux touristiques</strong><small>Zones en rouge sur la carte</small></span>
              </button>
              <button type="button" class="map-layer-btn is-on" data-map-layer="ports">
                <span class="layer-swatch swatch-blue"></span>
                <span><strong>15 premiers ports de marchandises</strong><small>Grands ports mondiaux</small></span>
              </button>
              <button type="button" class="map-layer-btn is-on" data-map-layer="zip">
                <span class="layer-swatch swatch-yellow"></span>
                <span><strong>Principaux littoraux industrialo-portuaires</strong><small>ZIP (zones industrialo-portuaires)</small></span>
              </button>
              <button type="button" class="map-layer-btn" data-map-layer="all">
                <span class="layer-swatch swatch-all"></span>
                <span><strong>Tout afficher</strong><small>Voir l'ensemble des informations</small></span>
              </button>
            </div>
            <p class="map-task-source">Source : manuel d'histoire-géographie 6e, Nathan 2016.</p>
          </div>
          <div class="map-task-image map-interactive" id="map-interactive">
            <div class="map-stage">
              <img src="${esc(p.correctedMap || p.map)}" alt="Carte des littoraux dans le monde" class="map-base" loading="lazy">
              <img src="img/layer-tourisme.png" alt="" class="map-overlay layer-tourisme is-visible" data-layer="tourisme" aria-hidden="true">
              <img src="img/layer-ports.png" alt="" class="map-overlay layer-ports is-visible" data-layer="ports" aria-hidden="true">
              <img src="img/layer-zip.png" alt="" class="map-overlay layer-zip is-visible" data-layer="zip" aria-hidden="true">
              <div class="map-overlay-note" id="map-overlay-note">Clique sur une catégorie à droite pour la mettre en évidence.</div>
            </div>
            <button type="button" class="image-zoom map-zoom-btn" data-open-image="${esc(p.correctedMap || p.map)}" data-image-title="Les littoraux dans le monde" data-image-caption="Carte interactive des littoraux.">Agrandir la carte</button>
          </div>
        </section>

                <section class="mindmap-section reveal">
          <header class="mindmap-head">
            <div><p class="eyebrow">L'essentiel</p><h3>Les littoraux dans le monde</h3></div>
          </header>
          <figure class="mindmap-figure">
            <button type="button" class="image-button mindmap-image-btn" data-open-image="${esc(p.mindMap)}" data-full-page="img/page-16.jpg" data-image-title="Carte mentale — Les littoraux dans le monde" data-image-caption="La carte mentale du manuel.">
              <img src="${esc(p.mindMap)}" alt="Carte mentale : Les littoraux dans le monde" loading="lazy">
              <span class="image-zoom">Agrandir la carte mentale</span>
            </button>
            <figcaption>Source : manuel d'histoire-géographie 6e, Nathan 2016.</figcaption>
          </figure>
        </section>

        <section class="finish-section reveal" id="fin-carnet">
          <div class="finish-copy">
            <p class="eyebrow">Fin du carnet</p>
            <h3>Télécharge ton travail en PDF</h3>
            <p>Écris ton nom et ta classe, puis télécharge ton carnet complet : toutes tes réponses, ton reportage et ton illustration, prêts à être envoyés ou imprimés.</p>
            <div class="finish-fields">
              <label class="field"><span>Prénom et nom</span><input type="text" data-answer="eleve-nom" value="${esc(value('eleve-nom'))}" placeholder="Ton prénom et ton nom" aria-label="Prénom et nom" autocomplete="off"></label>
              <label class="field"><span>Classe</span><input type="text" data-answer="eleve-classe" value="${esc(value('eleve-classe'))}" placeholder="6eC" aria-label="Classe" autocomplete="off"></label>
            </div>
          </div>
          <div class="finish-action">
            <button type="button" class="btn btn-sun btn-pdf" data-pdf>Télécharger mon travail en PDF <span aria-hidden="true">↓</span></button>
            <p class="finish-status" id="finish-status"></p>
          </div>
        </section>
      </section>`;
  }

  function renderGlossary() {
    const mount = $('#glossary-list');
    if (!mount) return;
    mount.innerHTML = D.glossary.map((g) => `<details class="gloss-item"><summary>${esc(g.term)}</summary><p>${esc(g.def)}</p></details>`).join('');
  }

  function renderToolbox() {
    const mount = $('#toolbox-grid');
    if (!mount) return;
    mount.innerHTML = D.glossary.map((g) => `
      <article class="toolbox-card">
        <h3>${esc(g.term)}</h3>
        <p>${esc(g.def)}</p>
      </article>`).join('');
  }

  /* ------------------------------------------------------------
     Progression
     ------------------------------------------------------------ */
  function countPartFields(part) {
    return part.questions.reduce((n, q) => {
      if (q.type === 'list') return n + q.count;
      if (q.type === 'article') return n + 1 + q.schema.length;
      if (q.type === 'places') return n + q.places.length;
      return n + 1;
    }, 0);
  }

  function totalFields() {
    const parts = D.parts.reduce((n, p) => n + countPartFields(p), 0);
    const world = D.perspective.questions.reduce((n, q) => {
      if (q.type === 'places') return n + q.places.length;
      return n + 1;
    }, 0);
    return parts + world + 2;
  }

  function answeredCount() {
    return Object.keys(state.answers).filter((k) => !k.endsWith('-image') && !k.startsWith('eleve-') && String(state.answers[k]).trim()).length;
  }

  function countPartAnswered(part) {
    let n = 0;
    part.questions.forEach((q) => {
      if (q.type === 'list') {
        for (let i = 0; i < q.count; i += 1) if (String(state.answers[`${q.id}-${i}`] || '').trim()) n += 1;
      } else if (q.type === 'article') {
        if (String(state.answers[q.id] || '').trim()) n += 1;
        q.schema.forEach((_, i) => { if (String(state.answers[`${q.id}-schema-${i}`] || '').trim()) n += 1; });
      } else if (q.type === 'places') {
        q.places.forEach((p) => { if (String(state.answers[p.id] || '').trim()) n += 1; });
      } else if (String(state.answers[q.id] || '').trim()) {
        n += 1;
      }
    });
    return n;
  }

  function updateProgress() {
    const total = totalFields();
    const done = Math.min(total, answeredCount());
    const percent = total ? Math.round((done / total) * 100) : 0;
    const fill = $('#progress-fill');
    if (fill) fill.style.width = `${percent}%`;
    const label = $('#progress-label');
    if (label) label.textContent = `${done} / ${total}`;
    const carnetDone = $('#carnet-answered');
    if (carnetDone) carnetDone.textContent = `${done} réponse${done > 1 ? 's' : ''} sur ${total}`;
    const finish = $('#finish-status');
    if (finish) finish.textContent = done >= total ? 'Toutes les questions ont une réponse. Bravo !' : `${done} réponse${done > 1 ? 's' : ''} sur ${total} : tu peux télécharger maintenant ou compléter avant.`;
    const carnetBar = $('#carnet-bar');
    if (carnetBar) carnetBar.style.width = `${percent}%`;
    D.parts.forEach((part) => {
      const el = $(`[data-part-progress="${part.id}"]`);
      if (el) el.textContent = `${countPartAnswered(part)} / ${countPartFields(part)}`;
    });
    const article = $('.article-editor');
    if (article) {
      const words = article.value.trim() ? article.value.trim().split(/\s+/).length : 0;
      const count = $('#article-count');
      if (count) count.textContent = `${words} mot${words > 1 ? 's' : ''}`;
    }
  }

  /* ------------------------------------------------------------
     Réponses
     ------------------------------------------------------------ */
  function restoreAnswers() {
    $$('[data-answer]').forEach((el) => {
      const key = el.getAttribute('data-answer');
      if (Object.prototype.hasOwnProperty.call(state.answers, key)) el.value = state.answers[key];
      grow(el);
    });
    updateArticleImage();
    updateProgress();
  }

  function grow(el) {
    // Les zones de texte gardent une hauteur stable : plus fiable sur iPad
    // et pendant la saisie au clavier tactile.
    if (!el || el.tagName !== 'TEXTAREA') return;
  }

  function updateArticleImage() {
    const box = $('#article-image');
    const img = $('#article-image-preview');
    if (!box || !img) return;
    if (state.image) {
      img.src = state.image;
      box.hidden = false;
    } else {
      img.removeAttribute('src');
      box.hidden = true;
    }
  }

  function bindAnswers() {
    document.addEventListener('input', (event) => {
      const el = event.target.closest('[data-answer]');
      if (!el) return;
      state.answers[el.getAttribute('data-answer')] = el.value;
      grow(el);
      updateProgress();
      saveSoon();
    });
    document.addEventListener('change', (event) => {
      const el = event.target.closest('[data-answer]');
      if (!el) return;
      state.answers[el.getAttribute('data-answer')] = el.value;
      updateProgress();
      saveSoon();
    });

    const file = $('#article-file');
    if (file) {
      file.addEventListener('change', () => {
        const picked = file.files && file.files[0];
        if (!picked) return;
        const reader = new FileReader();
        reader.onload = () => {
          const image = new Image();
          image.onload = () => {
            const max = 1100;
            const scale = Math.min(1, max / Math.max(image.width, image.height));
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(image.width * scale));
            canvas.height = Math.max(1, Math.round(image.height * scale));
            const ctx = canvas.getContext('2d');
            ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
            try {
              state.image = canvas.toDataURL('image/jpeg', 0.82);
              persist();
              updateArticleImage();
              toast('Illustration ajoutée à ton carnet.');
            } catch (e) {
              toast('Impossible d’ajouter cette image.');
            }
          };
          image.src = reader.result;
        };
        reader.readAsDataURL(picked);
        file.value = '';
      });
    }
  }

  /* ------------------------------------------------------------
     Visionneuse de documents
     ------------------------------------------------------------ */
  function findDoc(id) {
    for (const part of D.parts) {
      const doc = part.docs.find((d) => d.id === id);
      if (!doc) continue;
      for (const group of part.docGroups || []) {
        if (group.ids.includes(id)) {
          return { part, group, docs: group.ids.map((gid) => part.docs.find((d) => d.id === gid)).filter(Boolean) };
        }
      }
      return { part, group: null, docs: [doc] };
    }
    return null;
  }

  function docsToViewer(docs) {
    return docs.map((doc) => ({
      ...doc,
      title: /^\d+$/.test(String(doc.num)) ? `Document ${doc.num} · ${doc.title}` : doc.title
    }));
  }

  function openDoc(id) {
    const found = findDoc(id);
    if (!found) return;
    const items = docsToViewer(found.docs);
    const index = Math.max(0, found.docs.findIndex((d) => d.id === id));
    openViewer(items, index);
  }

  function openGroup(groupId, partId) {
    const part = D.parts.find((p) => p.id === partId);
    if (!part) return;
    const group = (part.docGroups || []).find((g) => g.id === groupId);
    if (!group) return;
    const docs = group.ids.map((id) => part.docs.find((d) => d.id === id)).filter(Boolean);
    openViewer(docsToViewer(docs), 0);
  }

  function openSites(index) {
    openViewer(D.sites.map((s) => ({
      title: s.label,
      kind: 'image',
      image: s.image,
      caption: s.note,
      source: s.place
    })), index);
  }

  function openImage(src, title, caption, fullPage) {
    openViewer([{ title, kind: 'image', image: src, fullPage: fullPage || null, caption, source: 'Manuel d’histoire-géographie 6e, Nathan 2016' }], 0);
  }

  function openViewer(items, index) {
    if (!items || !items.length) return;
    state.viewerItems = items;
    state.viewerIndex = Math.max(0, Math.min(index || 0, items.length - 1));
    state.zoom = 1;
    state.fontScale = 1;
    state.fullPage = false;
    renderViewer();
    const modal = $('#doc-modal');
    if (!modal) return;
    modal.hidden = false;
    requestAnimationFrame(() => modal.classList.add('is-open'));
    document.body.classList.add('is-locked');
    setTimeout(() => $('#doc-close')?.focus(), 30);
  }

  function readerHTML(item) {
    const kind = item.kind || 'text';
    if (kind === 'key') {
      return `<div class="reader-head"><span class="reader-kicker">Repères</span><h3>${esc(item.title)}</h3></div>
        <div class="reader-figures">${(item.figures || []).map((f) => `<div class="reader-figure"><strong>${esc(f.value)}</strong><span>${esc(f.label)}</span>${f.note ? `<small>${esc(f.note)}</small>` : ''}</div>`).join('')}</div>`;
    }
    if (kind === 'vocab') {
      return `<div class="reader-head"><span class="reader-kicker">Vocabulaire</span><h3>${esc(item.title)}</h3></div>
        <dl class="reader-terms">${(item.terms || []).map((t) => `<div><dt>${esc(t.term)}</dt><dd>${esc(t.def)}</dd></div>`).join('')}</dl>`;
    }
    if (kind === 'measures') {
      return `<div class="reader-head"><span class="reader-kicker">Trois mesures</span><h3>${esc(item.title)}</h3></div>
        <div class="reader-measures">${(item.measures || []).map((m) => `<article><span class="measure-num">${esc(m.num)}</span><div><h4>${esc(m.title)}</h4><p>${esc(m.text)}</p></div></article>`).join('')}</div>`;
    }
    if (kind === 'quote') {
      return `<div class="reader-head"><span class="reader-kicker">Témoignage</span><h3>${esc(item.title)}</h3></div>
        <blockquote class="reader-quote">${nl2br(item.text)}</blockquote>`;
    }
    const paragraphs = String(item.text || '').split(/\n{2,}/).filter((p) => p.trim());
    return `<div class="reader-head"><span class="reader-kicker">Document</span><h3>${esc(item.title)}</h3></div>
      <div class="reader-text">${paragraphs.map((p) => `<p>${nl2br(p)}</p>`).join('')}</div>`;
  }

  function renderViewer() {
    const item = state.viewerItems[state.viewerIndex];
    if (!item) return;
    const isImage = item.kind === 'image' || (!!item.image && !item.kind);
    const img = $('#doc-image');
    const reader = $('#doc-reader');
    const stage = $('#doc-stage');
    const title = $('#doc-title');
    const caption = $('#doc-caption');
    const source = $('#doc-source');
    const counter = $('#doc-counter');
    const thumbs = $('#doc-thumbs');
    const download = $('#doc-download');
    const open = $('#doc-open');
    const imageControls = $('#image-controls');
    const readControls = $('#read-controls');
    const pageToggle = $('#doc-page-toggle');
    const actions = $('.doc-actions');
    const footHint = $('#doc-foot-hint');
    const zoomHint = $('#doc-zoom-hint');
    if (zoomHint) zoomHint.hidden = !isImage;
    if (footHint) footHint.textContent = isImage
      ? 'Molette ou boutons pour zoomer · flèches pour naviguer'
      : 'A− / A+ pour la taille du texte · flèches pour naviguer';

    if (title) title.textContent = item.title || 'Document';
    if (caption) caption.textContent = item.caption || (isImage ? '' : 'Document retapé pour une lecture confortable.');
    if (source) source.textContent = item.source ? `Source : ${item.source}` : 'Source : manuel d’histoire-géographie 6e, Nathan 2016';
    if (counter) counter.textContent = `${state.viewerIndex + 1} / ${state.viewerItems.length}`;
    if (thumbs) {
      thumbs.innerHTML = state.viewerItems.map((it, i) => `<button type="button" class="doc-thumb-btn${i === state.viewerIndex ? ' is-on' : ''}" data-viewer-index="${i}" aria-label="${esc(it.title)}">${it.image ? `<img src="${esc(it.image)}" alt="" loading="lazy">` : `<span class="thumb-text">${esc(it.num || 'Doc')}</span>`}</button>`).join('');
    }
    if (imageControls) imageControls.hidden = !isImage;
    if (readControls) readControls.hidden = isImage;
    if (pageToggle) {
      pageToggle.hidden = !isImage || !item.fullPage;
      pageToggle.textContent = state.fullPage ? 'Voir le document' : 'Voir la page entière';
      pageToggle.classList.toggle('is-on', state.fullPage);
    }
    if (actions) actions.hidden = !isImage;

    if (isImage) {
      const src = state.fullPage && item.fullPage ? item.fullPage : item.image;
      if (img) {
        img.hidden = false;
        img.src = src;
        img.alt = item.title || 'Document';
        const contain = (item.fit === 'contain') && state.zoom === 1 && !state.fullPage;
        img.classList.toggle('is-contain', contain);
        img.style.width = contain ? 'auto' : `${state.zoom * 100}%`;
      }
      if (reader) { reader.hidden = true; reader.innerHTML = ''; }
      stage?.classList.remove('is-reader');
      if (open) open.href = src;
    } else {
      if (img) { img.hidden = true; img.removeAttribute('src'); }
      if (reader) {
        reader.hidden = false;
        reader.innerHTML = `${readerHTML(item)}<p class="reader-source">Source : ${esc(item.source || 'Manuel d’histoire-géographie 6e, Nathan 2016')}</p>`;
        reader.style.fontSize = `${20 * state.fontScale}px`;
      }
      stage?.classList.add('is-reader');
      const label = $('#doc-read-label');
      if (label) label.textContent = `${Math.round(state.fontScale * 100)} %`;
    }
    const prev = $('#doc-prev');
    const next = $('#doc-next');
    if (prev) prev.disabled = state.viewerItems.length < 2;
    if (next) next.disabled = state.viewerItems.length < 2;
  }

  function closeViewer() {
    const modal = $('#doc-modal');
    if (!modal || modal.hidden) return;
    modal.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    setTimeout(() => { modal.hidden = true; }, 220);
  }

  function stepViewer(delta) {
    if (state.viewerItems.length < 2) return;
    state.viewerIndex = (state.viewerIndex + delta + state.viewerItems.length) % state.viewerItems.length;
    state.zoom = 1;
    state.fontScale = 1;
    state.fullPage = false;
    renderViewer();
  }

  function setZoom(next) {
    state.zoom = Math.max(1, Math.min(3, next));
    const img = $('#doc-image');
    if (img) img.style.width = `${state.zoom * 100}%`;
    const label = $('#doc-zoom-label');
    if (label) label.textContent = `${Math.round(state.zoom * 100)} %`;
  }

  function setFontScale(next) {
    state.fontScale = Math.max(0.85, Math.min(1.6, next));
    const reader = $('#doc-reader');
    if (reader) reader.style.fontSize = `${20 * state.fontScale}px`;
    const label = $('#doc-read-label');
    if (label) label.textContent = `${Math.round(state.fontScale * 100)} %`;
  }

  function toggleFullPage() {
    const item = state.viewerItems[state.viewerIndex];
    if (!item || !item.fullPage) return;
    state.fullPage = !state.fullPage;
    state.zoom = 1;
    renderViewer();
  }

  /* ------------------------------------------------------------
     Carnet
     ------------------------------------------------------------ */
  function openCarnet() {
    const drawer = $('#carnet');
    const scrim = $('#carnet-scrim');
    if (!drawer) return;
    updateProgress();
    drawer.hidden = false;
    if (scrim) scrim.hidden = false;
    requestAnimationFrame(() => {
      drawer.classList.add('is-open');
      if (scrim) scrim.classList.add('is-open');
    });
    document.body.classList.add('is-locked');
  }

  function closeCarnet() {
    const drawer = $('#carnet');
    const scrim = $('#carnet-scrim');
    if (!drawer || drawer.hidden) return;
    drawer.classList.remove('is-open');
    if (scrim) scrim.classList.remove('is-open');
    setTimeout(() => {
      drawer.hidden = true;
      if (scrim) scrim.hidden = true;
    }, 230);
    document.body.classList.remove('is-locked');
  }

  function buildPrintView() {
    const parts = D.parts.map((part) => {
      const questions = part.questions.map((q) => {
        let body = '';
        if (q.type === 'list') {
          const lines = [];
          for (let i = 0; i < q.count; i += 1) {
            const text = String(state.answers[`${q.id}-${i}`] || '').trim();
            if (text) lines.push(`<li>${esc(text)}</li>`);
          }
          body = `<p class="print-intro">${esc(q.intro)}</p>${lines.length ? `<ul>${lines.join('')}</ul>` : '<p class="print-empty">—</p>'}`;
        } else if (q.type === 'article') {
          const schema = q.schema.map((branch, i) => {
            const text = String(state.answers[`${q.id}-schema-${i}`] || '').trim();
            return `<li><strong>${esc(branch.label)}</strong> (${esc(branch.docs)}) : ${text ? nl2br(text) : '—'}</li>`;
          }).join('');
          body = `<p class="print-intro">${esc(q.note || '')}</p><ul class="print-schema">${schema}</ul>
            <div class="print-article">${state.answers[q.id] ? nl2br(state.answers[q.id]) : '<span class="print-empty">—</span>'}</div>
            ${state.image ? `<img class="print-illustration" src="${state.image}" alt="Illustration de l’article">` : ''}`;
        } else if (q.type === 'places') {
          body = q.places.map((p) => `<p><strong>${esc(p.label)} :</strong> ${state.answers[p.id] ? nl2br(state.answers[p.id]) : '—'}</p>`).join('');
        } else {
          body = state.answers[q.id] ? `<p>${nl2br(state.answers[q.id])}</p>` : '<p class="print-empty">—</p>';
        }
        return `<article class="print-q"><h3><span>${esc(q.num)}.</span> ${esc(q.text)}</h3>${body}</article>`;
      }).join('');
      return `<section class="print-part"><h2>${esc(part.kicker)}. ${esc(part.title)}</h2>${questions}</section>`;
    }).join('');

    const perspective = `<section class="print-part"><h2>Mise en perspective</h2>
      ${D.perspective.questions.map((q) => {
        let body = '';
        if (q.type === 'places') body = q.places.map((p) => `<p><strong>${esc(p.label)} :</strong> ${state.answers[p.id] ? nl2br(state.answers[p.id]) : '—'}</p>`).join('');
        else body = state.answers[q.id] ? `<p>${nl2br(state.answers[q.id])}</p>` : '<p class="print-empty">—</p>';
        return `<article class="print-q"><h3><span>${esc(q.num)}.</span> ${esc(q.text)}</h3>${body}</article>`;
      }).join('')}
      <article class="print-q"><h3>Carte à reproduire</h3><p><strong>Titre :</strong> ${esc(state.answers['carte-titre'] || '—')}</p><p><strong>Légende :</strong> ${state.answers['carte-legende'] ? nl2br(state.answers['carte-legende']) : '—'}</p></article>
    </section>`;

    const sources = `<section class="print-part print-sources"><h2>Sources des documents</h2>
      ${D.parts.map((part) => `<h3>${esc(part.kicker)}. ${esc(part.title)}</h3><ul>${part.docs.map((doc) => `<li><strong>${esc(doc.title)}</strong> — ${esc(doc.source || 'Manuel d’histoire-géographie 6e, Nathan 2016')}</li>`).join('')}</ul>`).join('')}
    </section>`;

    const mount = $('#print-view');
    if (!mount) return;
    mount.setAttribute('aria-hidden', 'false');
    mount.innerHTML = `<header class="print-head">
      <p class="print-kicker">Clio · Géographie · 6e</p>
      <h1>Habiter les littoraux</h1>
      <p>Pourquoi les littoraux sont-ils aussi attractifs ?</p>
      <div class="print-id"><span>Nom : </span><i></i><span>Classe : </span><i></i><span>Date : </span><i></i></div>
    </header>${parts}${perspective}${sources}
    <footer class="print-foot">Cours de 6eC · 2026-2027 · documents Nathan 2016 · carnet enregistré sur cet appareil.</footer>`;
  }

  function printCarnet() {
    buildPrintView();
    closeViewer();
    closeCarnet();
    setTimeout(() => window.print(), 180);
  }

  /* ------------------------------------------------------------
     Export PDF (jsPDF, polices standard)
     ------------------------------------------------------------ */
  function pdfText(value) {
    return String(value == null ? '' : value)
      .replace(/[\u2018\u2019\u02BC]/g, "'").replace(/[\u201C\u201D\u201E]/g, '"')
      .replace(/\u2026/g, '...').replace(/[\u2013\u2014\u2212]/g, '-')
      .replace(/\u0153/g, 'oe').replace(/\u0152/g, 'OE').replace(/\u2192/g, '->')
      .replace(/[\u00A0\u202F\u2009]/g, ' ').replace(/\r/g, '')
      .replace(/[^\n\x20-\x7E\u00A1-\u00FF]/g, '');
  }

  function pdfFileName() {
    const who = String(state.answers['eleve-nom'] || '').trim()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '');
    return `habiter-les-littoraux${who ? '-' + who.toLowerCase() : ''}.pdf`;
  }

  function downloadPDF() {
    const lib = window.jspdf && window.jspdf.jsPDF;
    if (!lib) { toast('Le PDF n’a pas pu se préparer. Utilise « Imprimer » dans Mon carnet.'); return; }
    const doc = new lib({ unit: 'mm', format: 'a4' });
    const W = 210, H = 297, M = 18, CW = W - 2 * M;
    let y = M;
    const teal = [14, 124, 134], ink = [16, 43, 45], grey = [110, 126, 120];
    const ensure = (h) => { if (y + h > H - 16) { doc.addPage(); y = M; } };
    const para = (text, opts = {}) => {
      const size = opts.size || 10.5;
      doc.setFont('helvetica', opts.style || 'normal');
      doc.setFontSize(size);
      doc.setTextColor(...(opts.color || ink));
      const lh = size * 0.42;
      String(pdfText(text)).split('\n').forEach((raw) => {
        const lines = raw.trim() ? doc.splitTextToSize(raw, CW - (opts.indent || 0)) : [''];
        lines.forEach((line) => { ensure(lh); doc.text(line, M + (opts.indent || 0), y + lh * 0.8); y += lh; });
      });
      y += opts.after == null ? 1.5 : opts.after;
    };
    const answer = (key) => String(state.answers[key] || '').trim();
    const ans = (text) => text ? para(text, { indent: 4 }) : para('(pas de réponse)', { indent: 4, color: grey, style: 'italic' });
    const question = (num, text) => { ensure(14); para(`${num}. ${text}`, { style: 'bold', size: 10.5, after: 1 }); };
    const heading = (text) => {
      ensure(18); y += 3;
      para(text, { style: 'bold', size: 14, color: teal, after: 1 });
      doc.setDrawColor(...teal); doc.setLineWidth(0.4); doc.line(M, y, W - M, y); y += 4;
    };

    // En-tête
    para('CLIO - GEOGRAPHIE - 6e - CHAPITRE 13', { size: 8.5, color: grey, style: 'bold', after: 1 });
    para('Habiter les littoraux', { size: 22, style: 'bold', after: 1 });
    para('Pourquoi les littoraux sont-ils aussi attractifs ?', { size: 11.5, color: grey, after: 4 });
    const nom = answer('eleve-nom'), classe = answer('eleve-classe');
    const date = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
    para(`Nom : ${nom || '........................................'}     Classe : ${classe || '..........'}     Date : ${date}`, { size: 10.5, after: 2 });
    doc.setDrawColor(...ink); doc.setLineWidth(0.6); doc.line(M, y, W - M, y); y += 4;

    D.parts.forEach((part) => {
      heading(`${part.kicker}. ${part.title}`);
      if (part.subtitle) para(part.subtitle, { style: 'italic', color: grey, after: 3 });
      part.questions.forEach((q) => {
        question(q.num, q.text);
        if (q.type === 'list') {
          if (q.intro) para(q.intro, { indent: 4, style: 'italic', color: grey, after: 0.5 });
          const lines = [];
          for (let i = 0; i < q.count; i += 1) { const t = answer(`${q.id}-${i}`); if (t) lines.push(`- ${t}`); }
          ans(lines.join('\n'));
        } else if (q.type === 'article') {
          q.schema.forEach((branch, i) => {
            para(`${branch.label} (${branch.docs})`, { indent: 4, style: 'bold', size: 9.5, after: 0.3 });
            ans(answer(`${q.id}-schema-${i}`));
          });
          para('Mon reportage', { indent: 4, style: 'bold', size: 9.5, after: 0.3 });
          ans(answer(q.id));
          if (state.image) {
            try {
              const props = doc.getImageProperties(state.image);
              let w = Math.min(CW - 8, 120), h = w * props.height / props.width;
              if (h > 110) { h = 110; w = h * props.width / props.height; }
              ensure(h + 4);
              doc.addImage(state.image, 'JPEG', M + 4, y, w, h);
              y += h + 4;
            } catch (e) {}
          }
        } else if (q.type === 'places') {
          q.places.forEach((p) => para(`${p.label} : ${answer(p.id) || '(pas de réponse)'}`, { indent: 4 }));
        } else {
          ans(answer(q.id));
        }
        y += 2;
      });
    });

    heading('Mise en perspective : les littoraux dans le monde');
    D.perspective.questions.forEach((q) => {
      question(q.num, q.text);
      if (q.type === 'places') q.places.forEach((p) => para(`${p.label} : ${answer(p.id) || '(pas de réponse)'}`, { indent: 4 }));
      else ans(answer(q.id));
      y += 2;
    });
    question('', 'Carte à reproduire');
    para(`Titre : ${answer('carte-titre') || '(pas de titre)'}`, { indent: 4 });
    para('Légende :', { indent: 4, after: 0.3 });
    ans(answer('carte-legende'));

    const pages = doc.getNumberOfPages();
    for (let i = 1; i <= pages; i += 1) {
      doc.setPage(i);
      doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.setTextColor(...grey);
      doc.text(pdfText(`Habiter les littoraux${nom ? ' - ' + nom : ''}`), M, H - 9);
      doc.text(`${i} / ${pages}`, W - M, H - 9, { align: 'right' });
    }

    const name = pdfFileName();
    try {
      doc.save(name);
      toast('Ton carnet PDF est téléchargé.');
    } catch (e) {
      try { window.open(doc.output('bloburl'), '_blank'); } catch (err) { toast('Le PDF n’a pas pu être téléchargé.'); }
    }
  }

  function exportCarnet() {
    const payload = {
      app: 'habiter-littoraux',
      version: 1,
      exportedAt: new Date().toISOString(),
      answers: state.answers,
      image: state.image || null
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'carnet-littoraux.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('Carnet exporté.');
  }

  function resetCarnet() {
    lastAnswerKey = null;
    try { localStorage.removeItem(POS_KEY); } catch (e) {}
    if (!window.confirm('Effacer toutes les réponses de ton carnet ? Cette action est définitive.')) return;
    try { localStorage.removeItem(KEY); } catch (e) {}
    state.answers = {};
    state.image = null;
    state.savedAt = null;
    $$('[data-answer]').forEach((el) => { el.value = ''; grow(el); });
    updateArticleImage();
    updateProgress();
    paintSaved();
    closeCarnet();
    toast('Carnet effacé.');
  }

  /* ------------------------------------------------------------
     Interactions
     ------------------------------------------------------------ */
  function selectSpot(n) {
    const item = D.cancunLegend.find((x) => String(x.n) === String(n));
    if (!item) return;
    state.spot = item.n;
    $$('.cancun-pin').forEach((pin) => pin.classList.toggle('is-on', pin.dataset.spot === String(n)));
    $$('#cancun-legend button').forEach((btn) => btn.classList.toggle('is-on', btn.dataset.spot === String(n)));
    const hint = $('#cancun-hint');
    if (hint) hint.innerHTML = `<strong>${esc(item.n)}. ${esc(item.label)}</strong>${item.detail ? ` <em>${esc(item.detail)}</em>` : ''}`;
  }

  let toastTimer = null;
  function toast(message) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-on'), 3200);
  }

  function scrollToId(id) {
    const target = document.getElementById(id);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - 16;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }

  function setupFloatingButtons() {
    const back = $('#fab-back');
    const top = $('#fab-top');
    const exp = $('#btn-exp-mode');
    if (back) back.addEventListener('click', () => {
      if (window.history.length > 1) { window.history.back(); return; }
      window.location.href = '../../eleves/#/6e';
    });
    if (top) top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    const onScroll = () => { if (top) top.classList.toggle('is-visible', window.scrollY > 500); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    if (exp) exp.addEventListener('click', async () => {
      const on = !document.body.classList.contains('experience-mode');
      document.body.classList.toggle('experience-mode', on);
      exp.textContent = on ? 'Quitter le mode expérience' : 'Mode expérience';
      try {
        if (on && !document.fullscreenElement) await document.documentElement.requestFullscreen();
        else if (!on && document.fullscreenElement) await document.exitFullscreen();
      } catch (e) {
        // plein écran refusé : le bandeau reste masqué quand même
      }
    });
    document.addEventListener('fullscreenchange', () => {
      const on = !!document.fullscreenElement;
      document.body.classList.toggle('experience-mode', on);
      if (exp) exp.textContent = on ? 'Quitter le mode expérience' : 'Mode expérience';
    });
  }

    function setupMapLayers() {
    const buttons = $$('[data-map-layer]');
    if (!buttons.length) return;
    const overlays = $$('.map-overlay[data-layer]');
    const note = $('#map-overlay-note');
    const labels = {
      tourisme: 'Principaux littoraux touristiques : les zones rouges de la carte s’affichent.',
      ports: '15 premiers ports de marchandises : les noms et repères verts s’affichent.',
      zip: 'Principaux littoraux industrialo-portuaires : les zigzags bleus s’affichent.',
      all: 'Toutes les catégories sont affichées sur la carte.'
    };
    function apply(active) {
      buttons.forEach(b => b.classList.toggle('is-on', active === 'all' ? b.dataset.mapLayer !== 'all' : b.dataset.mapLayer === active));
      const allBtn = buttons.find(b => b.dataset.mapLayer === 'all');
      if (allBtn) allBtn.classList.toggle('is-on', active === 'all');
      overlays.forEach(o => {
        const show = active === 'all' || o.dataset.layer === active;
        o.classList.toggle('is-visible', show);
      });
      document.querySelectorAll('.map-stage').forEach(st => st.classList.toggle('is-filtered', active !== 'all'));
      if (note) note.textContent = labels[active] || labels.all;
    }
    buttons.forEach(btn => btn.addEventListener('click', () => apply(btn.dataset.mapLayer)));
    apply('all');
  }

  function bindUI() {
    document.addEventListener('click', (event) => {
      const t = event.target;
      const jump = t.closest('[data-jump]');
      if (jump) {
        event.preventDefault();
        scrollToId(jump.dataset.jump);
        return;
      }

      if (t.closest('[data-start]')) {
        const target = document.getElementById('part-port');
        if (target) {
          const top = target.getBoundingClientRect().top + window.scrollY - 16;
          const previous = document.documentElement.style.scrollBehavior;
          document.documentElement.style.scrollBehavior = 'auto';
          window.scrollTo(0, top);
          requestAnimationFrame(() => { document.documentElement.style.scrollBehavior = previous; });
        }
        return;
      }
      if (t.closest('[data-close-doc]')) { closeViewer(); return; }
      if (t.closest('[data-doc-prev]')) { stepViewer(-1); return; }
      if (t.closest('[data-doc-next]')) { stepViewer(1); return; }
      if (t.closest('[data-toggle-page]')) { toggleFullPage(); return; }
      if (t.closest('[data-read-in]')) { setFontScale(state.fontScale + 0.1); return; }
      if (t.closest('[data-read-out]')) { setFontScale(state.fontScale - 0.1); return; }
      if (t.closest('#doc-image')) { setZoom(state.zoom > 1 ? 1 : 2); return; }
      const thumb = t.closest('[data-viewer-index]');
      if (thumb) {
        state.viewerIndex = Number(thumb.dataset.viewerIndex) || 0;
        state.zoom = 1;
        state.fontScale = 1;
        state.fullPage = false;
        renderViewer();
        return;
      }
      if (t.closest('[data-zoom-in]')) { setZoom(state.zoom + 0.25); return; }
      if (t.closest('[data-zoom-out]')) { setZoom(state.zoom - 0.25); return; }
      if (t.closest('[data-zoom-reset]')) { setZoom(1); return; }

      const docBtn = t.closest('[data-open-doc]');
      if (docBtn) { openDoc(docBtn.dataset.openDoc); return; }

      const groupBtn = t.closest('[data-open-group]');
      if (groupBtn) { openGroup(groupBtn.dataset.openGroup, groupBtn.dataset.partId); return; }

      const siteBtn = t.closest('[data-open-site]');
      if (siteBtn) { openSites(Number(siteBtn.dataset.openSite) || 0); return; }

      const imageBtn = t.closest('[data-open-image]');
      if (imageBtn) {
        openImage(
          imageBtn.dataset.openImage,
          imageBtn.dataset.imageTitle || 'Document',
          imageBtn.dataset.imageCaption || '',
          imageBtn.dataset.fullPage || null
        );
        return;
      }

      const spot = t.closest('[data-spot]');
      if (spot) { selectSpot(spot.dataset.spot); return; }

      if (t.closest('[data-open-carnet]')) { openCarnet(); return; }
      if (t.closest('[data-close-carnet]')) { closeCarnet(); return; }
      if (t.closest('[data-carnet-scrim]')) { closeCarnet(); return; }
      if (t.closest('[data-pdf]')) { downloadPDF(); return; }
      if (t.closest('[data-print]')) { printCarnet(); return; }
      if (t.closest('[data-export]')) { exportCarnet(); return; }
      if (t.closest('[data-reset]')) { resetCarnet(); return; }
      if (t.closest('[data-image-pick]')) { $('#article-file')?.click(); return; }
      if (t.closest('[data-image-remove]')) {
        state.image = null;
        persist();
        updateArticleImage();
        toast('Illustration retirée.');
        return;
      }
    });

    document.addEventListener('keydown', (event) => {
      const modal = $('#doc-modal');
      const open = modal && !modal.hidden;
      if (event.key === 'Escape') {
        if (open) closeViewer();
        else closeCarnet();
        return;
      }
      if (!open) return;
      if (event.key === 'ArrowRight') { event.preventDefault(); stepViewer(1); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); stepViewer(-1); }
      if (event.key === '+' || event.key === '=') { event.preventDefault(); setZoom(state.zoom + 0.25); }
      if (event.key === '-') { event.preventDefault(); setZoom(state.zoom - 0.25); }
    });

    document.addEventListener('contextmenu', (event) => {
      if (event.target.closest('#doc-image, .doc-stage img, .map-base, .map-svg-overlay, .map-stage')) {
        event.preventDefault();
      }
    });

    const stage = $('#doc-stage');
    if (stage) {
      stage.addEventListener('wheel', (event) => {
        if (!event.ctrlKey) return;
        event.preventDefault();
        setZoom(state.zoom + (event.deltaY < 0 ? 0.2 : -0.2));
      }, { passive: false });
    }
  }

  function setupReveal() {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      $$('.reveal').forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.04 });
    $$('.reveal').forEach((el) => io.observe(el));
  }

  function setupSpy() {
    const links = $$('[data-section-link]');
    const sections = $$('[data-spy]');
    if (!links.length || !sections.length || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        links.forEach((link) => link.classList.toggle('is-on', link.getAttribute('href') === `#${id}`));
      });
    }, { rootMargin: '-25% 0px -60% 0px', threshold: 0 });
    sections.forEach((section) => io.observe(section));
  }

  let posTimer = null;
  window.addEventListener('scroll', () => {
    if (!posReady) return;
    clearTimeout(posTimer);
    posTimer = setTimeout(savePosition, 300);
  }, { passive: true });
  window.addEventListener('pagehide', savePosition);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') savePosition(); });
  document.addEventListener('focusin', (event) => {
    const answer = event.target.closest('[data-answer]');
    if (!answer) return;
    lastAnswerKey = answer.dataset.answer;
    savePosition();
  });

  function init() {
    let resetRequested = false;
    try {
      const params = new URLSearchParams(location.search);
      if (params.has('reset')) {
        resetRequested = true;
        localStorage.removeItem(KEY);
        params.delete('reset');
        const clean = location.pathname + (params.toString() ? `?${params}` : '') + location.hash;
        history.replaceState(null, '', clean);
      }
    } catch (e) {}
    loadStore();
    renderHero();
    renderSites();
    renderCancun();
    renderToolbox();
    renderParts();
    renderPerspective();
    renderGlossary();
    bindAnswers();
    bindUI();
    setupFloatingButtons();
    setupMapLayers();
    restoreAnswers();
    if (resetRequested) {
      state.answers = {};
      try { localStorage.removeItem(KEY); } catch (e) {}
      setTimeout(() => {
        $$('[data-answer]').forEach((el) => { el.value = ''; });
        updateProgress();
        paintSaved();
      }, 250);
    }
    paintSaved();
    setupReveal();
    setupSpy();
    selectSpot(1);
    const year = $('#year');
    if (year) year.textContent = new Date().getFullYear();
    setTimeout(() => { restorePosition(); posReady = true; }, 350);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
