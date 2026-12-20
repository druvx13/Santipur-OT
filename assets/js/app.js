/**
 * Santipur OT — Presentation Layer & Core Wiring (Vanilla JS, Progressive Enhancement)
 * Wires: Theme Toggle, Mobile Nav, Playground (ITRANS v5.30 <-> Devanagari),
 *        Direct Font Downloads, and Web Worker Custom ZIP Compiler.
 */
(function () {
  'use strict';

  const T = window.SantipurTranslit;
  const FONT_MANIFEST = [
    { chk: 'chk-uni-ttf',   name: 'unicode/SantipurOT-Unicode.ttf',   url: 'fonts/unicode/SantipurOT-Unicode.ttf',   size: 129700, b64Key: 'uniTTF' },
    { chk: 'chk-uni-woff2', name: 'unicode/SantipurOT-Unicode.woff2', url: 'fonts/unicode/SantipurOT-Unicode.woff2', size: 52376,  b64Key: 'uniWOFF2' },
    { chk: 'chk-uni-woff',  name: 'unicode/SantipurOT-Unicode.woff',  url: 'fonts/unicode/SantipurOT-Unicode.woff',  size: 71012,  b64Key: 'uniWOFF' },
    { chk: 'chk-leg-ttf',   name: 'legacy/SantipurOT.ttf',            url: 'fonts/legacy/SantipurOT.ttf',            size: 139860, b64Key: 'legTTF' },
    { chk: 'chk-leg-woff2', name: 'legacy/SantipurOT.woff2',          url: 'fonts/legacy/SantipurOT.woff2',          size: 52424,  b64Key: 'legWOFF2' },
    { chk: 'chk-leg-woff',  name: 'legacy/SantipurOT.woff',           url: 'fonts/legacy/SantipurOT.woff',           size: 71324,  b64Key: 'legWOFF' }
  ];

  const GENERATED_CSS = [
    '@font-face {',
    "  font-family: 'Santipur OT Unicode';",
    "  src: url('unicode/SantipurOT-Unicode.woff2') format('woff2'),",
    "       url('unicode/SantipurOT-Unicode.woff') format('woff'),",
    "       url('unicode/SantipurOT-Unicode.ttf') format('truetype');",
    '  font-weight: 400;',
    '  font-style: normal;',
    '  font-display: swap;',
    '}',
    '',
    '@font-face {',
    "  font-family: 'Santipur OT Legacy';",
    "  src: url('legacy/SantipurOT.woff2') format('woff2'),",
    "       url('legacy/SantipurOT.woff') format('woff'),",
    "       url('legacy/SantipurOT.ttf') format('truetype');",
    '  font-weight: 400;',
    '  font-style: normal;',
    '  font-display: swap;',
    '}',
    ''
  ].join('\n');

  const GENERATED_README = [
    '# Santipur OT — Legacy & Modernized Unicode',
    '',
    'Repository: https://github.com/druvx13/Santipur-OT',
    'Original font copyright: Tikhomirov L.S. (aka LP das), 2006.',
    '',
    '## Contents',
    '- `unicode/SantipurOT-Unicode.{ttf,woff,woff2}` — 741 glyphs, dual-script `dev2` + `deva` OpenType shaping, added `U+1CDA`, `U+2010`, `U+A8F3`, and unified `repha + bindu` ligatures (`uniE121`, `uniE14E`, `uniE156`, `uniE15E`, `uniE166`, `uniE16E`) matched to Sanskrit 2003 `glyph86`.',
    '- `legacy/SantipurOT.{ttf,woff,woff2}` — Original unmodified 2006 release (739 glyphs, Indic1 `deva`).',
    ''
  ].join('\n');

  /* ---------------- Utilities ---------------- */
  function $(id) {
    return document.getElementById(id);
  }

  function formatKB(bytes) {
    return (bytes / 1024).toFixed(bytes >= 102400 ? 0 : 1) + ' KB';
  }

  function b64ToUint8(b64) {
    const bin = atob(b64);
    const len = bin.length;
    const out = new Uint8Array(len);
    for (let i = 0; i < len; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      a.remove();
      URL.revokeObjectURL(url);
    }, 1000);
  }

  function showToast(msg) {
    const t = $('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () {
      t.classList.remove('show');
    }, 2400);
  }

  function copyText(text, label) {
    if (!text) {
      showToast('Nothing to copy');
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast('Copied ' + label);
      }).catch(function () {
        fallbackCopy(text, label);
      });
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('Copied ' + label);
    } catch (e) {
      showToast('Copy failed');
    }
    ta.remove();
  }

  /* ---------------- Theme Toggle ---------------- */
  const themeBtn = $('theme-toggle');
  const THEME_KEY = 'santipur-ot-theme';

  function getActiveTheme() {
    const explicit = document.documentElement.getAttribute('data-theme');
    if (explicit === 'dark' || explicit === 'light') return explicit;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(mode, persist) {
    document.documentElement.setAttribute('data-theme', mode);
    if (persist) {
      try { localStorage.setItem(THEME_KEY, mode); } catch (e) { /* ignore */ }
    }
    if (themeBtn) {
      const next = mode === 'dark' ? 'light' : 'dark';
      themeBtn.setAttribute('aria-label', 'Switch to ' + next + ' theme');
      themeBtn.setAttribute('title', 'Switch to ' + next + ' theme');
      const iconSun = themeBtn.querySelector('.icon-sun');
      const iconMoon = themeBtn.querySelector('.icon-moon');
      if (iconSun && iconMoon) {
        iconSun.classList.toggle('icon-hidden', mode !== 'dark');
        iconMoon.classList.toggle('icon-hidden', mode === 'dark');
      }
    }
  }

  if (themeBtn) {
    let saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) { /* ignore */ }
    applyTheme(saved === 'dark' || saved === 'light' ? saved : getActiveTheme(), false);
    themeBtn.addEventListener('click', function () {
      applyTheme(getActiveTheme() === 'dark' ? 'light' : 'dark', true);
    });
  }

  /* ---------------- Mobile Navigation Drawer ---------------- */
  const navToggle = $('nav-toggle');
  const primaryNav = $('primary-nav');

  function setNavOpen(open) {
    if (!navToggle || !primaryNav) return;
    primaryNav.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', function () {
      setNavOpen(navToggle.getAttribute('aria-expanded') !== 'true');
    });
    primaryNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setNavOpen(false); });
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        setNavOpen(false);
        navToggle.focus();
      }
    });
  }

  /* ---------------- Playground Wiring ---------------- */
  if (T && $('pg-input')) {
    let inputMode = 'unicode';
    let viewMode = 'unicode';
    let currentPreset = 'repha';

    const elInput = $('pg-input');
    const elOutUni = $('out-uni');
    const elOutLeg = $('out-leg');
    const elOutItrans = $('out-itrans');
    const elGrid = $('preview-grid');
    const elPaneUni = $('pane-uni');
    const elPaneLeg = $('pane-leg');
    const elDiac = $('diacritics-bar');
    const elInputLbl = $('input-label');

    function renderQuickKeys() {
      if (!elDiac) return;
      elDiac.innerHTML = '';
      const lbl = document.createElement('span');
      lbl.className = 'bar-lbl';
      lbl.textContent = 'Insert:';
      elDiac.appendChild(lbl);

      T.QUICK_KEYS[inputMode].forEach(function (ch) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'key-btn';
        b.textContent = ch;
        b.setAttribute('aria-label', 'Insert ' + ch);
        b.addEventListener('click', function () {
          const s = elInput.selectionStart != null ? elInput.selectionStart : elInput.value.length;
          const e = elInput.selectionEnd != null ? elInput.selectionEnd : s;
          elInput.value = elInput.value.slice(0, s) + ch + elInput.value.slice(e);
          elInput.focus();
          elInput.setSelectionRange(s + ch.length, s + ch.length);
          updateOutput();
        });
        elDiac.appendChild(b);
      });
    }

    function updateOutput() {
      const raw = elInput.value;
      const deva = inputMode === 'itrans' ? T.itransToDeva(raw) : raw;
      const itr = inputMode === 'itrans' ? raw : T.devaToItrans(raw);
      elOutUni.textContent = deva || '\u00a0';
      elOutLeg.textContent = deva || '\u00a0';
      elOutItrans.textContent = itr || '—';
    }

    function applyViewMode() {
      elGrid.classList.toggle('compare', viewMode === 'compare');
      elPaneUni.hidden = viewMode === 'legacy';
      elPaneLeg.hidden = viewMode === 'unicode';
    }

    function applyTypography() {
      const sz = $('sz-range').value;
      const lh = $('lh-range').value / 100;
      const ls = $('ls-range').value;
      $('sz-val').textContent = sz + 'px';
      $('lh-val').textContent = lh.toFixed(2);
      $('ls-val').textContent = ls + 'px';
      [elOutUni, elOutLeg].forEach(function (el) {
        el.style.fontSize = sz + 'px';
        el.style.lineHeight = String(lh);
        el.style.letterSpacing = ls + 'px';
      });
    }

    elInput.addEventListener('input', updateOutput);

    document.querySelectorAll('[data-input-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const next = btn.dataset.inputMode;
        if (next === inputMode) return;
        document.querySelectorAll('[data-input-mode]').forEach(function (b) {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        const cur = elInput.value;
        elInput.value = next === 'itrans' ? T.devaToItrans(cur) : T.itransToDeva(cur);
        inputMode = next;
        elInputLbl.textContent = inputMode === 'itrans'
          ? 'ITRANS v5.30 Input (Live → Devanagari)'
          : 'Unicode Devanagari Text';
        renderQuickKeys();
        updateOutput();
      });
    });

    document.querySelectorAll('[data-view-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('[data-view-mode]').forEach(function (b) {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        viewMode = btn.dataset.viewMode;
        applyViewMode();
      });
    });

    document.querySelectorAll('[data-align]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('[data-align]').forEach(function (b) {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        const al = btn.dataset.align;
        elOutUni.style.textAlign = al;
        elOutLeg.style.textAlign = al;
      });
    });

    document.querySelectorAll('[data-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('[data-preset]').forEach(function (b) {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        currentPreset = btn.dataset.preset;
        elInput.value = T.PRESETS[currentPreset][inputMode];
        updateOutput();
      });
    });

    ['sz-range', 'lh-range', 'ls-range'].forEach(function (id) {
      $(id).addEventListener('input', applyTypography);
    });

    $('btn-copy-deva').addEventListener('click', function () {
      copyText(elOutUni.textContent.trim(), 'Devanagari');
    });
    $('btn-copy-itrans').addEventListener('click', function () {
      copyText(elOutItrans.textContent.trim(), 'ITRANS');
    });
    $('btn-clear').addEventListener('click', function () {
      elInput.value = '';
      updateOutput();
      elInput.focus();
    });

    // Initial state
    elInput.value = T.PRESETS.repha.unicode;
    renderQuickKeys();
    applyTypography();
    applyViewMode();
    updateOutput();
  }

  /* ---------------- Main-Thread ZIP Fallback ---------------- */
  const CRC_TABLE = (function () {
    const t = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      t[n] = c >>> 0;
    }
    return t;
  })();

  function crc32(bytes) {
    let c = 0xFFFFFFFF;
    for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }

  function buildZipSync(files) {
    const enc = new TextEncoder();
    const locals = [];
    const centrals = [];
    let offset = 0;
    for (let i = 0; i < files.length; i++) {
      const f = files[i];
      const nameBytes = enc.encode(f.name);
      const data = f.data instanceof Uint8Array ? f.data : enc.encode(f.data);
      const crc = crc32(data);
      const size = data.length;

      const lh = new Uint8Array(30 + nameBytes.length);
      const ldv = new DataView(lh.buffer);
      ldv.setUint32(0, 0x04034b50, true);
      ldv.setUint16(4, 20, true);
      ldv.setUint16(6, 0x0800, true);
      ldv.setUint16(12, 0x5521, true);
      ldv.setUint32(14, crc, true);
      ldv.setUint32(18, size, true);
      ldv.setUint32(22, size, true);
      ldv.setUint16(26, nameBytes.length, true);
      lh.set(nameBytes, 30);
      locals.push(lh, data);

      const ch = new Uint8Array(46 + nameBytes.length);
      const cdv = new DataView(ch.buffer);
      cdv.setUint32(0, 0x02014b50, true);
      cdv.setUint16(4, 20, true);
      cdv.setUint16(6, 20, true);
      cdv.setUint16(8, 0x0800, true);
      cdv.setUint16(14, 0x5521, true);
      cdv.setUint32(16, crc, true);
      cdv.setUint32(20, size, true);
      cdv.setUint32(24, size, true);
      cdv.setUint16(28, nameBytes.length, true);
      cdv.setUint32(42, offset, true);
      ch.set(nameBytes, 46);
      centrals.push(ch);

      offset += lh.length + data.length;
    }
    let cdSize = 0;
    for (let i = 0; i < centrals.length; i++) cdSize += centrals[i].length;
    const eocd = new Uint8Array(22);
    const edv = new DataView(eocd.buffer);
    edv.setUint32(0, 0x06054b50, true);
    edv.setUint16(8, files.length, true);
    edv.setUint16(10, files.length, true);
    edv.setUint32(12, cdSize, true);
    edv.setUint32(16, offset, true);
    return new Blob(locals.concat(centrals, [eocd]), { type: 'application/zip' });
  }

  /* ---------------- Browser Compiler (Web Worker + Progress) ---------------- */
  const elStatus = $('compile-status');
  const elProgress = $('compile-progress');
  const elEstSize = $('est-size');
  const elBtnCompile = $('btn-compile-zip');
  const elHeroZip = $('hero-dl-zip');

  function setStatus(msg, state, pct) {
    if (elStatus) {
      elStatus.textContent = msg;
      elStatus.classList.remove('is-success', 'is-error');
      if (state === 'success') elStatus.classList.add('is-success');
      if (state === 'error') elStatus.classList.add('is-error');
    }
    if (elProgress && typeof pct === 'number') {
      elProgress.value = pct;
    }
  }

  function updateEstimate() {
    if (!elEstSize) return;
    let total = 0;
    let count = 0;
    FONT_MANIFEST.forEach(function (item) {
      const box = $(item.chk);
      if (box && box.checked) { total += item.size; count++; }
    });
    if ($('chk-css') && $('chk-css').checked) { total += GENERATED_CSS.length; count++; }
    if ($('chk-readme') && $('chk-readme').checked) { total += GENERATED_README.length; count++; }
    elEstSize.textContent = count ? formatKB(total) + ' (' + count + ' files)' : '0 KB';
  }

  document.querySelectorAll('#compiler input[type="checkbox"]').forEach(function (box) {
    box.addEventListener('change', updateEstimate);
  });
  updateEstimate();

  function getBinaryBytes(item) {
    if (window.FONTS_B64 && window.FONTS_B64[item.b64Key]) {
      return Promise.resolve(b64ToUint8(window.FONTS_B64[item.b64Key]));
    }
    return fetch(item.url).then(function (res) {
      if (!res.ok) throw new Error('Could not load ' + item.name + ' (HTTP ' + res.status + ')');
      return res.arrayBuffer();
    }).then(function (buf) {
      return new Uint8Array(buf);
    });
  }

  function setCompiling(busy) {
    if (elBtnCompile) elBtnCompile.disabled = busy;
    if (elHeroZip) elHeroZip.disabled = busy;
  }

  function compileWithWorker(files) {
    return new Promise(function (resolve, reject) {
      let worker = null;
      try {
        if (window.COMPILER_WORKER_SRC) {
          const blobUrl = URL.createObjectURL(new Blob([window.COMPILER_WORKER_SRC], { type: 'application/javascript' }));
          worker = new Worker(blobUrl);
          worker._blobUrl = blobUrl;
        } else {
          worker = new Worker('assets/js/compiler.worker.js');
        }
      } catch (err) {
        reject(err);
        return;
      }

      worker.onmessage = function (ev) {
        const msg = ev.data || {};
        if (msg.type === 'progress') {
          setStatus(msg.status, null, msg.percent);
        } else if (msg.type === 'done') {
          if (worker._blobUrl) URL.revokeObjectURL(worker._blobUrl);
          worker.terminate();
          resolve(new Blob([msg.buffer], { type: 'application/zip' }));
        } else if (msg.type === 'error') {
          if (worker._blobUrl) URL.revokeObjectURL(worker._blobUrl);
          worker.terminate();
          reject(new Error(msg.message));
        }
      };
      worker.onerror = function (err) {
        if (worker._blobUrl) URL.revokeObjectURL(worker._blobUrl);
        worker.terminate();
        reject(err || new Error('Worker error'));
      };
      worker.postMessage({ type: 'compile', files: files });
    });
  }

  function compileCustomZip() {
    const selected = FONT_MANIFEST.filter(function (item) {
      const box = $(item.chk);
      return box && box.checked;
    });
    const incCss = $('chk-css') && $('chk-css').checked;
    const incReadme = $('chk-readme') && $('chk-readme').checked;

    if (!selected.length && !incCss && !incReadme) {
      setStatus('Select at least one file to compile.', 'error', 0);
      return;
    }

    setCompiling(true);
    setStatus('Loading font binaries…', null, 12);

    Promise.all(selected.map(function (item) {
      return getBinaryBytes(item).then(function (bytes) {
        return { name: item.name, data: bytes };
      });
    })).then(function (files) {
      if (incCss) files.push({ name: 'santipur-ot.css', data: GENERATED_CSS });
      if (incReadme) files.push({ name: 'README.md', data: GENERATED_README });

      setStatus('Compiling ZIP archive in background worker…', null, 35);

      if (typeof Worker !== 'undefined') {
        return compileWithWorker(files).then(function (blob) {
          return { blob: blob, count: files.length, mode: 'Web Worker' };
        }).catch(function () {
          // Graceful main-thread fallback (e.g. restrictive CSP or file://)
          const blob = buildZipSync(files);
          return { blob: blob, count: files.length, mode: 'main thread fallback' };
        });
      }
      return { blob: buildZipSync(files), count: files.length, mode: 'main thread' };
    }).then(function (res) {
      triggerDownload(res.blob, 'Santipur-OT-Package.zip');
      setStatus('Compiled ' + res.count + ' files (' + formatKB(res.blob.size) + ') via ' + res.mode + '.', 'success', 100);
      showToast('Downloaded Santipur-OT-Package.zip');
    }).catch(function (err) {
      setStatus(err && err.message ? err.message : 'Compilation failed.', 'error', 0);
      showToast('Compilation failed');
    }).finally(function () {
      setCompiling(false);
    });
  }

  if (elBtnCompile) elBtnCompile.addEventListener('click', compileCustomZip);
  if (elHeroZip) elHeroZip.addEventListener('click', compileCustomZip);

  /* ---------------- Direct Base64 hook for standalone Canvas build ---------------- */
  if (window.FONTS_B64) {
    FONT_MANIFEST.forEach(function (item) {
      const btnIds = {
        uniTTF: ['dl-uni-ttf', 'hero-dl-uni'],
        uniWOFF2: ['dl-uni-woff2'],
        uniWOFF: ['dl-uni-woff'],
        legTTF: ['dl-leg-ttf'],
        legWOFF2: ['dl-leg-woff2'],
        legWOFF: ['dl-leg-woff']
      }[item.b64Key] || [];
      btnIds.forEach(function (id) {
        const el = $(id);
        if (!el) return;
        el.addEventListener('click', function (ev) {
          ev.preventDefault();
          const bytes = b64ToUint8(window.FONTS_B64[item.b64Key]);
          const filename = item.name.split('/').pop();
          const mime = filename.endsWith('.woff2') ? 'font/woff2' : (filename.endsWith('.woff') ? 'font/woff' : 'font/ttf');
          triggerDownload(new Blob([bytes], { type: mime }), filename);
          showToast('Downloaded ' + filename);
        });
      });
    });
  }
})();
