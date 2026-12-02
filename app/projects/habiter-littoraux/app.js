/* ============================================================
   Habiter les littoraux — carnet interactif
   ============================================================ */
(() => {
  'use strict';

  const D = window.LittorauxData;
  const KEY = 'clio_littoraux_v1';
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
    1: { x: 82, y: 61 },
    2: { x: 65, y: 74 },
    3: { x: 38, y: 56 },
    4: { x: 51, y: 46 },
    5: { x: 15, y: 64 },
    6: { x: 37, y: 80 }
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
      <button type="button" class="mosaic-tile tile-${i}" data-open-site="${i}" aria-label="Agrandir : ${esc(site.label)}">
        <img src="${esc(site.image)}" alt="${esc(site.label)}" ${i === 0 ? '' : 'loading="lazy"'}>
        <span class="mosaic-caption"><strong>${esc(site.label)}</strong><small>${esc(site.place)}</small></span>
      </button>`).join('');
  }

  function renderSites() {
    const mount = $('#site-grid');
    if (!mount) return;
    mount.innerHTML = D.sites.map((site, i) => `
      <button type="button" class="site-card reveal" data-open-site="${i}">
        <span class="site-image"><img src="${esc(site.image)}" alt="${esc(site.label)}" loading="lazy"><span class="site-zoom">Agrandir</span></span>
        <span class="site-body">
          <span class="site-place">${esc(site.place)}</span>
          <strong>${esc(site.label)}</strong>
          <span class="site-note">${esc(site.note)}</span>
        </span>
      </button>`).join('');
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

  function docChips(part, q) {
    if (!q.docs) return '';
    const chips = q.docs.map((id) => part.docs.find((d) => d.id === id)).filter(Boolean)
      .filter((doc) => /^\d+$/.test(String(doc.num)))
      .map((doc) => `<button type="button" class="doc-chip" data-open-doc="${esc(doc.id)}"><span>Doc ${esc(doc.num)}</span>${esc(doc.title)}</button>`);
    return chips.length ? `<div class="doc-chips">${chips.join('')}</div>` : '';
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
    return `<article class="q-card" id="q-${esc(q.id)}">
      <div class="q-head">
        <span class="q-num">${esc(q.num)}</span>
        <div class="q-copy"><h3>${esc(q.text)}</h3>${docChips(part, q)}</div>
      </div>
      <div class="q-answer">${answerHTML(q)}</div>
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
        <span class="doc-body"><span class="doc-kicker">${esc(kicker)}</span><strong>${esc(doc.title)}</strong><span class="doc-hint">Ouvrir et zoomer</span></span>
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
      <span class="doc-body"><span class="doc-kicker">${esc(kicker)}</span><strong>${esc(doc.title)}</strong><span class="doc-hint">Lire le document</span></span>
    </button>`;
  }

  function renderParts() {
    const mount = $('#parts');
    if (!mount) return;
    mount.innerHTML = D.parts.map((part) => `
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
            <p>Les textes sont retapés pour être lisibles. Les cartes et les photographies s’ouvrent en grand et se zooment.</p>
          </header>
          ${(part.docGroups || []).map((group) => docStripHTML(part, group)).join('')}
        </div>
        <div class="questions-head">
          <p class="eyebrow">À toi de jouer</p>
          <h3>Les questions du cours</h3>
        </div>
        <div class="question-stack">
          ${part.questions.map((q) => questionHTML(q, part)).join('')}
        </div>
      </section>`).join('');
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
            <figcaption>Les littoraux dans le monde. Documents du manuel.</figcaption>
          </figure>
          <aside class="map-legend reveal">
            <p class="eyebrow">Lire la carte</p>
            ${p.mapLegend.map((block) => `<div class="legend-block"><h3>${esc(block.title)}</h3><ul>${block.items.map((item) => `<li>${esc(item)}</li>`).join('')}</ul></div>`).join('')}
          </aside>
        </div>
        <div class="question-stack">
          ${p.questions.map((q) => `<article class="q-card reveal" id="q-${esc(q.id)}">
            <div class="q-head"><span class="q-num">${esc(q.num)}</span><div class="q-copy"><h3>${esc(q.text)}</h3></div></div>
            <div class="q-answer">${answerHTML(q)}</div>
          </article>`).join('')}
        </div>

        <section class="map-task reveal">
          <div class="map-task-copy">
            <p class="eyebrow">Carte à reproduire</p>
            <h3>À toi de dessiner les littoraux du monde</h3>
            <p>Reproduis la carte, donne-lui un titre et complète la légende. Tu peux imprimer la carte vierge ou la télécharger.</p>
            <div class="map-task-fields">
              <label class="field"><span>Titre</span><input type="text" data-answer="carte-titre" value="${esc(value('carte-titre'))}" placeholder="Titre de la carte…" aria-label="Titre de la carte" autocomplete="off"></label>
              <label class="field"><span>Légende</span><textarea data-answer="carte-legende" rows="4" placeholder="Écris ici les figurés et leur signification…" aria-label="Légende de la carte" autocomplete="off">${esc(value('carte-legende'))}</textarea></label>
            </div>
            <div class="map-task-actions">
              <a class="btn btn-small btn-ghost" href="${esc(p.blankMap)}" download="carte-littoraux-vierge.jpg">Télécharger la carte vierge</a>
              <button type="button" class="btn btn-small btn-ghost" data-open-image="${esc(p.blankMap)}" data-full-page="img/page-14.jpg" data-image-title="Carte à reproduire" data-image-caption="Carte vierge à imprimer et à compléter.">Voir la carte</button>
              <button type="button" class="btn btn-small btn-ghost" data-open-image="${esc(p.correctedMap)}" data-full-page="img/page-15.jpg" data-image-title="Carte complétée — modèle" data-image-caption="Un exemple de carte complétée pour vérifier ton travail.">Voir un modèle</button>
            </div>
          </div>
          <button type="button" class="map-task-image" data-open-image="${esc(p.blankMap)}" data-full-page="img/page-14.jpg" data-image-title="Carte à reproduire" data-image-caption="Carte vierge à imprimer et à compléter." aria-label="Voir la carte vierge">
            <img src="${esc(p.blankMap)}" alt="Carte vierge des littoraux dans le monde" loading="lazy">
          </button>
        </section>

        <section class="mindmap-section reveal">
          <header class="mindmap-head">
            <div><p class="eyebrow">L’essentiel</p><h3>Les littoraux dans le monde</h3></div>
            <button type="button" class="btn btn-small btn-ghost" data-open-image="${esc(p.mindMap)}" data-full-page="img/page-16.jpg" data-image-title="Carte mentale — Les littoraux dans le monde" data-image-caption="La carte mentale du manuel.">Voir la carte mentale du manuel</button>
          </header>
          <div class="mindmap">
            <div class="mindmap-center">${esc(D.mindMap.center)}</div>
            <div class="mindmap-branches">
              ${D.mindMap.branches.map((b) => `<article class="mindmap-branch"><h4>${esc(b.title)}</h4><ul>${b.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></article>`).join('')}
            </div>
          </div>
        </section>
      </section>`;
  }

  function renderGlossary() {
    const mount = $('#glossary-list');
    if (!mount) return;
    mount.innerHTML = D.glossary.map((g) => `<details class="gloss-item"><summary>${esc(g.term)}</summary><p>${esc(g.def)}</p></details>`).join('');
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
    return Object.keys(state.answers).filter((k) => !k.endsWith('-image') && String(state.answers[k]).trim()).length;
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
    openViewer([{ title, kind: 'image', image: src, fullPage: fullPage || null, caption, source: 'Document du manuel' }], 0);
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
    if (source) source.textContent = item.source || '';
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
        img.style.width = `${state.zoom * 100}%`;
      }
      if (reader) { reader.hidden = true; reader.innerHTML = ''; }
      stage?.classList.remove('is-reader');
      if (download) {
        download.href = src;
        download.download = (item.title || 'document').replace(/[^\w\-]+/g, '-').toLowerCase() + '.jpg';
      }
      if (open) open.href = src;
    } else {
      if (img) { img.hidden = true; img.removeAttribute('src'); }
      if (reader) {
        reader.hidden = false;
        reader.innerHTML = readerHTML(item);
        reader.style.fontSize = `${18 * state.fontScale}px`;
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
    if (reader) reader.style.fontSize = `${18 * state.fontScale}px`;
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

    const mount = $('#print-view');
    if (!mount) return;
    mount.setAttribute('aria-hidden', 'false');
    mount.innerHTML = `<header class="print-head">
      <p class="print-kicker">Clio · Géographie · 6e</p>
      <h1>Habiter les littoraux</h1>
      <p>Pourquoi les littoraux sont-ils aussi attractifs ?</p>
      <div class="print-id"><span>Nom : </span><i></i><span>Classe : </span><i></i><span>Date : </span><i></i></div>
    </header>${parts}${perspective}
    <footer class="print-foot">Cours de 6eC · 2026-2027 · documents Nathan 2016 · carnet enregistré sur cet appareil.</footer>`;
  }

  function printCarnet() {
    buildPrintView();
    closeViewer();
    closeCarnet();
    setTimeout(() => window.print(), 180);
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

  function bindUI() {
    document.addEventListener('click', (event) => {
      const t = event.target;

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
    renderParts();
    renderPerspective();
    renderGlossary();
    bindAnswers();
    bindUI();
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
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
