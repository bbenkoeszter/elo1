(function () {
  "use strict";

  const DATA = window.ATLAS_DATA;
  // Témaspecifikus beállítások (window.ATLAS_DATA.CONFIG) – ha hiányoznak, a növényi atlasz alapértékei élnek
  const CFG = DATA.CONFIG || {};
  const GLOSSARY = window.ATLAS_GLOSSARY || {
    CATEGORIES: [],
    DIAGRAM_GUIDES: {},
    SECTION_GUIDES: {},
    TERMS: []
  };

  const INFO_TERM_ALIASES = CFG.INFO_TERM_ALIASES || {
    chlorophyta_det: "fikoplaszt",
    streptophyta_det: "fragmoplaszt",
    mono_bryo: "poikilohidrikus",
    lycopodiophyta: "mikrofillum",
    euphyllophyta: "makrofillum",
    psilo_ophio: "szunangium",
    leptosporangiatae: "eusporangium_leptosporangium",
    apo_spermatophyta: "integumentum_lagenosztoma",
    gnepine: "gnepine_klad",
    amborella: "anita_fokozat",
    nymphaeales: "endospermium",
    alismatales: "progenesis",
    lamiidae: "korai_kesei_forrtszirmusag",
    campanulidae: "korai_kesei_forrtszirmusag"
  };

  const GLOSSARY_TERM_MAP = new Map((GLOSSARY.TERMS || []).map((t) => [t.id, t]));
  const GLOSSARY_CAT_MAP = new Map((GLOSSARY.CATEGORIES || []).map((c) => [c.id, c.label]));

  const COLORS = Object.assign({
    root: "var(--ink)",
    algae: "var(--c-algae)",
    plant: "var(--c-plant)",
    gymno: "var(--c-gymno)",
    angio: "var(--c-angio)",
    extinct: "var(--c-extinct)",
    antho: "var(--c-antho)",
    marchantio: "var(--c-marchantio)",
    bryo: "var(--c-bryo)",
    tracheo: "var(--c-tracheo)",
    lyco: "var(--c-lyco)",
    monilo: "var(--c-monilo)",
    sperm: "var(--c-sperm)",
    cycad_ginkgo: "var(--c-cycad)",
    cupress: "var(--c-cupress)",
    gnepine: "var(--c-gnepine)",
    basal_angio: "var(--c-basal-angio)",
    monocots: "var(--c-monocots)",
    eudicots: "var(--c-eudicots)",
    basal_eudicot: "var(--c-basal-eudicot)",
    superrosidae: "var(--c-superrosidae)",
    superasteridae: "var(--c-superasteridae)"
  }, CFG.COLORS || {});

  const TREE_MAP_ORDER = CFG.TREE_MAP_ORDER || [
    { id: "master_plants", label: "1. Nagy kép (Archaeplastida)", color: "var(--accent)", isRoot: true },
    { id: "green_land", label: "2. Zöldalgák", color: "var(--c-algae)" },
    { id: "bryophytes", label: "3. Mohák", color: "var(--c-plant)" },
    { id: "pteridophytes", label: "4. Harasztok", color: "var(--c-lyco)" },
    { id: "gymnosperms", label: "5. Nyitvatermők", color: "var(--c-gymno)" },
    { id: "angio_basal_mono", label: "6. Bazális Zárvatermők & Egyszikűek", color: "var(--c-monocots)" },
    { id: "eudicots", label: "7. Valódi Kétszikűek", color: "var(--c-angio)" }
  ];

  // Áttekintő / határ-levelek → a részletes kladogram, ahol az adott csoport ki van bontva
  const DETAIL_LINKS = CFG.DETAIL_LINKS || {
    chlorophyta: "green_land",
    charophytes_grade: "green_land",
    bryophytes_summary: "bryophytes",
    lyco_sum: "pteridophytes",
    monilo_sum: "pteridophytes",
    gymno_sum: "gymnosperms",
    angio_sum: "angio_basal_mono",
    embryo_in_green: "bryophytes",
    tracheo_in_bryo: "pteridophytes",
    sperm_in_pteri: "gymnosperms",
    angio_bridge: "angio_basal_mono",
    eudicot_bridge: "eudicots"
  };

  // Azok a csomópontok, amelyek MAGUK parafiletikus fokozatok (grade). A többi csoporttag
  // önmagában monofiletikus klád, csak része / érintettje egy parafiletikus csoportnak.
  const PARA_GRADE_NODE_IDS = new Set(CFG.PARA_GRADE_NODE_IDS || ["charophytes_grade", "bryophytes_summary", "prasinophytes", "progymnospermae"]);

  const STORAGE_KEY = CFG.STORAGE_KEY || "elovsokf1-atlas-v2";
  function loadStored() {
    try {
      return JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "{}") || {};
    } catch (e) {
      return {};
    }
  }
  const STORED = loadStored();

  const GEOLOGICAL_ERAS = CFG.GEOLOGICAL_ERAS || [
    { id: "protero", label: "Proterozoikum", span: "1,6–1,0 Ga", minMa: 541, maxMa: 1800, weight: 22, bg: "color-mix(in srgb, var(--c-algae) 13%, var(--surface))" },
    { id: "ord_sil", label: "Ordovícium–Szilur", span: "485–419 Ma", minMa: 419, maxMa: 541, weight: 14, bg: "color-mix(in srgb, var(--c-plant) 12%, var(--surface))" },
    { id: "devon", label: "Devon", span: "419–359 Ma", minMa: 359, maxMa: 419, weight: 16, bg: "color-mix(in srgb, var(--c-plant) 20%, var(--surface))" },
    { id: "carb_perm", label: "Karbon–Perm", span: "359–252 Ma", minMa: 252, maxMa: 359, weight: 14, bg: "color-mix(in srgb, var(--c-gymno) 14%, var(--surface))" },
    { id: "tri_jura", label: "Triász–Jura", span: "252–145 Ma", minMa: 145, maxMa: 252, weight: 12, bg: "color-mix(in srgb, var(--c-gymno) 22%, var(--surface))" },
    { id: "cret", label: "Kréta", span: "145–66 Ma", minMa: 66, maxMa: 145, weight: 13, bg: "color-mix(in srgb, var(--c-angio) 14%, var(--surface))" },
    { id: "ceno", label: "Kainozoikum", span: "66–0 Ma", minMa: 0, maxMa: 66, weight: 9, bg: "color-mix(in srgb, var(--c-angio) 22%, var(--surface))" }
  ];

  const state = {
    treeId: DATA.TREES[0].id,
    variantByTree: Object.assign({}, CFG.DEFAULT_VARIANTS || { bryophytes: "li2020" }),
    selectedNodeId: null,
    mode: "browse",
    maskNames: false,
    maskInnovations: true,
    revealedNames: new Set(),
    revealedInnos: new Set(),
    recallRevealed: false,
    storyActive: false,
    storyIndex: 0,
    activeTab: "timeline",
    showTicks: true,
    showParaphyly: true,
    timelineScope: "tree",
    quizTopicFilter: "all",
    quizSeed: 1,
    quizAnswers: {},
    glossaryDrawerCat: "all",
    glossaryDrawerQuery: "",
    viewBox: { x: 0, y: 0, w: 1000, h: 560 },
    baseBox: { x: 0, y: 0, w: 1000, h: 560 },
    isPanning: false,
    panStart: null,
    isTouch: typeof window.matchMedia === "function" && window.matchMedia("(hover: none)").matches,
    modalHistory: [],
    currentModalEntry: null,
    nodeHistory: [],
    jumpReturn: null,
    popoverAnchorEl: null,
    hasUserTappedNode: false,
    touchSheetDismissed: false,
    treeView: window.innerWidth < 760 ? "list" : "tree",
    readableScale: 1,
    layoutCache: null,
    quizView: "list",
    quizOnlyOpen: false,
    quizCardIndex: 0,
    quizJustAnswered: null
  };

  // Mentett állapot visszatöltése (fa, kiválasztás, fül, kvíz-válaszok)
  (function restoreState() {
    if (STORED.treeId && DATA.TREES.some((t) => t.id === STORED.treeId)) state.treeId = STORED.treeId;
    if (STORED.selectedNodeId) state.selectedNodeId = STORED.selectedNodeId;
    if (STORED.variantByTree && typeof STORED.variantByTree === "object") Object.assign(state.variantByTree, STORED.variantByTree);
    if (["timeline", "relations", "tables", "quiz"].includes(STORED.activeTab)) state.activeTab = STORED.activeTab;
    if (typeof STORED.quizSeed === "number") state.quizSeed = STORED.quizSeed;
    if (STORED.quizAnswers && typeof STORED.quizAnswers === "object") state.quizAnswers = STORED.quizAnswers;
    if (STORED.quizView === "card" || STORED.quizView === "list") state.quizView = STORED.quizView;
    if (STORED.treeView === "tree" || STORED.treeView === "list") {
      state.treeView = STORED.treeView;
      state.treeViewUserSet = true;
    }
  })();

  // Mélylinkek (pl. a könyvtár-oldalról): #fa=<fa-azonosító>&ful=<timeline|relations|tables|quiz>
  (function applyHashParams() {
    let params;
    try {
      params = new URLSearchParams((window.location.hash || "").replace(/^#/, ""));
    } catch (e) {
      return;
    }
    const fa = params.get("fa");
    if (fa && DATA.TREES.some((t) => t.id === fa)) {
      if (state.treeId !== fa) state.selectedNodeId = null;
      state.treeId = fa;
    }
    const ful = params.get("ful");
    if (["timeline", "relations", "tables", "quiz"].includes(ful)) {
      state.activeTab = ful;
      state.scrollToLowerOnLoad = true;
    }
  })();

  function saveState() {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          treeId: state.treeId,
          selectedNodeId: state.selectedNodeId,
          variantByTree: state.variantByTree,
          activeTab: state.activeTab,
          quizSeed: state.quizSeed,
          quizAnswers: state.quizAnswers,
          quizView: state.quizView,
          // Csak a felhasználó kifejezett választását mentjük (mobilon a lista az alapértelmezés)
          treeView: state.treeViewUserSet ? state.treeView : undefined,
          theme: document.documentElement.getAttribute("data-theme")
        })
      );
    } catch (e) {
      /* privát mód / tárhely tiltva – nem kritikus */
    }
  }

  const els = {
    masterDetail: document.querySelector(".master-detail"),
    inspectorSec: document.getElementById("sec-inspector"),
    treeMapBar: document.getElementById("tree-map-bar"),
    recallBanner: document.getElementById("recall-banner"),
    recallMaskNames: document.getElementById("recall-mask-names"),
    recallMaskInnos: document.getElementById("recall-mask-innos"),
    recallProgress: document.getElementById("recall-progress"),
    recallRevealAll: document.getElementById("recall-reveal-all"),
    recallHideAll: document.getElementById("recall-hide-all"),
    recallRandomBtn: document.getElementById("recall-random-btn"),
    storyModeBtn: document.getElementById("story-mode-btn"),
    storyBar: document.getElementById("story-bar"),
    cladogramSection: document.getElementById("sec-cladogram"),
    treeTitle: document.getElementById("tree-title"),
    treeDesc: document.getElementById("tree-desc"),
    diagramGuideBtn: document.getElementById("diagram-guide-btn"),
    variantWrap: document.getElementById("variant-wrap"),
    svg: document.getElementById("cladogram-svg"),
    svgWrap: document.getElementById("svg-wrap"),
    tooltip: document.getElementById("svg-tooltip"),
    inspector: document.getElementById("inspector"),
    timelineBody: document.getElementById("timeline-body"),
    relationsBody: document.getElementById("relations-body"),
    tablesBody: document.getElementById("tables-body"),
    quizBody: document.getElementById("quiz-body"),
    quizScoreWrap: document.getElementById("quiz-score-wrap"),
    searchInput: document.getElementById("search-input"),
    searchResults: document.getElementById("search-results"),
    toggleTicks: document.getElementById("toggle-ticks"),
    toggleParaphyly: document.getElementById("toggle-paraphyly"),
    themeToggle: document.getElementById("theme-toggle"),
    openGlossaryBtn: document.getElementById("open-glossary-btn"),
    glossaryModal: document.getElementById("glossary-modal"),
    glossaryModalBadgeRow: document.getElementById("glossary-modal-badge-row"),
    glossaryModalTitle: document.getElementById("glossary-modal-title"),
    glossaryModalBody: document.getElementById("glossary-modal-body"),
    glossaryModalClose: document.getElementById("glossary-modal-close"),
    glossaryDrawer: document.getElementById("glossary-drawer"),
    glossaryDrawerTitle: document.getElementById("glossary-drawer-title"),
    glossaryDrawerClose: document.getElementById("glossary-drawer-close"),
    glossarySearchInput: document.getElementById("glossary-search-input"),
    glossaryCatFilters: document.getElementById("glossary-cat-filters"),
    glossaryDrawerBody: document.getElementById("glossary-drawer-body"),
    touchNodeSheet: document.getElementById("touch-node-sheet"),
    contextPopover: document.getElementById("context-popover"),
    contextPopoverBadges: document.getElementById("context-popover-badges"),
    contextPopoverTitle: document.getElementById("context-popover-title"),
    contextPopoverBody: document.getElementById("context-popover-body"),
    contextPopoverClose: document.getElementById("context-popover-close"),
    returnPill: document.getElementById("return-pill"),
    treeOutline: document.getElementById("tree-outline"),
    treeViewBtn: document.getElementById("tree-view-btn"),
    zoomGroup: document.querySelector(".zoom-group"),
    zoomFitBtn: document.getElementById("zoom-fit")
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Rendezéshez: idézőjelek, † és szóközök nélkül („ANITA” → ANITA)
  function glossarySortKey(str) {
    return String(str || "").replace(/^[\s„”"'†(]+/, "").trim();
  }

  function resolveTermId(termId) {
    if (!termId) return null;
    if (GLOSSARY_TERM_MAP.has(termId)) return termId;
    if (INFO_TERM_ALIASES[termId] && GLOSSARY_TERM_MAP.has(INFO_TERM_ALIASES[termId])) {
      return INFO_TERM_ALIASES[termId];
    }
    return null;
  }

  const HUNGARIAN_SUFFIX_RE_PART = [
    "ságok", "ságot", "sággal", "ságú", "sága", "ság",
    "ségük", "séget", "séggel", "ségű", "sége", "ség",
    "okkal", "ekkel", "ökkel", "akkal",
    "okban", "ekben", "ökben", "akban",
    "okhoz", "ekhez", "ökhöz", "akhoz",
    "okból", "ekből", "ökből", "akból",
    "okról", "ekről", "ökről", "akról",
    "oknak", "eknek", "öknek", "aknak",
    "októl", "ektől", "öktől", "aktól",
    "okat", "eket", "öket", "akat",
    "jai", "jei", "ja", "je", "juk", "jük", "ját", "jét", "jával", "jével", "jának", "jének", "jában", "jében",
    "ttal", "ttel", "val", "vel", "tal", "tel", "mal", "mel", "nal", "nel", "ral", "rel", "lal", "lel",
    "sal", "sel", "zal", "zel", "bal", "bel", "kal", "kel", "pal", "pel", "gal", "gel", "dal", "del", "cal", "cel",
    "ban", "ben", "ból", "ből", "ba", "be",
    "hoz", "hez", "höz", "nak", "nek", "tól", "től", "ról", "ről", "nál", "nél", "ig", "ért", "ként", "vá", "vé",
    "jú", "jű", "ú", "ű", "os", "es", "ös", "as", "ás", "és", "s",
    "ok", "ek", "ök", "ak", "k", "ot", "et", "öt", "at", "t",
    "a", "e", "i", "á", "é"
  ].join("|");

  function escapeRegex(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  const GLOSSARY_MATCHER = (function buildGlossaryMatcher() {
    const entries = [];
    (GLOSSARY.TERMS || []).forEach((t) => {
      (t.aliases || []).forEach((alias) => {
        const clean = String(alias || "").trim();
        if (!clean) return;
        const esc = escapeRegex(clean);
        let stem = esc;
        if (/a$/i.test(clean) && clean.length > 3) {
          stem = esc.slice(0, -1) + "[aá]";
        } else if (/e$/i.test(clean) && clean.length > 3) {
          stem = esc.slice(0, -1) + "[eé]";
        }

        let pat;
        let upperOnly = false;
        if (/^(cam|bsd)$/i.test(clean)) {
          pat = esc;
          upperOnly = true;
        } else if (/^fokozat$/i.test(clean)) {
          pat = esc + "(?:ok|ot|a|uk|ban|ból|nak|ról|tól|tal)?";
        } else if (/^(anita|grade)$/i.test(clean)) {
          pat = esc;
        } else {
          pat = stem + "(?:" + HUNGARIAN_SUFFIX_RE_PART + ")?";
        }
        entries.push({ id: t.id, alias: clean, pat, upperOnly });
      });
    });

    entries.sort((a, b) => b.alias.length - a.alias.length);
    if (!entries.length) return null;

    const regex = new RegExp(entries.map((e) => "(" + e.pat + ")").join("|"), "gi");
    const wordChar = /[a-zA-Z0-9áéíóöőúüűÁÉÍÓÖŐÚÜŰ_]/;
    return { entries, regex, wordChar };
  })();

  function formatRichText(str, excludeTermId = null) {
    if (!str) return "";
    const text = String(str);
    if (!GLOSSARY_MATCHER) return escapeHtml(text);

    const { entries, regex, wordChar } = GLOSSARY_MATCHER;
    regex.lastIndex = 0;

    let out = "";
    let lastIndex = 0;
    let m;
    const linkedIds = new Set();

    while ((m = regex.exec(text)) !== null) {
      const start = m.index;
      const matchedText = m[0];
      const end = start + matchedText.length;

      if (start > 0 && wordChar.test(text[start - 1])) continue;
      if (end < text.length && wordChar.test(text[end])) continue;

      let entIdx = -1;
      for (let i = 1; i < m.length; i++) {
        if (m[i] !== undefined) {
          entIdx = i - 1;
          break;
        }
      }
      if (entIdx < 0) continue;

      const ent = entries[entIdx];
      if (ent.upperOnly && matchedText !== ent.alias.toUpperCase()) continue;

      out += escapeHtml(text.slice(lastIndex, start));
      if ((excludeTermId && ent.id === excludeTermId) || linkedIds.has(ent.id)) {
        // Csak az első előfordulás link egy szövegblokkon belül (kevesebb vizuális zaj)
        out += escapeHtml(matchedText);
      } else {
        linkedIds.add(ent.id);
        out += `<button type="button" class="glossary-term" data-term-id="${escapeHtml(ent.id)}">${escapeHtml(matchedText)}</button>`;
      }
      lastIndex = end;
    }

    out += escapeHtml(text.slice(lastIndex));
    return out;
  }

  function triggerGlossaryTerm(termId, anchorEl = null) {
    if (anchorEl && (!els.glossaryModal || els.glossaryModal.classList.contains("hidden"))) {
      openGlossaryPopover(termId, anchorEl);
      return;
    }
    openGlossaryTerm(termId);
  }

  function getTreeObj(treeId = state.treeId) {
    return DATA.TREES.find((t) => t.id === treeId) || DATA.TREES[0];
  }

  function getActiveVariantId(treeObj = getTreeObj()) {
    if (treeObj.variants && treeObj.variants.length) {
      return state.variantByTree[treeObj.id] || treeObj.variants[0].id;
    }
    return "default";
  }

  function getRootNode(treeObj = getTreeObj()) {
    const vId = getActiveVariantId(treeObj);
    return treeObj.roots[vId] || Object.values(treeObj.roots)[0];
  }

  function nodeColor(node) {
    return COLORS[node.subGroup || node.group] || COLORS[node.group] || "var(--accent)";
  }

  function flattenTree(root, parent = null, depth = 0, out = []) {
    out.push({ node: root, parent, depth });
    if (root.children) root.children.forEach((c) => flattenTree(c, root, depth + 1, out));
    return out;
  }

  function findNodeEntry(root, nodeId) {
    return flattenTree(root).find((e) => e.node.id === nodeId) || null;
  }

  function getAncestorIds(root, targetId) {
    const flat = flattenTree(root);
    const map = new Map(flat.map((e) => [e.node.id, e]));
    const set = new Set();
    let cur = map.get(targetId);
    while (cur) {
      set.add(cur.node.id);
      cur = cur.parent ? map.get(cur.parent.id) : null;
    }
    return set;
  }

  function getDescendantIds(node, set = new Set()) {
    set.add(node.id);
    if (node.children) node.children.forEach((c) => getDescendantIds(c, set));
    return set;
  }

  function getLeafDescendants(node, out = []) {
    if (!node.children || !node.children.length) {
      out.push(node);
    } else {
      node.children.forEach((c) => getLeafDescendants(c, out));
    }
    return out;
  }

  function getActiveParaphylyGroups(treeObj) {
    if (!treeObj.paraphylyGroups) return [];
    const activeVar = getActiveVariantId(treeObj);
    return treeObj.paraphylyGroups.filter((pg) => !pg.variantId || pg.variantId === activeVar);
  }

  // Megkülönbözteti: a csomópont MAGA parafiletikus fokozat, vagy csak tagja/érintettje egy ilyen csoportnak
  function getParaphylyInfo(treeObj, nodeId) {
    const groups = getActiveParaphylyGroups(treeObj).filter((pg) => pg.nodeIds.includes(nodeId));
    return { isGrade: groups.length > 0 && PARA_GRADE_NODE_IDS.has(nodeId), groups };
  }

  function paraphylyBadgesHtml(treeObj, nodeId) {
    const info = getParaphylyInfo(treeObj, nodeId);
    if (!info.groups.length) return "";
    if (info.isGrade) {
      return `<span class="badge badge-para" title="${escapeHtml(info.groups.map((g) => g.label).join(" · "))}">⚠ Parafiletikus fokozat</span>`;
    }
    return info.groups
      .map(
        (g) =>
          `<span class="badge badge-para badge-para-member" title="Ez a csomópont önmagában klád, de érintett ebben a parafiletikus csoportban">⚠ Érintett csoport: ${escapeHtml(g.label)}</span>`
      )
      .join("");
  }

  function getTreeLabel(treeId) {
    const item = TREE_MAP_ORDER.find((t) => t.id === treeId);
    return item ? item.label : (getTreeObj(treeId) || {}).shortTitle || treeId;
  }

  function getTickText(node) {
    if (node.tick) return node.tick;
    if (node.innovations && node.innovations.length) {
      return node.innovations[0].replace(/\s*\(.*?\)\s*/g, "").trim();
    }
    return "";
  }

  function getLeafDisplay(n) {
    const prefix = n.extinct && !n.name.startsWith("†") ? "† " : "";
    let line1 = prefix + n.name;
    let line2 = n.hun || "";
    let line2IsInno = false;

    // Format "Latin (Hungarian, count)" -> Hungarian-first: "Hungarian · Latin (count)"
    const parenMatch = n.name.match(/^([^()]+?)\s*\(([^()]+)\)$/);
    if (parenMatch) {
      const latin = parenMatch[1].trim();
      const inner = parenMatch[2].trim();
      const parts = inner.split(",").map((s) => s.trim());
      const firstPart = parts[0];
      const looksHungarian =
        /[áéíóöőúüűÁÉÍÓÖŐÚÜŰ]|Mohák|Harasztok|Zárvatermők|Nyitvatermők|Fenyők|Zsurlók|Kétszikűek|Egyszikűek|Cikászok|Tündérrózsák|Tócsagaz|Becősmohák|Májmohák|Lombosmohák|Korpafű|Csipkeharaszt|Ötszirmúak|Boglárka|Lótusz/i.test(
          firstPart
        );
      if (looksHungarian && !/^[~0-9]/.test(firstPart) && !/benne|régi|testvér|klád/i.test(firstPart)) {
        const rest = parts.slice(1).join(", ");
        line1 = `${prefix}${firstPart} · ${latin}${rest ? ` (${rest})` : ""}`;
      }
    } else if (n.hun && !/[→+=]/.test(n.hun) && n.hun.length <= 42 && !n.name.includes(" ")) {
      // Single-word Latin clade name where n.hun is the Hungarian group name
      const hunShort = n.hun.replace(/\s*\([^)]*\)\s*/g, "").trim();
      const countMatch = n.hun.match(/\(([^)]*faj[^)]*)\)/i);
      line1 = `${prefix}${hunShort} · ${n.name}${countMatch ? ` (${countMatch[1]})` : ""}`;
      line2 = (n.innovations && n.innovations[0]) || getTickText(n) || "";
      line2IsInno = !!line2;
    }

    if (!line2) {
      line2 = getTickText(n) || "";
      line2IsInno = !!line2;
    }
    return { line1, line2, line2IsInno };
  }

  // Spacious layout engine: stepY=86 and guaranteed >= 140px segment width
  function computeLayout(root, treeObj) {
    const nodes = new Map();
    let leafIndex = 0;

    function countLeaves(n) {
      if (!n.children || !n.children.length) return 1;
      return n.children.reduce((s, c) => s + countLeaves(c), 0);
    }

    function maxDepth(n, d = 0) {
      if (!n.children || !n.children.length) return d;
      return Math.max(...n.children.map((c) => maxDepth(c, d + 1)));
    }

    const totalLeaves = countLeaves(root);
    const depthMax = Math.max(1, maxDepth(root));

    // Tömörebb vízszintes lépték → nagyobb, olvashatóbb alapnagyítás
    const padTop = 58;
    const padBottom = 78;
    const padLeft = 128;
    const stepY = 86;
    const depthStepX = 118;
    const extinctOffset = 58;
    const tipX = padLeft + Math.max(520, depthMax * depthStepX + extinctOffset);
    const cardW = 372;
    const hasParaBrackets = state.showParaphyly && getActiveParaphylyGroups(treeObj).length > 0;
    // A zárójel-címkék tényleges szélességét a renderelés után mérjük, és ahhoz igazítjuk a vásznat
    const padRight = hasParaBrackets ? 60 : 40;

    function assign(n, parent, depth) {
      const hasChildren = n.children && n.children.length > 0;
      let x, y;
      if (!hasChildren) {
        y = padTop + leafIndex * stepY;
        leafIndex += 1;
        x = n.extinct ? tipX - extinctOffset : tipX;
      } else {
        const childPos = n.children.map((c) => assign(c, n, depth + 1));
        y = (childPos[0].y + childPos[childPos.length - 1].y) / 2;
        const minChildX = Math.min(...childPos.map((p) => p.x));
        const span = tipX - padLeft;
        const idealX = padLeft + (depth / depthMax) * (span * 0.86);
        x = Math.min(idealX, minChildX - 148);
        if (depth === 0) x = padLeft;
      }
      const pos = { node: n, parent, depth, x, y, isLeaf: !hasChildren };
      nodes.set(n.id, pos);
      return pos;
    }

    assign(root, null, 0);

    // Guarantee minimum 112px horizontal segment length on every branch.
    // Felülről lefelé (pre-order) kell haladni: a `nodes` Map post-order sorrendű
    // (gyerekek a szülő előtt), így ott a később eltolt szülő a gyerekei mögé kerülhetne.
    (function enforceMinSegment(n) {
      const pos = nodes.get(n.id);
      if (pos.parent) {
        const pPos = nodes.get(pos.parent.id);
        if (pos.x - pPos.x < 112) pos.x = pPos.x + 112;
      }
      if (n.children) n.children.forEach(enforceMinSegment);
    })(root);

    const maxNodeX = Math.max(...Array.from(nodes.values()).map((p) => (p.isLeaf ? p.x + cardW : p.x + 40)));
    const width = Math.max(tipX + cardW, maxNodeX) + padRight;
    const height = padTop + Math.max(totalLeaves - 1, 1) * stepY + padBottom;
    return { nodes, width, height, tipX, cardW };
  }

  function svgEl(tag, attrs = {}, text = null) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (v !== undefined && v !== null) el.setAttribute(k, String(v));
    });
    if (text !== null) el.textContent = text;
    return el;
  }

  function updateViewBox() {
    const { x, y, w, h } = state.viewBox;
    els.svg.setAttribute("viewBox", `${x} ${y} ${w} ${h}`);
    if (els.svgWrap) {
      const b = state.baseBox;
      const tol = 6;
      els.svgWrap.querySelectorAll("[data-pan], [data-pan-y]").forEach((btn) => {
        const dx = Number(btn.getAttribute("data-pan") || 0);
        const dy = Number(btn.getAttribute("data-pan-y") || 0);
        const show =
          (dx < 0 && x > b.x + tol) ||
          (dx > 0 && x + w < b.x + b.w - tol) ||
          (dy < 0 && y > b.y + tol) ||
          (dy > 0 && y + h < b.y + b.h - tol);
        btn.classList.toggle("hidden", !show);
      });
    }
    if (els.zoomFitBtn) {
      const full = isViewFull();
      els.zoomFitBtn.textContent = full ? "Olvasható méret" : "Teljes fa";
      els.zoomFitBtn.title = full ? "Vissza az olvasható nagyításhoz" : "Az egész fa egyben (kisebb betűkkel)";
    }
  }

  // Olvasható alapnézet: szélességre illeszt, de nem kicsinyít egy minimális lépték alá
  // (a fa többi része húzással / nagyítással érhető el; „Teljes fa” = teljes áttekintés).
  function sizeWrapForLayout() {
    const W = els.svgWrap.clientWidth || 800;
    const b = state.baseBox;
    const minScale = W < 760 ? 0.62 : 0.7;
    const s = Math.min(1.05, Math.max(W / b.w, minScale));
    const maxH = Math.max(380, Math.min(window.innerHeight * 0.74, 760));
    const H = Math.round(Math.max(340, Math.min(b.h * s, maxH)));
    els.svgWrap.style.height = `${H}px`;
    state.readableScale = s;
  }

  function fitReadable(focusId = state.selectedNodeId) {
    const W = els.svgWrap.clientWidth || 800;
    const H = els.svgWrap.clientHeight || 560;
    const s = state.readableScale || 1;
    const b = state.baseBox;
    const w = W / s;
    const h = H / s;
    state.viewBox = {
      x: w >= b.w ? (b.w - w) / 2 : 0,
      y: h >= b.h ? (b.h - h) / 2 : 0,
      w,
      h
    };
    const layout = state.layoutCache;
    const rootPos = layout && Array.from(layout.nodes.values()).find((p) => !p.parent);
    if (w < b.w && layout && rootPos && (!focusId || focusId === rootPos.node.id)) {
      // Gyökér-nézet: a gyökér és a levélkártyák (nevek) is látsszanak, amennyire csak lehet
      const cardsRight = Math.max(...Array.from(layout.nodes.values()).filter((p) => p.isLeaf).map((p) => p.x + 10 + layout.cardW));
      state.viewBox.x = Math.max(0, Math.min(rootPos.x - 40, cardsRight + 14 - w));
    } else if (focusId) {
      centerOnNode(focusId, { onlyIfHidden: false, apply: false });
    }
    updateViewBox();
  }

  // Teljes áttekintés: az egész fa egyszerre látszik (kisebb betűkkel)
  function fitCladogram() {
    state.viewBox = { ...state.baseBox };
    updateViewBox();
  }

  function isViewFull() {
    const v = state.viewBox;
    const b = state.baseBox;
    return v.w >= b.w * 0.98 && v.h >= b.h * 0.98;
  }

  // A kiválasztott csomópontot a látható tartományba hozza (a nagyítás megtartásával)
  function centerOnNode(nodeId, opts = {}) {
    const layout = state.layoutCache;
    if (!layout || !nodeId) return;
    const pos = layout.nodes.get(nodeId);
    if (!pos) return;
    const v = state.viewBox;
    const b = state.baseBox;
    // A levélkártya jobbra nyúlik; a belső címke balra – ehhez igazítjuk a fókuszpontot
    const focusX = pos.isLeaf ? pos.x + layout.cardW * 0.45 : pos.x - 40;
    const focusY = pos.y;
    const marginX = v.w * 0.12;
    const marginY = v.h * 0.15;
    const visible =
      focusX - (pos.isLeaf ? layout.cardW * 0.45 : 90) >= v.x + marginX * 0.3 &&
      focusX + (pos.isLeaf ? layout.cardW * 0.55 : 40) <= v.x + v.w - marginX * 0.3 &&
      focusY >= v.y + marginY &&
      focusY <= v.y + v.h - marginY;
    if (opts.onlyIfHidden && visible) return;
    if (v.w < b.w) {
      v.x = Math.max(Math.min(focusX - v.w * 0.45, b.w - v.w), 0);
    }
    if (v.h < b.h) {
      v.y = Math.max(Math.min(focusY - v.h * 0.5, b.h - v.h), 0);
    }
    if (opts.apply !== false) updateViewBox();
  }

  // Kattintható <div> billentyűzetes aktiválása (Enter / Szóköz)
  function bindKeyActivate(el) {
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "0");
    if (!el.hasAttribute("role")) el.setAttribute("role", "button");
    el.addEventListener("keydown", (ev) => {
      if (ev.target !== el) return;
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        el.click();
      }
    });
  }

  // SVG-elem billentyűzettel is elérhető gombbá tétele (+ teljes szöveg <title>-ben)
  function makeActivatable(g, label, titleText) {
    g.setAttribute("tabindex", "0");
    g.setAttribute("role", "button");
    g.setAttribute("aria-label", label);
    if (titleText) g.appendChild(svgEl("title", {}, titleText));
    g.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        ev.stopPropagation();
        g.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      }
    });
  }

  function createInfoBadge(termId, cx, cy) {
    const g = svgEl("g", { class: "node-info-btn", "data-info-term": termId });
    g.appendChild(svgEl("circle", { class: "node-info-circle", cx, cy, r: 9.5 }));
    g.appendChild(svgEl("text", { class: "node-info-txt", x: cx, y: cy + 3.5, "text-anchor": "middle" }, "i"));
    const term = GLOSSARY_TERM_MAP.get(resolveTermId(termId));
    makeActivatable(g, `Fogalom: ${term ? term.term : termId}`, term ? `Fogalom: ${term.term}` : "Fogalom");
    g.addEventListener("click", (ev) => {
      ev.stopPropagation();
      hideTooltip();
      triggerGlossaryTerm(termId, g);
    });
    g.addEventListener(
      "touchstart",
      (ev) => {
        ev.stopPropagation();
      },
      { passive: true }
    );
    return g;
  }

  function renderCladogram(autoFit = false) {
    const treeObj = getTreeObj();
    const root = getRootNode(treeObj);

    if (!state.selectedNodeId || !findNodeEntry(root, state.selectedNodeId)) {
      state.selectedNodeId = root.id;
    }

    els.treeTitle.textContent = treeObj.title;
    els.treeDesc.textContent = `${treeObj.subtitle}  •  Forrás: ${treeObj.pdfRef}`;
    if (els.diagramGuideBtn) {
      els.diagramGuideBtn.setAttribute("data-guide-tree", treeObj.id);
    }

    if (treeObj.variants && treeObj.variants.length) {
      els.variantWrap.classList.remove("hidden");
      els.variantWrap.innerHTML = `<span class="variant-label" title="Ugyanazon csoportok rokonsága különböző vizsgálatok szerint – váltsd, és figyeld, hol változik a fa és a parafiletikus zárójel">Hipotézis:</span>`;
      els.variantWrap.setAttribute("role", "group");
      els.variantWrap.setAttribute("aria-label", "Rokonsági hipotézis választása");
      const activeVar = getActiveVariantId(treeObj);
      treeObj.variants.forEach((v) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "variant-btn" + (v.id === activeVar ? " active" : "");
        b.setAttribute("aria-pressed", v.id === activeVar ? "true" : "false");
        b.textContent = v.label;
        b.addEventListener("click", () => {
          state.variantByTree[treeObj.id] = v.id;
          state.selectedNodeId = null;
          state.recallRevealed = false;
          state.revealedNames.clear();
          state.revealedInnos.clear();
          state.storyActive = false;
          renderAll(true);
          saveState();
        });
        els.variantWrap.appendChild(b);
      });
    } else {
      els.variantWrap.classList.add("hidden");
      els.variantWrap.innerHTML = "";
    }

    const layout = computeLayout(root, treeObj);
    state.layoutCache = layout;
    state.baseBox = { x: 0, y: 0, w: layout.width, h: layout.height };
    if (els.treeViewBtn) {
      els.treeViewBtn.textContent = state.treeView === "list" ? "🌳 Ábra nézet" : "☰ Lista nézet";
      els.treeViewBtn.setAttribute("aria-pressed", state.treeView === "list" ? "true" : "false");
    }
    if (els.svgWrap) els.svgWrap.classList.toggle("hidden", state.treeView === "list");
    if (els.cladogramSection) els.cladogramSection.classList.toggle("is-list-view", state.treeView === "list");
    if (els.zoomGroup) els.zoomGroup.classList.toggle("hidden", state.treeView === "list");
    renderTreeOutline();
    const focusedNodeId =
      document.activeElement && document.activeElement.closest && document.activeElement.closest("#cladogram-svg")
        ? document.activeElement.getAttribute("data-node-id")
        : null;

    const selEntry = findNodeEntry(root, state.selectedNodeId) || { node: root, parent: null };
    const isRootSelected = state.selectedNodeId === root.id;
    const ancestorSet = getAncestorIds(root, state.selectedNodeId);
    const selPos = layout.nodes.get(state.selectedNodeId);
    const descSet = selPos ? getDescendantIds(selPos.node) : new Set();

    const directSisters =
      !isRootSelected && selEntry.parent && selEntry.parent.children
        ? selEntry.parent.children.filter((c) => c.id !== state.selectedNodeId)
        : [];
    const sisterIds = new Set(directSisters.map((s) => s.id));

    els.svg.innerHTML = "";
    const paraLayer = svgEl("g");
    const edgeLayer = svgEl("g");
    const badgeLayer = svgEl("g");
    const nodeLayer = svgEl("g");

    function buildInnoPill(node, pillX, pillY, isDim, isMasked) {
      const rawText = getTickText(node);
      if (!rawText) return null;
      const displayText = isMasked ? "??? (koppints)" : rawText;
      const pillW = Math.max(74, displayText.length * 6.8 + 18);

      const g = svgEl("g", {
        class: ["inno-badge", isDim ? "dimmed" : "", isMasked ? "masked" : ""].filter(Boolean).join(" ")
      });
      const bgRect = svgEl("rect", {
        class: "inno-pill-bg",
        x: pillX - pillW / 2,
        y: pillY - 9.5,
        width: pillW,
        height: 19,
        rx: 9.5
      });
      g.appendChild(bgRect);
      const txtEl = svgEl(
        "text",
        {
          class: "inno-pill-text",
          x: pillX,
          y: pillY + 3.8,
          "text-anchor": "middle"
        },
        displayText
      );
      g.appendChild(txtEl);
      g.__bgRect = bgRect;
      g.__txtEl = txtEl;
      g.__cx = pillX;
      g.setAttribute("data-node-id", node.id);
      g.setAttribute("data-kind", "inno");
      makeActivatable(
        g,
        isMasked ? "Rejtett újítás – felfedés" : `Újítás: ${rawText}`,
        isMasked ? null : `Újítás: ${(node.innovations || [rawText]).join(" · ")}`
      );

      g.addEventListener("mouseenter", (ev) => {
        if (state.isTouch || isMasked) return;
        const all = node.innovations || [rawText];
        showTooltip(
          ev,
          `<strong>Újítások itt: ${escapeHtml(node.name)}</strong><div style="margin-top:4px">${all
            .map((i) => `• ${escapeHtml(i)}`)
            .join("<br>")}</div>`
        );
      });
      g.addEventListener("mouseleave", hideTooltip);
      g.addEventListener("click", (ev) => {
        ev.stopPropagation();
        hideTooltip();
        if (isMasked) {
          state.revealedInnos.add(node.id);
        }
        selectNode(node.id, { fromTreeTap: true });
      });
      return g;
    }

    function isInnoMasked(node) {
      return state.mode === "quiz" && state.maskInnovations && !state.revealedInnos.has(node.id);
    }

    function isNameMasked(node) {
      return state.mode === "quiz" && state.maskNames && !state.revealedNames.has(node.id);
    }

    // Root incoming stem + root innovation pill
    const rootPos = layout.nodes.get(root.id);
    if (rootPos) {
      const rootStemStart = Math.max(16, rootPos.x - 145);
      const rootPath = svgEl("path", {
        d: `M ${rootStemStart} ${rootPos.y} L ${rootPos.x} ${rootPos.y}`,
        class: "branch-path" + (!isRootSelected ? " active-path" : "")
      });
      rootPath.style.stroke = nodeColor(root);
      edgeLayer.appendChild(rootPath);

      if (state.showTicks && getTickText(root)) {
        const pill = buildInnoPill(root, (rootStemStart + rootPos.x) / 2, rootPos.y - 16, false, isInnoMasked(root));
        if (pill) badgeLayer.appendChild(pill);
      }
    }

    // Branches + innovation pills (no segLen >= 68 skip!)
    layout.nodes.forEach((pos) => {
      if (!pos.parent) return;
      const pPos = layout.nodes.get(pos.parent.id);
      const isActiveEdge =
        (ancestorSet.has(pos.node.id) && ancestorSet.has(pPos.node.id)) ||
        (descSet.has(pos.node.id) && descSet.has(pPos.node.id));
      const isSisterEdge = selEntry.parent && pPos.node.id === selEntry.parent.id && sisterIds.has(pos.node.id);
      const isDim = !isRootSelected && !isActiveEdge && !isSisterEdge;

      const d = `M ${pPos.x} ${pPos.y} L ${pPos.x} ${pos.y} L ${pos.x} ${pos.y}`;
      const cls = [
        "branch-path",
        pos.node.extinct ? "extinct" : "",
        isActiveEdge ? "active-path" : "",
        isSisterEdge ? "sister-path" : "",
        isDim ? "dimmed" : ""
      ]
        .filter(Boolean)
        .join(" ");

      const path = svgEl("path", { d, class: cls });
      if (!isSisterEdge) {
        path.style.stroke = nodeColor(pos.node);
        if (!isActiveEdge && !isDim) path.style.strokeOpacity = "0.75";
      }
      edgeLayer.appendChild(path);

      if (state.showTicks && getTickText(pos.node)) {
        const segLen = pos.x - pPos.x;
        const pillX = pPos.x + segLen * 0.5;
        const pillY = pos.y - 17;
        const pill = buildInnoPill(pos.node, pillX, pillY, isDim, isInnoMasked(pos.node));
        if (pill) badgeLayer.appendChild(pill);
      }
    });

    // Paraphyly visual brackets on the right margin (no text overlap!)
    if (state.showParaphyly) {
      const paraGroups = getActiveParaphylyGroups(treeObj);
      paraGroups.forEach((pg) => {
        const yVals = [];
        const matchedIds = [];
        pg.nodeIds.forEach((nid) => {
          const entry = findNodeEntry(root, nid);
          if (!entry) return;
          matchedIds.push(nid);
          getLeafDescendants(entry.node).forEach((leaf) => {
            const lp = layout.nodes.get(leaf.id);
            if (lp) yVals.push(lp.y);
          });
        });
        if (!yVals.length) return;

        const minY = Math.min(...yVals) - 24;
        const maxY = Math.max(...yVals) + 24;
        const midY = (minY + maxY) / 2;
        const bx = layout.tipX + layout.cardW + 16;

        const isGroupFocused =
          isRootSelected ||
          matchedIds.some((id) => ancestorSet.has(id) || descSet.has(id) || sisterIds.has(id));

        const g = svgEl("g", { class: "para-bracket-group" + (!isGroupFocused ? " dimmed" : "") });
        g.appendChild(
          svgEl("path", {
            class: "para-bracket-line",
            d: `M ${bx - 8} ${minY} L ${bx} ${minY} L ${bx} ${maxY} L ${bx - 8} ${maxY} M ${bx} ${midY} L ${bx + 12} ${midY}`
          })
        );

        const labelStr = `⚠ ${pg.label}`;
        const pillW = Math.max(120, labelStr.length * 6.4 + 16);
        const bg = svgEl("rect", {
          class: "para-bracket-bg",
          x: bx + 12,
          y: midY - 12,
          width: pillW,
          height: 24,
          rx: 6
        });
        const txt = svgEl(
          "text",
          {
            class: "para-bracket-txt",
            x: bx + 20,
            y: midY + 4
          },
          labelStr
        );
        g.appendChild(bg);
        g.appendChild(txt);
        g.__bg = bg;
        g.__txt = txt;
        paraLayer.appendChild(g);
      });
    }

    // Nodes: Leaf cards & Internal pills
    layout.nodes.forEach((pos) => {
      const n = pos.node;
      const isSelected = n.id === state.selectedNodeId;
      const isSister = sisterIds.has(n.id);
      const isNodeFocused = isRootSelected || ancestorSet.has(n.id) || descSet.has(n.id) || isSister;
      const isDim = !isNodeFocused;
      const col = nodeColor(n);
      // Csak a valódi parafiletikus fokozat kap ⚠ jelet / sárga csíkot; a tagokat a jobb oldali zárójel jelöli
      const isPara = state.showParaphyly && getParaphylyInfo(treeObj, n.id).isGrade;

      if (pos.isLeaf) {
        const cardX = pos.x + 10;
        const cardY = pos.y - 27;
        const cardW = layout.cardW;
        const cardH = 54;
        const nameHidden = isNameMasked(n);

        const g = svgEl("g", {
          class: [
            "leaf-card",
            isSelected ? "selected" : "",
            isSister ? "sister-node" : "",
            isDim ? "dimmed" : "",
            nameHidden ? "masked" : ""
          ]
            .filter(Boolean)
            .join(" ")
        });
        g.appendChild(
          svgEl("circle", {
            cx: pos.x,
            cy: pos.y,
            r: isSelected ? 6.2 : 4.6,
            fill: isSelected ? col : "var(--surface)",
            stroke: isSister ? "var(--sister)" : col,
            "stroke-width": 2.3
          })
        );
        g.appendChild(
          svgEl("rect", {
            class: "leaf-card-bg",
            x: cardX,
            y: cardY,
            width: cardW,
            height: cardH,
            rx: 9
          })
        );
        g.appendChild(
          svgEl("rect", {
            x: cardX,
            y: cardY,
            width: 6,
            height: cardH,
            rx: 3,
            fill: isPara ? "var(--para)" : col
          })
        );

        const { line1, line2, line2IsInno } = getLeafDisplay(n);
        const maxTitleLen = Math.floor((cardW - 26 - (n.infoTermId ? 24 : 0)) / 7.5);
        const shortTitle = nameHidden
          ? "??? (koppints)"
          : line1.length > maxTitleLen
          ? line1.slice(0, maxTitleLen - 2) + "…"
          : line1;
        g.appendChild(svgEl("text", { class: "leaf-title", x: cardX + 14, y: cardY + 21 }, shortTitle));

        // Time badge on Line 2 right side (if timeLabel exists)
        let maxSubLen = 56;
        if (n.timeLabel && !nameHidden) {
          const shortTime = n.timeLabel.length > 18 ? n.timeLabel.slice(0, 17) + "…" : n.timeLabel;
          const timeW = shortTime.length * 6.0 + 12;
          const timeX = cardX + cardW - timeW - (n.infoTermId ? 30 : 10);
          g.appendChild(
            svgEl("rect", {
              class: "leaf-time-bg",
              x: timeX,
              y: cardY + 29,
              width: timeW,
              height: 17,
              rx: 5
            })
          );
          g.appendChild(
            svgEl(
              "text",
              { class: "leaf-time-txt", x: timeX + timeW / 2, y: cardY + 41, "text-anchor": "middle" },
              shortTime
            )
          );
          maxSubLen = Math.max(24, Math.floor((timeX - (cardX + 18)) / 6.1));
        }

        const innoHiddenHere = line2IsInno && isInnoMasked(n);
        const shortSub = nameHidden
          ? "Rejtett kládnév · koppints a felfedéshez"
          : innoHiddenHere
          ? "Újítás rejtve · idézd fel!"
          : line2.length > maxSubLen
          ? line2.slice(0, maxSubLen - 2) + "…"
          : line2;
        g.appendChild(svgEl("text", { class: "leaf-sub", x: cardX + 14, y: cardY + 41 }, shortSub));

        // Lefúrás: az áttekintő / határ-levél részletes kladogramja
        const detailTreeId = DETAIL_LINKS[n.id];
        if (detailTreeId && detailTreeId !== treeObj.id && !nameHidden) {
          const chipLabel = `Részletes fa: ${getTreeLabel(detailTreeId).split(" ")[0]} →`;
          const chipW = chipLabel.length * 6.1 + 14;
          const chipX = cardX + cardW - chipW - (isSister ? 70 : 10);
          const chip = svgEl("g", { class: "detail-chip", "data-detail-tree": detailTreeId });
          chip.appendChild(svgEl("rect", { class: "detail-chip-bg", x: chipX, y: cardY - 10, width: chipW, height: 17, rx: 8.5 }));
          chip.appendChild(
            svgEl("text", { class: "detail-chip-txt", x: chipX + chipW / 2, y: cardY + 2.2, "text-anchor": "middle" }, chipLabel)
          );
          makeActivatable(chip, `Részletes kladogram megnyitása: ${getTreeLabel(detailTreeId)}`, `Megnyitás: ${getTreeLabel(detailTreeId)}`);
          chip.addEventListener("click", (ev) => {
            ev.stopPropagation();
            hideTooltip();
            openTree(detailTreeId);
          });
          g.appendChild(chip);
        }

        if (n.infoTermId && !nameHidden) {
          g.appendChild(createInfoBadge(n.infoTermId, cardX + cardW - 16, cardY + 17));
        }

        if (isSister && !nameHidden) {
          g.appendChild(svgEl("rect", { class: "sister-tag-bg", x: cardX + cardW - 62, y: cardY - 10, width: 52, height: 16, rx: 8 }));
          g.appendChild(
            svgEl("text", { class: "sister-tag-txt", x: cardX + cardW - 36, y: cardY + 1.2, "text-anchor": "middle" }, "Testvér")
          );
        }

        g.addEventListener("mouseenter", (ev) => {
          if (state.isTouch || nameHidden) return;
          showTooltip(
            ev,
            `<strong>${escapeHtml(n.name)}</strong>${n.hun ? `<div style="color:var(--ink-muted)">${escapeHtml(n.hun)}</div>` : ""}${
              n.genera && n.genera.length
                ? `<div style="margin-top:4px"><i>Génuszok:</i> ${escapeHtml(n.genera.slice(0, 5).join(", "))}</div>`
                : ""
            }`
          );
        });
        g.addEventListener("mouseleave", hideTooltip);
        g.addEventListener("click", (ev) => {
          ev.stopPropagation();
          hideTooltip();
          if (nameHidden) {
            state.revealedNames.add(n.id);
          }
          selectNode(n.id, { fromTreeTap: true });
        });
        g.setAttribute("data-node-id", n.id);
        g.setAttribute("data-kind", "node");
        makeActivatable(
          g,
          nameHidden ? "Rejtett klád – felfedés" : `${line1}${isSelected ? " (kiválasztva)" : ""}`,
          nameHidden ? null : [line1, n.hun, innoHiddenHere ? "" : line2 !== n.hun ? line2 : "", n.timeLabel].filter(Boolean).join(" · ")
        );
        nodeLayer.appendChild(g);
      } else {
        const nameHidden = isNameMasked(n);
        const shortName = n.name.replace(/\s*\(.*?\)\s*/g, " ").replace(/\s+/g, " ").trim();
        const label = nameHidden
          ? "??? (koppints)"
          : (shortName.length > 24 ? shortName.slice(0, 22) + "…" : shortName) + (isPara ? " ⚠" : "");
        const extraInfoW = n.infoTermId && !nameHidden ? 22 : 0;
        const pillW = Math.max(66, label.length * 7.0 + 18) + extraInfoW;

        let pillX = pos.x - pillW - 8;
        let pillY = pos.y + 16;
        if (pos.depth === 0) {
          pillX = pos.x - 4;
          pillY = pos.y - 25;
        }

        const g = svgEl("g", {
          class: [
            "internal-pill",
            isSelected ? "selected" : "",
            isSister ? "sister-node" : "",
            isDim ? "dimmed" : "",
            nameHidden ? "masked" : ""
          ]
            .filter(Boolean)
            .join(" ")
        });
        g.appendChild(
          svgEl("circle", {
            cx: pos.x,
            cy: pos.y,
            r: isSelected ? 6.5 : 4.8,
            fill: isSelected ? col : "var(--surface)",
            stroke: isSister ? "var(--sister)" : col,
            "stroke-width": 2.4
          })
        );
        const bgRect = svgEl("rect", {
          class: "internal-pill-bg",
          x: pillX,
          y: pillY - 11,
          width: pillW,
          height: 22,
          rx: 6.5
        });
        g.appendChild(bgRect);
        const txtEl = svgEl(
          "text",
          {
            class: "internal-pill-text",
            x: pillX + (pillW - extraInfoW) / 2,
            y: pillY + 4,
            "text-anchor": "middle"
          },
          label
        );
        g.appendChild(txtEl);

        if (n.infoTermId && !nameHidden) {
          const infoBtn = createInfoBadge(n.infoTermId, pillX + pillW - 13, pillY);
          g.appendChild(infoBtn);
          g.__infoBtn = infoBtn;
        }

        if (isSister && !nameHidden) {
          const stagBg = svgEl("rect", { class: "sister-tag-bg", x: pillX, y: pillY - 27, width: 50, height: 15, rx: 7.5 });
          const stagTxt = svgEl(
            "text",
            { class: "sister-tag-txt", x: pillX + 25, y: pillY - 16.5, "text-anchor": "middle" },
            "Testvér"
          );
          g.appendChild(stagBg);
          g.appendChild(stagTxt);
          g.__stagBg = stagBg;
          g.__stagTxt = stagTxt;
        }

        g.__bgRect = bgRect;
        g.__txtEl = txtEl;
        g.__pos = pos;
        g.__pillY = pillY;
        g.__extraInfoW = extraInfoW;

        const innoMaskedHere = isInnoMasked(n);
        g.addEventListener("mouseenter", (ev) => {
          if (state.isTouch || nameHidden) return;
          showTooltip(
            ev,
            `<strong>${escapeHtml(n.name)}</strong>${n.hun ? `<div>${escapeHtml(n.hun)}</div>` : ""}${
              n.innovations && n.innovations.length && !innoMaskedHere
                ? `<div style="margin-top:4px;color:var(--inno)">+ ${escapeHtml(n.innovations[0])}</div>`
                : ""
            }`
          );
        });
        g.addEventListener("mouseleave", hideTooltip);
        g.addEventListener("click", (ev) => {
          ev.stopPropagation();
          hideTooltip();
          if (nameHidden) {
            state.revealedNames.add(n.id);
          }
          selectNode(n.id, { fromTreeTap: true });
        });
        g.setAttribute("data-node-id", n.id);
        g.setAttribute("data-kind", "node");
        makeActivatable(
          g,
          nameHidden ? "Rejtett klád – felfedés" : `${n.name}${isSelected ? " (kiválasztva)" : ""}`,
          nameHidden ? null : [n.name, n.hun].filter(Boolean).join(" · ")
        );
        nodeLayer.appendChild(g);
      }
    });

    els.svg.appendChild(paraLayer);
    els.svg.appendChild(edgeLayer);
    els.svg.appendChild(badgeLayer);
    els.svg.appendChild(nodeLayer);

    // Exact SVG pill sizing after insertion
    badgeLayer.querySelectorAll(".inno-badge").forEach((g) => {
      if (g.__txtEl && g.__bgRect && typeof g.__txtEl.getComputedTextLength === "function") {
        const w = g.__txtEl.getComputedTextLength() + 18;
        g.__bgRect.setAttribute("width", String(w));
        g.__bgRect.setAttribute("x", String(g.__cx - w / 2));
      }
    });
    let maxRightEdge = 0;
    paraLayer.querySelectorAll(".para-bracket-group").forEach((g) => {
      if (g.__txt && g.__bg && typeof g.__txt.getComputedTextLength === "function") {
        const w = g.__txt.getComputedTextLength() + 16;
        g.__bg.setAttribute("width", String(w));
        maxRightEdge = Math.max(maxRightEdge, Number(g.__bg.getAttribute("x")) + w);
      } else if (g.__bg) {
        maxRightEdge = Math.max(maxRightEdge, Number(g.__bg.getAttribute("x")) + Number(g.__bg.getAttribute("width")));
      }
    });
    // A zárójel-címkék ne lógjanak le a vászonról
    if (maxRightEdge + 24 > state.baseBox.w) {
      state.baseBox.w = Math.ceil(maxRightEdge + 24);
    }
    nodeLayer.querySelectorAll(".internal-pill").forEach((g) => {
      if (g.__txtEl && g.__bgRect && typeof g.__txtEl.getComputedTextLength === "function") {
        const extra = g.__extraInfoW || 0;
        const w = g.__txtEl.getComputedTextLength() + 16 + extra;
        const pos = g.__pos;
        const isRoot = pos.depth === 0;
        const x = isRoot ? pos.x - 4 : pos.x - w - 8;
        g.__bgRect.setAttribute("width", String(w));
        g.__bgRect.setAttribute("x", String(x));
        g.__txtEl.setAttribute("x", String(x + (w - extra) / 2));
        if (g.__infoBtn) {
          const c = g.__infoBtn.querySelector("circle");
          const t = g.__infoBtn.querySelector("text");
          const cx = x + w - 13;
          if (c) c.setAttribute("cx", String(cx));
          if (t) t.setAttribute("x", String(cx));
        }
        if (g.__stagBg && g.__stagTxt) {
          g.__stagBg.setAttribute("x", String(x));
          g.__stagTxt.setAttribute("x", String(x + 25));
        }
      }
    });

    if (state.treeView === "tree") {
      if (autoFit) {
        sizeWrapForLayout();
        fitReadable(state.selectedNodeId);
      } else {
        updateViewBox();
      }
    }

    if (focusedNodeId) {
      const again = els.svg.querySelector(`[data-node-id="${CSS.escape(focusedNodeId)}"][data-kind="node"]`);
      if (again) again.focus({ preventScroll: true });
    }

    updateRecallBanner();
  }

  // ================= LISTA (VÁZLAT) NÉZET – mobilon alapértelmezett, a fa adataiból =================
  function renderTreeOutline() {
    if (!els.treeOutline) return;
    if (state.treeView !== "list") {
      els.treeOutline.classList.add("hidden");
      els.treeOutline.innerHTML = "";
      return;
    }
    const treeObj = getTreeObj();
    const root = getRootNode(treeObj);
    const quizOn = state.mode === "quiz";

    function item(n) {
      const nameHidden = quizOn && state.maskNames && !state.revealedNames.has(n.id);
      const innoHidden = quizOn && state.maskInnovations && !state.revealedInnos.has(n.id);
      const tick = getTickText(n);
      const info = getParaphylyInfo(treeObj, n.id);
      const detailTreeId = DETAIL_LINKS[n.id];
      const isSel = n.id === state.selectedNodeId;
      const kids = n.children && n.children.length ? `<ul>${n.children.map(item).join("")}</ul>` : "";
      return `
        <li>
          <div class="outline-row ${isSel ? "selected" : ""}">
            <button type="button" class="outline-node ${nameHidden ? "masked" : ""}" data-outline-node="${escapeHtml(n.id)}" ${isSel ? 'aria-current="true"' : ""}>
              <span class="outline-dot" style="background:${nodeColor(n)}"></span>
              <span class="outline-name">${nameHidden ? "??? (koppints)" : `${n.extinct && !n.name.startsWith("†") ? "† " : ""}${escapeHtml(n.name)}`}</span>
              ${!nameHidden && n.hun ? `<span class="outline-hun">${escapeHtml(n.hun)}</span>` : ""}
              ${!nameHidden && n.timeLabel ? `<span class="outline-time">⏱ ${escapeHtml(n.timeLabel)}</span>` : ""}
              ${!nameHidden && info.isGrade && state.showParaphyly ? `<span class="outline-para">⚠ fokozat</span>` : ""}
            </button>
            ${
              tick && state.showTicks
                ? `<span class="outline-inno ${innoHidden ? "masked" : ""}">${innoHidden ? "+ ??? (újítás rejtve)" : `+ ${escapeHtml(tick)}`}</span>`
                : ""
            }
            ${
              detailTreeId && detailTreeId !== treeObj.id && !nameHidden
                ? `<button type="button" class="outline-detail" data-outline-tree="${escapeHtml(detailTreeId)}">Részletes fa: ${escapeHtml(getTreeLabel(detailTreeId))} →</button>`
                : ""
            }
          </div>
          ${kids}
        </li>`;
    }

    els.treeOutline.innerHTML = `
      <p class="outline-hint">Lista nézet: a kladogram behúzásos vázlata (balról jobbra = ősi → leszármazott). Koppints egy csoportra a részletekért.</p>
      <ul class="outline-tree">${item(root)}</ul>`;
    els.treeOutline.classList.remove("hidden");

    els.treeOutline.querySelectorAll("[data-outline-node]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-outline-node");
        if (state.mode === "quiz") {
          if (state.maskNames) state.revealedNames.add(id);
        }
        selectNode(id, { fromTreeTap: true });
      });
    });
    els.treeOutline.querySelectorAll(".outline-inno.masked").forEach((el) => {
      el.setAttribute("role", "button");
      el.setAttribute("tabindex", "0");
      const reveal = () => {
        const btn = el.parentElement.querySelector("[data-outline-node]");
        const id = btn && btn.getAttribute("data-outline-node");
        if (!id) return;
        state.revealedInnos.add(id);
        selectNode(id);
      };
      el.addEventListener("click", reveal);
      el.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          reveal();
        }
      });
    });
    els.treeOutline.querySelectorAll("[data-outline-tree]").forEach((btn) => {
      btn.addEventListener("click", () => openTree(btn.getAttribute("data-outline-tree")));
    });
  }

  // Másik kladogram megnyitása (gyökér kiválasztva)
  function openTree(treeId) {
    if (!treeId) return;
    if (state.selectedNodeId) pushNodeHistory(state.treeId, state.selectedNodeId);
    state.treeId = treeId;
    state.selectedNodeId = null;
    state.recallRevealed = false;
    state.revealedNames.clear();
    state.revealedInnos.clear();
    state.storyActive = false;
    renderAll(true);
    saveState();
    if (els.cladogramSection) els.cladogramSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function updateRecallBanner() {
    if (!els.recallBanner) return;
    if (els.recallMaskNames) {
      els.recallMaskNames.classList.toggle("active", state.maskNames);
      els.recallMaskNames.setAttribute("aria-pressed", state.maskNames ? "true" : "false");
    }
    if (els.recallMaskInnos) {
      els.recallMaskInnos.classList.toggle("active", state.maskInnovations);
      els.recallMaskInnos.setAttribute("aria-pressed", state.maskInnovations ? "true" : "false");
    }
    if (!els.recallProgress) return;

    const flat = flattenTree(getRootNode()).map((e) => e.node);
    const innoNodes = state.maskInnovations ? flat.filter((n) => !!getTickText(n)) : [];
    const nameNodes = state.maskNames ? flat : [];
    const total = innoNodes.length + nameNodes.length;
    const revealed =
      innoNodes.filter((n) => state.revealedInnos.has(n.id)).length +
      nameNodes.filter((n) => state.revealedNames.has(n.id)).length;
    els.recallProgress.textContent = `Felfedve: ${revealed} / ${total}`;
  }

  function showTooltip(ev, html) {
    if (state.isTouch) return;
    const rect = els.svgWrap.getBoundingClientRect();
    els.tooltip.innerHTML = html;
    els.tooltip.classList.remove("hidden");
    const left = Math.min(rect.width - 320, Math.max(10, ev.clientX - rect.left + 14));
    const top = Math.min(rect.height - 100, Math.max(10, ev.clientY - rect.top + 14));
    els.tooltip.style.left = `${left}px`;
    els.tooltip.style.top = `${top}px`;
  }

  function hideTooltip() {
    els.tooltip.classList.add("hidden");
  }

  const TAB_RETURN_LABELS = {
    timeline: "↩ Vissza az Idősíkhoz",
    relations: "↩ Vissza a Fejlődési sorokhoz",
    tables: "↩ Vissza a Táblázatokhoz",
    quiz: "↩ Vissza a Kvízhez"
  };

  function pushNodeHistory(treeId, nodeId) {
    if (!treeId || !nodeId) return;
    const top = state.nodeHistory[state.nodeHistory.length - 1];
    if (top && top.treeId === treeId && top.nodeId === nodeId) return;
    state.nodeHistory.push({ treeId, nodeId });
    if (state.nodeHistory.length > 24) state.nodeHistory.shift();
  }

  function stepBackNodeHistory() {
    const prev = state.nodeHistory.pop();
    if (!prev) return;
    if (prev.treeId !== state.treeId) {
      state.treeId = prev.treeId;
      state.selectedNodeId = prev.nodeId;
      state.storyActive = false;
      renderAll(true);
    } else {
      selectNode(prev.nodeId, { skipHistory: true });
    }
  }

  function renderReturnPill() {
    if (!els.returnPill) return;
    if (!state.jumpReturn) {
      els.returnPill.classList.add("hidden");
      return;
    }
    els.returnPill.textContent = state.jumpReturn.label || "↩ Vissza";
    els.returnPill.classList.remove("hidden");
  }

  function renderTouchNodeSheet() {
    if (!els.touchNodeSheet) return;
    const isNarrow = window.innerWidth < 980;
    if ((!state.isTouch && !isNarrow) || !state.hasUserTappedNode || state.touchSheetDismissed) {
      els.touchNodeSheet.classList.add("hidden");
      return;
    }

    const treeObj = getTreeObj();
    const root = getRootNode(treeObj);
    const entry = findNodeEntry(root, state.selectedNodeId);
    if (!entry) {
      els.touchNodeSheet.classList.add("hidden");
      return;
    }

    const n = entry.node;
    const isNameHidden = state.mode === "quiz" && state.maskNames && !state.revealedNames.has(n.id);
    const isInnoHidden = state.mode === "quiz" && state.maskInnovations && !state.revealedInnos.has(n.id);
    const isBlurred = state.mode === "quiz" && (isNameHidden || isInnoHidden) && !state.recallRevealed;

    const previewText = isBlurred
      ? "🧠 Kikérdezés mód: koppints a felfedéshez vagy a részletekre."
      : n.innovations && n.innovations.length
      ? `+ ${n.innovations.slice(0, 2).join(" · ")}`
      : n.quickTake || (n.synapomorphies && n.synapomorphies[0]) || "";

    els.touchNodeSheet.innerHTML = `
      <div class="touch-node-sheet-head">
        <div style="min-width:0;flex:1;">
          <h4 class="touch-node-sheet-title">${isNameHidden ? "??? (Rejtett klád)" : escapeHtml(n.name)}</h4>
          ${
            n.hun && !isNameHidden
              ? `<div class="touch-node-sheet-hun">${escapeHtml(n.hun)}${n.timeLabel ? ` · ⏱ ${escapeHtml(n.timeLabel)}` : ""}</div>`
              : n.timeLabel && !isNameHidden
              ? `<div class="touch-node-sheet-hun">⏱ ${escapeHtml(n.timeLabel)}</div>`
              : ""
          }
        </div>
        <button type="button" class="context-popover-close" data-touch-sheet-close aria-label="Bezárás">&times;</button>
      </div>
      ${previewText ? `<div class="touch-node-sheet-body">${escapeHtml(previewText)}</div>` : ""}
      <div class="touch-node-sheet-actions">
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${
            isBlurred
              ? `<button type="button" class="btn" data-touch-sheet-reveal>👁 Megoldás</button>`
              : ""
          }
          ${
            n.infoTermId && !isNameHidden
              ? `<button type="button" class="btn btn-guide" data-touch-sheet-info="${escapeHtml(n.infoTermId)}">(i) Fogalom</button>`
              : ""
          }
        </div>
        <button type="button" class="context-popover-chip" data-touch-sheet-scroll>Részletek ↓</button>
      </div>
    `;

    els.touchNodeSheet.classList.remove("hidden");

    const closeBtn = els.touchNodeSheet.querySelector("[data-touch-sheet-close]");
    if (closeBtn) {
      closeBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        state.touchSheetDismissed = true;
        renderTouchNodeSheet();
      });
    }
    const revealBtn = els.touchNodeSheet.querySelector("[data-touch-sheet-reveal]");
    if (revealBtn) {
      revealBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        state.recallRevealed = true;
        if (state.maskNames) state.revealedNames.add(n.id);
        if (state.maskInnovations) state.revealedInnos.add(n.id);
        renderCladogram(false);
        renderInspector();
        renderTouchNodeSheet();
      });
    }
    const infoBtn = els.touchNodeSheet.querySelector("[data-touch-sheet-info]");
    if (infoBtn) {
      infoBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        triggerGlossaryTerm(infoBtn.getAttribute("data-touch-sheet-info"), infoBtn);
      });
    }
    const scrollBtn = els.touchNodeSheet.querySelector("[data-touch-sheet-scroll]");
    if (scrollBtn) {
      scrollBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        if (els.inspectorSec) {
          els.inspectorSec.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }
  }

  function selectNode(nodeId, opts = {}) {
    if (!opts.skipHistory && state.selectedNodeId && state.selectedNodeId !== nodeId) {
      pushNodeHistory(state.treeId, state.selectedNodeId);
    }
    if (opts.fromTreeTap) {
      state.hasUserTappedNode = true;
      state.touchSheetDismissed = false;
    }
    state.selectedNodeId = nodeId;
    state.recallRevealed =
      state.mode === "quiz" &&
      (!state.maskNames || state.revealedNames.has(nodeId)) &&
      (!state.maskInnovations || state.revealedInnos.has(nodeId));
    if (state.storyActive) {
      const steps = getStorySteps();
      const idx = steps.findIndex((s) => s.id === nodeId);
      if (idx >= 0) state.storyIndex = idx;
      renderStoryBar();
    }
    renderCladogram(false);
    if (state.treeView === "tree") centerOnNode(nodeId, { onlyIfHidden: true });
    renderInspector();
    renderTimeline();
    renderTouchNodeSheet();
    saveState();
  }

  function jumpTo(treeId, nodeId, opts = {}) {
    if (state.selectedNodeId && (state.treeId !== treeId || state.selectedNodeId !== nodeId)) {
      pushNodeHistory(state.treeId, state.selectedNodeId);
    }
    if (opts.returnContext) {
      state.jumpReturn = opts.returnContext;
    } else if (opts.fromLower) {
      state.jumpReturn = {
        tab: state.activeTab,
        scrollY: window.scrollY,
        label: TAB_RETURN_LABELS[state.activeTab] || "↩ Vissza"
      };
    }
    state.treeId = treeId;
    const targetTree = DATA.TREES.find((t) => t.id === treeId);
    if (targetTree && targetTree.roots) {
      const curVar = state.variantByTree[treeId] || targetTree.defaultVariant || "default";
      const curRoot = targetTree.roots[curVar] || Object.values(targetTree.roots)[0];
      if (!findNodeEntry(curRoot, nodeId)) {
        for (const [vKey, vRoot] of Object.entries(targetTree.roots)) {
          if (findNodeEntry(vRoot, nodeId)) {
            state.variantByTree[treeId] = vKey;
            break;
          }
        }
      }
    }
    state.selectedNodeId = nodeId;
    state.recallRevealed = false;
    state.revealedNames.clear();
    state.revealedInnos.clear();
    state.storyActive = false;
    state.touchSheetDismissed = true;
    renderAll(true);
    renderReturnPill();
    saveState();
    if (els.masterDetail) {
      els.masterDetail.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function renderInspector() {
    const treeObj = getTreeObj();
    const root = getRootNode(treeObj);
    const entry = findNodeEntry(root, state.selectedNodeId) || { node: root, parent: null };
    const n = entry.node;
    const siblings = entry.parent && entry.parent.children ? entry.parent.children.filter((c) => c.id !== n.id) : [];

    const badges = [];
    if (n.timeLabel) badges.push(`<span class="badge badge-time">⏱ ${escapeHtml(n.timeLabel)}${n.era ? ` · ${escapeHtml(n.era)}` : ""}</span>`);
    if (n.extinct) badges.push(`<span class="badge badge-extinct">† Kihalt / fosszilis</span>`);
    const paraBadges = paraphylyBadgesHtml(treeObj, n.id);
    if (paraBadges) badges.push(paraBadges);

    const infoBtnHtml = n.infoTermId
      ? `<button type="button" class="btn btn-guide" data-insp-info="${escapeHtml(n.infoTermId)}">(i) Fogalomtár</button>`
      : "";
    const historyBackHtml = state.nodeHistory.length
      ? `<button type="button" id="insp-history-back" class="btn btn-guide" title="Vissza az előzőleg megnézett kládhoz (akár másik fán)">← Vissza (előző klád)</button>`
      : "";

    const detailTreeId = DETAIL_LINKS[n.id];
    const detailHtml =
      detailTreeId && detailTreeId !== treeObj.id
        ? `<button type="button" class="detail-link-card" data-insp-detail="${escapeHtml(detailTreeId)}">
             <span>Ez a csoport részletesen ki van bontva:</span>
             <strong>${escapeHtml(getTreeLabel(detailTreeId))} →</strong>
           </button>`
        : "";

    const isRootNode = !entry.parent;
    const parentHtml = entry.parent
      ? `<button type="button" class="rel-btn" data-node="${escapeHtml(entry.parent.id)}">${escapeHtml(entry.parent.name)}</button>`
      : `<span>— (ez a nézet gyökere)</span>`;

    const sisterHtml = siblings.length
      ? siblings.map((s) => `<button type="button" class="rel-btn" data-node="${escapeHtml(s.id)}">${escapeHtml(s.name)}</button>`).join(", ")
      : `<span>— (a gyökérnek ezen a nézeten nincs testvére)</span>`;

    const childHtml =
      n.children && n.children.length
        ? n.children.map((c) => `<button type="button" class="rel-btn" data-node="${escapeHtml(c.id)}">${escapeHtml(c.name)}</button>`).join(", ")
        : `<span>Végág (nincs további alágazás ebben a nézetben)</span>`;

    // Sztori-módban a sáv már felolvassa ugyanezt – ne ismételjük meg szó szerint
    const quickTakeShownInStory = state.storyActive && n.quickTake && getStoryNarration(n) === n.quickTake;
    const quickTakeHtml =
      n.quickTake && !quickTakeShownInStory ? `<div class="insp-quick-take">${formatRichText(n.quickTake)}</div>` : "";

    const innoHtml =
      n.innovations && n.innovations.length
        ? `<div class="insp-section">
             <div class="block-label">Újítások ezen a csomóponton</div>
             <div class="pill-wrap">${n.innovations.map((i) => `<span class="pill inno">+ ${formatRichText(i)}</span>`).join("")}</div>
           </div>`
        : "";

    const synaps = [...(n.synapomorphies || []), ...(n.note ? [n.note] : [])];
    const synapHtml = synaps.length
      ? `<div class="insp-section">
           <div class="block-label">Lényeg a vizsgára</div>
           <ul class="synap-list">${synaps.map((s) => `<li>${formatRichText(s)}</li>`).join("")}</ul>
         </div>`
      : "";

    const roles = n.genusRoles || {};
    const generaHtml =
      n.genera && n.genera.length
        ? `<div class="insp-section">
             <div class="block-label">Fontosabb génuszok (fajnevek nélkül · kattints a kontextushoz)</div>
             <div class="pill-wrap">${n.genera.map((g) => `<button type="button" class="pill genus" data-genus="${escapeHtml(g)}">${escapeHtml(g)}</button>`).join("")}</div>
             ${
               Object.keys(roles).length
                 ? `<div class="genus-role-list">${Object.entries(roles)
                     .map(([g, r]) => `<div class="genus-role-item"><em>${escapeHtml(g)}</em> — ${formatRichText(r)}</div>`)
                     .join("")}</div>`
                 : ""
             }
           </div>`
        : "";

    const isNameHidden = state.mode === "quiz" && state.maskNames && !state.revealedNames.has(n.id);
    const isInnoHidden = state.mode === "quiz" && state.maskInnovations && !state.revealedInnos.has(n.id);
    const isBlurred = state.mode === "quiz" && (isNameHidden || isInnoHidden) && !state.recallRevealed;
    const isAnythingRevealed = !isNameHidden && !isInnoHidden;
    const recallControls =
      state.mode === "quiz"
        ? `<div style="margin-bottom:10px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
             <span style="font-size:12px;color:var(--para);font-weight:700;">🧠 Próbáld meg felidézni a bélyegeket!</span>
             <button type="button" id="toggle-recall-reveal" class="btn">${isAnythingRevealed ? "🙈 Elrejtés" : "👁 Megoldás mutatása"}</button>
           </div>`
        : "";

    els.inspector.innerHTML = `
      <div class="sec-head">
        <div class="sec-title-block">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <div class="sec-kicker">Kiválasztott klád / csoport</div>
            ${historyBackHtml}
          </div>
          <div class="title-row">
            <h2 class="sec-title">${isNameHidden ? "??? (Rejtett klád)" : escapeHtml(n.name)}</h2>
            ${isNameHidden ? "" : infoBtnHtml}
          </div>
          ${n.hun && !isNameHidden ? `<p class="insp-title-hun">${escapeHtml(n.hun)}</p>` : ""}
          ${badges.length && !isNameHidden ? `<div class="badge-row">${badges.join("")}</div>` : ""}
        </div>
      </div>

      <div class="sec-body">
        ${isNameHidden ? "" : detailHtml}
        <div class="rel-grid ${isRootNode ? "rel-grid-root" : ""}">
          ${
            isRootNode
              ? `<div class="rel-box">
                   <div class="rel-box-label">⬆ Ős / ⑂ Testvér</div>
                   <div><span>${
                     treeObj.id === TREE_MAP_ORDER[0].id
                       ? "Ez az áttekintő fa gyökere – a többi kladogram ennek egy-egy ágát bontja ki."
                       : "Ez a nézet gyökere – őse és testvércsoportja a megelőző / áttekintő (1.) kladogramon látszik."
                   }</span></div>
                 </div>`
              : `<div class="rel-box">
                   <div class="rel-box-label">⬆ Közvetlen ős</div>
                   <div>${isNameHidden ? "<span>???</span>" : parentHtml}</div>
                 </div>
                 <div class="rel-box sister-box">
                   <div class="rel-box-label">⑂ Testvércsoport</div>
                   <div>${isNameHidden ? "<span>???</span>" : sisterHtml}</div>
                 </div>`
          }
          <div class="rel-box">
            <div class="rel-box-label">⬇ Alágai</div>
            <div>${isNameHidden ? "<span>???</span>" : childHtml}</div>
          </div>
        </div>

        ${recallControls}
        <div class="recall-answer-box ${isBlurred ? "blurred" : ""}">
          ${quickTakeHtml}
          ${innoHtml}
          ${synapHtml}
          ${generaHtml}
        </div>
      </div>
    `;

    els.inspector.querySelectorAll("[data-node]").forEach((btn) => {
      btn.addEventListener("click", () => selectNode(btn.getAttribute("data-node")));
    });
    els.inspector.querySelectorAll("[data-insp-info]").forEach((btn) => {
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        triggerGlossaryTerm(btn.getAttribute("data-insp-info"), btn);
      });
    });
    els.inspector.querySelectorAll("[data-genus]").forEach((btn) => {
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        openGenusPopover(btn.getAttribute("data-genus"), n, btn);
      });
    });
    els.inspector.querySelectorAll("[data-insp-detail]").forEach((btn) => {
      btn.addEventListener("click", () => openTree(btn.getAttribute("data-insp-detail")));
    });
    const inspBackBtn = els.inspector.querySelector("#insp-history-back");
    if (inspBackBtn) {
      inspBackBtn.addEventListener("click", stepBackNodeHistory);
    }
    const revealBtn = els.inspector.querySelector("#toggle-recall-reveal");
    if (revealBtn) {
      revealBtn.addEventListener("click", () => {
        if (isAnythingRevealed) {
          state.recallRevealed = false;
          if (state.maskNames) state.revealedNames.delete(n.id);
          if (state.maskInnovations) state.revealedInnos.delete(n.id);
        } else {
          state.recallRevealed = true;
          if (state.maskNames) state.revealedNames.add(n.id);
          if (state.maskInnovations) state.revealedInnos.add(n.id);
        }
        renderCladogram(false);
        renderInspector();
      });
    }
  }

  function renderTimeline() {
    const root = getRootNode();
    const treeNodeIds = new Set(flattenTree(root).map((e) => e.node.id));
    const selEntry = findNodeEntry(root, state.selectedNodeId);
    const selTime = selEntry && selEntry.node.timeMa ? selEntry.node.timeMa : null;

    const treeOrder = TREE_MAP_ORDER.map((t) => t.id);
    const curTreeIdx = treeOrder.indexOf(state.treeId);

    const allMilestones = DATA.TIMELINE_MILESTONES;
    const directSet = new Set();
    const precursorSet = new Set();

    // Az áttekintő (gyökér) fa a teljes idősíkot lefedi → minden mérföldkő „közvetlen”
    const isOverviewTree = !!(TREE_MAP_ORDER.find((t) => t.id === state.treeId) || {}).isRoot;
    const innosHidden = state.mode === "quiz" && state.maskInnovations;

    allMilestones.forEach((m) => {
      if (isOverviewTree || m.treeId === state.treeId || treeNodeIds.has(m.nodeId)) {
        directSet.add(m.id);
      } else {
        const mIdx = treeOrder.indexOf(m.treeId);
        if (mIdx >= 0 && mIdx < curTreeIdx) {
          precursorSet.add(m.id);
        }
      }
    });

    let list = allMilestones;
    if (state.timelineScope === "tree") {
      const combined = allMilestones.filter((m) => directSet.has(m.id) || precursorSet.has(m.id));
      if (combined.length) list = combined;
    }

    let closestId = null;
    let bestDiff = Infinity;
    list.forEach((m) => {
      if (m.treeId === state.treeId && m.nodeId === state.selectedNodeId) {
        closestId = m.id;
        bestDiff = 0;
      } else if (selTime !== null) {
        const d = Math.abs(m.timeMa - selTime);
        if (d < bestDiff) {
          bestDiff = d;
          closestId = m.id;
        }
      }
    });
    if (bestDiff > 160) closestId = null;

    // Proportional horizontal geological era bar
    const eraBarHtml = `
      <div class="era-bar-wrap">
        <div class="era-bar-caption">
          <span>${escapeHtml(CFG.ERA_SCALE_LABEL || "Földtörténeti lépték (1,6 Ga → 0 Ma)")} · Pontok = mérföldkövek sűrűsége</span>
          <span>Kattints egy korszakra az ugráshoz</span>
        </div>
        <div class="era-bar">
          ${GEOLOGICAL_ERAS.map((era) => {
            const inEra = list.filter((m) => m.timeMa <= era.maxMa && m.timeMa > era.minMa);
            const hasDirect = inEra.some((m) => directSet.has(m.id));
            const firstTarget = inEra.find((m) => directSet.has(m.id)) || inEra[0];
            return `
              <button
                type="button"
                class="era-seg ${hasDirect && state.timelineScope === "tree" ? "has-active" : ""}"
                style="flex:${era.weight} 1 0;background:${era.bg};"
                ${firstTarget ? `data-era-jump="${escapeHtml(firstTarget.id)}"` : "disabled"}
                title="${escapeHtml(era.label)} (${escapeHtml(era.span)})"
              >
                <div>
                  <div class="era-seg-name">${escapeHtml(era.label)}</div>
                  <div class="era-seg-span">${escapeHtml(era.span)}</div>
                </div>
                <div class="era-dots">
                  ${inEra
                    .map((m) => `<span class="era-dot ${state.timelineScope === "tree" && !directSet.has(m.id) ? "precursor" : ""}" title="${escapeHtml(m.title)}"></span>`)
                    .join("")}
                </div>
              </button>
            `;
          }).join("")}
        </div>
      </div>
    `;

    els.timelineBody.innerHTML = `
      ${eraBarHtml}
      <div class="tl-list">
        ${list
          .map((m) => {
            const isPrecursor = state.timelineScope === "tree" && !directSet.has(m.id);
            return `
          <div id="tl-item-${escapeHtml(m.id)}" class="tl-row ${m.id === closestId ? "active" : ""} ${isPrecursor ? "precursor" : ""}" data-tl-t="${escapeHtml(m.treeId)}" data-tl-n="${escapeHtml(m.nodeId)}" role="button" tabindex="0" aria-label="${escapeHtml(`${m.timeLabel}: ${m.title} – előnézet megnyitása`)}">
            <div>
              <div class="tl-time">${escapeHtml(m.timeLabel)}</div>
              <div class="tl-era">${escapeHtml(m.era)}${isPrecursor ? " · Előzmény" : ""}</div>
            </div>
            <div>
              <div style="font-weight:700;font-size:14px;margin-bottom:3px;">${escapeHtml(m.title)}</div>
              <div style="font-size:12.5px;color:var(--ink-muted);"><strong>Csoport:</strong> ${escapeHtml(m.group)}</div>
              <div style="font-size:12.5px;color:var(--ink-muted);margin-top:3px;">${formatRichText(m.detail)}</div>
            </div>
            <div>
              <div class="block-label">Bejövő újítások</div>
              <div class="pill-wrap ${innosHidden ? "recall-hidden" : ""}" ${innosHidden ? 'title="Felidézés mód: az újítások rejtve – kattints a felfedéshez"' : ""}>
                ${m.innovations.map((i) => `<span class="pill inno">+ ${formatRichText(i)}</span>`).join("")}
              </div>
              <div class="tl-row-cta">Előnézet &amp; ugrás a fára →</div>
            </div>
          </div>
        `;
          })
          .join("")}
      </div>
    `;

    els.timelineBody.querySelectorAll(".pill-wrap.recall-hidden").forEach((wrap) => {
      wrap.addEventListener("click", (ev) => {
        ev.stopPropagation();
        wrap.classList.remove("recall-hidden");
        wrap.removeAttribute("title");
      });
    });

    els.timelineBody.querySelectorAll("[data-tl-t]").forEach((row) => {
      bindKeyActivate(row);
      row.addEventListener("click", (ev) => {
        if (ev.target.closest(".glossary-term")) return;
        ev.stopPropagation();
        openCladePreviewPopover(row.getAttribute("data-tl-t"), row.getAttribute("data-tl-n"), row, {
          returnContext: {
            tab: "timeline",
            scrollY: window.scrollY,
            label: TAB_RETURN_LABELS.timeline
          }
        });
      });
    });

    els.timelineBody.querySelectorAll("[data-era-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById("tl-item-" + btn.getAttribute("data-era-jump"));
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    });
  }

  function renderRelations() {
    const tracksHtml = DATA.EVOLUTION_TRACKS.map(
      (tr) => `
      <div class="sub-panel">
        <h4>${escapeHtml(tr.title)}</h4>
        <p style="margin:0;font-size:12.5px;color:var(--ink-muted);">${escapeHtml(tr.subtitle)}</p>
        <div class="ladder">
          ${tr.steps
            .map(
              (s, i) => `
            <div class="ladder-step" data-jump-t="${escapeHtml(s.treeId)}" data-jump-n="${escapeHtml(s.nodeId)}">
              <div class="ladder-num">${i + 1}</div>
              <div>
                <div style="font-weight:700;font-size:13px;">${escapeHtml(s.title)}</div>
                <div style="font-size:12.5px;color:var(--ink-muted);margin-top:2px;">${formatRichText(s.desc)}</div>
              </div>
              <span class="jump-hint" aria-hidden="true">→ fán</span>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `
    ).join("");

    const symHtml = DATA.SYMBIOSIS_LINKS.map(
      (s) => `
      <div class="sym-box" data-jump-t="${escapeHtml(s.treeId)}" data-jump-n="${escapeHtml(s.nodeId)}">
        <span class="badge" style="background:var(--inno-bg);border-color:var(--inno-border);color:var(--inno);">${escapeHtml(s.type)}</span>
        <div style="font-weight:700;font-size:13.5px;margin:6px 0 4px;">
          ${escapeHtml(s.donor)} <span style="color:var(--inno);">+</span> ${escapeHtml(s.recipient)} <span style="color:var(--accent);">⟹ ${escapeHtml(s.result)}</span>
        </div>
        <div style="font-size:12.5px;color:var(--ink-muted);">${formatRichText(s.detail)}</div>
        <div class="tl-row-cta">Előnézet &amp; ugrás a fára →</div>
      </div>
    `
    ).join("");

    els.relationsBody.innerHTML = `
      <div class="tracks-grid">${tracksHtml}</div>
      <div class="sub-panel">
        <h4>${escapeHtml(CFG.SYMBIOSIS_HEADING || "Endoszimbiózis és szimbiózisok a növényvilágban (Hálózatos kapcsolatok)")}</h4>
        <p style="margin:0;font-size:12.5px;color:var(--ink-muted);">Ezek a kulcs-együttélések nem egyszerű elágazások, hanem két külön ág összekapcsolódásai:</p>
        <div class="sym-grid">${symHtml}</div>
      </div>
    `;

    els.relationsBody.querySelectorAll("[data-jump-t]").forEach((el) => {
      bindKeyActivate(el);
      el.addEventListener("click", (ev) => {
        if (ev.target.closest(".glossary-term")) return;
        ev.stopPropagation();
        openCladePreviewPopover(el.getAttribute("data-jump-t"), el.getAttribute("data-jump-n"), el, {
          returnContext: {
            tab: "relations",
            scrollY: window.scrollY,
            label: TAB_RETURN_LABELS.relations
          }
        });
      });
    });
  }

  function renderTables() {
    const trapsHtml = DATA.PARAPHYLY_TRAPS.map(
      (t) => `
      <div class="trap-row">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <strong style="font-size:14px;">${escapeHtml(t.title)}</strong>
          <button type="button" class="rel-btn" data-jump-t="${escapeHtml(t.treeId)}" data-jump-n="${escapeHtml(t.nodeId)}">Mutasd a kladogramon ↑</button>
        </div>
        <div class="trap-cols">
          <div class="trap-old"><strong>Régi tévhit ✗</strong><br>${formatRichText(t.wrong)}</div>
          <div class="trap-new"><strong>Modern klád ✔</strong><br>${formatRichText(t.truth)}</div>
        </div>
      </div>
    `
    ).join("");

    const tablesHtml = DATA.MATRICES.map(
      (m) => `
      <h3 class="tables-h3">${escapeHtml(m.title)}</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr>${m.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr></thead>
          <tbody>
            ${m.rows.map((r) => `<tr>${r.map((c) => `<td>${formatRichText(c)}</td>`).join("")}</tr>`).join("")}
          </tbody>
        </table>
      </div>
    `
    ).join("");

    // Index: az összes fán jelölt parafiletikus csoport egy helyen (a fák zárójelei alapján)
    const paraIndexHtml = TREE_MAP_ORDER.map((t) => {
      const treeObj = getTreeObj(t.id);
      const groups = treeObj.paraphylyGroups || [];
      if (!groups.length) return "";
      return groups
        .map((pg) => {
          const variant = pg.variantId && treeObj.variants ? treeObj.variants.find((v) => v.id === pg.variantId) : null;
          return `
            <li class="para-index-item">
              <div>
                <strong>${escapeHtml(pg.label)}</strong>
                <div class="para-index-meta">${escapeHtml(t.label)}${variant ? ` · ${escapeHtml(variant.label)}` : ""}</div>
              </div>
              <button type="button" class="rel-btn" data-jump-t="${escapeHtml(t.id)}" data-jump-n="${escapeHtml(pg.nodeIds[0])}">Mutasd a kladogramon ↑</button>
            </li>`;
        })
        .join("");
    }).join("");

    // Index: minden fogalomtári „Vizsgabuktató” egy listában
    const termTraps = (GLOSSARY.TERMS || [])
      .filter((t) => t.examTrap)
      .slice()
      .sort((a, b) => glossarySortKey(a.term).localeCompare(glossarySortKey(b.term), "hu"));
    const termTrapHtml = termTraps
      .map(
        (t) => `
        <li class="term-trap-item">
          <button type="button" class="term-trap-title" data-open-term="${escapeHtml(t.id)}">${escapeHtml(t.term)}</button>
          <div class="term-trap-text">${formatRichText(t.examTrap, t.id)}</div>
        </li>`
      )
      .join("");

    els.tablesBody.innerHTML = `
      <h3 class="tables-h3">Vizsgacsapdák: Régi osztályozás vs. Modern klád</h3>
      <div class="trap-list">${trapsHtml}</div>
      ${tablesHtml}
      <h3 class="tables-h3">Parafiletikus csoportok az összes kladogramon (${TREE_MAP_ORDER.reduce(
        (s, t) => s + (getTreeObj(t.id).paraphylyGroups || []).length,
        0
      )})</h3>
      <p class="tables-sub">A fákon jobb oldali szaggatott ⚠ zárójellel jelölt csoportok listája – kattints, és a fa kiemeli.</p>
      <ul class="para-index">${paraIndexHtml}</ul>
      <details class="term-trap-details">
        <summary>Minden fogalomtári vizsgabuktató (${termTraps.length}) – lenyitható ismétlőlista</summary>
        <ul class="term-trap-list">${termTrapHtml}</ul>
      </details>
    `;

    els.tablesBody.querySelectorAll("[data-open-term]").forEach((btn) => {
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        openGlossaryTerm(btn.getAttribute("data-open-term"), { resetHistory: true });
      });
    });

    els.tablesBody.querySelectorAll("[data-jump-t]").forEach((btn) => {
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        openCladePreviewPopover(btn.getAttribute("data-jump-t"), btn.getAttribute("data-jump-n"), btn, {
          returnContext: {
            tab: "tables",
            scrollY: window.scrollY,
            label: TAB_RETURN_LABELS.tables
          }
        });
      });
    });
  }

  function createSeededRng(seed) {
    let s = (seed >>> 0) || 1;
    return function next() {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function shuffleWithRng(arr, rng) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function buildQuizBank() {
    const rng = createSeededRng(state.quizSeed);
    const treeTitleMap = new Map(TREE_MAP_ORDER.map((t) => [t.id, t.label]));
    const bank = [];

    DATA.QUIZ_QUESTIONS.forEach((q, idx) => {
      bank.push({
        id: `core_${idx}`,
        source: "core",
        treeId: q.treeId,
        topicLabel: treeTitleMap.get(q.treeId) || q.treeId,
        nodeId: q.nodeId,
        q: q.q,
        options: q.options.slice(),
        answer: q.answer,
        explain: q.explain
      });
    });

    // Auto-generated recall questions from data.js trees
    DATA.TREES.forEach((tree) => {
      const root = getRootNode(tree);
      const flat = flattenTree(root).map((e) => e.node);
      const topicLabel = treeTitleMap.get(tree.id) || tree.shortTitle;

      // Ős vagy leszármazott nem lehet „rossz” válasz (pl. Amborella → Angiospermae is igaz lenne)
      const relatedIds = (target) => {
        const set = getAncestorIds(root, target.id);
        getDescendantIds(target, set);
        return set;
      };
      const pickDistractors = (target, extraFilter = () => true) => {
        const related = relatedIds(target);
        const names = [];
        shuffleWithRng(flat, rng).forEach((n) => {
          if (names.length >= 3) return;
          if (related.has(n.id) || n.name === target.name || names.includes(n.name) || !extraFilter(n)) return;
          names.push(n.name);
        });
        return names;
      };

      // 1) Újítás → klád felidézés (legfeljebb 2 kérdés fánként; ha egy jelöltnél nincs elég
      //    egyértelmű rossz válasz, a következő jelöltet próbáljuk)
      const innoCandidates = shuffleWithRng(
        flat.filter((n) => n.innovations && n.innovations.length && n.name),
        rng
      );
      let innoMade = 0;
      for (const target of innoCandidates) {
        if (innoMade >= 2) break;
        const inno = target.innovations[0];
        const distractors = pickDistractors(target, (n) => !(n.innovations || []).includes(inno));
        if (distractors.length < 3) continue;
        const rawOpts = shuffleWithRng([target.name, ...distractors], rng);
        bank.push({
          id: `auto_inno_${tree.id}_${innoMade}`,
          source: "auto",
          treeId: tree.id,
          topicLabel,
          nodeId: target.id,
          q: `Melyik kládra / csoportra jellemző ez az újítás (${tree.shortTitle}): „${inno}”?`,
          options: rawOpts,
          answer: rawOpts.indexOf(target.name),
          explain:
            target.quickTake ||
            (target.synapomorphies && target.synapomorphies[0]) ||
            `${target.name}: ${inno}.`
        });
        innoMade += 1;
      }

      // 2) Génusz → klád felidézés (csak ha a génusz egyedi a fán belül)
      const isUniqueGenus = (g) => flat.filter((other) => (other.genera || []).includes(g)).length === 1;
      const genusCandidates = shuffleWithRng(
        flat.filter((n) => n.genera && n.genera.length && n.genera.some(isUniqueGenus)),
        rng
      );
      for (const node of genusCandidates) {
        const uniqueGenus = node.genera.find(isUniqueGenus);
        const distractors = pickDistractors(node);
        if (!uniqueGenus || distractors.length < 3) continue;
        const rawOpts = shuffleWithRng([node.name, ...distractors], rng);
        const role = (node.genusRoles && node.genusRoles[uniqueGenus]) || "";
        bank.push({
          id: `auto_gen_${tree.id}`,
          source: "auto",
          treeId: tree.id,
          topicLabel,
          nodeId: node.id,
          q: `Melyik ághoz / kládhoz tartozik a ${uniqueGenus} génusz?`,
          options: rawOpts,
          answer: rawOpts.indexOf(node.name),
          explain: `${uniqueGenus} → ${node.name}${role ? ` (${role})` : ""}.`
        });
        break;
      }
    });

    return bank;
  }

  let QUIZ_BANK = buildQuizBank();

  function renderQuiz() {
    const byTopic =
      state.quizTopicFilter === "all"
        ? QUIZ_BANK
        : QUIZ_BANK.filter((q) => q.treeId === state.quizTopicFilter);

    const isWrongOrOpen = (q) => state.quizAnswers[q.id] === undefined || state.quizAnswers[q.id] !== q.answer;
    const filtered = state.quizOnlyOpen
      ? byTopic.filter((q) => isWrongOrOpen(q) || q.id === state.quizJustAnswered)
      : byTopic;

    const total = byTopic.length;
    let answered = 0;
    let correct = 0;
    byTopic.forEach((q) => {
      const ans = state.quizAnswers[q.id];
      if (ans !== undefined) {
        answered += 1;
        if (ans === q.answer) correct += 1;
      }
    });

    let allAnswered = 0;
    let allCorrect = 0;
    QUIZ_BANK.forEach((q) => {
      const ans = state.quizAnswers[q.id];
      if (ans !== undefined) {
        allAnswered += 1;
        if (ans === q.answer) allCorrect += 1;
      }
    });

    const topicStats = new Map();
    QUIZ_BANK.forEach((q) => {
      const st = topicStats.get(q.treeId) || { total: 0, correct: 0 };
      st.total += 1;
      if (state.quizAnswers[q.id] === q.answer) st.correct += 1;
      topicStats.set(q.treeId, st);
    });

    const filterHtml = `
      <div class="quiz-recall-link">
        <span>💡 A fán is gyakorolhatsz: a <strong>🧠 Felidézés</strong> mód elrejti a kládneveket / újításokat a kladogramon.</span>
        <button type="button" class="btn btn-story" data-qz-recall>🧠 Felidézés a fán ↑</button>
      </div>
      <div class="quiz-filter-bar" role="group" aria-label="Kvíz témakör szűrő">
        <button type="button" class="quiz-filter-pill ${state.quizTopicFilter === "all" ? "active" : ""}" data-qz-topic="all" aria-pressed="${state.quizTopicFilter === "all"}">
          Minden témakör (${allCorrect}/${QUIZ_BANK.length} ✔)
        </button>
        ${TREE_MAP_ORDER.map((t) => {
          const st = topicStats.get(t.id);
          if (!st) return "";
          return `<button type="button" class="quiz-filter-pill ${state.quizTopicFilter === t.id ? "active" : ""}" data-qz-topic="${escapeHtml(t.id)}" aria-pressed="${state.quizTopicFilter === t.id}">${escapeHtml(t.label)} (${st.correct}/${st.total} ✔)</button>`;
        }).join("")}
      </div>
      <div class="quiz-view-bar">
        <div class="seg-filter" role="group" aria-label="Kvíz nézet">
          <button type="button" class="seg-opt ${state.quizView === "list" ? "active" : ""}" data-qz-view="list" aria-pressed="${state.quizView === "list"}">☰ Összes egyben</button>
          <button type="button" class="seg-opt ${state.quizView === "card" ? "active" : ""}" data-qz-view="card" aria-pressed="${state.quizView === "card"}">🃏 Egyenként</button>
        </div>
        <label class="quiz-only-open">
          <input type="checkbox" data-qz-only-open ${state.quizOnlyOpen ? "checked" : ""} />
          Csak a megválaszolatlan &amp; hibás kérdések
        </label>
      </div>
    `;

    function questionHtml(q, idx) {
      const ans = state.quizAnswers[q.id];
      const locked = ans !== undefined;
      return `
        <div class="quiz-box ${locked ? (ans === q.answer ? "is-correct" : "is-wrong") : ""}">
          <div class="quiz-q-meta">
            <span class="quiz-topic-tag">${escapeHtml(q.topicLabel)}</span>
            <span class="quiz-topic-tag">${q.source === "core" ? "Vizsgakérdés" : "Automatikus felidézés"}</span>
          </div>
          <div class="quiz-q-text">${idx + 1}. ${escapeHtml(q.q)}</div>
          ${q.options
            .map((opt, oi) => {
              let cls = "quiz-opt";
              if (locked) {
                if (oi === q.answer) cls += " ok";
                else if (oi === ans) cls += " bad";
              }
              return `<button type="button" class="${cls}" data-qid="${escapeHtml(q.id)}" data-oi="${oi}" ${locked ? "disabled" : ""}>${escapeHtml(opt)}</button>`;
            })
            .join("")}
          ${
            locked
              ? `<div class="quiz-explain" role="status">
                   <strong>${ans === q.answer ? "✔ Helyes!" : "✗ Nem ez az!"}</strong> ${formatRichText(q.explain)}
                   <div style="margin-top:5px;"><button type="button" class="rel-btn" data-qz-t="${escapeHtml(q.treeId)}" data-qz-n="${escapeHtml(q.nodeId)}">Mutasd a kladogramon ↑</button></div>
                 </div>`
              : ""
          }
        </div>
      `;
    }

    let quizHtml = "";
    if (!filtered.length) {
      quizHtml = `<div class="quiz-empty">${
        state.quizOnlyOpen ? "🎉 Ebben a témakörben minden kérdésre helyesen válaszoltál." : "Ebben a témakörben nincs kérdés."
      }</div>`;
    } else if (state.quizView === "card") {
      const idx = Math.max(0, Math.min(filtered.length - 1, state.quizCardIndex));
      state.quizCardIndex = idx;
      quizHtml = `
        <div class="quiz-card-wrap">
          ${questionHtml(filtered[idx], idx)}
          <div class="quiz-card-nav">
            <button type="button" class="btn" data-qz-card="-1" ${idx === 0 ? "disabled" : ""}>◀ Előző</button>
            <span class="quiz-card-count">${idx + 1} / ${filtered.length}</span>
            <button type="button" class="btn active" data-qz-card="1" ${idx === filtered.length - 1 ? "disabled" : ""}>Következő ▶</button>
          </div>
        </div>`;
    } else {
      quizHtml = `<div class="quiz-grid">${filtered.map(questionHtml).join("")}</div>`;
    }

    const pct = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    els.quizScoreWrap.innerHTML = `
      <span>Pontszám: <strong>${correct} / ${total}</strong>${answered > 0 ? ` (${answered} válasz · ${pct}%)` : ""}${
      state.quizTopicFilter !== "all" && allAnswered > 0 ? ` · Összesen: ${allCorrect}/${QUIZ_BANK.length}` : ""
    }</span>
      <button type="button" id="quiz-reshuffle-btn" class="btn" title="Új, véletlenszerű automatikus kérdések (a válaszok törlődnek)">🔄 Új kérdéssor</button>
      ${allAnswered > 0 ? `<button type="button" id="quiz-reset-btn" class="btn" title="Minden válasz törlése">Újrakezdés</button>` : ""}
    `;
    els.quizBody.innerHTML = `${filterHtml}${quizHtml}`;

    els.quizBody.querySelectorAll("[data-qz-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.quizTopicFilter = btn.getAttribute("data-qz-topic");
        state.quizJustAnswered = null;
        state.quizCardIndex = 0;
        renderQuiz();
      });
    });

    els.quizBody.querySelectorAll("[data-qz-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.quizView = btn.getAttribute("data-qz-view");
        saveState();
        renderQuiz();
      });
    });

    const onlyOpen = els.quizBody.querySelector("[data-qz-only-open]");
    if (onlyOpen) {
      onlyOpen.addEventListener("change", () => {
        state.quizOnlyOpen = onlyOpen.checked;
        state.quizJustAnswered = null;
        state.quizCardIndex = 0;
        renderQuiz();
      });
    }

    els.quizBody.querySelectorAll("[data-qz-card]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dir = Number(btn.getAttribute("data-qz-card"));
        const jq = state.quizJustAnswered && QUIZ_BANK.find((q) => q.id === state.quizJustAnswered);
        // „Csak hibás” szűrőnél a helyesen megválaszolt kártya kiesik a listából → a következő a helyére lép
        const currentDropsOut = state.quizOnlyOpen && jq && state.quizAnswers[jq.id] === jq.answer;
        if (!(dir > 0 && currentDropsOut)) state.quizCardIndex += dir;
        state.quizJustAnswered = null;
        renderQuiz();
      });
    });

    const recallBtn = els.quizBody.querySelector("[data-qz-recall]");
    if (recallBtn) {
      recallBtn.addEventListener("click", () => {
        setMode("quiz");
        if (els.cladogramSection) els.cladogramSection.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    // Egy kérdésre csak egyszer lehet válaszolni (a pontszám így nem „javítható” utólag)
    els.quizBody.querySelectorAll(".quiz-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.getAttribute("data-qid");
        if (state.quizAnswers[qid] !== undefined) return;
        state.quizAnswers[qid] = Number(btn.getAttribute("data-oi"));
        // „Csak hibás” szűrőnél a frissen megválaszolt kérdés látható marad a magyarázattal
        state.quizJustAnswered = qid;
        saveState();
        renderQuiz();
      });
    });

    els.quizBody.querySelectorAll("[data-qz-t]").forEach((btn) => {
      btn.addEventListener("click", (ev) => {
        if (ev.target.closest(".glossary-term")) return;
        ev.stopPropagation();
        openCladePreviewPopover(btn.getAttribute("data-qz-t"), btn.getAttribute("data-qz-n"), btn, {
          returnContext: {
            tab: "quiz",
            scrollY: window.scrollY,
            label: TAB_RETURN_LABELS.quiz
          }
        });
      });
    });

    const reshuffleBtn = document.getElementById("quiz-reshuffle-btn");
    if (reshuffleBtn) {
      reshuffleBtn.addEventListener("click", () => {
        state.quizSeed += 1;
        state.quizAnswers = {};
        state.quizCardIndex = 0;
        QUIZ_BANK = buildQuizBank();
        saveState();
        renderQuiz();
      });
    }

    const resetBtn = document.getElementById("quiz-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.quizAnswers = {};
        state.quizCardIndex = 0;
        saveState();
        renderQuiz();
      });
    }
  }

  function renderTopicBar() {
    const rootItem = TREE_MAP_ORDER[0];
    const branchItems = TREE_MAP_ORDER.slice(1);

    els.treeMapBar.innerHTML = `
      <div class="tree-map-root-wrap">
        <button type="button" class="tree-map-node root-node ${rootItem.id === state.treeId ? "active" : ""}" data-tree-id="${rootItem.id}" ${rootItem.id === state.treeId ? 'aria-current="page"' : ""}>
          <span class="tree-map-dot" style="background:${rootItem.color};"></span>
          <span>${escapeHtml(rootItem.label)}</span>
        </button>
        <span class="tree-map-root-arrow" aria-hidden="true">⑂</span>
      </div>
      <div class="tree-map-branches">
        ${branchItems
          .map(
            (item, idx) => `
          ${idx > 0 ? `<span class="tree-map-step-arrow" aria-hidden="true">›</span>` : ""}
          <button type="button" class="tree-map-node ${item.id === state.treeId ? "active" : ""}" data-tree-id="${item.id}" ${item.id === state.treeId ? 'aria-current="page"' : ""}>
            <span class="tree-map-dot" style="background:${item.color};"></span>
            <span>${escapeHtml(item.label)}</span>
          </button>
        `
          )
          .join("")}
      </div>
    `;

    els.treeMapBar.querySelectorAll("[data-tree-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.treeId = btn.getAttribute("data-tree-id");
        state.selectedNodeId = null;
        state.recallRevealed = false;
        state.revealedNames.clear();
        state.revealedInnos.clear();
        state.storyActive = false;
        renderAll(true);
        saveState();
      });
    });

    const activeBtn = els.treeMapBar.querySelector(".tree-map-node.active");
    if (activeBtn && els.treeMapBar.scrollWidth > els.treeMapBar.clientWidth) {
      const barRect = els.treeMapBar.getBoundingClientRect();
      const r = activeBtn.getBoundingClientRect();
      if (r.left < barRect.left || r.right > barRect.right) {
        els.treeMapBar.scrollLeft += r.left - barRect.left - 24;
      }
    }
    updateTreeMapFades();
  }

  // Görgethető fa-térkép: halvány szélek jelzik, hogy oldalra van még tartalom
  function updateTreeMapFades() {
    const bar = els.treeMapBar;
    if (!bar) return;
    const canLeft = bar.scrollLeft > 4;
    const canRight = bar.scrollLeft + bar.clientWidth < bar.scrollWidth - 4;
    bar.classList.toggle("fade-left", canLeft);
    bar.classList.toggle("fade-right", canRight);
  }

  function switchTab(tabId) {
    state.activeTab = tabId;
    document.querySelectorAll(".lower-tab").forEach((tab) => {
      const active = tab.getAttribute("data-tab") === tabId;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
      tab.setAttribute("tabindex", active ? "0" : "-1");
    });
    document.querySelectorAll(".lower-tab-panel").forEach((panel) => {
      panel.classList.toggle("hidden", panel.id !== `tab-${tabId}`);
    });
    saveState();
  }

  function setMode(mode) {
    state.mode = mode === "quiz" ? "quiz" : "browse";
    state.recallRevealed = false;
    state.revealedNames.clear();
    state.revealedInnos.clear();
    if (state.mode === "quiz") {
      if (!state.maskNames && !state.maskInnovations) {
        state.maskInnovations = true;
      }
      if (state.storyActive) {
        state.storyActive = false;
        renderStoryBar();
      }
    }
    document.body.setAttribute("data-mode", state.mode);
    document.querySelectorAll(".mode-btn").forEach((b) => {
      const on = b.getAttribute("data-mode") === state.mode;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if (els.recallBanner) {
      els.recallBanner.classList.toggle("hidden", state.mode !== "quiz");
    }
    renderCladogram(false);
    renderInspector();
    renderTimeline();
    renderTouchNodeSheet();
  }

  function revealAllRecall() {
    const flat = flattenTree(getRootNode()).map((e) => e.node);
    flat.forEach((n) => {
      state.revealedNames.add(n.id);
      state.revealedInnos.add(n.id);
    });
    state.recallRevealed = true;
    renderCladogram(false);
    renderInspector();
  }

  function hideAllRecall() {
    state.revealedNames.clear();
    state.revealedInnos.clear();
    state.recallRevealed = false;
    renderCladogram(false);
    renderInspector();
  }

  function pickRandomNode() {
    const flat = flattenTree(getRootNode());
    if (flat.length <= 1) return;
    const pool = flat.filter((e) => e.node.id !== state.selectedNodeId);
    const picked = pool[Math.floor(Math.random() * pool.length)];
    if (picked) selectNode(picked.node.id);
  }

  // ================= STORY MODE =================
  function getStorySteps() {
    return flattenTree(getRootNode()).map((e) => e.node);
  }

  function getStoryNarration(node) {
    if (node.quickTake) return node.quickTake;
    if (node.synapomorphies && node.synapomorphies.length) return node.synapomorphies[0];
    if (node.innovations && node.innovations.length) return `Kulcsújítás: ${node.innovations[0]}.`;
    return node.note || node.hun || node.name;
  }

  function toggleStoryMode(forceOff = false) {
    if (forceOff || state.storyActive) {
      state.storyActive = false;
      renderStoryBar();
      return;
    }
    if (state.mode === "quiz") {
      setMode("browse");
    }
    state.storyActive = true;
    state.storyIndex = 0;
    const steps = getStorySteps();
    if (steps.length) {
      selectNode(steps[0].id);
    } else {
      renderStoryBar();
    }
  }

  function renderStoryBar() {
    if (!els.storyBar) return;
    if (els.storyModeBtn) {
      els.storyModeBtn.classList.toggle("active", state.storyActive);
      els.storyModeBtn.setAttribute("aria-pressed", state.storyActive ? "true" : "false");
    }
    if (!state.storyActive) {
      const wasVisible = !els.storyBar.classList.contains("hidden");
      els.storyBar.classList.add("hidden");
      els.storyBar.innerHTML = "";
      if (wasVisible) renderInspector();
      return;
    }

    const steps = getStorySteps();
    if (!steps.length) {
      els.storyBar.classList.add("hidden");
      return;
    }
    const idx = Math.max(0, Math.min(steps.length - 1, state.storyIndex));
    state.storyIndex = idx;
    const node = steps[idx];
    const tick = getTickText(node);
    const isLast = idx === steps.length - 1;

    els.storyBar.classList.remove("hidden");
    els.storyBar.innerHTML = `
      <div class="story-bar-content">
        <div class="story-bar-meta">
          <span class="story-step-badge">Lépés ${idx + 1} / ${steps.length}</span>
          <span class="story-node-title">${escapeHtml(node.name)}</span>
          ${tick ? `<span class="story-tick-chip">+ ${escapeHtml(tick)}</span>` : ""}
        </div>
        <p class="story-bar-text">${formatRichText(getStoryNarration(node))}</p>
      </div>
      <div class="story-bar-actions">
        <button type="button" id="story-prev-btn" class="btn" ${idx === 0 ? "disabled" : ""}>◀ Előző</button>
        <button type="button" id="story-next-btn" class="btn active">${isLast ? "Befejezés ✔" : "Következő ▶"}</button>
        <button type="button" id="story-exit-btn" class="btn">Kilépés</button>
      </div>
    `;

    const prevBtn = document.getElementById("story-prev-btn");
    const nextBtn = document.getElementById("story-next-btn");
    const exitBtn = document.getElementById("story-exit-btn");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (state.storyIndex > 0) {
          state.storyIndex -= 1;
          selectNode(steps[state.storyIndex].id);
        }
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (isLast) {
          toggleStoryMode(true);
        } else {
          state.storyIndex += 1;
          selectNode(steps[state.storyIndex].id);
        }
      });
    }
    if (exitBtn) {
      exitBtn.addEventListener("click", () => toggleStoryMode(true));
    }
  }

  // ================= CONTEXTUAL INLINE POPOVER + GLOSSARY MODAL & DRAWER =================
  function closeContextPopover() {
    if (state.popoverAnchorEl) {
      state.popoverAnchorEl.classList.remove("active-popover-anchor");
      state.popoverAnchorEl = null;
    }
    if (els.contextPopover) {
      els.contextPopover.classList.add("hidden");
    }
  }

  function positionContextPopover(anchorEl) {
    if (!els.contextPopover) return;
    const pop = els.contextPopover;
    pop.style.left = "10px";
    pop.style.top = "10px";
    pop.classList.remove("hidden");

    const popRect = pop.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const margin = 10;

    let left = Math.max(margin, (vw - popRect.width) / 2);
    let top = Math.max(margin, (vh - popRect.height) / 2);

    if (anchorEl && typeof anchorEl.getBoundingClientRect === "function" && document.contains(anchorEl)) {
      const ar = anchorEl.getBoundingClientRect();
      if (ar.width > 0 || ar.height > 0) {
        left = Math.min(vw - popRect.width - margin, Math.max(margin, ar.left));
        const spaceBelow = vh - ar.bottom - margin;
        const spaceAbove = ar.top - margin;
        if (spaceBelow >= popRect.height + 8 || spaceBelow >= spaceAbove) {
          top = Math.min(vh - popRect.height - margin, ar.bottom + 8);
        } else {
          top = Math.max(margin, ar.top - popRect.height - 8);
        }
      }
    }

    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;
  }

  function setPopoverAnchor(anchorEl) {
    if (state.popoverAnchorEl && state.popoverAnchorEl !== anchorEl) {
      state.popoverAnchorEl.classList.remove("active-popover-anchor");
    }
    if (anchorEl && anchorEl.classList && anchorEl.classList.contains("glossary-term")) {
      anchorEl.classList.add("active-popover-anchor");
      state.popoverAnchorEl = anchorEl;
    } else {
      state.popoverAnchorEl = null;
    }
  }

  function openGlossaryPopover(termId, anchorEl) {
    const resolved = resolveTermId(termId);
    const term = resolved ? GLOSSARY_TERM_MAP.get(resolved) : null;
    if (!term || !els.contextPopover) {
      openGlossaryTerm(termId);
      return;
    }

    const catLabel = GLOSSARY_CAT_MAP.get(term.category) || "Fogalom";
    setPopoverAnchor(anchorEl);
    els.contextPopoverBadges.innerHTML = `<span class="badge badge-cat">${escapeHtml(catLabel)}</span>`;
    els.contextPopoverTitle.innerHTML = escapeHtml(term.term);

    const extraNote = term.examTrap
      ? `<div class="context-popover-note trap"><strong>⚠ Vizsgabuktató:</strong> ${formatRichText(term.examTrap, term.id)}</div>`
      : term.analogy
      ? `<div class="context-popover-note analogy"><strong>💡 Így jegyezd meg:</strong> ${formatRichText(term.analogy, term.id)}</div>`
      : "";

    const seeHtml =
      term.seeNodes && term.seeNodes.length
        ? `<div class="context-popover-jumps">
             ${term.seeNodes
               .slice(0, 3)
               .map(
                 (sn) =>
                   `<button type="button" class="context-popover-chip" data-pop-jump-t="${escapeHtml(sn.treeId)}" data-pop-jump-n="${escapeHtml(sn.nodeId)}">🌿 ${escapeHtml(sn.label)}</button>`
               )
               .join("")}
           </div>`
        : "";

    els.contextPopoverBody.innerHTML = `
      <div style="font-weight:600;">${formatRichText(term.short, term.id)}</div>
      ${extraNote}
      ${seeHtml}
      <div class="context-popover-actions">
        <button type="button" class="btn btn-glossary" data-pop-expand-term="${escapeHtml(term.id)}">📖 Részletes magyarázat</button>
        <button type="button" class="btn" data-pop-close>Bezárás</button>
      </div>
    `;

    els.contextPopoverBody.querySelectorAll("[data-pop-jump-t]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tId = btn.getAttribute("data-pop-jump-t");
        const nId = btn.getAttribute("data-pop-jump-n");
        const fromLower = anchorEl && anchorEl.closest && !!anchorEl.closest("#sec-lower");
        closeContextPopover();
        jumpTo(tId, nId, { fromLower });
      });
    });

    const expandBtn = els.contextPopoverBody.querySelector("[data-pop-expand-term]");
    if (expandBtn) {
      expandBtn.addEventListener("click", () => {
        closeContextPopover();
        openGlossaryTerm(term.id);
      });
    }

    const closeBtn = els.contextPopoverBody.querySelector("[data-pop-close]");
    if (closeBtn) closeBtn.addEventListener("click", closeContextPopover);

    positionContextPopover(anchorEl);
  }

  function findNodeAcrossVariants(treeObj, nodeId) {
    const activeV = getActiveVariantId(treeObj);
    const activeRoot = treeObj.roots[activeV] || Object.values(treeObj.roots)[0];
    const direct = findNodeEntry(activeRoot, nodeId);
    if (direct) return { entry: direct, variantId: activeV };

    const vars = treeObj.variants || [{ id: "default" }];
    for (const v of vars) {
      const r = treeObj.roots[v.id];
      if (!r) continue;
      const found = findNodeEntry(r, nodeId);
      if (found) return { entry: found, variantId: v.id };
    }
    return { entry: { node: activeRoot, parent: null }, variantId: activeV };
  }

  function openCladePreviewPopover(treeId, nodeId, anchorEl, opts = {}) {
    const treeObj = getTreeObj(treeId);
    if (!treeObj || !els.contextPopover) {
      jumpTo(treeId, nodeId, opts);
      return;
    }
    const { entry, variantId } = findNodeAcrossVariants(treeObj, nodeId);
    const n = entry.node;
    setPopoverAnchor(null);
    els.contextPopoverBadges.innerHTML = `
      <span class="badge badge-cat">${escapeHtml(treeObj.shortTitle)}</span>
      ${n.timeLabel ? `<span class="badge badge-time">⏱ ${escapeHtml(n.timeLabel)}</span>` : ""}
      ${paraphylyBadgesHtml(treeObj, n.id)}
    `;
    els.contextPopoverTitle.innerHTML = `${escapeHtml(n.name)}${
      n.hun ? `<div class="context-popover-sub">${escapeHtml(n.hun)}</div>` : ""
    }`;

    const innoHtml =
      n.innovations && n.innovations.length
        ? `<div class="pill-wrap">${n.innovations
            .slice(0, 3)
            .map((i) => `<span class="pill inno">+ ${formatRichText(i)}</span>`)
            .join("")}</div>`
        : "";

    const synaps = (n.synapomorphies || []).slice(0, 2);
    const synapHtml = synaps.length
      ? `<div class="context-popover-note">${synaps.map((s) => `• ${formatRichText(s)}`).join("<br>")}</div>`
      : "";

    els.contextPopoverBody.innerHTML = `
      ${n.quickTake ? `<div style="font-weight:600;">${formatRichText(n.quickTake)}</div>` : ""}
      ${innoHtml}
      ${synapHtml}
      <div class="context-popover-actions">
        <button type="button" class="btn btn-glossary" data-pop-go-tree>🌿 Mutasd a kladogramon ↑</button>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${
            n.infoTermId
              ? `<button type="button" class="btn btn-guide" data-pop-node-info="${escapeHtml(n.infoTermId)}">(i) Fogalom</button>`
              : ""
          }
          <button type="button" class="btn" data-pop-close>Bezárás</button>
        </div>
      </div>
    `;

    const goBtn = els.contextPopoverBody.querySelector("[data-pop-go-tree]");
    if (goBtn) {
      goBtn.addEventListener("click", () => {
        if (variantId && variantId !== "default") {
          state.variantByTree[treeId] = variantId;
        }
        closeContextPopover();
        jumpTo(treeId, n.id, opts);
      });
    }
    const infoBtn = els.contextPopoverBody.querySelector("[data-pop-node-info]");
    if (infoBtn) {
      infoBtn.addEventListener("click", () => {
        const tid = infoBtn.getAttribute("data-pop-node-info");
        closeContextPopover();
        openGlossaryTerm(tid);
      });
    }
    const closeBtn = els.contextPopoverBody.querySelector("[data-pop-close]");
    if (closeBtn) closeBtn.addEventListener("click", closeContextPopover);

    positionContextPopover(anchorEl);
  }

  function openGenusPopover(genusName, currentNode, anchorEl) {
    if (!els.contextPopover) return;
    setPopoverAnchor(null);
    const roleText = currentNode && currentNode.genusRoles ? currentNode.genusRoles[genusName] : "";
    const gLower = genusName.toLowerCase();

    const matches = [];
    const seen = new Set();
    SEARCH_INDEX.forEach((item) => {
      if ((item.genera || []).some((g) => g.toLowerCase() === gLower)) {
        const key = `${item.treeId}:${item.nodeId}`;
        if (seen.has(key)) return;
        seen.add(key);
        matches.push(item);
      }
    });

    els.contextPopoverBadges.innerHTML = `<span class="badge badge-cat">Génusz kontextus</span>`;
    els.contextPopoverTitle.innerHTML = `<em>${escapeHtml(genusName)}</em>`;

    const roleHtml = roleText
      ? `<div class="context-popover-note analogy"><strong>Szerepe itt (${escapeHtml(currentNode.name)}):</strong> ${formatRichText(roleText)}</div>`
      : `<div class="context-popover-note">Fajnevek nélküli vizsgapelda a(z) <strong>${escapeHtml(currentNode.name)}</strong> csomópontnál.</div>`;

    const whereHtml = matches.length
      ? `<div>
           <div class="block-label" style="margin-bottom:5px;">Előfordulása a kladogramokon</div>
           <div class="context-popover-jumps">
             ${matches
               .map(
                 (m) =>
                   `<button type="button" class="context-popover-chip" data-pop-g-t="${escapeHtml(m.treeId)}" data-pop-g-v="${escapeHtml(m.variantId)}" data-pop-g-n="${escapeHtml(m.nodeId)}">🌿 ${escapeHtml(m.treeTitle)}: ${escapeHtml(m.name)}</button>`
               )
               .join("")}
           </div>
         </div>`
      : "";

    els.contextPopoverBody.innerHTML = `
      ${roleHtml}
      ${whereHtml}
      <div class="context-popover-actions">
        <span></span>
        <button type="button" class="btn" data-pop-close>Bezárás</button>
      </div>
    `;

    els.contextPopoverBody.querySelectorAll("[data-pop-g-t]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tId = btn.getAttribute("data-pop-g-t");
        const vId = btn.getAttribute("data-pop-g-v");
        const nId = btn.getAttribute("data-pop-g-n");
        if (vId && vId !== "default") state.variantByTree[tId] = vId;
        closeContextPopover();
        jumpTo(tId, nId);
      });
    });

    const closeBtn = els.contextPopoverBody.querySelector("[data-pop-close]");
    if (closeBtn) closeBtn.addEventListener("click", closeContextPopover);

    positionContextPopover(anchorEl);
  }

  function pushModalHistoryIfOpen(nextEntry) {
    if (els.glossaryModal && !els.glossaryModal.classList.contains("hidden") && state.currentModalEntry) {
      const cur = state.currentModalEntry;
      if (cur.kind !== nextEntry.kind || cur.id !== nextEntry.id) {
        state.modalHistory.push(cur);
      }
    }
  }

  function stepBackModalHistory() {
    const prev = state.modalHistory.pop();
    if (!prev) {
      closeGlossaryModal();
      return;
    }
    if (prev.kind === "term") {
      openGlossaryTerm(prev.id, { isBack: true, fromDrawer: prev.fromDrawer });
    } else if (prev.kind === "diagram") {
      openDiagramGuide(prev.id, { isBack: true });
    } else if (prev.kind === "section") {
      openSectionGuide(prev.id, { isBack: true });
    }
  }

  // ---- Fókuszkezelés párbeszédablakokhoz (megnyitáskor befelé, záráskor vissza) ----
  const dialogReturnFocus = new Map();
  function rememberOpener(dialogEl) {
    if (!dialogEl || !dialogEl.classList.contains("hidden")) return;
    const active = document.activeElement;
    if (active && active !== document.body) dialogReturnFocus.set(dialogEl, active);
  }
  function focusInto(dialogEl, preferred) {
    window.requestAnimationFrame(() => {
      const target = preferred || dialogEl.querySelector(".atlas-modal-close, button, input");
      if (target) target.focus({ preventScroll: true });
    });
  }
  function restoreFocus(dialogEl) {
    const el = dialogReturnFocus.get(dialogEl);
    dialogReturnFocus.delete(dialogEl);
    if (el && document.contains(el) && typeof el.focus === "function") el.focus({ preventScroll: true });
  }
  function getOpenDialog() {
    if (els.glossaryModal && !els.glossaryModal.classList.contains("hidden")) return els.glossaryModal;
    if (els.glossaryDrawer && !els.glossaryDrawer.classList.contains("hidden")) return els.glossaryDrawer;
    return null;
  }

  function closeGlossaryModal() {
    const wasOpen = els.glossaryModal && !els.glossaryModal.classList.contains("hidden");
    if (els.glossaryModal) els.glossaryModal.classList.add("hidden");
    state.modalHistory = [];
    state.currentModalEntry = null;
    if (wasOpen) {
      if (els.glossaryDrawer && !els.glossaryDrawer.classList.contains("hidden")) {
        const restoreEl = dialogReturnFocus.get(els.glossaryModal);
        dialogReturnFocus.delete(els.glossaryModal);
        if (restoreEl && els.glossaryDrawer.contains(restoreEl)) restoreEl.focus({ preventScroll: true });
        else focusInto(els.glossaryDrawer, els.glossarySearchInput);
      } else {
        restoreFocus(els.glossaryModal);
      }
    }
  }

  function closeGlossaryDrawer() {
    const wasOpen = els.glossaryDrawer && !els.glossaryDrawer.classList.contains("hidden");
    if (els.glossaryDrawer) els.glossaryDrawer.classList.add("hidden");
    if (wasOpen) restoreFocus(els.glossaryDrawer);
  }

  function openGlossaryTerm(termId, opts = {}) {
    const resolved = resolveTermId(termId);
    const term = resolved ? GLOSSARY_TERM_MAP.get(resolved) : null;
    if (!term || !els.glossaryModal) return;

    const nextEntry = { kind: "term", id: term.id, fromDrawer: !!opts.fromDrawer };
    if (opts.resetHistory) {
      state.modalHistory = [];
    } else if (!opts.isBack) {
      pushModalHistoryIfOpen(nextEntry);
    }
    state.currentModalEntry = nextEntry;

    const catLabel = GLOSSARY_CAT_MAP.get(term.category) || "Fogalom";
    els.glossaryModalBadgeRow.innerHTML = `<span class="badge badge-cat">${escapeHtml(catLabel)}</span>`;
    els.glossaryModalTitle.textContent = term.term;

    const seeNodesHtml =
      term.seeNodes && term.seeNodes.length
        ? `<div>
             <div class="block-label">Kapcsolódó kládok a fán</div>
             <div class="glossary-see-nodes">
               ${term.seeNodes
                 .map(
                   (sn) =>
                     `<button type="button" class="glossary-jump-btn" data-modal-jump-t="${escapeHtml(sn.treeId)}" data-modal-jump-n="${escapeHtml(sn.nodeId)}">🌿 ${escapeHtml(sn.label)} →</button>`
                 )
                 .join("")}
             </div>
           </div>`
        : "";

    const backHistoryHtml = state.modalHistory.length
      ? `<button type="button" id="modal-history-back-btn" class="btn">← Előző fogalom</button>`
      : "";

    els.glossaryModalBody.innerHTML = `
      <div class="glossary-callout">
        <div class="glossary-callout-label">Közérthető magyarázat</div>
        <div style="font-weight:700;margin-bottom:6px;">${formatRichText(term.short, term.id)}</div>
        <div>${formatRichText(term.detail, term.id)}</div>
      </div>
      ${
        term.analogy
          ? `<div class="glossary-callout analogy">
               <div class="glossary-callout-label">Hasonlat / Így jegyezd meg</div>
               <div>${formatRichText(term.analogy, term.id)}</div>
             </div>`
          : ""
      }
      ${
        term.examTrap
          ? `<div class="glossary-callout trap">
               <div class="glossary-callout-label">⚠ Vizsgabuktató</div>
               <div>${formatRichText(term.examTrap, term.id)}</div>
             </div>`
          : ""
      }
      ${seeNodesHtml}
      <div class="glossary-modal-footer">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${backHistoryHtml}
          ${
            opts.fromDrawer
              ? `<button type="button" id="modal-back-drawer-btn" class="btn">← Vissza a Fogalomtárhoz</button>`
              : `<button type="button" id="modal-open-drawer-btn" class="btn btn-glossary">📖 Teljes Fogalomtár (${GLOSSARY.TERMS.length})</button>`
          }
        </div>
        <button type="button" id="modal-close-footer-btn" class="btn">Bezárás</button>
      </div>
    `;

    els.glossaryModalBody.querySelectorAll("[data-modal-jump-t]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tId = btn.getAttribute("data-modal-jump-t");
        const nId = btn.getAttribute("data-modal-jump-n");
        closeGlossaryModal();
        closeGlossaryDrawer();
        jumpTo(tId, nId);
      });
    });

    const histBackBtn = document.getElementById("modal-history-back-btn");
    if (histBackBtn) histBackBtn.addEventListener("click", stepBackModalHistory);
    const backBtn = document.getElementById("modal-back-drawer-btn");
    if (backBtn) backBtn.addEventListener("click", closeGlossaryModal);
    const openDrawerBtn = document.getElementById("modal-open-drawer-btn");
    if (openDrawerBtn) {
      openDrawerBtn.addEventListener("click", () => {
        closeGlossaryModal();
        openGlossaryDrawer();
      });
    }
    const closeFooterBtn = document.getElementById("modal-close-footer-btn");
    if (closeFooterBtn) closeFooterBtn.addEventListener("click", closeGlossaryModal);

    showGlossaryModal();
  }

  function openDiagramGuide(treeId = state.treeId, opts = {}) {
    const guide = (GLOSSARY.DIAGRAM_GUIDES || {})[treeId];
    if (!guide || !els.glossaryModal) return;

    const nextEntry = { kind: "diagram", id: treeId };
    if (!opts.isBack) pushModalHistoryIfOpen(nextEntry);
    state.currentModalEntry = nextEntry;

    els.glossaryModalBadgeRow.innerHTML = `<span class="badge badge-cat">Ábra-útmutató</span>`;
    els.glossaryModalTitle.textContent = guide.title;
    els.glossaryModalBody.innerHTML = `
      <div class="glossary-callout">
        <div class="glossary-callout-label">Hogyan olvasd az ábrát?</div>
        <div>${formatRichText(guide.howToRead)}</div>
      </div>
      <div class="glossary-callout analogy">
        <div class="glossary-callout-label">Fő tanulság</div>
        <div>${formatRichText(guide.keyTakeaway)}</div>
      </div>
      <div class="glossary-callout trap">
        <div class="glossary-callout-label">⚠ Mire figyelj a vizsgán?</div>
        <div>${formatRichText(guide.watchOut)}</div>
      </div>
      <div class="glossary-modal-footer">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${state.modalHistory.length ? `<button type="button" id="modal-history-back-btn" class="btn">← Vissza</button>` : ""}
          <button type="button" id="modal-open-drawer-btn" class="btn btn-glossary">📖 Teljes Fogalomtár</button>
        </div>
        <button type="button" id="modal-close-footer-btn" class="btn">Bezárás</button>
      </div>
    `;

    const histBackBtn = document.getElementById("modal-history-back-btn");
    if (histBackBtn) histBackBtn.addEventListener("click", stepBackModalHistory);
    const openDrawerBtn = document.getElementById("modal-open-drawer-btn");
    if (openDrawerBtn) {
      openDrawerBtn.addEventListener("click", () => {
        closeGlossaryModal();
        openGlossaryDrawer();
      });
    }
    const closeFooterBtn = document.getElementById("modal-close-footer-btn");
    if (closeFooterBtn) closeFooterBtn.addEventListener("click", closeGlossaryModal);

    showGlossaryModal();
  }

  function openSectionGuide(sectionKey, opts = {}) {
    const guide = (GLOSSARY.SECTION_GUIDES || {})[sectionKey];
    if (!guide || !els.glossaryModal) return;

    const nextEntry = { kind: "section", id: sectionKey };
    if (!opts.isBack) pushModalHistoryIfOpen(nextEntry);
    state.currentModalEntry = nextEntry;

    els.glossaryModalBadgeRow.innerHTML = `<span class="badge badge-cat">Szakasz-útmutató</span>`;
    els.glossaryModalTitle.textContent = guide.title;
    els.glossaryModalBody.innerHTML = `
      <div class="glossary-callout">
        <div class="glossary-callout-label">Útmutató</div>
        <div>${formatRichText(guide.detail)}</div>
      </div>
      <div class="glossary-modal-footer">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${state.modalHistory.length ? `<button type="button" id="modal-history-back-btn" class="btn">← Vissza</button>` : ""}
          <button type="button" id="modal-open-drawer-btn" class="btn btn-glossary">📖 Teljes Fogalomtár</button>
        </div>
        <button type="button" id="modal-close-footer-btn" class="btn">Bezárás</button>
      </div>
    `;

    const histBackBtn = document.getElementById("modal-history-back-btn");
    if (histBackBtn) histBackBtn.addEventListener("click", stepBackModalHistory);
    const openDrawerBtn = document.getElementById("modal-open-drawer-btn");
    if (openDrawerBtn) {
      openDrawerBtn.addEventListener("click", () => {
        closeGlossaryModal();
        openGlossaryDrawer();
      });
    }
    const closeFooterBtn = document.getElementById("modal-close-footer-btn");
    if (closeFooterBtn) closeFooterBtn.addEventListener("click", closeGlossaryModal);

    showGlossaryModal();
  }

  function showGlossaryModal() {
    rememberOpener(els.glossaryModal);
    const wasHidden = els.glossaryModal.classList.contains("hidden");
    els.glossaryModal.classList.remove("hidden");
    if (wasHidden) focusInto(els.glossaryModal, els.glossaryModalClose);
    if (els.glossaryModalBody) els.glossaryModalBody.scrollTop = 0;
  }

  function openGlossaryDrawer() {
    if (!els.glossaryDrawer) return;
    rememberOpener(els.glossaryDrawer);
    if (els.glossaryDrawerTitle) {
      els.glossaryDrawerTitle.textContent = `Fogalomtár A–Z (${(GLOSSARY.TERMS || []).length} fogalom)`;
    }
    renderGlossaryDrawer();
    els.glossaryDrawer.classList.remove("hidden");
    if (els.glossarySearchInput) {
      els.glossarySearchInput.value = state.glossaryDrawerQuery;
    }
    focusInto(els.glossaryDrawer, els.glossarySearchInput);
  }

  function renderGlossaryDrawer() {
    if (!els.glossaryDrawerBody || !els.glossaryCatFilters) return;
    const allTerms = (GLOSSARY.TERMS || [])
      .slice()
      .sort((a, b) => glossarySortKey(a.term).localeCompare(glossarySortKey(b.term), "hu"));

    const counts = new Map();
    allTerms.forEach((t) => counts.set(t.category, (counts.get(t.category) || 0) + 1));

    els.glossaryCatFilters.innerHTML = `
      <button type="button" class="quiz-filter-pill ${state.glossaryDrawerCat === "all" ? "active" : ""}" data-gcat="all">
        Mind (${allTerms.length})
      </button>
      ${(GLOSSARY.CATEGORIES || [])
        .map(
          (c) =>
            `<button type="button" class="quiz-filter-pill ${state.glossaryDrawerCat === c.id ? "active" : ""}" data-gcat="${escapeHtml(c.id)}">${escapeHtml(c.label)} (${counts.get(c.id) || 0})</button>`
        )
        .join("")}
    `;

    els.glossaryCatFilters.querySelectorAll("[data-gcat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.glossaryDrawerCat = btn.getAttribute("data-gcat");
        renderGlossaryDrawer();
      });
    });

    const q = state.glossaryDrawerQuery.trim().toLowerCase();
    const filtered = allTerms.filter((t) => {
      if (state.glossaryDrawerCat !== "all" && t.category !== state.glossaryDrawerCat) return false;
      if (!q) return true;
      const haystack = [t.term, t.short, t.detail, ...(t.aliases || [])].join(" ").toLowerCase();
      return haystack.includes(q);
    });

    if (!filtered.length) {
      els.glossaryDrawerBody.innerHTML = `<div class="glossary-callout">Nincs találat a szűrésre: „${escapeHtml(state.glossaryDrawerQuery)}”.</div>`;
      return;
    }

    // Kezdőbetű szerinti csoportosítás (A–Z tájékozódás)
    let lastLetter = "";
    const cardsHtml = filtered
      .map((t) => {
        const letter = glossarySortKey(t.term).charAt(0).toUpperCase();
        const header = letter !== lastLetter ? `<div class="glossary-letter" aria-hidden="true">${escapeHtml(letter)}</div>` : "";
        lastLetter = letter;
        return `${header}
          <button type="button" class="glossary-card" data-drawer-term="${escapeHtml(t.id)}">
            <span class="badge badge-cat">${escapeHtml(GLOSSARY_CAT_MAP.get(t.category) || "")}</span>
            <span class="glossary-card-title">${escapeHtml(t.term)}</span>
            <span class="glossary-card-short">${escapeHtml(t.short)}</span>
          </button>`;
      })
      .join("");
    els.glossaryDrawerBody.innerHTML = `
      <p class="glossary-count">${filtered.length} fogalom${q ? ` a(z) „${escapeHtml(state.glossaryDrawerQuery)}” keresésre` : ""}</p>
      <div class="glossary-drawer-list">${cardsHtml}</div>
    `;

    els.glossaryDrawerBody.querySelectorAll("[data-drawer-term]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openGlossaryTerm(btn.getAttribute("data-drawer-term"), { fromDrawer: true });
      });
    });
  }

  function buildSearchIndex() {
    const list = [];
    DATA.TREES.forEach((tree) => {
      const vars = tree.variants || [{ id: "default" }];
      vars.forEach((v) => {
        const root = tree.roots[v.id] || Object.values(tree.roots)[0];
        flattenTree(root).forEach(({ node }) => {
          list.push({
            treeId: tree.id,
            variantId: v.id,
            treeTitle: tree.shortTitle,
            nodeId: node.id,
            name: node.name,
            hun: node.hun || "",
            genera: node.genera || [],
            innovations: node.innovations || [],
            haystack: [
              node.name,
              node.hun || "",
              node.quickTake || "",
              ...(node.genera || []),
              ...(node.innovations || []),
              ...(node.synapomorphies || [])
            ]
              .join(" ")
              .toLowerCase()
          });
        });
      });
    });
    return list;
  }

  const SEARCH_INDEX = buildSearchIndex();

  // Fogalomtár-tételek is kereshetők a fejléc keresőjéből
  const TERM_SEARCH_INDEX = (GLOSSARY.TERMS || []).map((t) => ({
    termId: t.id,
    term: t.term,
    short: t.short || "",
    haystack: [t.term, ...(t.aliases || []), t.short || ""].join(" ").toLowerCase()
  }));

  let searchActiveIdx = -1;

  function setSearchActive(idx) {
    const items = Array.from(els.searchResults.querySelectorAll(".search-item[data-search-kind]"));
    if (!items.length) return;
    searchActiveIdx = (idx + items.length) % items.length;
    items.forEach((it, i) => {
      const on = i === searchActiveIdx;
      it.classList.toggle("kbd-active", on);
      it.setAttribute("aria-selected", on ? "true" : "false");
      if (on) it.scrollIntoView({ block: "nearest" });
    });
  }

  function closeSearchResults() {
    els.searchResults.classList.add("hidden");
    els.searchInput.setAttribute("aria-expanded", "false");
    searchActiveIdx = -1;
  }

  function handleSearch() {
    const q = els.searchInput.value.trim().toLowerCase();
    searchActiveIdx = -1;
    if (!q) {
      closeSearchResults();
      els.searchResults.innerHTML = "";
      return;
    }
    const matches = [];
    const seen = new Set();
    for (const item of SEARCH_INDEX) {
      if (item.haystack.includes(q)) {
        const key = `${item.treeId}:${item.nodeId}`;
        if (seen.has(key)) continue;
        seen.add(key);
        matches.push(item);
        if (matches.length >= 12) break;
      }
    }
    const termMatches = TERM_SEARCH_INDEX.filter((t) => t.haystack.includes(q))
      .sort((a, b) => (b.term.toLowerCase().includes(q) ? 1 : 0) - (a.term.toLowerCase().includes(q) ? 1 : 0))
      .slice(0, 6);

    if (!matches.length && !termMatches.length) {
      els.searchResults.innerHTML = `<div class="search-item" style="color:var(--ink-muted)">Nincs találat: „${escapeHtml(els.searchInput.value)}”</div>`;
      els.searchResults.classList.remove("hidden");
      els.searchInput.setAttribute("aria-expanded", "true");
      return;
    }

    const nodeHtml = matches
      .map(
        (m) => `
      <button type="button" class="search-item" role="option" data-search-kind="node" data-st="${escapeHtml(m.treeId)}" data-sv="${escapeHtml(m.variantId)}" data-sn="${escapeHtml(m.nodeId)}">
        <div style="display:flex;justify-content:space-between;gap:8px;font-weight:700;font-size:13px;">
          <span>${escapeHtml(m.name)}</span>
          <span style="font-size:11px;color:var(--ink-muted);font-weight:600;">${escapeHtml(m.treeTitle)}</span>
        </div>
        <div style="font-size:11.5px;color:var(--ink-muted);margin-top:2px;">
          ${m.hun ? escapeHtml(m.hun) + " · " : ""}${
          m.genera.length ? escapeHtml(m.genera.slice(0, 4).join(", ")) : escapeHtml(m.innovations.slice(0, 2).join(", "))
        }
        </div>
      </button>
    `
      )
      .join("");

    const termHtml = termMatches
      .map(
        (t) => `
      <button type="button" class="search-item" role="option" data-search-kind="term" data-sterm="${escapeHtml(t.termId)}">
        <div style="display:flex;justify-content:space-between;gap:8px;font-weight:700;font-size:13px;">
          <span>${escapeHtml(t.term)}</span>
          <span style="font-size:11px;color:var(--accent);font-weight:600;">📚 Fogalom</span>
        </div>
        <div style="font-size:11.5px;color:var(--ink-muted);margin-top:2px;">${escapeHtml(t.short.length > 110 ? t.short.slice(0, 108) + "…" : t.short)}</div>
      </button>`
      )
      .join("");

    els.searchResults.innerHTML = `
      ${matches.length ? `<div class="search-group-label">Kládok a kladogramokon (${matches.length})</div>${nodeHtml}` : ""}
      ${termMatches.length ? `<div class="search-group-label">Fogalomtár (${termMatches.length})</div>${termHtml}` : ""}
    `;
    els.searchResults.classList.remove("hidden");
    els.searchInput.setAttribute("aria-expanded", "true");

    els.searchResults.querySelectorAll("[data-st]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tId = btn.getAttribute("data-st");
        const vId = btn.getAttribute("data-sv");
        const nId = btn.getAttribute("data-sn");
        if (vId && vId !== "default") state.variantByTree[tId] = vId;
        closeSearchResults();
        els.searchInput.blur();
        jumpTo(tId, nId);
      });
    });
    els.searchResults.querySelectorAll("[data-sterm]").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeSearchResults();
        openGlossaryTerm(btn.getAttribute("data-sterm"), { resetHistory: true });
      });
    });
  }

  function handleSearchKeydown(ev) {
    const open = !els.searchResults.classList.contains("hidden");
    if (ev.key === "ArrowDown") {
      if (!open) handleSearch();
      ev.preventDefault();
      setSearchActive(searchActiveIdx + 1);
    } else if (ev.key === "ArrowUp") {
      ev.preventDefault();
      setSearchActive(searchActiveIdx - 1);
    } else if (ev.key === "Enter") {
      const items = Array.from(els.searchResults.querySelectorAll(".search-item[data-search-kind]"));
      const target = items[searchActiveIdx >= 0 ? searchActiveIdx : 0];
      if (open && target) {
        ev.preventDefault();
        target.click();
      }
    } else if (ev.key === "Escape" && open) {
      ev.stopPropagation();
      closeSearchResults();
    }
  }

  function zoomBy(factor, relX = 0.5, relY = 0.5) {
    const { x, y, w, h } = state.viewBox;
    const nw = Math.max(260, Math.min(state.baseBox.w * 2.4, w * factor));
    const nh = Math.max(200, Math.min(state.baseBox.h * 2.4, h * factor));
    state.viewBox = {
      x: x + (w - nw) * relX,
      y: y + (h - nh) * relY,
      w: nw,
      h: nh
    };
    updateViewBox();
  }

  function updateNavHeight() {
    const nav = document.querySelector(".sticky-nav");
    if (nav) {
      document.documentElement.style.setProperty("--nav-h", `${nav.offsetHeight}px`);
    }
  }

  function renderAll(autoFit = false) {
    renderTopicBar();
    updateNavHeight();
    renderStoryBar();
    renderCladogram(autoFit);
    renderInspector();
    renderTimeline();
    renderRelations();
    renderTables();
    renderQuiz();
  }

  function getTouchDistance(t1, t2) {
    return Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
  }

  function bindEvents() {
    document.querySelectorAll(".mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => setMode(btn.getAttribute("data-mode")));
    });

    if (els.recallMaskNames) {
      els.recallMaskNames.addEventListener("click", () => {
        state.maskNames = !state.maskNames;
        if (!state.maskNames && !state.maskInnovations) state.maskInnovations = true;
        renderCladogram(false);
        renderInspector();
        renderTimeline();
      });
    }
    if (els.recallMaskInnos) {
      els.recallMaskInnos.addEventListener("click", () => {
        state.maskInnovations = !state.maskInnovations;
        if (!state.maskNames && !state.maskInnovations) state.maskNames = true;
        renderCladogram(false);
        renderInspector();
        renderTimeline();
      });
    }
    if (els.recallRevealAll) els.recallRevealAll.addEventListener("click", revealAllRecall);
    if (els.recallHideAll) els.recallHideAll.addEventListener("click", hideAllRecall);
    if (els.recallRandomBtn) els.recallRandomBtn.addEventListener("click", pickRandomNode);

    if (els.storyModeBtn) {
      els.storyModeBtn.addEventListener("click", () => toggleStoryMode(false));
    }

    if (els.diagramGuideBtn) {
      els.diagramGuideBtn.addEventListener("click", () => openDiagramGuide(state.treeId));
    }

    document.querySelectorAll("[data-section-guide]").forEach((btn) => {
      btn.addEventListener("click", () => openSectionGuide(btn.getAttribute("data-section-guide")));
    });

    if (els.openGlossaryBtn) {
      els.openGlossaryBtn.addEventListener("click", openGlossaryDrawer);
    }

    if (els.glossaryModalClose) els.glossaryModalClose.addEventListener("click", closeGlossaryModal);
    if (els.glossaryDrawerClose) els.glossaryDrawerClose.addEventListener("click", closeGlossaryDrawer);
    if (els.contextPopoverClose) els.contextPopoverClose.addEventListener("click", closeContextPopover);
    if (els.returnPill) {
      els.returnPill.addEventListener("click", () => {
        const ret = state.jumpReturn;
        if (!ret) return;
        state.jumpReturn = null;
        renderReturnPill();
        if (ret.tab) switchTab(ret.tab);
        window.scrollTo({ top: ret.scrollY || 0, behavior: "smooth" });
      });
    }
    document.querySelectorAll("[data-close-modal]").forEach((el) => el.addEventListener("click", closeGlossaryModal));
    document.querySelectorAll("[data-close-drawer]").forEach((el) => el.addEventListener("click", closeGlossaryDrawer));

    if (els.glossarySearchInput) {
      els.glossarySearchInput.addEventListener("input", () => {
        state.glossaryDrawerQuery = els.glossarySearchInput.value;
        renderGlossaryDrawer();
      });
    }

    // Tab-csapda a nyitott párbeszédablakban
    document.addEventListener("keydown", (ev) => {
      if (ev.key !== "Tab") return;
      const dlg = getOpenDialog();
      if (!dlg) return;
      const focusables = Array.from(
        dlg.querySelectorAll('button:not([disabled]), input, [href], [tabindex]:not([tabindex="-1"])')
      ).filter((el) => el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!dlg.contains(document.activeElement)) {
        ev.preventDefault();
        first.focus();
      } else if (ev.shiftKey && document.activeElement === first) {
        ev.preventDefault();
        last.focus();
      } else if (!ev.shiftKey && document.activeElement === last) {
        ev.preventDefault();
        first.focus();
      }
    });

    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") {
        if (els.contextPopover && !els.contextPopover.classList.contains("hidden")) {
          closeContextPopover();
        } else if (els.glossaryModal && !els.glossaryModal.classList.contains("hidden")) {
          closeGlossaryModal();
        } else if (els.glossaryDrawer && !els.glossaryDrawer.classList.contains("hidden")) {
          closeGlossaryDrawer();
        }
      }
    });

    // Event delegation for auto-linked glossary terms across the entire app
    document.addEventListener("click", (ev) => {
      const termBtn = ev.target.closest(".glossary-term");
      if (termBtn) {
        ev.preventDefault();
        ev.stopPropagation();
        const termId = termBtn.getAttribute("data-term-id");
        if (termId) {
          if (termBtn.closest("#glossary-modal") || termBtn.closest("#glossary-drawer")) {
            openGlossaryTerm(termId);
          } else if (termBtn.closest("#context-popover")) {
            openGlossaryPopover(termId, state.popoverAnchorEl || termBtn);
          } else {
            openGlossaryPopover(termId, termBtn);
          }
        }
        return;
      }
      if (
        els.contextPopover &&
        !els.contextPopover.classList.contains("hidden") &&
        !ev.target.closest("#context-popover")
      ) {
        closeContextPopover();
      }
      if (!ev.target.closest(".search-wrap")) {
        closeSearchResults();
      }
    });

    const tabs = Array.from(document.querySelectorAll(".lower-tab"));
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => switchTab(tab.getAttribute("data-tab")));
      // WAI-ARIA fülek: ←/→ (Home/End) váltás
      tab.addEventListener("keydown", (ev) => {
        let next = null;
        if (ev.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
        else if (ev.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (ev.key === "Home") next = tabs[0];
        else if (ev.key === "End") next = tabs[tabs.length - 1];
        if (next) {
          ev.preventDefault();
          switchTab(next.getAttribute("data-tab"));
          next.focus();
        }
      });
    });

    els.toggleTicks.addEventListener("click", () => {
      state.showTicks = !state.showTicks;
      els.toggleTicks.classList.toggle("active", state.showTicks);
      els.toggleTicks.setAttribute("aria-pressed", state.showTicks ? "true" : "false");
      renderCladogram(false);
    });

    els.toggleParaphyly.addEventListener("click", () => {
      state.showParaphyly = !state.showParaphyly;
      els.toggleParaphyly.classList.toggle("active", state.showParaphyly);
      els.toggleParaphyly.setAttribute("aria-pressed", state.showParaphyly ? "true" : "false");
      // A nagyítás/pozíció megmarad; csak a vászon szélessége igazodik a zárójelekhez
      renderCladogram(false);
      renderInspector();
    });

    if (els.treeViewBtn) {
      els.treeViewBtn.addEventListener("click", () => {
        state.treeView = state.treeView === "list" ? "tree" : "list";
        state.treeViewUserSet = true;
        saveState();
        renderCladogram(true);
      });
    }

    document.getElementById("zoom-in").addEventListener("click", () => zoomBy(0.8));
    document.getElementById("zoom-out").addEventListener("click", () => zoomBy(1.25));
    document.getElementById("zoom-fit").addEventListener("click", () => {
      if (isViewFull()) fitReadable(state.selectedNodeId);
      else fitCladogram();
    });

    // Szélső nyilak: a látható rész ~60%-ával mozgatják a fát
    els.svgWrap.querySelectorAll("[data-pan], [data-pan-y]").forEach((btn) => {
      btn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        const dx = Number(btn.getAttribute("data-pan") || 0);
        const dy = Number(btn.getAttribute("data-pan-y") || 0);
        const v = state.viewBox;
        const b = state.baseBox;
        if (dx) v.x = Math.max(Math.min(v.x + dx * v.w * 0.6, b.w - v.w), Math.min(0, (b.w - v.w) / 2));
        if (dy) v.y = Math.max(Math.min(v.y + dy * v.h * 0.6, b.h - v.h), Math.min(0, (b.h - v.h) / 2));
        updateViewBox();
      });
      btn.addEventListener("mousedown", (ev) => ev.stopPropagation());
    });

    // Billentyűzetes navigáció a fán: ← ős, → első alág, ↑/↓ testvérek
    els.svg.addEventListener("keydown", (ev) => {
      const g = ev.target.closest && ev.target.closest('[data-kind="node"]');
      if (!g || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(ev.key)) return;
      const root = getRootNode();
      const entry = findNodeEntry(root, g.getAttribute("data-node-id"));
      if (!entry) return;
      let targetId = null;
      if (ev.key === "ArrowLeft" && entry.parent) targetId = entry.parent.id;
      else if (ev.key === "ArrowRight" && entry.node.children && entry.node.children.length) targetId = entry.node.children[0].id;
      else if ((ev.key === "ArrowUp" || ev.key === "ArrowDown") && entry.parent) {
        const sibs = entry.parent.children;
        const idx = sibs.findIndex((c) => c.id === entry.node.id);
        const nIdx = idx + (ev.key === "ArrowDown" ? 1 : -1);
        if (nIdx >= 0 && nIdx < sibs.length) targetId = sibs[nIdx].id;
      }
      if (!targetId) return;
      ev.preventDefault();
      const nextG = els.svg.querySelector(`[data-node-id="${CSS.escape(targetId)}"][data-kind="node"]`);
      centerOnNode(targetId, { onlyIfHidden: true });
      if (nextG) nextG.focus({ preventScroll: true });
    });

    // Sztori-módban ←/→ lapoz (ha nem szövegmezőben gépelünk)
    document.addEventListener("keydown", (ev) => {
      if (!state.storyActive || getOpenDialog()) return;
      if (ev.target.closest && ev.target.closest("input, textarea, #cladogram-svg, .lower-tab")) return;
      if (ev.key === "ArrowRight") {
        const b = document.getElementById("story-next-btn");
        if (b && !b.disabled) {
          ev.preventDefault();
          b.click();
        }
      } else if (ev.key === "ArrowLeft") {
        const b = document.getElementById("story-prev-btn");
        if (b && !b.disabled) {
          ev.preventDefault();
          b.click();
        }
      }
    });

    if (els.treeMapBar) els.treeMapBar.addEventListener("scroll", updateTreeMapFades, { passive: true });

    els.svgWrap.addEventListener(
      "wheel",
      (ev) => {
        if (!ev.ctrlKey) return;
        ev.preventDefault();
        const f = ev.deltaY < 0 ? 0.88 : 1.14;
        const r = els.svgWrap.getBoundingClientRect();
        zoomBy(f, (ev.clientX - r.left) / r.width, (ev.clientY - r.top) / r.height);
      },
      { passive: false }
    );

    els.svgWrap.addEventListener("mousedown", (ev) => {
      if (ev.target.closest(".leaf-card, .internal-pill, .inno-badge, .node-info-btn, .touch-node-sheet")) return;
      state.isPanning = true;
      state.panStart = { x: ev.clientX, y: ev.clientY, box: { ...state.viewBox } };
    });

    window.addEventListener("mousemove", (ev) => {
      if (!state.isPanning || !state.panStart) return;
      const r = els.svgWrap.getBoundingClientRect();
      const dx = ((ev.clientX - state.panStart.x) / r.width) * state.panStart.box.w;
      const dy = ((ev.clientY - state.panStart.y) / r.height) * state.panStart.box.h;
      state.viewBox.x = state.panStart.box.x - dx;
      state.viewBox.y = state.panStart.box.y - dy;
      updateViewBox();
    });

    window.addEventListener("mouseup", () => {
      state.isPanning = false;
      state.panStart = null;
    });

    // iPad Touch Ergonomics: 2-finger pinch-zoom + 1-finger panning without blocking page scroll outside SVG
    let touchPan = null;
    let pinchStart = null;

    els.svgWrap.addEventListener(
      "touchstart",
      (ev) => {
        state.isTouch = true;
        hideTooltip();
        if (ev.touches.length === 2) {
          ev.preventDefault();
          touchPan = null;
          const t1 = ev.touches[0];
          const t2 = ev.touches[1];
          pinchStart = {
            dist: Math.max(10, getTouchDistance(t1, t2)),
            midX: (t1.clientX + t2.clientX) / 2,
            midY: (t1.clientY + t2.clientY) / 2,
            box: { ...state.viewBox }
          };
          return;
        }
        if (ev.touches.length === 1) {
          pinchStart = null;
          if (ev.target.closest(".leaf-card, .internal-pill, .inno-badge, .node-info-btn, .touch-node-sheet")) return;
          touchPan = {
            x: ev.touches[0].clientX,
            y: ev.touches[0].clientY,
            box: { ...state.viewBox }
          };
        }
      },
      { passive: false }
    );

    els.svgWrap.addEventListener(
      "touchmove",
      (ev) => {
        const r = els.svgWrap.getBoundingClientRect();
        if (ev.touches.length === 2 && pinchStart) {
          ev.preventDefault();
          const t1 = ev.touches[0];
          const t2 = ev.touches[1];
          const newDist = Math.max(10, getTouchDistance(t1, t2));
          const scale = pinchStart.dist / newDist;
          const nw = Math.max(260, Math.min(state.baseBox.w * 2.4, pinchStart.box.w * scale));
          const nh = Math.max(200, Math.min(state.baseBox.h * 2.4, pinchStart.box.h * scale));
          const relX = Math.min(1, Math.max(0, (pinchStart.midX - r.left) / r.width));
          const relY = Math.min(1, Math.max(0, (pinchStart.midY - r.top) / r.height));
          const newMidX = (t1.clientX + t2.clientX) / 2;
          const newMidY = (t1.clientY + t2.clientY) / 2;
          const panDx = ((newMidX - pinchStart.midX) / r.width) * nw;
          const panDy = ((newMidY - pinchStart.midY) / r.height) * nh;
          state.viewBox = {
            x: pinchStart.box.x + (pinchStart.box.w - nw) * relX - panDx,
            y: pinchStart.box.y + (pinchStart.box.h - nh) * relY - panDy,
            w: nw,
            h: nh
          };
          updateViewBox();
          return;
        }

        if (touchPan && ev.touches.length === 1) {
          const dxPx = ev.touches[0].clientX - touchPan.x;
          const dyPx = ev.touches[0].clientY - touchPan.y;
          const isZoomed = state.viewBox.w < state.baseBox.w * 0.96;
          if (isZoomed) {
            if (Math.hypot(dxPx, dyPx) > 4) ev.preventDefault();
            state.viewBox.x = touchPan.box.x - (dxPx / r.width) * touchPan.box.w;
            state.viewBox.y = touchPan.box.y - (dyPx / r.height) * touchPan.box.h;
            updateViewBox();
          } else if (Math.abs(dxPx) > Math.abs(dyPx) && Math.abs(dxPx) > 6) {
            ev.preventDefault();
            state.viewBox.x = touchPan.box.x - (dxPx / r.width) * touchPan.box.w;
            updateViewBox();
          }
        }
      },
      { passive: false }
    );

    els.svgWrap.addEventListener("touchend", (ev) => {
      if (ev.touches.length < 2) pinchStart = null;
      if (ev.touches.length === 0) touchPan = null;
    });

    document.querySelectorAll("[data-tl-scope]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.timelineScope = btn.getAttribute("data-tl-scope");
        document.querySelectorAll("[data-tl-scope]").forEach((b) => b.classList.toggle("active", b === btn));
        renderTimeline();
      });
    });

    els.searchInput.addEventListener("input", handleSearch);
    els.searchInput.addEventListener("keydown", handleSearchKeydown);
    els.searchInput.addEventListener("focus", () => {
      if (els.searchInput.value.trim()) handleSearch();
    });

    els.themeToggle.addEventListener("click", () => {
      const rootEl = document.documentElement;
      rootEl.setAttribute("data-theme", rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark");
      updateThemeToggleLabel();
      saveState();
    });

    // Átméretezéskor (pl. tablet elforgatása) a fa újraillesztése
    let resizeTimer = null;
    let lastWidth = window.innerWidth;
    window.addEventListener("resize", () => {
      updateNavHeight();
      renderTouchNodeSheet();
      updateTreeMapFades();
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (Math.abs(window.innerWidth - lastWidth) < 40) return;
        lastWidth = window.innerWidth;
        if (state.treeView === "tree") renderCladogram(true);
      }, 180);
    });
  }

  function updateThemeToggleLabel() {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    els.themeToggle.setAttribute("aria-label", dark ? "Váltás világos témára" : "Váltás sötét témára");
    els.themeToggle.setAttribute("title", dark ? "Világos téma" : "Sötét téma");
  }

  function initTheme() {
    let theme = STORED.theme;
    if (theme !== "dark" && theme !== "light") {
      theme = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    document.documentElement.setAttribute("data-theme", theme);
    updateThemeToggleLabel();
  }

  window.openGlossaryTerm = openGlossaryTerm;
  window.openDiagramGuide = openDiagramGuide;
  window.openSectionGuide = openSectionGuide;

  // Public clean API hooks
  window.ATLAS_APP = {
    getState: () => state,
    selectNode,
    jumpTo,
    switchTab,
    renderInspector,
    renderCladogram,
    formatRichText,
    openGlossaryTerm,
    openGlossaryPopover,
    openCladePreviewPopover,
    closeContextPopover,
    openDiagramGuide,
    openSectionGuide,
    openGlossaryDrawer,
    toggleStoryMode
  };

  initTheme();
  bindEvents();
  switchTab(state.activeTab);
  renderAll(true);
  if (state.scrollToLowerOnLoad) {
    window.setTimeout(() => {
      const lower = document.getElementById("sec-lower");
      if (lower) lower.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 250);
  }
})();
