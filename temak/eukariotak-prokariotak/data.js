// Adatbázis: Az Élővilág Sokfélesége — Prokarióták & Eukarióták
// Az élet fája (két- vs. háromdoménes modell), Bacteria, Archaea, az eukarióta sejt eredete és az eukarióta szupercsoportok.
// Génusz-szinten (fajnevek nélkül); a csoportnevek a mai (GTDB / ISP 2021, Adl et al. 2019, Burki et al. 2020) nevezéktant követik,
// zárójelben a régi, tankönyvi nevekkel.

window.ATLAS_DATA = {
  CONFIG: {
    STORAGE_KEY: "elovsokf-prokeuk-atlas-v1",
    TREE_MAP_ORDER: [
      { id: "domains", label: "1. Nagy kép (Az élet fája)", color: "var(--accent)", isRoot: true },
      { id: "bacteria", label: "2. Baktériumok", color: "var(--c-bac)" },
      { id: "archaea", label: "3. Archeák & Asgard", color: "var(--c-arch)" },
      { id: "eukaryotes", label: "4. Eukarióta szupercsoportok", color: "var(--c-euk)" },
      { id: "sar", label: "5. SAR, Haptista & Cryptista", color: "var(--c-sar)" },
      { id: "excavates", label: "6. Exkavátumok & Amoebozoa", color: "var(--c-discoba)" },
      { id: "opisthokonta", label: "7. Gombák & Állatok rokonsága", color: "var(--c-opistho)" }
    ],
    DETAIL_LINKS: {
      bacteria_2d: "bacteria",
      bacteria_3d: "bacteria",
      dpann_2d: "archaea",
      eury_2d: "archaea",
      tack_2d: "archaea",
      asgard_rest_2d: "archaea",
      archaea_3d: "archaea",
      eukaryota_2d: "eukaryotes",
      eukarya_3d: "eukaryotes",
      euk_link_arch: "eukaryotes",
      amoebozoa_sum: "excavates",
      opisthokonta_sum: "opisthokonta",
      sar_sum: "sar",
      haptista_sum: "sar",
      cryptista_sum: "sar",
      discoba_sum: "excavates",
      metamonada_sum: "excavates"
    },
    PARA_GRADE_NODE_IDS: ["methanogen_grade", "asgard_rest_2d", "asgard_rest_arch", "zygo_grade"],
    DEFAULT_VARIANTS: { domains: "two_domain" },
    INFO_TERM_ALIASES: {},
    ERA_SCALE_LABEL: "Földtörténeti lépték (4,2 Ga → 0 Ma)",
    SYMBIOSIS_HEADING: "Endoszimbiózisok és kulcs-együttélések (a sejtek „összeolvadásai”)",
    COLORS: {
      bacteria: "var(--c-bac)",
      terra: "var(--c-terra)",
      gracili: "var(--c-gracili)",
      cyano: "var(--c-cyano)",
      archaea: "var(--c-arch)",
      dpann: "var(--c-dpann)",
      eury: "var(--c-eury)",
      tack: "var(--c-tack)",
      asgard: "var(--c-asgard)",
      eukarya: "var(--c-euk)",
      amorphea: "var(--c-amorphea)",
      amoebozoa: "var(--c-amoebozoa)",
      opistho: "var(--c-opistho)",
      fungi: "var(--c-fungi)",
      holozoa: "var(--c-holozoa)",
      diapho: "var(--c-diapho)",
      archaeplastida: "var(--c-archaeplastida)",
      sar: "var(--c-sar)",
      strameno: "var(--c-strameno)",
      alveo: "var(--c-alveo)",
      rhizaria: "var(--c-rhizaria)",
      hapto: "var(--c-hapto)",
      crypto: "var(--c-crypto)",
      discoba: "var(--c-discoba)",
      metamonada: "var(--c-metamonada)"
    },
    GEOLOGICAL_ERAS: [
      { id: "hadean", label: "Hadeikum–Eoarchaikum", span: "4,6–3,6 Ga", minMa: 3600, maxMa: 4600, weight: 12, bg: "color-mix(in srgb, var(--c-dpann) 16%, var(--surface))" },
      { id: "paleoarch", label: "Paleo–Mezoarchaikum", span: "3,6–2,8 Ga", minMa: 2800, maxMa: 3600, weight: 13, bg: "color-mix(in srgb, var(--c-arch) 13%, var(--surface))" },
      { id: "neoarch", label: "Neoarchaikum", span: "2,8–2,5 Ga", minMa: 2500, maxMa: 2800, weight: 10, bg: "color-mix(in srgb, var(--c-cyano) 14%, var(--surface))" },
      { id: "paleoprot", label: "Paleoproterozoikum", span: "2,5–1,6 Ga", minMa: 1600, maxMa: 2500, weight: 16, bg: "color-mix(in srgb, var(--c-bac) 12%, var(--surface))" },
      { id: "mesoprot", label: "Mezoproterozoikum", span: "1,6–1,0 Ga", minMa: 1000, maxMa: 1600, weight: 14, bg: "color-mix(in srgb, var(--c-euk) 12%, var(--surface))" },
      { id: "neoprot", label: "Neoproterozoikum", span: "1000–541 Ma", minMa: 541, maxMa: 1000, weight: 14, bg: "color-mix(in srgb, var(--c-opistho) 13%, var(--surface))" },
      { id: "phanero", label: "Fanerozoikum", span: "541–0 Ma", minMa: 0, maxMa: 541, weight: 13, bg: "color-mix(in srgb, var(--c-sar) 15%, var(--surface))" }
    ]
  },

  TREES: [
    // =====================================================================
    // 1. NAGY KÉP — AZ ÉLET FÁJA (két- vs. háromdoménes modell)
    // =====================================================================
    {
      id: "domains",
      shortTitle: "1. Nagy kép (Az élet fája)",
      title: "Az élet fája: Bacteria, Archaea és az eukarióták helye",
      subtitle: "A LUCA-tól a két nagy prokarióta doménig — és a kérdés, hogy az eukarióták önálló harmadik domént alkotnak-e, vagy az archeák közül (az Asgard-ágból) erednek.",
      pdfRef: "Woese et al. 1990; Hug et al. 2016; Eme et al. 2023 (Nature)",
      variants: [
        { id: "two_domain", label: "Két domén (Asgard / eocita modell, Eme et al. 2023)" },
        { id: "three_domain", label: "Három domén (Woese et al. 1990, 16S/18S rRNS)" }
      ],
      paraphylyGroups: [
        { id: "p-prok-2d", variantId: "two_domain", label: "„Prokarióták” (parafiletikus)", nodeIds: ["bacteria_2d", "dpann_2d", "eury_2d", "tack_2d", "asgard_rest_2d", "hodarchaeales_2d"] },
        { id: "p-arch-2d", variantId: "two_domain", label: "„Archaea” eukarióták nélkül", nodeIds: ["dpann_2d", "eury_2d", "tack_2d", "asgard_rest_2d", "hodarchaeales_2d"] },
        { id: "p-prok-3d", variantId: "three_domain", label: "„Prokarióták” (parafiletikus)", nodeIds: ["bacteria_3d", "eury_3d", "cren_3d"] }
      ],
      roots: {
        two_domain: {
          id: "luca_2d",
          name: "LUCA",
          hun: "Utolsó univerzális közös ős",
          group: "root",
          timeMa: 4200,
          timeLabel: "~4,2–3,8 Ga",
          era: "Hadeikum–Eoarchaikum",
          tick: "Genetikai kód + riboszóma",
          infoTermId: "luca",
          quickTake: "Minden ma élő sejt közös őse: már DNS-genommal, univerzális genetikai kóddal, riboszómával és membránba ágyazott ATP-szintázzal rendelkezett — de nem ő volt az első élőlény.",
          innovations: ["Univerzális genetikai kód (DNS → RNS → fehérje)", "Riboszóma (70S-típusú, ~30 univerzális r-fehérje)", "Kemiozmotikus ATP-szintáz", "Wood–Ljungdahl-szerű CO₂-fixálás (valószínű)"],
          synapomorphies: [
            "A LUCA nem az első élőlény: előtte RNS-világ és számos kihalt vonal lehetett — ő csak a ma élő sejtek legutolsó közös őse.",
            "Rekonstrukció szerint (Weiss et al. 2016; Moody et al. 2024) anaerob, hidrogénhasznosító, termofil(?) prokarióta volt, hidrotermális környezetben.",
            "Két ágra válik: Bacteria és Archaea; az eukarióták a két-doménes modellben az Archaea ágon belül, az Asgard-csoportból erednek."
          ],
          genera: [],
          children: [
            {
              id: "bacteria_2d",
              name: "Bacteria (Baktériumok)",
              hun: "Valódi baktériumok",
              group: "bacteria",
              timeMa: 3700,
              timeLabel: "~3,8–3,5 Ga",
              era: "Eo–Paleoarchaikum",
              tick: "Peptidoglikán + észter-lipid",
              infoTermId: "peptidoglikan",
              quickTake: "Peptidoglikán (murein) sejtfal és észterkötésű, zsírsavláncú membránlipidek jellemzik őket; ide tartozik a mitokondrium és a kloroplasztisz őse is.",
              innovations: ["Peptidoglikán (murein) sejtfal", "Észterkötésű G3P-foszfolipidek (zsírsavak)", "Bakteriális (fehérjeláncos) flagellum"],
              synapomorphies: [
                "Fehérjeszintézis N-formil-metioninnal indul; RNS-polimerázuk egyszerű (5 alegység).",
                "Részletesen a 2. kladogramon (Terrabacteria vs. Gracilicutes)."
              ],
              genera: ["Escherichia", "Bacillus"]
            },
            {
              id: "archaea_sl_2d",
              name: "Archaea s.l. (Archaea + Eukaryota)",
              hun: "Archeák és a belőlük eredő eukarióták",
              group: "archaea",
              timeMa: 3600,
              timeLabel: "~3,8–3,5 Ga",
              era: "Eo–Paleoarchaikum",
              tick: "Eukarióta-szerű információs gépezet",
              quickTake: "Az archeák és az eukarióták közös ága: DNS-replikációjuk, átírásuk (TBP, TFB, sokalegységes RNS-polimeráz) és hisztonjaik egymáshoz hasonlítanak, nem a baktériumokéhoz.",
              innovations: ["Sokalegységes RNS-polimeráz + TATA-kötő fehérje (TBP)", "Hisztonok (nukleoszóma-szerű csomagolás)", "Metioninnal induló transzláció"],
              synapomorphies: [
                "Az információs gének (replikáció, transzkripció, transzláció) alapján az eukarióták egyértelműen az archeák rokonai.",
                "Az eukarióták metabolikus (operatív) génjeinek nagy része viszont bakteriális eredetű — főleg a mitokondrium-ősből."
              ],
              genera: [],
              children: [
                {
                  id: "dpann_2d",
                  name: "DPANN",
                  hun: "Törpe archeák",
                  group: "dpann",
                  tick: "Redukált genom",
                  quickTake: "Apró sejtű, erősen leegyszerűsödött genomú archeák, amelyek többnyire más archeákon élősködnek; helyük a fán bizonytalan.",
                  innovations: ["Ultrakicsi sejtek (< 0,5 µm)", "Episzimbionta életmód"],
                  synapomorphies: ["Hosszú ágaik miatt a fa tövére „húzódhatnak” (hosszúág-vonzás) — valódi helyük vitatott."],
                  genera: ["Nanoarchaeum"]
                },
                {
                  id: "eury_2d",
                  name: "Euryarchaeota (Methanobacteriota s.l.)",
                  hun: "Metanogének, halofilek & rokonaik",
                  group: "eury",
                  tick: "Metanogenezis",
                  quickTake: "Ide tartozik az összes klasszikus metántermelő archeon és a sókedvelő Halobacteria; a metanogenezis kizárólag archeákra jellemző anyagcsere.",
                  innovations: ["Metanogenezis (metil-koenzim-M-reduktáz)", "Bakteriorodopszin (Halobacteria)"],
                  synapomorphies: ["Részletesen a 3. kladogramon."],
                  genera: ["Methanobrevibacter", "Halobacterium"]
                },
                {
                  id: "proteoarch_2d",
                  name: "Proteoarchaeota (TACK + Asgard)",
                  hun: "TACK-szupercsoport és Asgard archeák",
                  group: "archaea",
                  tick: "Eukarióta-szignatúra fehérjék",
                  quickTake: "A TACK-archeák és az Asgard-archeák közös ága; génjeik között egyre több, korábban csak eukariótákból ismert fehérje (ESP) bukkan fel.",
                  innovations: ["ESCRT-III membránhasító rendszer", "Topoizomeráz IB, RNS-pol A' alegység"],
                  synapomorphies: ["Az eocita-hipotézis (Lake 1984) magja: az eukarióták a „Crenarchaeota-szerű” archeákhoz állnak közel — ma ezt az Asgard-csoport pontosítja."],
                  genera: [],
                  children: [
                    {
                      id: "tack_2d",
                      name: "TACK (Thermoproteota)",
                      hun: "Thaum-, Aig-, Cren-, Korarchaeota",
                      group: "tack",
                      tick: "Eocita-ág",
                      quickTake: "A hipertermofil Sulfolobus és rokonai, valamint az óceánok ammóniát oxidáló Thaumarchaeota-i tartoznak ide.",
                      innovations: ["ESCRT-alapú sejtosztódás (Sulfolobus)", "Ammónia-oxidáció (Thaumarchaeota)"],
                      synapomorphies: ["Részletesen a 3. kladogramon."],
                      genera: ["Sulfolobus", "Nitrosopumilus"]
                    },
                    {
                      id: "asgard_2d",
                      name: "Asgard archeák (Promethearchaeati)",
                      hun: "Az eukarióták legközelebbi archeális rokonai",
                      group: "asgard",
                      timeMa: 2200,
                      timeLabel: "~2,5–2,0 Ga",
                      era: "Paleoproterozoikum",
                      tick: "Aktin, ESCRT, kis GTPázok",
                      infoTermId: "asgard",
                      quickTake: "2015-ben fedezték fel őket tengerfenéki üledékből (Loki vára hidrotermális mező); genomjuk tele van „eukarióta” citoszkeleton- és membránforgalmi génekkel.",
                      innovations: ["Aktin- és profilin-homológok", "ESCRT-I/II/III", "Ras/Rab-szerű kis GTPázok", "Ubikvitin-rendszer"],
                      synapomorphies: [
                        "Az első tenyésztett képviselő (Prometheoarchaeum, Imachi et al. 2020) hosszú, elágazó sejtnyúlványokat növeszt, és H₂-fogyasztó partnerekkel szintrófiában él.",
                        "Eme et al. (2023): az eukarióták a Heimdallarchaeia-n belül, a Hodarchaeales testvéreként ágaznak le."
                      ],
                      genera: ["Prometheoarchaeum", "Lokiarchaeum"],
                      genusRoles: {
                        Prometheoarchaeum: "az első laborban tenyésztett Asgard-archeon (12 év munka, Imachi et al. 2020)",
                        Lokiarchaeum: "a Loki vára nevű hidrotermális mező üledékéből leírt első Asgard-genom (Spang et al. 2015)"
                      },
                      children: [
                        {
                          id: "asgard_rest_2d",
                          name: "Loki-, Thor-, Odinarchaeia",
                          hun: "„Bazális” Asgard-ágak (fokozat)",
                          group: "asgard",
                          tick: "ESP-k",
                          quickTake: "Az Asgard-archeák azon ágai, amelyek az eukarióták felé vezető vonal előtt ágaznak le.",
                          innovations: ["Tubulin-homológ (Odinarchaeia)", "Gelszolin-domének"],
                          synapomorphies: ["Parafiletikus összefoglaló: az eukarióták nem ezekből, hanem a Heimdallarchaeia ágból erednek."],
                          genera: []
                        },
                        {
                          id: "heimdall_2d",
                          name: "Heimdallarchaeia",
                          hun: "Az eukarióták testvérágát adó Asgard-osztály",
                          group: "asgard",
                          tick: "Aerob anyagcsere-gének",
                          quickTake: "Az Asgard-ágak közül ezek a legközelebbi rokonaink; anyagcsere-génjeik alapján oxigént is tolerálhattak — ez megkönnyíthette a mitokondrium-ős befogadását.",
                          innovations: ["Mikroaerofil légzési gének (lehetséges)"],
                          synapomorphies: ["Hodarchaeales + Eukaryota közös ága (Eme et al. 2023)."],
                          genera: [],
                          children: [
                            {
                              id: "hodarchaeales_2d",
                              name: "Hodarchaeales",
                              hun: "Eukarióta-testvér archeák",
                              group: "asgard",
                              tick: "Testvércsoport",
                              quickTake: "A jelenlegi legjobb becslés szerint ez a rend az eukarióták közvetlen archeális testvére.",
                              innovations: [],
                              synapomorphies: ["Kizárólag metagenomokból ismert (nem tenyésztett) csoport."],
                              genera: []
                            },
                            {
                              id: "eukaryota_2d",
                              name: "Eukaryota (Eukarióták)",
                              hun: "Sejtmagvas élőlények",
                              group: "eukarya",
                              timeMa: 1800,
                              timeLabel: "FECA ~2,0 Ga → LECA ~1,6–1,2 Ga",
                              era: "Paleo–Mezoproterozoikum",
                              tick: "Sejtmag + mitokondrium",
                              infoTermId: "eukariogenezis",
                              quickTake: "Egy Asgard-archeon és egy alfa-proteobaktérium egyesüléséből született kiméra: sejtmag, endomembránrendszer, mitokondrium és citoszkeleton jellemzi.",
                              innovations: ["Sejtmag (maghártya + magpórus)", "Mitokondrium (α-proteobaktériumból)", "Endomembránrendszer (ER, Golgi)", "Mitózis & meiózis"],
                              synapomorphies: ["Részletesen a 4–7. kladogramon (szupercsoportok)."],
                              genera: ["Saccharomyces"]
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        },
        three_domain: {
          id: "luca_3d",
          name: "LUCA (háromdoménes fa)",
          hun: "Utolsó univerzális közös ős",
          group: "root",
          timeMa: 4200,
          timeLabel: "~4,2–3,8 Ga",
          era: "Hadeikum–Eoarchaikum",
          tick: "Genetikai kód + riboszóma",
          infoTermId: "luca",
          quickTake: "Carl Woese a 16S/18S riboszomális RNS összehasonlításával 1977–1990 között három, egymással egyenrangú „ősi” vonalat (domént) írt le.",
          innovations: ["Univerzális genetikai kód", "Riboszóma", "ATP-szintáz"],
          synapomorphies: [
            "A háromdoménes fán az Archaea és az Eukarya testvércsoportok (közös ős: „Neomura”), az Archaea pedig önálló monofiletikus domén.",
            "A gyökér helyét a duplikált gének (pl. EF-Tu/EF-G) „kölcsönös gyökereztetése” adta meg: a Bacteria ágazik le elsőként."
          ],
          genera: [],
          children: [
            {
              id: "bacteria_3d",
              name: "Bacteria (Baktériumok)",
              hun: "Valódi baktériumok (Eubacteria)",
              group: "bacteria",
              timeMa: 3700,
              timeLabel: "~3,8–3,5 Ga",
              era: "Eo–Paleoarchaikum",
              tick: "Peptidoglikán + észter-lipid",
              innovations: ["Peptidoglikán sejtfal", "Észter-lipidek"],
              synapomorphies: ["Woese régi nevén „Eubacteria”."],
              genera: ["Escherichia"]
            },
            {
              id: "neomura_3d",
              name: "Neomura (Archaea + Eukarya)",
              hun: "Archeák és eukarióták közös ága",
              group: "archaea",
              tick: "Hisztonok, sokalegységes RNS-pol",
              quickTake: "A háromdoménes modellben az archeák és az eukarióták két, egymás mellett fejlődő testvérág.",
              innovations: ["Sokalegységes RNS-polimeráz", "Hisztonok", "Intron-szerű elemek"],
              synapomorphies: ["Cavalier-Smith „Neomura” elnevezése: a peptidoglikán elvesztése után „új falú” sejtek."],
              genera: [],
              children: [
                {
                  id: "archaea_3d",
                  name: "Archaea (Archeák)",
                  hun: "Archeák (régen „Archaebacteria”)",
                  group: "archaea",
                  tick: "Éter-lipidek (G1P)",
                  quickTake: "A háromdoménes fán önálló, monofiletikus domén — két fő ága a Euryarchaeota és a Crenarchaeota.",
                  innovations: ["Éterkötésű izoprenoid lipidek", "Glicerin-1-foszfát gerinc"],
                  synapomorphies: ["Woese és Fox (1977) a 16S rRNS alapján választotta le őket a baktériumokról."],
                  genera: [],
                  children: [
                    {
                      id: "eury_3d",
                      name: "Euryarchaeota",
                      hun: "Metanogének & halofilek",
                      group: "eury",
                      tick: "Metanogenezis",
                      innovations: ["Metanogenezis"],
                      synapomorphies: ["Woese 1990-es fáján az egyik archeális „királyság”."],
                      genera: ["Methanococcus"]
                    },
                    {
                      id: "cren_3d",
                      name: "Crenarchaeota",
                      hun: "Hő- és savkedvelő archeák (eociták)",
                      group: "tack",
                      tick: "Hipertermofília",
                      innovations: ["Hipertermofil, kénalapú anyagcsere"],
                      synapomorphies: ["Lake (1984) „eocitái”: már ő javasolta, hogy ezek az eukarióták legközelebbi rokonai."],
                      genera: ["Pyrodictium"]
                    }
                  ]
                },
                {
                  id: "eukarya_3d",
                  name: "Eukarya (Eukarióták)",
                  hun: "Sejtmagvas élőlények",
                  group: "eukarya",
                  timeMa: 1800,
                  timeLabel: "~2,0–1,6 Ga",
                  era: "Paleoproterozoikum",
                  tick: "Sejtmag",
                  innovations: ["Sejtmag", "Mitokondrium", "Endomembránrendszer"],
                  synapomorphies: ["A háromdoménes fán a teljes Archaea domén testvére — a két-doménes fán viszont az Asgard-archeákon belül ágazik le."],
                  genera: ["Dictyostelium"]
                }
              ]
            }
          ]
        }
      }
    },

    // =====================================================================
    // 2. BAKTÉRIUMOK (BACTERIA)
    // =====================================================================
    {
      id: "bacteria",
      shortTitle: "2. Baktériumok (Bacteria)",
      title: "A Baktériumok Kladogramja: Terrabacteria vs. Gracilicutes",
      subtitle: "A gyökér a „szárazföldi” Terrabacteria és a kettős membránú Gracilicutes között húzódik (Coleman et al. 2021) — a Gram-festés csoportjai nem kládok.",
      pdfRef: "Hug et al. 2016; Coleman et al. 2021 (Science); GTDB-nevezéktan",
      paraphylyGroups: [
        { id: "p-gram-pos", label: "„Gram-pozitívok” (nem klád)", nodeIds: ["bacillota", "actinomycetota"] },
        { id: "p-gram-neg", label: "„Gram-negatívok” (parafiletikus)", nodeIds: ["deinococcota", "cyanobacteria", "alphaproteo", "gammaproteo", "deltaproteo_ex", "campylobacterota", "fcb", "pvc", "spirochaetota"] }
      ],
      roots: {
        default: {
          id: "bacteria_root",
          name: "Bacteria",
          hun: "Baktériumok (LBCA)",
          group: "bacteria",
          timeMa: 3700,
          timeLabel: "~3,8–3,4 Ga",
          era: "Eo–Paleoarchaikum",
          tick: "Murein + diderm ős?",
          infoTermId: "peptidoglikan",
          quickTake: "Az utolsó közös baktérium-ős (LBCA) a mai elemzések szerint valószínűleg kettős membránú (diderm) volt, peptidoglikán sejtfallal.",
          innovations: ["Peptidoglikán (murein) sejtfal", "Észter-lipidek", "Rotációs flagellum (H⁺-hajtású motor)"],
          synapomorphies: [
            "A 3,48 Ga korú pilbarai sztromatolitok és a 3,43 Ga-s Strelley Pool-mikrofosszíliák a legrégebbi elfogadott életnyomok közé tartoznak.",
            "A fa gyökere Coleman et al. (2021) szerint a Terrabacteria és a Gracilicutes között van."
          ],
          genera: [],
          children: [
            {
              id: "terrabacteria",
              name: "Terrabacteria",
              hun: "Szárazföldi baktériumok",
              group: "terra",
              timeMa: 3200,
              timeLabel: "~3,2–3,0 Ga",
              era: "Mezoarchaikum",
              tick: "Kiszáradás- és UV-tűrés",
              quickTake: "A korai szárazföldi élőhelyekhez alkalmazkodott ágak gyűjtője: ide tartoznak a cianobaktériumok és a klasszikus Gram-pozitívok is.",
              innovations: ["Kiszáradás- és UV-tűrés", "Többször független külsőmembrán-vesztés (monoderm ágak)"],
              synapomorphies: [
                "A csoporton belül az ágak sorrendje nagyrészt bizonytalan (politómia).",
                "A külső membrán elvesztése (monodermia) több ágban, egymástól függetlenül történt meg."
              ],
              genera: [],
              children: [
                {
                  id: "bacillota",
                  name: "Bacillota (Firmicutes)",
                  hun: "Alacsony GC-tartalmú Gram-pozitívok",
                  group: "terra",
                  tick: "Endospóra",
                  infoTermId: "endospora",
                  quickTake: "Vastag peptidoglikán falú, Gram-pozitív baktériumok; sokuk ellenálló endospórát képez — de a sejtfal nélküli Mycoplasma is ide tartozik!",
                  innovations: ["Endospóra (Bacillus, Clostridium)", "Vastag peptidoglikán + teichonsav", "Sejtfal másodlagos elvesztése (Mollicutes)"],
                  synapomorphies: [
                    "Az endospóra dipikolinsav–Ca²⁺ komplexe főzést, kiszáradást és sugárzást is túlél.",
                    "A Mycoplasma sejtfal nélküli, legkisebb önálló szaporodású sejtek egyike — ezért a penicillin hatástalan rá."
                  ],
                  genera: ["Bacillus", "Clostridium", "Staphylococcus", "Streptococcus", "Lactobacillus", "Mycoplasma", "Listeria"],
                  genusRoles: {
                    Bacillus: "aerob endospóraképző, a talaj modellbaktériuma",
                    Clostridium: "anaerob endospóraképző (botulizmus, tetanusz)",
                    Mycoplasma: "sejtfal nélküli, másodlagosan redukált Bacillota",
                    Lactobacillus: "tejsavas erjesztés (joghurt, savanyú káposzta)"
                  }
                },
                {
                  id: "actinomycetota",
                  name: "Actinomycetota (Actinobacteria)",
                  hun: "Magas GC-tartalmú Gram-pozitívok",
                  group: "terra",
                  tick: "Micélium + antibiotikumok",
                  quickTake: "Magas GC-tartalmú Gram-pozitívok; a fonalas, „gombaszerű” Streptomyces adja a ma használt antibiotikumok kétharmadát.",
                  innovations: ["Elágazó, fonalas micélium (Streptomyces)", "Másodlagos anyagcseretermékek: antibiotikumok", "Mikolsavas, viaszos fal (Mycobacterium)"],
                  synapomorphies: [
                    "A Mycobacterium viaszos mikolsavfala miatt saválló festéssel (Ziehl–Neelsen) mutatható ki.",
                    "A Frankia gyökérgümőkben köt nitrogént nem pillangós növényekkel (pl. éger)."
                  ],
                  genera: ["Streptomyces", "Mycobacterium", "Corynebacterium", "Frankia", "Bifidobacterium"],
                  genusRoles: {
                    Streptomyces: "sztreptomicin, tetraciklin és a legtöbb antibiotikum forrása; a „földszag” (geozmin) termelője",
                    Mycobacterium: "tuberkulózis és lepra kórokozója",
                    Frankia: "N₂-kötő szimbionta (éger, homoktövis)"
                  }
                },
                {
                  id: "patescibacteria",
                  name: "Patescibacteria (CPR)",
                  hun: "Ultrakicsi „rejtett” baktériumok",
                  group: "terra",
                  tick: "Redukált genom",
                  quickTake: "Csak metagenomikából ismert, apró sejtű, epibionta baktériumok óriási csoportja (Candidate Phyla Radiation) — a baktériumfa diverzitásának akár negyede.",
                  innovations: ["Ultrakicsi sejtméret", "Hiányos anyagcsere (gazdára utalt)"],
                  synapomorphies: ["Hug et al. (2016) új életfáján váltak láthatóvá; helyük Coleman et al. (2021) szerint a Terrabacteria-n belül van."],
                  genera: ["Saccharimonas"]
                },
                {
                  id: "chloroflexota",
                  name: "Chloroflexota (Zöld nem-kén baktériumok)",
                  hun: "Fonalas anoxigén fotoszintetizálók",
                  group: "terra",
                  tick: "Anoxigén fotoszintézis",
                  quickTake: "Fonalas baktériumok; egyes tagjaik oxigén termelése nélkül, bakterioklorofillal fotoszintetizálnak.",
                  innovations: ["Kloroszóma (Chloroflexus)", "3-hidroxipropionát-ciklus (CO₂-fixálás)", "Szerves klórvegyületek lebontása (Dehalococcoides)"],
                  synapomorphies: ["Egyetlen membránnal rendelkeznek, mégis Gram-negatívan festődnek — a festés nem a rokonságot mutatja."],
                  genera: ["Chloroflexus", "Dehalococcoides"]
                },
                {
                  id: "deinococcota",
                  name: "Deinococcota (Deinococcus–Thermus)",
                  hun: "Extrém sugár- és hőtűrő baktériumok",
                  group: "terra",
                  tick: "Sugártűrés",
                  quickTake: "A Deinococcus a több ezer Gray dózisú ionizáló sugárzást is túléli; a Thermus-ból izolált hőstabil Taq-polimeráz tette lehetővé a PCR-t.",
                  innovations: ["Hatékony DNS-javítás (Deinococcus)", "Hőstabil enzimek (Thermus)"],
                  synapomorphies: ["Kettős membránú (diderm), mégis Gram-pozitívan festődnek a vastag peptidoglikán miatt."],
                  genera: ["Deinococcus", "Thermus"],
                  genusRoles: { Thermus: "Taq-polimeráz forrása (PCR, Nobel-díj 1993)" }
                },
                {
                  id: "cyanobacteria",
                  name: "Cyanobacteriota (Cianobaktériumok)",
                  hun: "Oxigéntermelő fotoszintetizáló baktériumok",
                  group: "cyano",
                  timeMa: 2900,
                  timeLabel: "~3,0–2,7 Ga (O₂-termelés)",
                  era: "Mezo–Neoarchaikum",
                  tick: "Oxigénes fotoszintézis (PSI+PSII)",
                  infoTermId: "oxigenes_fotoszintezis",
                  quickTake: "Az egyetlen prokarióta csoport, amely vizet bont és oxigént termel: ők okozták a Nagy Oxidációs Eseményt, és belőlük lett minden kloroplasztisz.",
                  innovations: ["Két fotokémiai rendszer (PSI + PSII) sorba kapcsolva", "Vízbontó Mn₄CaO₅-komplex → O₂", "Fikobiliszóma + klorofill-a", "Heterociszta (N₂-kötés O₂-mentesen)"],
                  synapomorphies: [
                    "A Gloeobacter még tilakoid nélküli: fotoszintetikus apparátusa a plazmamembránban ül — ősi állapot.",
                    "Heterocisztában a nitrogenázt vastag fal védi az oxigéntől (Nostoc, Anabaena); az akinéta nyugvósejt.",
                    "Egy ősi cianobaktérium bekebelezése adta az Archaeplastida elsődleges plasztiszát (~1,5 Ga)."
                  ],
                  genera: ["Gloeobacter", "Nostoc", "Anabaena", "Prochlorococcus", "Synechococcus", "Trichodesmium"],
                  genusRoles: {
                    Gloeobacter: "tilakoidok nélküli, ősi elágazású cianobaktérium",
                    Nostoc: "heterocisztás N₂-kötő; szimbionta becősmohákban, cikászokban, Azollában",
                    Prochlorococcus: "a Föld legnagyobb egyedszámú fotoszintetizáló élőlénye (óceáni pikoplankton)",
                    Trichodesmium: "tengeri N₂-kötő telepek („tengeri fűrészpor”)"
                  }
                }
              ]
            },
            {
              id: "gracilicutes",
              name: "Gracilicutes",
              hun: "Kettős membránú („vékony bőrű”) baktériumok",
              group: "gracili",
              timeMa: 3200,
              timeLabel: "~3,2–3,0 Ga",
              era: "Mezoarchaikum",
              tick: "Külső membrán + LPS",
              infoTermId: "gram_festes",
              quickTake: "Vékony peptidoglikán réteget két membrán fog közre; a külső membránt lipopoliszacharid (LPS, endotoxin) borítja.",
              innovations: ["Külső membrán lipopoliszachariddal (LPS)", "Periplazmatikus tér", "Porinok"],
              synapomorphies: [
                "A Gram-festésnél az alkohol kimossa a kristályibolyát a vékony falból → vörös (szafranin) színt kapnak.",
                "A csoporton belül az ágak sorrendje bizonytalan; itt politómiaként szerepelnek."
              ],
              genera: [],
              children: [
                {
                  id: "alphaproteo",
                  name: "Alphaproteobacteria (α-proteobaktériumok)",
                  hun: "A mitokondrium-ős rokonsága",
                  group: "gracili",
                  tick: "Mitokondrium-ős",
                  infoTermId: "mitokondrium",
                  quickTake: "Ebből a csoportból (a Rickettsiales körüli vagy közvetlenül előttük leágazó vonalból) ered a mitokondrium; számos tagjuk gazdasejtekkel él szoros kapcsolatban.",
                  innovations: ["Intracelluláris életmód (Rickettsia, Wolbachia)", "Növényi gümőképzés (Rhizobium)", "Géntranszfer növénybe (Agrobacterium Ti-plazmid)"],
                  synapomorphies: [
                    "A mitokondrium a Pseudomonadota (Proteobacteria) α-ágából ered — a pontos testvércsoport vitatott (Rickettsiales vagy egy mélyebben leágazó vonal).",
                    "A Rhizobium a pillangósok gyökérgümőiben, a Frankia más növényeknél köt N₂-t."
                  ],
                  genera: ["Rickettsia", "Wolbachia", "Rhizobium", "Agrobacterium", "Caulobacter"],
                  genusRoles: {
                    Rickettsia: "obligát intracelluláris kórokozó (kiütéses tífusz) — a mitokondrium „unokatestvére”",
                    Wolbachia: "ízeltlábúak reproduktív parazitája (nőstényekké alakít, sterilitást okoz)",
                    Agrobacterium: "Ti-plazmid → természetes „géntechnológus” (növényi daganat)"
                  }
                },
                {
                  id: "gammaproteo",
                  name: "Gammaproteobacteria (γ- és β-proteobaktériumok)",
                  hun: "Bélbaktériumok, kórokozók, nitrifikálók",
                  group: "gracili",
                  tick: "Legnagyobb fajgazdagság",
                  quickTake: "A legismertebb baktériumok csoportja az E. coli nemzetségével; a régi β-proteobaktériumok a mai rendszerben ezen belül ágaznak le.",
                  innovations: ["Fakultatív anaerob erjesztés (Enterobacteriaceae)", "Ammónia-oxidáció (Nitrosomonas)", "Obligát endoszimbiózis (Buchnera)"],
                  synapomorphies: [
                    "A Buchnera levéltetvekben él, genomja < 0,7 Mb — esszenciális aminosavakat termel gazdájának.",
                    "A GTDB-rendszerben a „Betaproteobacteria” csak egy rend (Burkholderiales) a Gammaproteobacteria-n belül."
                  ],
                  genera: ["Escherichia", "Salmonella", "Vibrio", "Pseudomonas", "Yersinia", "Buchnera", "Nitrosomonas", "Neisseria"],
                  genusRoles: {
                    Escherichia: "a molekuláris biológia modellbaktériuma",
                    Vibrio: "kolera; egyes fajai biolumineszcensek (kvórumérzékelés)",
                    Yersinia: "pestis kórokozója",
                    Buchnera: "levéltetvek obligát endoszimbiontája"
                  }
                },
                {
                  id: "deltaproteo_ex",
                  name: "Myxococcota & Desulfobacterota (volt δ-proteobaktériumok)",
                  hun: "Szociális és szulfátredukáló baktériumok",
                  group: "gracili",
                  tick: "Termőtest / szulfátlégzés",
                  quickTake: "A Myxococcus éhezéskor sejtek ezreiből termőtestet épít, a Desulfovibrio szulfátot „lélegez” — a régi δ-osztály ma több önálló törzs.",
                  innovations: ["Többsejtű termőtest (Myxococcus)", "Disszimilatív szulfátredukció", "Ragadozó életmód (Bdellovibrio)"],
                  synapomorphies: ["A Myxococcus termőteste konvergens a Dictyostelium sejtes nyálkagombákéval."],
                  genera: ["Myxococcus", "Desulfovibrio", "Bdellovibrio", "Geobacter"],
                  genusRoles: { Bdellovibrio: "más baktériumok periplazmájába hatoló ragadozó baktérium", Geobacter: "„elektromos” baktérium (nanohuzalok, fémredukció)" }
                },
                {
                  id: "campylobacterota",
                  name: "Campylobacterota (volt ε-proteobaktériumok)",
                  hun: "Spirális, mikroaerofil baktériumok",
                  group: "gracili",
                  tick: "Mikroaerofília",
                  quickTake: "Spirális, mikroaerofil baktériumok; a Helicobacter túléli a gyomorsavat és gyomorfekélyt okoz.",
                  innovations: ["Ureáz (savsemlegesítés — Helicobacter)", "Mélytengeri kemolitotrófia"],
                  synapomorphies: ["Marshall és Warren (Nobel-díj 2005) igazolta, hogy a gyomorfekélyt a Helicobacter okozza."],
                  genera: ["Helicobacter", "Campylobacter"]
                },
                {
                  id: "fcb",
                  name: "FCB-csoport (Bacteroidota, Chlorobiota)",
                  hun: "Bélflóra-baktériumok & zöld kénbaktériumok",
                  group: "gracili",
                  tick: "Poliszacharid-bontás",
                  quickTake: "A Bacteroides az emberi vastagbél egyik fő poliszacharid-bontója; a Chlorobium kloroszómákkal, kénhidrogénből fotoszintetizál.",
                  innovations: ["Összetett poliszacharidok bontása (Bacteroides)", "Kloroszóma + anoxigén fotoszintézis H₂S-ből (Chlorobium)", "Siklómozgás (Flavobacterium)"],
                  synapomorphies: ["F = Fibrobacterota, C = Chlorobiota, B = Bacteroidota."],
                  genera: ["Bacteroides", "Chlorobium", "Flavobacterium"]
                },
                {
                  id: "pvc",
                  name: "PVC-csoport (Planctomycetota, Verrucomicrobiota, Chlamydiota)",
                  hun: "Belső membránrendszeres baktériumok",
                  group: "gracili",
                  tick: "Anammox / intracelluláris",
                  quickTake: "Bonyolult belső membránredőket hordozó baktériumok (egykor „baktériumsejtmagnak” vélték); ide tartozik az anammox-baktériumok és a Chlamydia is.",
                  innovations: ["Anammoxoszóma (anaerob ammónia-oxidáció → N₂)", "Belső membrán-invaginációk", "Obligát intracelluláris ciklus (Chlamydia: elemi és retikuláris test)"],
                  synapomorphies: ["A PVC belső membránjai a plazmamembrán betüremkedései — nem homológok az eukarióta sejtmaggal."],
                  genera: ["Gemmata", "Brocadia", "Chlamydia", "Verrucomicrobium"],
                  genusRoles: { Brocadia: "anammox-baktérium — a tengeri N₂-képzés akár fele", Chlamydia: "obligát intracelluláris kórokozó (trachoma, STD)" }
                },
                {
                  id: "spirochaetota",
                  name: "Spirochaetota (Spirochéták)",
                  hun: "Dugóhúzó alakú baktériumok",
                  group: "gracili",
                  tick: "Periplazmatikus flagellum",
                  quickTake: "A flagellumaik a két membrán közötti térben futnak (endoflagellum), ezért az egész sejt dugóhúzóként csavarodva mozog.",
                  innovations: ["Periplazmatikus flagellum (axiális filamentum)", "Spirális sejtalak"],
                  synapomorphies: ["Viszkózus közegben (nyálka, szövetek) is hatékonyan mozognak."],
                  genera: ["Treponema", "Borrelia", "Leptospira"],
                  genusRoles: { Treponema: "szifilisz kórokozója", Borrelia: "Lyme-kór (kullancs terjeszti)" }
                }
              ]
            }
          ]
        }
      }
    },

    // =====================================================================
    // 3. ARCHEÁK (ARCHAEA) & AZ ASGARD-KAPCSOLAT
    // =====================================================================
    {
      id: "archaea",
      shortTitle: "3. Archeák & Asgard",
      title: "Az Archeák Kladogramja: DPANN, Euryarchaeota, TACK és Asgard",
      subtitle: "Éterlipides „harmadik életforma” — a metanogénektől és a sókedvelőktől az óceáni ammónia-oxidálókig és az eukarióták őseit rejtő Asgard-ágig.",
      pdfRef: "Spang et al. 2015; Imachi et al. 2020; Rinke et al. 2021; Eme et al. 2023",
      paraphylyGroups: [
        { id: "p-arch", label: "„Archaea” eukarióták nélkül", nodeIds: ["dpann_arch", "thermococci", "methanogen_grade", "halobacteria", "thermoplasmata", "crenarchaeota", "nitrososphaeria", "bathy_kor", "asgard_rest_arch", "hodarchaeales_arch"] },
        { id: "p-methano", label: "„Metanogének” (parafiletikus)", nodeIds: ["methanogen_grade"] }
      ],
      roots: {
        default: {
          id: "archaea_root",
          name: "Archaea",
          hun: "Archeák (régen „Archaebacteria”)",
          group: "archaea",
          timeMa: 3600,
          timeLabel: "~3,8–3,5 Ga",
          era: "Eo–Paleoarchaikum",
          tick: "Éter-lipidek (G1P)",
          infoTermId: "eterlipid",
          quickTake: "Prokarióták, de sejthártyájuk kémiája (éterkötés, izoprenoid láncok, glicerin-1-foszfát) egyedi, információs gépezetük pedig az eukariótákéra hasonlít.",
          innovations: ["Éterkötésű izoprenoid membránlipidek (G1P)", "Tetraéter-monoréteg (hipertermofilek)", "Archaellum (IV-es pilus-rokon „ostor”)", "S-réteg fehérjefal (peptidoglikán nincs)"],
          synapomorphies: [
            "„Lipid-válaszvonal”: a baktériumok és eukarióták G3P-alapú észter-lipideket, az archeák G1P-alapú éter-lipideket használnak — a két glicerin-foszfát egymás tükörképe.",
            "Nem mind extremofil: a Thaumarchaeota a nyílt óceán egyik leggyakoribb mikrobája.",
            "Kórokozó archeon nem ismert."
          ],
          genera: [],
          children: [
            {
              id: "dpann_arch",
              name: "DPANN (Nanoarchaeota & rokonai)",
              hun: "Ultrakicsi, episzimbionta archeák",
              group: "dpann",
              tick: "Episzimbiózis",
              quickTake: "Apró (~0,4 µm), erősen redukált genomú archeák; a Nanoarchaeum az Ignicoccus nevű archeon felszínén élősködik.",
              innovations: ["Ultrakicsi sejtek", "Erősen redukált genom (~0,5 Mb)", "Archeon–archeon szimbiózis"],
              synapomorphies: [
                "Nevük a korán leírt törzsek kezdőbetűiből: Diapherotrites, Parvarchaeota, Aenigmarchaeota, Nanoarchaeota, Nanohaloarchaeota.",
                "Bazális helyzetük részben a hosszúág-vonzás terméke lehet."
              ],
              genera: ["Nanoarchaeum", "Parvarchaeum"],
              genusRoles: { Nanoarchaeum: "az Ignicoccus gazdán élő törpe archeon (genom ~0,49 Mb)" }
            },
            {
              id: "euryarchaeota",
              name: "Euryarchaeota (Methanobacteriota s.l.)",
              hun: "„Széles elterjedésű” archeák",
              group: "eury",
              timeMa: 3450,
              timeLabel: "~3,5 Ga (metán-izotópjelek)",
              era: "Paleoarchaikum",
              tick: "Metanogenezis",
              infoTermId: "metanogenezis",
              quickTake: "Metántermelők, extrém sókedvelők, hő- és savkedvelők változatos ága; a metanogenezis az egyik legősibb anyagcsereút.",
              innovations: ["Metanogenezis (Mcr — metil-koenzim-M-reduktáz)", "Hiszton-alapú kromatin"],
              synapomorphies: ["A csoporton belüli sorrend bizonytalan, itt politómiaként szerepel."],
              genera: [],
              children: [
                {
                  id: "thermococci",
                  name: "Thermococci",
                  hun: "Hipertermofil kénredukálók",
                  group: "eury",
                  tick: "Hipertermofília",
                  quickTake: "100 °C körül növő, kénredukáló archeák mélytengeri hőforrásokból; a Pyrococcus hőstabil Pfu-polimerázát PCR-hez használják.",
                  innovations: ["Hőstabil, nagy pontosságú DNS-polimeráz (Pfu)"],
                  synapomorphies: ["Optimális növekedés 80–100 °C között."],
                  genera: ["Pyrococcus", "Thermococcus"]
                },
                {
                  id: "methanogen_grade",
                  name: "Metanogének (Methanobacteria, Methanococci, Methanomicrobia)",
                  hun: "Metántermelő archeák (fokozat)",
                  group: "eury",
                  tick: "CO₂ + 4 H₂ → CH₄",
                  infoTermId: "metanogenezis",
                  quickTake: "Szigorúan anaerob metántermelők: mocsarakban, rizsföldeken, a kérődzők bendőjében és az emberi bélben élnek — a légköri metán fő biológiai forrásai.",
                  innovations: ["Pszeudomurein sejtfal (Methanobacteriales)", "Pirrolizin — a 22. fehérjealkotó aminosav (Methanosarcina)", "Acetoklasztikus metanogenezis (Methanosarcina)"],
                  synapomorphies: [
                    "Parafiletikus fokozat: a Halobacteria a metanogének közül ered (és másodlagosan elvesztette a metanogenezist).",
                    "A pszeudomurein (N-acetil-talozaminuronsav) csak analógja a bakteriális mureinnek — a lizozim nem bontja."
                  ],
                  genera: ["Methanobrevibacter", "Methanococcus", "Methanosarcina", "Methanopyrus"],
                  genusRoles: {
                    Methanobrevibacter: "az emberi bél és a bendő fő metántermelője",
                    Methanosarcina: "pirrolizint használó, sokoldalú metanogén",
                    Methanopyrus: "122 °C-on is szaporodó hipertermofil metanogén"
                  }
                },
                {
                  id: "halobacteria",
                  name: "Halobacteria (Halobaktériumok)",
                  hun: "Extrém sókedvelő archeák",
                  group: "eury",
                  tick: "Bakteriorodopszin",
                  infoTermId: "bakteriorodopszin",
                  quickTake: "Telített sóoldatokban (sóbepárlók, Holt-tenger) élnek; bíbor membránjuk bakteriorodopszinja klorofill nélkül, fénnyel pumpál protonokat.",
                  innovations: ["Bakteriorodopszin (fényhajtott H⁺-pumpa)", "„Salt-in” stratégia (≥ 4 M KCl a sejtben)", "Karotinoidok (vörös szín)"],
                  synapomorphies: ["Aerob heterotrófok, amelyek a metanogén ősöktől sok bakteriális gént vettek át horizontális géntranszferrel."],
                  genera: ["Halobacterium", "Haloferax", "Haloquadratum"],
                  genusRoles: { Haloquadratum: "lapos, négyzet alakú archeon („postabélyeg-sejt”)" }
                },
                {
                  id: "thermoplasmata",
                  name: "Thermoplasmata",
                  hun: "Sejtfal nélküli savkedvelők",
                  group: "eury",
                  tick: "pH 0 körül",
                  quickTake: "Sejtfal nélküli, extrém savkedvelő archeák; a Picrophilus pH 0 környékén is szaporodik.",
                  innovations: ["Sejtfal hiánya (Thermoplasma)", "Extrém acidofília"],
                  synapomorphies: ["A sejtfal nélküli Thermoplasma a bakteriális Mycoplasma konvergens „párja”."],
                  genera: ["Thermoplasma", "Picrophilus"]
                }
              ]
            },
            {
              id: "proteoarch_arch",
              name: "Proteoarchaeota (TACK + Asgard)",
              hun: "TACK-szupercsoport és Asgard archeák",
              group: "archaea",
              tick: "ESP-k",
              quickTake: "A TACK- és az Asgard-archeák közös ága — ezen belül kell keresni az eukarióták archeális őseit.",
              innovations: ["ESCRT-III", "Eukarióta-szerű topoizomeráz és RNS-pol alegységek"],
              synapomorphies: ["Az eocita-hipotézis modern formája."],
              genera: [],
              children: [
                {
                  id: "tack",
                  name: "TACK (Thermoproteota)",
                  hun: "Thaum-, Aig-, Cren-, Korarchaeota",
                  group: "tack",
                  tick: "Eociták",
                  quickTake: "A név a négy alapító törzs kezdőbetűiből áll; a GTDB-rendszerben ma egyetlen törzs (Thermoproteota).",
                  innovations: ["ESCRT-alapú sejtosztódás (Cdv-rendszer)"],
                  synapomorphies: ["A Sulfolobus Cdv-rendszere az eukarióta ESCRT-III-mal homológ — az eukarióták sejtleválasztásának őse."],
                  genera: [],
                  children: [
                    {
                      id: "crenarchaeota",
                      name: "Crenarchaeota (Thermoprotei)",
                      hun: "Hő- és savkedvelő kénarcheák",
                      group: "tack",
                      tick: "Hipertermofília (> 100 °C)",
                      quickTake: "Forró, savas, kénes vizek lakói; a Pyrolobus 113 °C-on is szaporodik, a Sulfolobus pH 2–3-on, 80 °C-on él.",
                      innovations: ["Kemolitotróf kénoxidáció / -redukció", "Tetraéter-lipid monoréteg", "Hőstabil enzimek"],
                      synapomorphies: ["Az Ignicoccus két membránnal rendelkező archeon — a Nanoarchaeum gazdája."],
                      genera: ["Sulfolobus", "Pyrolobus", "Ignicoccus", "Pyrodictium"],
                      genusRoles: {
                        Sulfolobus: "modellarcheon (Yellowstone savas forrásai); ESCRT-szerű sejtosztódás",
                        Pyrolobus: "113 °C-os felső hőhatár",
                        Ignicoccus: "a Nanoarchaeum gazdája"
                      }
                    },
                    {
                      id: "nitrososphaeria",
                      name: "Nitrososphaeria (Thaumarchaeota)",
                      hun: "Ammónia-oxidáló archeák (AOA)",
                      group: "tack",
                      tick: "Ammónia-oxidáció",
                      infoTermId: "nitrifikacio",
                      quickTake: "Mérsékelt hőmérsékletű óceánok, talajok mikrobái: a nitrifikáció első lépését (NH₃ → NO₂⁻) végzik — bizonyítva, hogy az archeák nem csak extremofilek.",
                      innovations: ["Archeális ammónia-monooxigenáz (amoA)", "Rendkívül nagy ammónia-affinitás"],
                      synapomorphies: ["A mezopelágikus óceáni zóna prokarióta sejtjeinek akár ~20%-át adják."],
                      genera: ["Nitrosopumilus", "Nitrososphaera", "Cenarchaeum"],
                      genusRoles: { Nitrosopumilus: "az első tenyésztett tengeri ammónia-oxidáló archeon (2005)", Cenarchaeum: "tengeri szivacsok szimbiontája" }
                    },
                    {
                      id: "bathy_kor",
                      name: "Korarchaeota, Aigarchaeota & Bathyarchaeia",
                      hun: "Metagenomikából ismert TACK-ágak",
                      group: "tack",
                      tick: "Rejtett diverzitás",
                      quickTake: "Főként környezeti DNS-ből ismert ágak; a Bathyarchaeia tengeri üledékekben tömeges, és egyes tagjai metanogén génekkel rendelkeznek.",
                      innovations: ["Metanogenezis-gének a TACK-on belül is (Bathyarchaeia)"],
                      synapomorphies: ["Bizonyítják, hogy a metanogenezis nem csak az Euryarchaeota sajátja."],
                      genera: ["Korarchaeum"]
                    }
                  ]
                },
                {
                  id: "asgard_arch",
                  name: "Asgard archeák (Promethearchaeati)",
                  hun: "Az eukarióták archeális rokonsága",
                  group: "asgard",
                  timeMa: 2200,
                  timeLabel: "~2,5–2,0 Ga",
                  era: "Paleoproterozoikum",
                  tick: "Eukarióta-szignatúra fehérjék",
                  infoTermId: "asgard",
                  quickTake: "Tengerfenéki üledékek archeái, amelyek genomja „eukarióta” citoszkeleton-, membránforgalmi és ubikvitin-géneket hordoz; nevüket a skandináv mitológia isteneiről kapták.",
                  innovations: ["Aktin + profilin + gelszolin homológok", "ESCRT-I, -II, -III", "Ras/Rab/Arf-szerű kis GTPázok", "Ubikvitin-jelölőrendszer"],
                  synapomorphies: [
                    "A tenyésztett Prometheoarchaeum lassan (~20 napos generációs idővel) nő, és H₂-t, formiátot ad át partnereinek (szintrófia) — ez az eukariogenezis „E³-modelljének” mintája.",
                    "Krio-elektrontomográfia (2023) igazolta: egyes Lokiarchaeia sejtekben valódi aktin-citoszkeleton van."
                  ],
                  genera: ["Prometheoarchaeum", "Lokiarchaeum"],
                  genusRoles: {
                    Prometheoarchaeum: "az első tenyésztett Asgard (Japán, Nankai-árok üledéke)",
                    Lokiarchaeum: "az első Asgard-genom (Loki vára, Atlanti-hátság)"
                  },
                  children: [
                    {
                      id: "asgard_rest_arch",
                      name: "Lokiarchaeia, Thorarchaeia, Odinarchaeia",
                      hun: "Korán leágazó Asgard-ágak (fokozat)",
                      group: "asgard",
                      tick: "Aktin, tubulin-homológ",
                      quickTake: "A Heimdallarchaeia előtt leágazó Asgard-csoportok összefoglalója; az Odinarchaeia tubulin-homológot hordoz.",
                      innovations: ["Tubulin-homológ (Odinarchaeia)", "Aktin-citoszkeleton (Lokiarchaeia)"],
                      synapomorphies: ["Parafiletikus összefoglaló a Heimdallarchaeia + Eukaryota kládhoz képest."],
                      genera: ["Odinarchaeum"]
                    },
                    {
                      id: "heimdall_arch",
                      name: "Heimdallarchaeia",
                      hun: "Heimdall-archeák",
                      group: "asgard",
                      tick: "O₂-tűrés?",
                      quickTake: "Az Asgard-ágak közül ezek a legközelebbi rokonaink; a mikroaerob anyagcsere lehetősége segíthette az oxigénlégző mitokondrium-ős befogadását.",
                      innovations: ["Mikroaerob légzési gének (lehetséges)"],
                      synapomorphies: ["Eme et al. (2023): Hodarchaeales + Eukaryota."],
                      genera: [],
                      children: [
                        {
                          id: "hodarchaeales_arch",
                          name: "Hodarchaeales",
                          hun: "Eukarióta-testvér archeák",
                          group: "asgard",
                          tick: "Testvércsoport",
                          quickTake: "A mai legjobb becslés szerint az eukarióták közvetlen testvércsoportja az archeákon belül.",
                          innovations: [],
                          synapomorphies: ["Csak metagenomokból ismert."],
                          genera: []
                        },
                        {
                          id: "euk_link_arch",
                          name: "Eukaryota (Eukarióták)",
                          hun: "Sejtmagvas élőlények",
                          group: "eukarya",
                          timeMa: 1800,
                          timeLabel: "FECA ~2,0 Ga → LECA ~1,6–1,2 Ga",
                          era: "Paleo–Mezoproterozoikum",
                          tick: "+ α-proteobaktérium",
                          infoTermId: "eukariogenezis",
                          quickTake: "Az Asgard-gazdasejt egy α-proteobaktériumot fogadott be, amelyből a mitokondrium lett — így született az első eukarióta (FECA → LECA).",
                          innovations: ["Mitokondrium", "Sejtmag", "Endomembránrendszer"],
                          synapomorphies: ["Részletesen a 4. kladogramon."],
                          genera: []
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      }
    },

    // =====================================================================
    // 4. EUKARIÓTA SZUPERCSOPORTOK
    // =====================================================================
    {
      id: "eukaryotes",
      shortTitle: "4. Eukarióta szupercsoportok",
      title: "Az Eukarióták Nagy Kladogramja: Amorphea, Diaphoretickes & az exkavátumok",
      subtitle: "LECA-tól a szupercsoportokig — a régi öt országos rendszer (Whittaker 1969) „Protista” országa itt szétesik: a protiszták az egész fán szétszórva ülnek.",
      pdfRef: "Adl et al. 2019; Burki et al. 2020 (TREE); Tikhonenkov et al. 2022",
      paraphylyGroups: [
        { id: "p-excavata", label: "„Excavata” (nem igazolt klád)", nodeIds: ["discoba_sum", "metamonada_sum"] }
      ],
      roots: {
        default: {
          id: "leca",
          name: "Eukaryota (LECA)",
          hun: "Utolsó eukarióta közös ős",
          group: "eukarya",
          timeMa: 1600,
          timeLabel: "~1,8–1,2 Ga (molekuláris óra)",
          era: "Paleo–Mezoproterozoikum",
          tick: "Teljes eukarióta „csomag”",
          infoTermId: "leca",
          quickTake: "A LECA már „kész” eukarióta volt: sejtmag, mitokondrium, ostor, mitózis, meiózis, fagocitózis — az eukarióta újítások szinte mind előtte (FECA → LECA) alakultak ki.",
          innovations: ["Sejtmag (maghártya + magpórus-komplex)", "Mitokondrium", "Endomembránrendszer (ER, Golgi, lizoszóma)", "Aktin–tubulin citoszkeleton + motorfehérjék", "9×2+2 ostor (cilium) bazális testtel", "Mitózis, meiózis, ivaros szaporodás", "Spliceoszómás intronok, lineáris kromoszómák telomerrel", "Szterolok a membránban"],
          synapomorphies: [
            "A legrégebbi biztos eukarióta mikrofosszíliák ~1,65 Ga korúak (Észak-Kína, Changcheng-csoport); a mai csoportokba sorolható első fosszília a ~1,05 Ga-s Bangiomorpha vörösmoszat.",
            "A gyökér helye bizonytalan: a legtöbb elemzés az Amorphea és a többi csoport között, mások az exkavátumok között helyezik el — itt politómiaként szerepel."
          ],
          genera: [],
          children: [
            {
              id: "amorphea",
              name: "Amorphea",
              hun: "„Alaktalan” eukarióták",
              group: "amorphea",
              tick: "Unikont ős",
              quickTake: "Az Amoebozoa és az Obazoa (benne gombák és állatok) közös ága; az ős valószínűleg egyetlen ostorral (unikont) rendelkezett.",
              innovations: ["Hármas génfúzió a pirimidin-szintézisben (CAD)", "Miozin-II"],
              synapomorphies: ["Régi neve „Unikonta”; ma tudjuk, hogy az ős valószínűleg két bazális testtel rendelkezett."],
              genera: [],
              children: [
                {
                  id: "amoebozoa_sum",
                  name: "Amoebozoa",
                  hun: "Amőbák & nyálkagombák",
                  group: "amoebozoa",
                  tick: "Lobopódium",
                  quickTake: "Széles, lebenyes állábakkal mozgó amőbák, a plazmódiumos és sejtes nyálkagombák, valamint a vérhast okozó Entamoeba.",
                  innovations: ["Lobózus pszeudopódium", "Tubuláris mitokondriális kriszták"],
                  synapomorphies: ["Részletesen a 6. kladogramon."],
                  genera: ["Amoeba", "Physarum"]
                },
                {
                  id: "obazoa",
                  name: "Obazoa",
                  hun: "Opisthokonta + Breviatea + Apusomonadida",
                  group: "opistho",
                  tick: "",
                  quickTake: "Az opisztokonták (gombák, állatok) és két kis egysejtű testvérvonaluk közös ága.",
                  innovations: [],
                  synapomorphies: ["A Breviatea és az Apusomonadida segít rekonstruálni a gombák és állatok egysejtű őseit."],
                  genera: [],
                  children: [
                    {
                      id: "apusozoa",
                      name: "Breviatea & Apusomonadida",
                      hun: "Kis heterotróf ostorosok",
                      group: "amorphea",
                      tick: "",
                      quickTake: "Apró, talajban és üledékben élő ostorosok; a Breviatea anaerob, mitokondrium-eredetű hidrogénszervecskével.",
                      innovations: ["Anaerob mitokondrium-származék (Breviatea)"],
                      synapomorphies: ["Az Opisthokonta legközelebbi ismert rokonai."],
                      genera: ["Breviata", "Apusomonas"]
                    },
                    {
                      id: "opisthokonta_sum",
                      name: "Opisthokonta",
                      hun: "Gombák, állatok & rokonaik",
                      group: "opistho",
                      timeMa: 1100,
                      timeLabel: "~1,2–1,0 Ga",
                      era: "Mezoproterozoikum",
                      tick: "Hátulsó egyetlen ostor",
                      infoTermId: "opisztokont",
                      quickTake: "Az ostoros sejtek egyetlen hátulsó ostorral tolják magukat (mint a spermium vagy a rajzóspóra) — a gombák közelebbi rokonai az állatoknak, mint a növényeknek!",
                      innovations: ["Egyetlen hátulsó (opisztokont) ostor", "Lapos mitokondriális kriszták", "Kitinszintáz", "12 aminosavas inszerció az EF-1α-ban"],
                      synapomorphies: ["Részletesen a 7. kladogramon (Holomycota vs. Holozoa)."],
                      genera: ["Saccharomyces", "Monosiga"]
                    }
                  ]
                }
              ]
            },
            {
              id: "crums",
              name: "CRuMs",
              hun: "Collodictyon & rokonai",
              group: "amorphea",
              tick: "",
              quickTake: "Kevés fajú, ritka ostoros és amőboid egysejtűek csoportja; valószínűleg az Amorphea testvére.",
              innovations: [],
              synapomorphies: ["Brown et al. (2018) azonosította; a mély eukarióta fa rögzítéséhez fontos."],
              genera: ["Collodictyon", "Mantamonas"]
            },
            {
              id: "diaphoretickes",
              name: "Diaphoretickes",
              hun: "„Sokféle” eukarióták: növények, SAR, Haptista, Cryptista",
              group: "diapho",
              timeMa: 1500,
              timeLabel: "~1,6–1,4 Ga",
              era: "Mezoproterozoikum",
              tick: "Fotoszintézis többször",
              quickTake: "A fotoszintetizáló eukarióták zöme ide tartozik: az elsődleges plasztiszú Archaeplastida, és a másodlagos plasztiszokat szerző SAR, Haptista és Cryptista.",
              innovations: ["Elsődleges plasztisz (Archaeplastida)", "Többszörös másodlagos endoszimbiózis"],
              synapomorphies: [
                "Nevét a görög „diaphorétikós” (sokféle) szóból kapta.",
                "Az újonnan felfedezett Provora és Hemimastigophora is ebbe a környékbe tartozik."
              ],
              genera: [],
              children: [
                {
                  id: "archaeplastida_euk",
                  name: "Archaeplastida",
                  hun: "Növényi vonal",
                  group: "archaeplastida",
                  timeMa: 1500,
                  timeLabel: "~1,6–1,45 Ga (1,05 Ga Bangiomorpha)",
                  era: "Mezoproterozoikum",
                  tick: "1° plasztisz (2 membrán)",
                  infoTermId: "elsodleges_endoszimbiozis",
                  quickTake: "Egyetlen elsődleges endoszimbiózisban cianobaktériumot bekebelező ős leszármazottai — részletesen a Növényi Atlasz témában.",
                  innovations: ["Elsődleges plasztisz cianobaktériumból (2 membrán)", "Keményítő mint tartaléktápanyag", "Cellulóz sejtfal"],
                  synapomorphies: ["Glaucophyta (mureines plasztisz), Rhodophyta (fikoeritrin, ostor nélkül), Viridiplantae (kl-a+b)."],
                  genera: ["Cyanophora", "Bangiomorpha", "Chlamydomonas"],
                  genusRoles: { Cyanophora: "plasztiszában még megvan a cianobakteriális peptidoglikán fal", Bangiomorpha: "~1,05 Ga, a legrégebbi besorolható eukarióta fosszília" }
                },
                {
                  id: "cryptista_sum",
                  name: "Cryptista (Cryptophyta)",
                  hun: "Kriptomonádok — nukleomorffal",
                  group: "crypto",
                  tick: "Nukleomorf",
                  quickTake: "A plasztiszuk mellett ott maradt a bekebelezett vörösmoszat sejtmagjának apró maradványa (nukleomorf).",
                  innovations: ["Nukleomorf (vörösalga-eredetű)", "Ejektoszóma"],
                  synapomorphies: ["Részletesen az 5. kladogramon."],
                  genera: ["Guillardia"]
                },
                {
                  id: "haptista_sum",
                  name: "Haptista (Haptophyta)",
                  hun: "Haptonémás algák, kokkolitoforidák",
                  group: "hapto",
                  tick: "Haptonéma",
                  quickTake: "Két ostoruk között egy harmadik, tapadó-tekeredő fonal (haptonéma) ül; a kokkolitoforidák mészlemezei adják a krétasziklák anyagát.",
                  innovations: ["Haptonéma", "Kokkolitok (CaCO₃ pikkelyek)"],
                  synapomorphies: ["Részletesen az 5. kladogramon."],
                  genera: ["Emiliania"]
                },
                {
                  id: "sar_sum",
                  name: "SAR (Stramenopila, Alveolata, Rhizaria)",
                  hun: "Heterokonták, alveoláták, rizáriák",
                  group: "sar",
                  timeMa: 1000,
                  timeLabel: "~1,2–0,9 Ga",
                  era: "Mezo–Neoproterozoikum",
                  tick: "Csak molekulárisan definiált",
                  infoTermId: "sar",
                  quickTake: "A kovamoszatoktól a barnamoszatokon, a malária-kórokozón és a csillósokon át a foraminiferákig — az eukarióta diverzitás talán fele.",
                  innovations: ["Másodlagos vörösalga-plasztisz (S, A ágakban)"],
                  synapomorphies: ["Részletesen az 5. kladogramon."],
                  genera: ["Plasmodium", "Paramecium"]
                }
              ]
            },
            {
              id: "discoba_sum",
              name: "Discoba",
              hun: "Diszkoid krisztájúak",
              group: "discoba",
              tick: "Diszkoid kriszták",
              quickTake: "Az Euglena, a Trypanosoma és a „baktériumszerű” mitokondriumú Jakobida közös ága.",
              innovations: ["Diszkoid (korong alakú) mitokondriális kriszták", "Táplálkozó barázda (exkavátum)"],
              synapomorphies: ["Részletesen a 6. kladogramon."],
              genera: ["Euglena", "Trypanosoma"]
            },
            {
              id: "metamonada_sum",
              name: "Metamonada",
              hun: "Anaerob, redukált mitokondriumú exkavátumok",
              group: "metamonada",
              tick: "Mitokondrium-redukció",
              infoTermId: "hidrogenoszoma_mitoszoma",
              quickTake: "Oxigénszegény környezetben (bél) élő ostorosok; mitokondriumuk hidrogenoszómává, mitoszómává redukálódott vagy teljesen eltűnt.",
              innovations: ["Hidrogenoszóma / mitoszóma", "Teljes mitokondrium-vesztés (Monocercomonoides)"],
              synapomorphies: ["Részletesen a 6. kladogramon."],
              genera: ["Giardia", "Trichomonas"]
            }
          ]
        }
      }
    },

    // =====================================================================
    // 5. SAR, HAPTISTA & CRYPTISTA — MÁSODLAGOS PLASZTISZOK
    // =====================================================================
    {
      id: "sar",
      shortTitle: "5. SAR, Haptista & Cryptista",
      title: "SAR, Haptista & Cryptista: a másodlagos plasztiszok világa",
      subtitle: "Kovamoszatok, barnamoszatok, petespórás „gombák”, csillósok, malária-kórokozó, páncélos ostorosok és foraminiferák — és a vörösalgából „lopott” plasztiszok.",
      pdfRef: "Burki et al. 2016, 2020; Strassert et al. 2021; Keeling 2013",
      paraphylyGroups: [
        { id: "p-chromalv", label: "„Chromalveolata” (elvetett, nem klád)", nodeIds: ["cryptista", "haptista", "oomycota", "bacillariophyta", "phaeophyceae", "strameno_other", "ciliophora", "apicomplexa", "dinoflagellata"] }
      ],
      roots: {
        default: {
          id: "diapho_sar_root",
          name: "Diaphoretickes (részlet)",
          hun: "A fotoszintetizáló eukarióták zöme",
          group: "diapho",
          timeMa: 1500,
          timeLabel: "~1,6–1,4 Ga",
          era: "Mezoproterozoikum",
          tick: "",
          quickTake: "Ezen az ágon egyszer egy cianobaktérium (Archaeplastida), majd többször egy-egy vörös- vagy zöldalga vált plasztisszá.",
          innovations: [],
          synapomorphies: ["A Cryptista, a Haptista és a SAR egymáshoz viszonyított helyzete még vitatott — itt politómiaként szerepelnek."],
          genera: [],
          children: [
            {
              id: "archaeplastida_sar",
              name: "Archaeplastida",
              hun: "Növényi vonal",
              group: "archaeplastida",
              tick: "1° plasztisz",
              infoTermId: "elsodleges_endoszimbiozis",
              quickTake: "Ők szolgáltatták a vörös- és zöldalgákat, amelyekből a többi csoport másodlagos plasztiszai lettek.",
              innovations: ["Elsődleges plasztisz (2 membrán)"],
              synapomorphies: ["Részletesen a Növényi Atlasz témában."],
              genera: ["Porphyra"]
            },
            {
              id: "cryptista",
              name: "Cryptista (Kriptomonádok)",
              hun: "Nukleomorfos kriptofita algák",
              group: "crypto",
              tick: "Nukleomorf + ejektoszóma",
              infoTermId: "nukleomorf",
              quickTake: "Plasztiszukat négy membrán veszi körül, és a 2. és 3. membrán között ott a bekebelezett vörösmoszat sejtmagjának maradványa: a nukleomorf (3 apró kromoszóma).",
              innovations: ["Nukleomorf (vörösalga sejtmag-maradvány)", "Ejektoszómák (kilövődő szalagok)", "Fikobilinek a tilakoid lumenben"],
              synapomorphies: [
                "A nukleomorf a másodlagos endoszimbiózis „füstölgő pisztolya”: bizonyítja, hogy a plasztisz egy eukarióta algából származik.",
                "A Goniomonas plasztisz nélküli, heterotróf rokon."
              ],
              genera: ["Guillardia", "Cryptomonas", "Goniomonas"]
            },
            {
              id: "haptista",
              name: "Haptista (Haptophyta)",
              hun: "Haptonémás algák",
              group: "hapto",
              timeMa: 210,
              timeLabel: "Triász–Kréta (kokkolitok)",
              era: "Mezozoikum",
              tick: "Haptonéma + kokkolitok",
              quickTake: "A kokkolitoforidák mészpikkelyeiből (kokkolitok) épültek a krétakori „fehér sziklák” (Dover); a Phaeocystis tömeges virágzása habot okoz a partokon.",
              innovations: ["Haptonéma (tapadó-tekeredő ostorszerű függelék)", "Kokkolitok (CaCO₃-lemezek)", "Vörösalga-eredetű 2° plasztisz (kl a + c)"],
              synapomorphies: ["Fontos szerepük van az óceán szén-körforgalmában és a DMS (dimetil-szulfid) felhőképző gáz termelésében."],
              genera: ["Emiliania", "Phaeocystis", "Prymnesium"],
              genusRoles: { Emiliania: "a leggyakoribb kokkolitoforida — műholdról látható virágzások", Prymnesium: "halpusztulást okozó toxikus haptofita" }
            },
            {
              id: "sar_root",
              name: "SAR",
              hun: "Stramenopila + Alveolata + Rhizaria",
              group: "sar",
              timeMa: 1000,
              timeLabel: "~1,2–0,9 Ga",
              era: "Mezo–Neoproterozoikum",
              tick: "Molekuláris klád",
              infoTermId: "sar",
              quickTake: "Csak molekuláris adatok (több száz gén) alapján összetartozó óriásklád — közös morfológiai bélyege alig van.",
              innovations: ["Molekuláris szünapomorfiák (filogenomika)"],
              synapomorphies: ["Burki et al. (2007) írta le; nevét a három ág kezdőbetűiből kapta."],
              genera: [],
              children: [
                {
                  id: "stramenopila",
                  name: "Stramenopila (Heterokonta)",
                  hun: "Szalmaszőrös ostorúak",
                  group: "strameno",
                  tick: "Heterokont ostorok",
                  infoTermId: "heterokont",
                  quickTake: "Két eltérő ostoruk van: az elülső háromrészes, csöves „szőrökkel” (masztigonémák) borított, a hátulsó sima — a szőrök miatt az ostor húzza a sejtet.",
                  innovations: ["Heterokont ostorozat (tripartit masztigonémák)", "Vörösalga-eredetű 2° plasztisz (4 membrán, kl a + c, fukoxantin)", "Krizolaminarin tartalék"],
                  synapomorphies: ["A heterotróf ágak (Oomycota, Labyrinthulomycetes, Blastocystis) többsége plasztisz nélküli."],
                  genera: [],
                  children: [
                    {
                      id: "oomycota",
                      name: "Oomycota (Petespórás „gombák”)",
                      hun: "Gombaszerű, de stramenopila kórokozók",
                      group: "strameno",
                      tick: "Cellulózfal, diploid",
                      quickTake: "Gombaszerű fonalakat növesztenek, de faluk cellulóz (nem kitin), testük diploid, rajzóspórájuk heterokont — a burgonyavész kórokozója is ide tartozik.",
                      innovations: ["Cellulóz–glükán sejtfal", "Diploid vegetatív test", "Heterokont zoospóra", "Oogámia (petesejt + anterídium)"],
                      synapomorphies: ["Plasztiszukat másodlagosan elvesztették.", "Konvergens hasonlóság a valódi gombákkal: hifa, abszorptív táplálkozás."],
                      genera: ["Phytophthora", "Plasmopara", "Saprolegnia"],
                      genusRoles: {
                        Phytophthora: "burgonyavész — az 1845–49-es ír éhínség okozója",
                        Plasmopara: "szőlőperonoszpóra",
                        Saprolegnia: "halak és halikra „vízipenésze”"
                      }
                    },
                    {
                      id: "bacillariophyta",
                      name: "Bacillariophyta (Kovamoszatok)",
                      hun: "Kovavázas egysejtű algák (diatomák)",
                      group: "strameno",
                      timeMa: 190,
                      timeLabel: "~190 Ma (jura) → kainozoós radiáció",
                      era: "Mezozoikum",
                      tick: "Kovaváz (frusztulum)",
                      infoTermId: "frusztulum",
                      quickTake: "Kétrészes, dobozszerű kovavázuk (epi- és hipoteka) van; a Föld oxigéntermelésének kb. ötödét adják, és a kovaföld is belőlük áll.",
                      innovations: ["Kétrészes SiO₂-váz (frusztulum: epiteka + hipoteka)", "Méretcsökkenés → auxospóra", "Diplonta életciklus", "Teljes karbamid-ciklus (állati vonás!)"],
                      synapomorphies: [
                        "Vegetatív osztódáskor mindkét utódsejt az anyasejt egy-egy tekáját kapja és új hipotekát készít → a populáció átlagmérete csökken; az auxospóra állítja vissza a méretet.",
                        "Centrikus (sugaras) és pennát (kétoldalian szimmetrikus) formák."
                      ],
                      genera: ["Navicula", "Thalassiosira", "Pseudo-nitzschia", "Cyclotella"],
                      genusRoles: { "Pseudo-nitzschia": "doménsav termelés → amnéziás kagylómérgezés" }
                    },
                    {
                      id: "phaeophyceae",
                      name: "Phaeophyceae (Barnamoszatok)",
                      hun: "Többsejtű tengeri barna algák",
                      group: "strameno",
                      tick: "Valódi többsejtűség",
                      quickTake: "A legnagyobb algák (a Macrocystis 50 m-es is lehet); a többsejtűség itt a növényektől és állatoktól függetlenül alakult ki.",
                      innovations: ["Összetett többsejtűség (rizoid, sztipesz, lemez)", "Alginát a sejtfalban", "Laminarin tartalék", "Fukoxantin (barna szín)"],
                      synapomorphies: ["Plazmodezmákat is fejlesztettek — konvergens a szárazföldi növényekkel."],
                      genera: ["Laminaria", "Macrocystis", "Fucus", "Sargassum"],
                      genusRoles: { Macrocystis: "óriás „kelp”-erdők", Sargassum: "a Sargasso-tenger úszó hínárszőnyegei" }
                    },
                    {
                      id: "strameno_other",
                      name: "Labyrinthulomycetes, Chrysophyceae & Blastocystis",
                      hun: "További stramenopila ágak",
                      group: "strameno",
                      tick: "",
                      quickTake: "Az aranymoszatoktól (Chrysophyceae) a hálózatos nyálkafonalú Labyrinthula-n át az emberi bél parazitájáig (Blastocystis) — a stramenopilák elképesztően változatosak.",
                      innovations: ["Ektoplazmatikus hálózat (Labyrinthula)", "Kovacisztás nyugvóalak (Chrysophyceae)"],
                      synapomorphies: ["A Labyrinthula a tengeri fűfélék pusztulását okozhatja."],
                      genera: ["Labyrinthula", "Blastocystis", "Ochromonas"]
                    }
                  ]
                },
                {
                  id: "alveolata",
                  name: "Alveolata",
                  hun: "Alveolusos protiszták",
                  group: "alveo",
                  tick: "Alveolusok",
                  infoTermId: "alveolus",
                  quickTake: "A plazmamembrán alatt lapos membránzsákok (alveolusok) sora húzódik — ez tartja a sejt alakját, és a páncélos ostorosoknál ebben ülnek a cellulózlemezek.",
                  innovations: ["Kortikális alveolusok", "Mikropórus"],
                  synapomorphies: ["Három fő ág: Ciliophora, Apicomplexa és Dinoflagellata (az utóbbi kettő a Myzozoa)."],
                  genera: [],
                  children: [
                    {
                      id: "ciliophora",
                      name: "Ciliophora (Csillósok)",
                      hun: "Csillós egysejtűek",
                      group: "alveo",
                      tick: "Magdualizmus",
                      infoTermId: "magdualizmus",
                      quickTake: "Két sejtmagtípusuk van: a poliploid makronukleusz irányítja az anyagcserét, a diploid mikronukleusz az ivaros (konjugációs) génkicserélést szolgálja.",
                      innovations: ["Magdualizmus (makro- + mikronukleusz)", "Konjugáció", "Csillósor (kinetida) és citosztóma"],
                      synapomorphies: [
                        "A Tetrahymena-ban fedezték fel a telomerázt és az önhasító RNS-t (ribozim) — két Nobel-díj (1989, 2009).",
                        "Konjugációkor a mikronukleuszok meiózissal osztódnak, és haploid magokat cserélnek."
                      ],
                      genera: ["Paramecium", "Tetrahymena", "Stentor", "Vorticella"]
                    },
                    {
                      id: "myzozoa",
                      name: "Myzozoa",
                      hun: "Apicomplexa + Dinoflagellata",
                      group: "alveo",
                      tick: "Mizocitózis",
                      quickTake: "A közös ős „szívogató” táplálkozással (mizocitózis) szívta ki zsákmánya tartalmát, és már vörösalga-eredetű plasztiszt hordozott.",
                      innovations: ["Mizocitózis (sejttartalom kiszívása)", "Vörösalga-eredetű plasztisz"],
                      synapomorphies: ["A Chromera és Vitrella fotoszintetizáló „összekötő kapocs” az Apicomplexa felé."],
                      genera: ["Chromera"],
                      genusRoles: { Chromera: "fotoszintetizáló közeli rokona az Apicomplexa-nak (korall-szimbionta)" },
                      children: [
                        {
                          id: "apicomplexa",
                          name: "Apicomplexa (Csúcsszervesek / „Spórállatok”)",
                          hun: "Obligát parazita alveoláták",
                          group: "alveo",
                          tick: "Apikális komplex + apikoplaszt",
                          infoTermId: "apikoplaszt",
                          quickTake: "A sejtcsúcson lévő apikális komplexszel (konoid, roptriák, mikronémák) hatolnak be a gazdasejtbe; nem fotoszintetizáló plasztiszuk (apikoplaszt) gyógyszer-célpont.",
                          innovations: ["Apikális komplex (konoid, roptria, mikronéma)", "Apikoplaszt (nem fotoszintetizáló plasztisz)", "Obligát parazitizmus, gazdaváltás"],
                          synapomorphies: ["Az apikoplaszt zsírsav- és izoprenoid-szintézise nélkülözhetetlen — mivel bakteriális eredetű, egyes antibiotikumok is hatnak rá."],
                          genera: ["Plasmodium", "Toxoplasma", "Cryptosporidium", "Eimeria"],
                          genusRoles: {
                            Plasmodium: "malária — évente több százezer halálos áldozat; szúnyog közvetíti",
                            Toxoplasma: "macska a végleges gazda; az emberiség ~⅓-a fertőzött",
                            Cryptosporidium: "vízzel terjedő hasmenés; az apikoplasztját elvesztette"
                          }
                        },
                        {
                          id: "dinoflagellata",
                          name: "Dinoflagellata (Páncélos ostorosok)",
                          hun: "Barázdás kétostoros alveoláták",
                          group: "alveo",
                          tick: "Dinokarion + peridinin",
                          infoTermId: "dinokarion",
                          quickTake: "Egyik ostoruk a sejtet körülölelő barázdában fut és pörgeti a sejtet; kromoszómáik folyamatosan kondenzáltak (dinokarion), plasztiszaik változatos eredetűek.",
                          innovations: ["Dinokarion (hisztonok nagyrészt hiányoznak)", "Keresztirányú + hosszanti ostor", "Teka (cellulózlemezek az alveolusokban)", "Peridinines plasztisz (3 membrán)", "Harmadlagos endoszimbiózisok"],
                          synapomorphies: [
                            "Kb. felük heterotróf; a fotoszintetizálók egy része harmadlagos plasztiszt hordoz (haptofita vagy kovamoszat eredetűt).",
                            "Vörös árapály (algavirágzás) és kagylómérgezés (szaxitoxin) okozói; a Noctiluca biolumineszcens."
                          ],
                          genera: ["Symbiodinium", "Alexandrium", "Noctiluca", "Karenia", "Gonyaulax"],
                          genusRoles: {
                            Symbiodinium: "zooxanthella — a zátonyépítő korallok fotoszintetizáló szimbiontája",
                            Alexandrium: "szaxitoxin → bénulásos kagylómérgezés",
                            Karenia: "harmadlagos, haptofita-eredetű plasztisz; vörös árapály",
                            Noctiluca: "tengervíz „világítása”"
                          }
                        }
                      ]
                    }
                  ]
                },
                {
                  id: "rhizaria",
                  name: "Rhizaria",
                  hun: "Rizáriák",
                  group: "rhizaria",
                  tick: "Filo- / retikulopódium",
                  quickTake: "Vékony, fonalas vagy hálózatosan összefutó állábakat növesztő egysejtűek; sokan bonyolult mész- vagy kovavázat építenek.",
                  innovations: ["Filopódiumok, retikulopódiumok, axopódiumok"],
                  synapomorphies: ["A csoportot morfológia helyett elsősorban molekuláris adatok tartják össze."],
                  genera: [],
                  children: [
                    {
                      id: "foraminifera",
                      name: "Foraminifera (Likacsoshéjúak)",
                      hun: "Kamrás mészvázú protiszták",
                      group: "rhizaria",
                      timeMa: 540,
                      timeLabel: "Kambrium → ma",
                      era: "Fanerozoikum",
                      tick: "Kamrás héj + granuloretikulopódium",
                      quickTake: "Többkamrás CaCO₃-héjukon át szemcsés, hálózatos állábakat nyújtanak ki; fosszíliáik a kőzetek korának és az ősi tengerek hőmérsékletének (δ¹⁸O) mutatói.",
                      innovations: ["Többkamrás héj (CaCO₃ vagy agglutinált)", "Granuloretikulopódium"],
                      synapomorphies: ["A nagyméretű Nummulites eocén mészkövéből épültek a gízai piramisok — és a budai hegyek nummuliteszes mészköve is."],
                      genera: ["Globigerina", "Nummulites", "Ammonia"],
                      genusRoles: { Nummulites: "eocén „pénzkövek” (gízai piramisok, budai nummuliteszes mészkő)", Globigerina: "planktonikus foraminifera; globigerinás iszap az óceánfenéken" }
                    },
                    {
                      id: "radiolaria",
                      name: "Radiolaria (Sugárállatkák)",
                      hun: "Kova- vagy SrSO₄-vázú planktonikus protiszták",
                      group: "rhizaria",
                      tick: "Kovaváz + centrális kapszula",
                      quickTake: "Szimmetrikus, csipkeszerű kovavázuk és sugárirányú axopódiumaik vannak; vázaikból tengeri kovás kőzet (radiolarit) képződik.",
                      innovations: ["Opálos SiO₂-váz (Acantharea: SrSO₄)", "Centrális kapszula", "Axopódiumok (mikrotubulus-tengellyel)"],
                      synapomorphies: ["Haeckel híres rajzai (1904) tették ismertté formagazdagságukat."],
                      genera: ["Acanthometra", "Collozoum"]
                    },
                    {
                      id: "cercozoa",
                      name: "Cercozoa & Endomyxa",
                      hun: "Változatos amőboid és ostoros rizáriák",
                      group: "rhizaria",
                      timeMa: 100,
                      timeLabel: "~100 Ma (Paulinella-plasztisz)",
                      era: "Kréta",
                      tick: "Paulinella: 2. elsődleges plasztisz",
                      infoTermId: "paulinella",
                      quickTake: "Itt történt a második, független elsődleges endoszimbiózis (Paulinella, ~100 Ma), és itt találjuk a zöldalgából lett, nukleomorfos plasztiszú Chlorarachnion-t is.",
                      innovations: ["Kromatofór — független elsődleges plasztisz (Paulinella)", "Zöldalga-eredetű 2° plasztisz nukleomorffal (Chlorarachniophyta)", "Növényparazitizmus (Plasmodiophora)"],
                      synapomorphies: [
                        "A Paulinella kromatofórja egy α-cianobaktériumból (Synechococcus/Prochlorococcus-rokon) ered — az Archaeplastida plasztiszától teljesen független.",
                        "A Plasmodiophora a káposztafélék gyökérgolyváját okozza (régen „nyálkagombának” tartották)."
                      ],
                      genera: ["Paulinella", "Chlorarachnion", "Plasmodiophora", "Euglypha"],
                      genusRoles: {
                        Paulinella: "fiatal (~100 Ma), független elsődleges endoszimbiózis",
                        Chlorarachnion: "zöldalga-eredetű plasztisz + nukleomorf",
                        Plasmodiophora: "káposzta-gyökérgolyva"
                      }
                    }
                  ]
                }
              ]
            }
          ]
        }
      }
    },

    // =====================================================================
    // 6. EXKAVÁTUMOK (DISCOBA, METAMONADA) & AMOEBOZOA
    // =====================================================================
    {
      id: "excavates",
      shortTitle: "6. Exkavátumok & Amoebozoa",
      title: "Exkavátumok (Discoba, Metamonada) és Amoebozoa",
      subtitle: "Táplálkozó barázdás ostorosok — a legbaktériumszerűbb mitokondriumtól a teljesen mitokondrium nélküli eukariótáig —, valamint az amőbák és a nyálkagombák.",
      pdfRef: "Hampl et al. 2009; Karnkowska et al. 2016; Kang et al. 2017; Adl et al. 2019",
      paraphylyGroups: [
        { id: "p-exc", label: "„Excavata” (nem igazolt klád)", nodeIds: ["jakobida", "heterolobosea", "euglenida", "kinetoplastea", "fornicata", "parabasalia", "preaxostyla"] },
        { id: "p-slime", label: "„Nyálkagombák” (polifiletikus)", nodeIds: ["myxogastria", "dictyostelia"] }
      ],
      roots: {
        default: {
          id: "euk_exc_root",
          name: "Eukaryota (részlet)",
          hun: "Exkavátumok és Amoebozoa",
          group: "eukarya",
          timeMa: 1600,
          timeLabel: "~1,8–1,2 Ga",
          era: "Paleo–Mezoproterozoikum",
          tick: "",
          quickTake: "Ez a nézet három, egymáshoz nem közvetlenül kapcsolódó eukarióta-ágat mutat egymás mellett — a régi „Excavata” két ágát és az Amoebozoa-t.",
          innovations: [],
          synapomorphies: ["A Discoba és a Metamonada az Amorphea-tól és a Diaphoretickes-től is különálló ágak; az Amoebozoa az Amorphea része."],
          genera: [],
          children: [
            {
              id: "discoba",
              name: "Discoba",
              hun: "Diszkoid krisztájúak",
              group: "discoba",
              tick: "Diszkoid kriszták",
              infoTermId: "exkavatum",
              quickTake: "Korong alakú mitokondriális krisztáik vannak; sok tagjuk táplálkozó barázdával (exkavátum) szűri a baktériumokat.",
              innovations: ["Diszkoid mitokondriális kriszták", "Ventrális táplálkozó barázda"],
              synapomorphies: ["Jakobida + (Heterolobosea + Euglenozoa) [Discicristata]."],
              genera: [],
              children: [
                {
                  id: "jakobida",
                  name: "Jakobida",
                  hun: "Jakobidák",
                  group: "discoba",
                  tick: "Baktériumszerű mtDNS",
                  infoTermId: "mitokondrium",
                  quickTake: "Mitokondriumuk genomja a leggazdagabb (~100 gén) és a leginkább baktériumszerű — még bakteriális típusú RNS-polimerázt (rpoA–D) is kódol.",
                  innovations: ["~100 génes mitokondriális genom", "Bakteriális típusú mitokondriális RNS-polimeráz (rpoA–D)", "Shine–Dalgarno-szerű szekvenciák"],
                  synapomorphies: ["A mitokondrium „ősi” állapotának élő mintái."],
                  genera: ["Reclinomonas", "Andalucia"],
                  genusRoles: { Andalucia: "a legtöbb génnel (~100) rendelkező ismert mitokondrium-genom" }
                },
                {
                  id: "heterolobosea",
                  name: "Heterolobosea (Percolozoa)",
                  hun: "Amőba ↔ ostoros alakváltók",
                  group: "discoba",
                  tick: "Amőboflagellát",
                  quickTake: "Környezettől függően amőbaként vagy ostoros sejtként élnek; az Acrasis aggregálódva termőtestet hoz létre — „nyálkagomba”, de nem rokona a Dictyostelium-nak!",
                  innovations: ["Amőba ↔ ostoros alakváltás", "Eruptív (kitüremkedő) álláb", "Aggregatív termőtest (Acrasis)"],
                  synapomorphies: ["A Naegleria egyik faja meleg édesvízben, orron át bejutva halálos agyhártya-gyulladást okoz („agyevő amőba”)."],
                  genera: ["Naegleria", "Acrasis"],
                  genusRoles: { Acrasis: "aggregatív „nyálkagomba” — konvergens a Dictyostelia-val" }
                },
                {
                  id: "euglenozoa",
                  name: "Euglenozoa",
                  hun: "Euglenozoák",
                  group: "discoba",
                  tick: "Paraxiális rúd",
                  quickTake: "Ostoraikban a 9×2+2 axonéma mellett egy fehérjerács (paraxiális rúd) fut; ide tartozik a zöld Euglena és az álomkórt okozó Trypanosoma.",
                  innovations: ["Paraxiális (paraflagelláris) rúd", "Pellikula (fehérjecsíkok a membrán alatt)"],
                  synapomorphies: ["A Diplonemea (óceáni, rendkívül fajgazdag) a harmadik nagy ág."],
                  genera: [],
                  children: [
                    {
                      id: "euglenida",
                      name: "Euglenida (Ostorosmoszatok)",
                      hun: "Zöld és színtelen euglénák",
                      group: "discoba",
                      tick: "Zöldalga-eredetű 2° plasztisz",
                      infoTermId: "masodlagos_endoszimbiozis",
                      quickTake: "Fotoszintetizáló tagjaik egy bekebelezett zöldalgától kapták plasztiszukat (3 membrán); fényérzékelésüket szemfolt és paraflagelláris test végzi.",
                      innovations: ["Zöldalga-eredetű 2° plasztisz (3 membrán)", "Paramilon (β-1,3-glükán) tartalék", "Szemfolt (stigma) + paraflagelláris fotoreceptor", "Euglenoid mozgás (metabólia)"],
                      synapomorphies: ["Az ős fagotróf volt (mint a ma is ragadozó Peranema); a plasztisz csak egy belső ágban jelent meg."],
                      genera: ["Euglena", "Phacus", "Peranema"]
                    },
                    {
                      id: "kinetoplastea",
                      name: "Kinetoplastea",
                      hun: "Kinetoplasztos ostorosok",
                      group: "discoba",
                      tick: "Kinetoplaszt (kDNS)",
                      infoTermId: "kinetoplaszt",
                      quickTake: "Egyetlen óriási mitokondriumukban a DNS (maxi- és minikörök hálózata) egy tömbben, a kinetoplasztban ül; az mRNS-eket utólag RNS-szerkesztéssel javítják.",
                      innovations: ["Kinetoplaszt (maxi- + minikör-hálózat)", "RNS-szerkesztés (uridin-beépítés)", "Glikoszóma (glikolízis peroxiszómában)", "Felszíni antigénváltás (VSG)"],
                      synapomorphies: ["A Trypanosoma a VSG-burok cseréjével kijátssza az immunrendszert."],
                      genera: ["Trypanosoma", "Leishmania", "Bodo"],
                      genusRoles: { Trypanosoma: "álomkór (cecelégy) és Chagas-kór", Leishmania: "leishmaniázis (lepkeszúnyog)", Bodo: "szabadon élő, baktériumevő kinetoplasztida" }
                    }
                  ]
                }
              ]
            },
            {
              id: "metamonada",
              name: "Metamonada",
              hun: "Anaerob exkavátumok",
              group: "metamonada",
              tick: "Redukált mitokondrium",
              infoTermId: "hidrogenoszoma_mitoszoma",
              quickTake: "Oxigénszegény környezethez alkalmazkodott ostorosok; mitokondriumuk hidrogenoszómává vagy mitoszómává zsugorodott — vagy teljesen eltűnt.",
              innovations: ["Hidrogenoszóma / mitoszóma", "Anaerob energiatermelés (szubsztrátszintű foszforiláció)"],
              synapomorphies: ["Régen „Archezoa”-nak hitték őket (mitokondrium előtti ősi eukarióták) — ma tudjuk, hogy a redukció másodlagos."],
              genera: [],
              children: [
                {
                  id: "fornicata",
                  name: "Fornicata (Diplomonadida)",
                  hun: "Kétmagvú bélostorosok",
                  group: "metamonada",
                  tick: "Mitoszóma + 2 sejtmag",
                  quickTake: "A Giardia-sejtben két egyenértékű sejtmag ül; tapadókorongjával a vékonybél falához rögzül, mitokondriuma ATP-t nem termelő mitoszóma.",
                  innovations: ["Két sejtmag (diplozoikus sejt)", "Tapadókorong (Giardia)", "Mitoszóma (csak Fe–S klaszter-szintézis)"],
                  synapomorphies: ["A mitoszóma léte bizonyítja, hogy a Giardia ősei mitokondriumot hordoztak."],
                  genera: ["Giardia", "Spironucleus"],
                  genusRoles: { Giardia: "giardiázis (szennyezett ivóvíz)" }
                },
                {
                  id: "parabasalia",
                  name: "Parabasalia",
                  hun: "Hidrogenoszómás ostorosok",
                  group: "metamonada",
                  tick: "Hidrogenoszóma",
                  quickTake: "Hidrogenoszómájuk piruvátból anaerob úton ATP-t és H₂-t termel; a termeszek bélében élő Trichonympha bontja le a fa cellulózát.",
                  innovations: ["Hidrogenoszóma (H₂ + ATP)", "Parabazális test (nagy Golgi)", "Axosztíl"],
                  synapomorphies: ["Termeszek és csótányok cellulózbontó szimbiontái — maguk is baktériumokkal szimbiózisban."],
                  genera: ["Trichomonas", "Trichonympha"],
                  genusRoles: { Trichomonas: "trichomoniázis (szexuális úton terjed)", Trichonympha: "termeszbél cellulózbontó szimbiontája" }
                },
                {
                  id: "preaxostyla",
                  name: "Preaxostyla (Oxymonadida)",
                  hun: "Mitokondrium nélküli ostorosok",
                  group: "metamonada",
                  tick: "Nincs mitokondrium!",
                  quickTake: "A Monocercomonoides az első ismert eukarióta, amelyből a mitokondrium teljesen eltűnt — a Fe–S klasztereket egy baktériumtól átvett SUF-rendszer állítja elő.",
                  innovations: ["Teljes mitokondrium-vesztés", "SUF Fe–S szintézis horizontális géntranszferből"],
                  synapomorphies: ["Karnkowska et al. (2016): a mitokondrium nem nélkülözhetetlen minden eukarióta számára."],
                  genera: ["Monocercomonoides"]
                }
              ]
            },
            {
              id: "amoebozoa",
              name: "Amoebozoa",
              hun: "Lebenyes állábú amőbák",
              group: "amoebozoa",
              tick: "Lobopódium",
              infoTermId: "pszeudopodium",
              quickTake: "Széles, lebenyes állábakkal (lobopódium) mozgó és táplálkozó egysejtűek; az Amorphea részeként közelebbi rokonai a gombáknak és az állatoknak, mint a növényeknek.",
              innovations: ["Lobózus pszeudopódium", "Tubuláris kriszták"],
              synapomorphies: ["Két fő ág: Tubulinea és Evosea (+ Discosea)."],
              genera: [],
              children: [
                {
                  id: "tubulinea",
                  name: "Tubulinea",
                  hun: "Csöves állábú amőbák",
                  group: "amoebozoa",
                  timeMa: 750,
                  timeLabel: "~750 Ma (vázaszerű mikrofosszíliák)",
                  era: "Neoproterozoikum",
                  tick: "Héj (Arcellinida)",
                  quickTake: "A klasszikus „Amoeba” és a héjas amőbák csoportja; a ~750 Ma-s vázaszerű mikrofosszíliák (VSM) héjas amőbáknak tűnnek.",
                  innovations: ["Hengeres (tubuláris) pszeudopódium", "Szerves vagy agglutinált héj (Arcellinida)"],
                  synapomorphies: ["A héjas amőbák a tőzeglápok fontos bioindikátorai."],
                  genera: ["Amoeba", "Arcella", "Chaos", "Difflugia"]
                },
                {
                  id: "evosea",
                  name: "Evosea",
                  hun: "Nyálkagombák & rokonaik",
                  group: "amoebozoa",
                  tick: "",
                  quickTake: "A két nagy amőbozoa „nyálkagomba”-vonal és az anaerob Archamoebae közös ága.",
                  innovations: [],
                  synapomorphies: ["Molekulárisan definiált klád (Kang et al. 2017)."],
                  genera: [],
                  children: [
                    {
                      id: "myxogastria",
                      name: "Myxogastria (Plazmódiumos nyálkagombák)",
                      hun: "Többmagvú plazmódiumot képező nyálkagombák",
                      group: "amoebozoa",
                      tick: "Plazmódium (szinkron mitózis)",
                      infoTermId: "nyalkagomba",
                      quickTake: "Egyetlen, akár négyzetméteres, sokmagvú sejtet (plazmódiumot) alkotnak, amelynek magjai egyszerre osztódnak; a Physarum labirintusban is megtalálja a legrövidebb utat.",
                      innovations: ["Sokmagvú plazmódium (szinkron mitózis)", "Sporokarpium spórákkal", "Rajzó- és miximőba-alakok"],
                      synapomorphies: ["A Physarum „problémamegoldó” viselkedése (Nakagaki 2000) idegrendszer nélküli információfeldolgozás."],
                      genera: ["Physarum", "Fuligo", "Stemonitis"],
                      genusRoles: { Fuligo: "„boszorkányvaj” — sárga plazmódium faforgácson" }
                    },
                    {
                      id: "dictyostelia",
                      name: "Dictyostelia (Sejtes nyálkagombák)",
                      hun: "Aggregálódó amőbák",
                      group: "amoebozoa",
                      tick: "cAMP-aggregáció",
                      quickTake: "Éhezéskor a különálló amőbák cAMP-jelre összegyűlnek, vándorló „csigát”, majd termőtestet építenek; a szársejtek elpusztulnak a spórák érdekében.",
                      innovations: ["Aggregáció cAMP-kemotaxissal", "Pszeudoplazmódium („csiga”)", "Szár + spórafej (altruista sejthalál)"],
                      synapomorphies: ["Az aggregatív többsejtűség legalább hét eukarióta ágban függetlenül alakult ki (pl. Acrasis, Fonticula)."],
                      genera: ["Dictyostelium", "Polysphondylium"],
                      genusRoles: { Dictyostelium: "a sejtmozgás és a szociális evolúció modellszervezete" }
                    },
                    {
                      id: "archamoebae",
                      name: "Archamoebae",
                      hun: "Anaerob amőbák",
                      group: "amoebozoa",
                      tick: "Mitoszóma",
                      quickTake: "Anaerob amőbák redukált mitokondriummal (mitoszóma); az Entamoeba vérhast okoz.",
                      innovations: ["Mitoszóma", "Anaerob életmód"],
                      synapomorphies: ["Egykor szintén „Archezoa”-nak (mitokondrium előtti) vélték őket."],
                      genera: ["Entamoeba", "Pelomyxa", "Mastigamoeba"],
                      genusRoles: { Entamoeba: "amőbás vérhas", Pelomyxa: "óriás, sokmagvú anaerob amőba endoszimbionta baktériumokkal" }
                    }
                  ]
                }
              ]
            }
          ]
        }
      }
    },

    // =====================================================================
    // 7. OPISTHOKONTA — GOMBÁK, ÁLLATOK ÉS EGYSEJTŰ ROKONAIK
    // =====================================================================
    {
      id: "opisthokonta",
      shortTitle: "7. Gombák & Állatok rokonsága",
      title: "Opisthokonta: Holomycota (gombák) és Holozoa (állatok)",
      subtitle: "Egyetlen hátulsó ostor köti össze a rajzóspórás gombákat és az állati spermiumot — a gombák közelebbi rokonai az állatoknak, mint a növényeknek.",
      pdfRef: "Torruella et al. 2015; Spatafora et al. 2016; Ruiz-Trillo et al. 2023",
      paraphylyGroups: [
        { id: "p-zygo", label: "„Járomspórás gombák” (parafiletikus)", nodeIds: ["zygo_grade"] },
        { id: "p-protozoa-holo", label: "Egysejtű holozoonok (parafiletikus)", nodeIds: ["ichthyosporea", "filasterea", "choanoflagellata"] }
      ],
      roots: {
        default: {
          id: "opisthokonta_root",
          name: "Opisthokonta",
          hun: "Hátulsó ostorúak",
          group: "opistho",
          timeMa: 1100,
          timeLabel: "~1,2–1,0 Ga",
          era: "Mezoproterozoikum",
          tick: "Egy hátulsó ostor",
          infoTermId: "opisztokont",
          quickTake: "Az ostoros sejt (pl. kitridium-rajzóspóra vagy állati spermium) egyetlen hátul eredő ostorral tolja magát; a mitokondriális kriszták laposak.",
          innovations: ["Egyetlen hátulsó (opisztokont) ostor", "Lapos mitokondriális kriszták", "Kitinszintáz", "EF-1α inszerció"],
          synapomorphies: [
            "Cavalier-Smith (1987) nevezte el; molekuláris fák egyértelműen támogatják.",
            "Két nagy ága: Holomycota (gombák + Nucleariida) és Holozoa (állatok + egysejtű rokonaik)."
          ],
          genera: [],
          children: [
            {
              id: "holomycota",
              name: "Holomycota (Nucletmycea)",
              hun: "Gombák és amőboid rokonaik",
              group: "fungi",
              tick: "",
              quickTake: "A valódi gombák és a filopódiumos Nucleariida amőbák közös ága.",
              innovations: ["Ozmotróf (felszívó) táplálkozás felé tolódás"],
              synapomorphies: ["A Fonticula (Nucleariida) aggregálódó „nyálkagomba” — újabb konvergencia."],
              genera: [],
              children: [
                {
                  id: "nucleariida",
                  name: "Nucleariida",
                  hun: "Filopódiumos amőbák",
                  group: "fungi",
                  tick: "Filopódium",
                  quickTake: "Fonalas állábú, algákat és baktériumokat fagocitáló amőbák — a gombák legközelebbi egysejtű rokonai.",
                  innovations: ["Filopódiumok", "Fagotrófia"],
                  synapomorphies: ["Azt mutatják, hogy a gombák őse még fagocitált."],
                  genera: ["Nuclearia", "Fonticula"]
                },
                {
                  id: "fungi",
                  name: "Fungi (Gombák)",
                  hun: "Valódi gombák",
                  group: "fungi",
                  timeMa: 1000,
                  timeLabel: "~1,0–0,9 Ga (vitatott fosszília)",
                  era: "Neoproterozoikum",
                  tick: "Kitinfal + ozmotrófia",
                  infoTermId: "gomba_ozmotrofia",
                  quickTake: "Kitin sejtfalú, exoenzimekkel emésztő és a tápanyagot felszívó (ozmotróf) heterotrófok; hifáik micéliumot alkotnak, tartalékuk glikogén.",
                  innovations: ["Kitin sejtfal", "Ozmotróf táplálkozás (exoenzimek)", "Hifa és micélium", "Lizin α-aminoadipát úton", "Glikogén tartalék"],
                  synapomorphies: [
                    "A ~1,0–0,9 Ga-s Ourasphaira (Kanada) lehet a legrégebbi gombafosszília, de besorolása vitatott.",
                    "A szárazföld meghódításában a növényekkel kötött mikorrhiza kulcsszerepet játszott."
                  ],
                  genera: [],
                  children: [
                    {
                      id: "opisthosporidia",
                      name: "Opisthosporidia (Rozellomycota, Microsporidia)",
                      hun: "Intracelluláris parazita bazális gombák",
                      group: "fungi",
                      tick: "Poláris tubus",
                      quickTake: "Sejten belüli paraziták; a Microsporidia egy kilőhető poláris tubussal „injekciózza” magát a gazdasejtbe, mitokondriuma mitoszóma.",
                      innovations: ["Poláris tubus (Microsporidia)", "Mitoszóma", "Extrém genomredukció (< 3 Mb)"],
                      synapomorphies: ["A Microsporidia-t egykor „mitokondrium előtti” ősi eukariótának hitték (Archezoa) — valójában erősen redukált gombák."],
                      genera: ["Rozella", "Encephalitozoon", "Nosema"],
                      genusRoles: { Nosema: "méhek nozémás betegsége", Encephalitozoon: "az egyik legkisebb eukarióta genom (~2,3 Mb)" }
                    },
                    {
                      id: "chytridiomycota",
                      name: "Chytridiomycota (Rajzóspórás gombák)",
                      hun: "Ostoros zoospórás gombák",
                      group: "fungi",
                      tick: "Ostoros zoospóra",
                      quickTake: "Az egyetlen gombák, amelyek megtartották az opisztokont ostort: vízben úszó rajzóspóráik vannak. Egyik nemzetségük világszerte kétéltű-pusztulást okoz.",
                      innovations: ["Opisztokont ostoros zoospóra (ősi bélyeg)", "Rizoidok"],
                      synapomorphies: ["A Neocallimastigomycota (anaerob, hidrogenoszómás bendőgombák) közeli, önálló ág."],
                      genera: ["Batrachochytrium", "Chytridium", "Neocallimastix"],
                      genusRoles: { Batrachochytrium: "kitridiomikózis — békák, szalamandrák tömeges pusztulása", Neocallimastix: "anaerob bendőgomba hidrogenoszómával" }
                    },
                    {
                      id: "zygo_grade",
                      name: "Mucoromycota & Zoopagomycota",
                      hun: "Volt „Járomspórás gombák”",
                      group: "fungi",
                      tick: "Zigospóra + cönocitikus hifa",
                      quickTake: "Válaszfal nélküli (cönocitikus) hifájú gombák, amelyek ivarosan vastag falú zigospórát képeznek; ide tartoznak a fejespenészek és az arbuszkuláris mikorrhiza-gombák.",
                      innovations: ["Zigospóra (gametangiogámia)", "Cönocitikus hifa", "Arbuszkuláris mikorrhiza (Glomeromycotina)"],
                      synapomorphies: [
                        "A régi Zygomycota parafiletikus — ma két törzsre bontják (Spatafora et al. 2016).",
                        "A Glomeromycotina gombák a szárazföldi növények ~80%-ával kötnek arbuszkuláris mikorrhizát."
                      ],
                      genera: ["Mucor", "Rhizopus", "Rhizophagus", "Pilobolus", "Entomophthora"],
                      genusRoles: {
                        Rhizopus: "kenyérpenész; tempeh-erjesztés",
                        Rhizophagus: "arbuszkuláris mikorrhiza-gomba (régi nevén Glomus)",
                        Pilobolus: "spóratartóját akár 2,5 m-re lövi ki",
                        Entomophthora: "rovarokat irányító, „zombi-legyeket” okozó gomba"
                      }
                    },
                    {
                      id: "dikarya",
                      name: "Dikarya",
                      hun: "Kétmagvú fázisú gombák (tömlősök + bazídiumosok)",
                      group: "fungi",
                      tick: "Dikarion (n + n)",
                      infoTermId: "dikarion",
                      quickTake: "A plazmogámia (sejtösszeolvadás) és a kariogámia (magfúzió) időben elválik: közben kétmagvú (n + n) dikariotikus hifák élnek.",
                      innovations: ["Dikariotikus fázis (n + n)", "Szeptált hifa (válaszfalak pórussal)"],
                      synapomorphies: ["A gombafajok ~98%-a ide tartozik."],
                      genera: [],
                      children: [
                        {
                          id: "ascomycota",
                          name: "Ascomycota (Tömlősgombák)",
                          hun: "Aszkuszban spórázó gombák",
                          group: "fungi",
                          tick: "Aszkusz (8 spóra)",
                          quickTake: "Ivaros spóráik (általában 8 aszkospóra) zsákszerű tömlőben (aszkusz) fejlődnek; ide tartoznak az élesztők, a penészek, a szarvasgomba és a zuzmók gombapartnereinek zöme.",
                          innovations: ["Aszkusz (belső spóraképzés)", "Kampós hifavég (crozier)", "Woronin-test", "Konídium (ivartalan spóra)"],
                          synapomorphies: ["A zuzmók kb. 98%-ában tömlősgomba a gombapartner."],
                          genera: ["Saccharomyces", "Penicillium", "Aspergillus", "Neurospora", "Tuber", "Claviceps"],
                          genusRoles: {
                            Saccharomyces: "sör- és sütőélesztő; eukarióta modellszervezet",
                            Penicillium: "penicillin (Fleming 1928), nemespenészes sajtok",
                            Neurospora: "„egy gén — egy enzim” (Beadle & Tatum)",
                            Claviceps: "anyarozs — ergotalkaloidok (LSD-előanyag)"
                          }
                        },
                        {
                          id: "basidiomycota",
                          name: "Basidiomycota (Bazídiumos gombák)",
                          hun: "Bazídiumon spórázó gombák",
                          group: "fungi",
                          tick: "Bazídium (4 külső spóra)",
                          quickTake: "Ivaros spóráik (általában 4) a bazídium nevű sejt csúcsán, kívül fejlődnek; ide tartozik a legtöbb kalapos gomba, a rozsda- és üszöggombák.",
                          innovations: ["Bazídium (külső spóraképzés)", "Csatos kapcsolat (clamp)", "Dolipórusos szeptum"],
                          synapomorphies: ["Fontos fabontók: a lignin lebontására képes fehérkorhasztók szinte mind bazídiumosok."],
                          genera: ["Agaricus", "Amanita", "Puccinia", "Ustilago", "Cryptococcus"],
                          genusRoles: {
                            Agaricus: "csiperke",
                            Amanita: "galóca (gyilkos galóca: amatoxin)",
                            Puccinia: "gabonarozsda — gazdaváltó rozsdagomba",
                            Ustilago: "kukoricaüszög"
                          }
                        }
                      ]
                    }
                  ]
                }
              ]
            },
            {
              id: "holozoa",
              name: "Holozoa",
              hun: "Állatok & rokonaik",
              group: "holozoa",
              tick: "",
              quickTake: "Az állatok és azok egysejtű rokonai; a többsejtűség „építőkockáinak” (adhéziós és jelátviteli gének) zöme már az egysejtű ősökben megvolt.",
              innovations: ["Integrin-adhéziós gépezet", "Tirozin-kináz jelátvitel (részben)"],
              synapomorphies: ["Ichthyosporea, Filasterea, Choanoflagellata és Metazoa."],
              genera: [],
              children: [
                {
                  id: "ichthyosporea",
                  name: "Ichthyosporea (Mesomycetozoa)",
                  hun: "Halparazita és szabadon élő holozoonok",
                  group: "holozoa",
                  tick: "Cönocitikus fejlődés",
                  quickTake: "Gombaszerű, sokmagvú (cönocitikus) fázison átmenő egysejtűek; sokuk hal- és kétéltű-parazita.",
                  innovations: ["Sokmagvú „sejtcsoportosodás” (cönocitikus fejlődés)"],
                  synapomorphies: ["Egyes tagjai osztódás közben az állati embriókra emlékeztető sejtrétegeket képeznek."],
                  genera: ["Sphaeroforma", "Ichthyophonus"]
                },
                {
                  id: "filasterea",
                  name: "Filasterea",
                  hun: "Filopódiumos holozoonok",
                  group: "holozoa",
                  tick: "Integrin-gépezet",
                  quickTake: "A Capsaspora egysejtű, mégis megvan benne az állati sejtek integrin-alapú tapadórendszere és több „állati” transzkripciós faktor.",
                  innovations: ["Integrin-adhézió egysejtűben", "Aggregatív életszakasz"],
                  synapomorphies: ["Bizonyítja, hogy a többsejtűség génjei korábbiak, mint a többsejtűség."],
                  genera: ["Capsaspora", "Ministeria"]
                },
                {
                  id: "choanozoa",
                  name: "Choanozoa",
                  hun: "Galléros ostorosok + Állatok",
                  group: "holozoa",
                  tick: "Mikrovillus-gallér",
                  infoTermId: "galleros_sejt",
                  quickTake: "Az ostor körül mikrobolyhokból álló gallér szűri ki a baktériumokat — a szivacsok galléros sejtjei (koanociták) ugyanígy működnek.",
                  innovations: ["Mikrovillus-gallér az ostor körül", "Kadherinek", "Receptor-tirozin-kinázok"],
                  synapomorphies: ["A galléros ostorosok az állatok legközelebbi élő egysejtű rokonai."],
                  genera: [],
                  children: [
                    {
                      id: "choanoflagellata",
                      name: "Choanoflagellata (Galléros ostorosok)",
                      hun: "Galléros egysejtű ostorosok",
                      group: "holozoa",
                      tick: "Rozetta-kolóniák",
                      quickTake: "Egysejtű vagy kolóniás, galléros ostorosok; a Salpingoeca baktériumjelre rozetta alakú kolóniát hoz létre — a többsejtűség egy lehetséges kezdete.",
                      innovations: ["Baktérium-indukált kolóniaképzés", "Szilikát-kosár (lorika, Acanthoecida)"],
                      synapomorphies: ["Kb. 350 faj tengeri és édesvízi planktonban."],
                      genera: ["Salpingoeca", "Monosiga"]
                    },
                    {
                      id: "metazoa",
                      name: "Metazoa (Állatok)",
                      hun: "Többsejtű állatok",
                      group: "holozoa",
                      timeMa: 650,
                      timeLabel: "~800–650 Ma (molekuláris óra); 575 Ma Ediakara",
                      era: "Neoproterozoikum",
                      tick: "Kollagén + gasztruláció",
                      quickTake: "Valódi, differenciált többsejtűek kollagénalapú sejtközötti állománnyal, sejtkapcsolatokkal és embrionális gasztrulációval.",
                      innovations: ["Kollagén extracelluláris mátrix", "Sejtkapcsolatok (szeptált / szoros)", "Gasztruláció, csíralemezek", "Wnt- és TGF-β-jelátvitel"],
                      synapomorphies: [
                        "A bazális ág vitatott: szivacsok (Porifera) vagy bordásmedúzák (Ctenophora) ágaznak le elsőként.",
                        "Az ediakarai fauna (575–541 Ma) után a kambriumi robbanásban (~538 Ma) jelenik meg a legtöbb mai törzs."
                      ],
                      genera: ["Amphimedon", "Trichoplax", "Nematostella", "Mnemiopsis"],
                      genusRoles: {
                        Amphimedon: "szivacs-modell — galléros sejtjei a Choanoflagellata-ra emlékeztetnek",
                        Trichoplax: "Placozoa: a legegyszerűbb testfelépítésű állat",
                        Mnemiopsis: "bordásmedúza — az „először leágazó állat?” vita főszereplője"
                      }
                    }
                  ]
                }
              ]
            }
          ]
        }
      }
    }
  ],

  TIMELINE_MILESTONES: [
    {
      id: "tl-luca",
      timeMa: 4200,
      timeLabel: "~4,2–3,8 Ga",
      era: "Hadeikum–Eoarchaikum",
      title: "LUCA — az utolsó univerzális közös ős",
      group: "LUCA → Bacteria & Archaea",
      innovations: ["Univerzális genetikai kód", "Riboszóma", "Kemiozmotikus ATP-szintáz"],
      detail: "A molekuláris óra (Moody et al. 2024) szerint a LUCA már ~4,2 Ga-val ezelőtt élhetett; anaerob, H₂-hasznosító sejt volt, amely két ágra vált: Bacteria és Archaea.",
      treeId: "domains",
      nodeId: "luca_2d"
    },
    {
      id: "tl-first-life",
      timeMa: 3480,
      timeLabel: "~3,7–3,43 Ga",
      era: "Paleoarchaikum",
      title: "Az első életnyomok: sztromatolitok & mikrofosszíliák",
      group: "Bacteria (mikrobaszőnyegek)",
      innovations: ["Mikrobaszőnyegek → sztromatolitok", "Anoxigén fotoszintézis (valószínű)"],
      detail: "A pilbarai (Ausztrália) Dresser-formáció 3,48 Ga-s sztromatolitjai és a Strelley Pool 3,43 Ga-s mikrofosszíliái a legrégebbi elfogadott életnyomok; a 3,7 Ga-s grönlandi (Isua) jelek vitatottak.",
      treeId: "bacteria",
      nodeId: "bacteria_root"
    },
    {
      id: "tl-methane",
      timeMa: 3450,
      timeLabel: "~3,5 Ga",
      era: "Paleoarchaikum",
      title: "Metanogenezis — az archeák ősi anyagcseréje",
      group: "Euryarchaeota (metanogének)",
      innovations: ["Metil-koenzim-M-reduktáz", "CO₂ + 4 H₂ → CH₄"],
      detail: "A 3,46 Ga-s pilbarai fluidum-zárványok metánjának izotópösszetétele biológiai metántermelésre utal; a metán üvegházhatása melegen tarthatta a fiatal Földet a halványabb Nap mellett.",
      treeId: "archaea",
      nodeId: "euryarchaeota"
    },
    {
      id: "tl-cyano",
      timeMa: 2900,
      timeLabel: "~3,0–2,7 Ga",
      era: "Mezo–Neoarchaikum",
      title: "Oxigéntermelő fotoszintézis megjelenése",
      group: "Cyanobacteriota",
      innovations: ["PSI + PSII sorba kapcsolva", "Vízbontás → O₂"],
      detail: "A cianobaktériumok elsőként használták a vizet elektronforrásként; az oxigén eleinte lokális „oázisokban” halmozódott fel, és a vas oxidálásával sávos vasérceket (BIF) hozott létre.",
      treeId: "bacteria",
      nodeId: "cyanobacteria"
    },
    {
      id: "tl-goe",
      timeMa: 2400,
      timeLabel: "2,45–2,32 Ga",
      era: "Paleoproterozoikum",
      title: "Nagy Oxidációs Esemény (GOE)",
      group: "Cyanobacteriota → az egész bioszféra",
      innovations: ["Tartósan oxigéndús légkör", "Aerob légzés elterjedése", "Ózonréteg kialakulásának kezdete"],
      detail: "A légköri O₂ tartósan megemelkedett; az anaerob mikrobák visszaszorultak, a metán oxidálódott (Huron-eljegesedés), az aerob légzés pedig lehetővé tette a mitokondrium-ős α-proteobaktériumok elterjedését.",
      treeId: "bacteria",
      nodeId: "cyanobacteria"
    },
    {
      id: "tl-feca",
      timeMa: 2000,
      timeLabel: "~2,2–1,8 Ga",
      era: "Paleoproterozoikum",
      title: "Eukariogenezis: Asgard-archeon + α-proteobaktérium",
      group: "Asgard (Heimdallarchaeia) → FECA",
      innovations: ["Mitokondrium-endoszimbiózis", "Endomembránok, sejtmag", "Citoszkeleton-forradalom"],
      detail: "Egy aktin- és ESCRT-génekkel rendelkező Asgard-gazda szoros anyagcsere-kapcsolatba (szintrófia) lépett egy α-proteobaktériummal, majd bekebelezte — innen indul az első eukarióta közös őstől (FECA) a LECA-ig vezető út.",
      treeId: "archaea",
      nodeId: "euk_link_arch"
    },
    {
      id: "tl-first-euk",
      timeMa: 1650,
      timeLabel: "~1,65 Ga",
      era: "Paleo–Mezoproterozoikum határ",
      title: "Az első biztos eukarióta mikrofosszíliák",
      group: "Szár-eukarióták (Changcheng-csoport, Észak-Kína)",
      innovations: ["Díszített, ellenálló falú cisztaszerű sejtek", "Sejtfal-nyúlványok → citoszkeleton"],
      detail: "A díszített felszínű akritarchák (pl. Tappania, Shuiyousphaeridium) bonyolult sejtfelszíne csak eukarióta citoszkeletonnal képzelhető el; besorolásuk a mai csoportokba bizonytalan.",
      treeId: "eukaryotes",
      nodeId: "leca"
    },
    {
      id: "tl-leca",
      timeMa: 1400,
      timeLabel: "~1,6–1,2 Ga",
      era: "Mezoproterozoikum",
      title: "LECA & a szupercsoportok szétválása",
      group: "Amorphea, Diaphoretickes, Discoba, Metamonada",
      innovations: ["Mitózis & meiózis", "9×2+2 ostor", "Fagocitózis"],
      detail: "A molekuláris óra a LECA-t és a nagy szupercsoportok szétválását a mezoproterozoikumra teszi; ekkor az óceánok még nagyrészt anoxikusak, így az eukarióták sokáig ritkák maradtak („unalmas milliárd év”).",
      treeId: "eukaryotes",
      nodeId: "leca"
    },
    {
      id: "tl-bangio",
      timeMa: 1050,
      timeLabel: "~1,05 Ga",
      era: "Mezoproterozoikum",
      title: "Bangiomorpha: első besorolható eukarióta, első ivaros többsejtű",
      group: "Archaeplastida (Rhodophyta)",
      innovations: ["Elsődleges plasztisz igazoltan > 1 Ga", "Ivaros szaporodás", "Többsejtűség"],
      detail: "A kanadai sarkvidéki vörösmoszat-fosszília a legrégebbi, mai csoportba sorolható eukarióta — és egyben az elsődleges endoszimbiózis legkésőbbi időpontjának rögzítője.",
      treeId: "eukaryotes",
      nodeId: "archaeplastida_euk"
    },
    {
      id: "tl-fungi",
      timeMa: 950,
      timeLabel: "~1,0–0,9 Ga",
      era: "Neoproterozoikum",
      title: "Az opisztokonták felbukkanása: első (vitatott) gombanyomok",
      group: "Opisthokonta → Fungi",
      innovations: ["Kitinfal", "Hifaszerű fonalak"],
      detail: "A kanadai Ourasphaira fonalas mikrofosszíliái kitin-jeleket mutatnak — ha valódi gombák, akkor a gombák már ~1 Ga-val ezelőtt léteztek (molekuláris óra: 1,2–0,8 Ga).",
      treeId: "opisthokonta",
      nodeId: "fungi"
    },
    {
      id: "tl-vsm",
      timeMa: 750,
      timeLabel: "~750–730 Ma",
      era: "Neoproterozoikum (tóni–kriogén)",
      title: "Héjas amőbák & vázas protiszták — a „hógolyó Föld” előtt",
      group: "Amoebozoa (Arcellinida), Rhizaria",
      innovations: ["Agglutinált / szerves héj", "Eukarióta ragadozók terjedése"],
      detail: "A Grand Canyon vázaszerű mikrofosszíliái (VSM) héjas amőbák; ekkor jelennek meg tömegesen az eukarióta biomarkerek (szteránok) is, közvetlenül a kriogén eljegesedések (~720–635 Ma) előtt.",
      treeId: "excavates",
      nodeId: "tubulinea"
    },
    {
      id: "tl-metazoa",
      timeMa: 600,
      timeLabel: "~650–541 Ma",
      era: "Kriogén–Ediakara",
      title: "Állatok megjelenése & az ediakarai fauna",
      group: "Holozoa → Metazoa",
      innovations: ["Kollagén ECM", "Valódi többsejtűség", "Gasztruláció"],
      detail: "A szivacs-biomarkerek (24-izopropil-koleszterán) ~635 Ma-ra, az ediakarai fauna 575 Ma-ra nyúlik vissza; a második oxidációs esemény (NOE) biztosította a nagyobb testek oxigénigényét.",
      treeId: "opisthokonta",
      nodeId: "metazoa"
    },
    {
      id: "tl-forams",
      timeMa: 500,
      timeLabel: "Kambrium–Ordovícium (~540–450 Ma)",
      era: "Paleozoikum",
      title: "Vázas protiszták radiációja: foraminiferák & radioláriák",
      group: "Rhizaria (Foraminifera, Radiolaria)",
      innovations: ["Mészkamrás héj", "Kovaváz"],
      detail: "A kambriumban megjelenő, váztermelő planktonikus és bentonikus rizáriák a tengeri kőzetképződés és a biosztratigráfia alapvető szereplői lettek.",
      treeId: "sar",
      nodeId: "foraminifera"
    },
    {
      id: "tl-chalk",
      timeMa: 140,
      timeLabel: "Jura–Kréta (~200–66 Ma)",
      era: "Mezozoikum",
      title: "Kokkolitoforidák, kovamoszatok és páncélos ostorosok uralma",
      group: "Haptista, Stramenopila, Dinoflagellata",
      innovations: ["Kokkolitok → kréta kőzet", "Kovaváz", "Vörösalga-eredetű plasztiszok dominanciája"],
      detail: "A mezozoikumban a vörösalga-eredetű plasztiszú csoportok vették át a tengeri fitoplankton vezetését; a kréta időszak nevét is a kokkolitokból álló krétakőzetről kapta.",
      treeId: "sar",
      nodeId: "haptista"
    },
    {
      id: "tl-paulinella",
      timeMa: 100,
      timeLabel: "~140–90 Ma",
      era: "Kréta",
      title: "Paulinella: a második független elsődleges endoszimbiózis",
      group: "Rhizaria (Cercozoa)",
      innovations: ["Kromatofór α-cianobaktériumból", "Génátvitel a gazdamagba (EGT)"],
      detail: "Egy héjas amőba bekebelezett egy cianobaktériumot, amely félig-meddig plasztisszá vált — „élő laboratórium” arra, hogyan lesz egy baktériumból sejtszervecske.",
      treeId: "sar",
      nodeId: "cercozoa"
    },
    {
      id: "tl-nummulites",
      timeMa: 45,
      timeLabel: "Eocén (~56–34 Ma)",
      era: "Kainozoikum",
      title: "Nummulites-tengerek — a piramisok és a budai mészkő",
      group: "Foraminifera (Nummulites)",
      innovations: ["Óriás (több cm-es) egysejtű héj"],
      detail: "A nagy foraminiferák eocén virágkorának kőzetei adják a gízai piramisok építőkövét és a Budai-hegység nummuliteszes mészkövét.",
      treeId: "sar",
      nodeId: "foraminifera"
    }
  ],

  EVOLUTION_TRACKS: [
    {
      id: "tr-envelope",
      title: "1. Sejtburok: membránlipidek, sejtfal, külső membrán",
      subtitle: "Hogyan különül el a három fő vonal a sejthatár kémiájában?",
      steps: [
        { title: "Lipid-válaszvonal (Bacteria vs. Archaea)", desc: "Baktériumok: G3P + észterkötésű zsírsavak; archeák: G1P + éterkötésű izoprenoidok (tükörkép-glicerin!). Az eukarióták a „bakteriális” típust használják.", treeId: "archaea", nodeId: "archaea_root" },
        { title: "Peptidoglikán fal & diderm ős", desc: "A baktérium-ős (LBCA) valószínűleg kettős membránú volt peptidoglikánnal; a Gracilicutes ezt LPS-es külső membránnal megtartotta.", treeId: "bacteria", nodeId: "gracilicutes" },
        { title: "Monoderm ágak: vastag fal, külső membrán nélkül", desc: "A Bacillota és az Actinomycetota elvesztette a külső membránt, faluk vastag peptidoglikán + teichonsav → Gram-pozitív festődés.", treeId: "bacteria", nodeId: "bacillota" },
        { title: "S-réteg & pszeudomurein (Archaea)", desc: "Archeáknál nincs murein: kristályos fehérje S-réteg vagy (Methanobacteriales) pszeudomurein — a lizozim és a penicillin ezért hatástalan.", treeId: "archaea", nodeId: "methanogen_grade" },
        { title: "Falvesztés konvergensen", desc: "Mycoplasma (Bacillota) és Thermoplasma (Archaea) egymástól függetlenül vesztette el a sejtfalat — rugalmas, szterol- vagy lipoglikán-erősítésű membránnal.", treeId: "archaea", nodeId: "thermoplasmata" },
        { title: "Eukarióták: szterolok, endomembránok, „új” falak", desc: "A szterolos membrán + fagocitózis fal nélküli őst feltételez; a sejtfal később többször újra megjelent: cellulóz (növények, Oomycota), kitin (gombák), kova (kovamoszatok).", treeId: "opisthokonta", nodeId: "fungi" }
      ]
    },
    {
      id: "tr-eukaryogenesis",
      title: "2. Az eukarióta sejt születése (eukariogenezis)",
      subtitle: "Archeális gazda + bakteriális endoszimbionta → sejtmagvas sejt.",
      steps: [
        { title: "Asgard-gazda „előkészített” génkészlettel", desc: "Aktin, profilin, ESCRT, kis GTPázok, ubikvitin — az eukarióta citoszkeleton és membránforgalom alapjai már az archeális ősben megvoltak.", treeId: "archaea", nodeId: "asgard_arch" },
        { title: "Szintrófia: H₂-csere (E³-modell)", desc: "„Entangle–Engulf–Endogenize”: a gazda nyúlványaival körbefonta, majd bekebelezte a partner α-proteobaktériumot (hidrogén-hipotézis: Martin & Müller 1998).", treeId: "archaea", nodeId: "heimdall_arch" },
        { title: "Mitokondrium: α-proteobaktériumból", desc: "Az endoszimbionta génjei nagyrészt a gazdamagba vándoroltak (endoszimbiotikus géntranszfer); a Jakobida mtDNS-e őrzi a legtöbb ősi gént.", treeId: "bacteria", nodeId: "alphaproteo" },
        { title: "Sejtmag & endomembránrendszer", desc: "A sejtmag a transzkripciót és a transzlációt elválasztja — védelmet nyújtva a mitokondriumból „beözönlő” önző intronok ellen (Martin & Koonin 2006).", treeId: "eukaryotes", nodeId: "leca" },
        { title: "LECA: a teljes eukarióta eszköztár", desc: "Mitózis, meiózis, ostor, fagocitózis, peroxiszóma, spliceoszóma — mindez a LECA előtt alakult ki; a mai eukarióták egy „kész” ősből indultak.", treeId: "eukaryotes", nodeId: "leca" },
        { title: "Másodlagos mitokondrium-redukció", desc: "Anaerob környezetben: hidrogenoszóma (Trichomonas) → mitoszóma (Giardia, Entamoeba, Microsporidia) → teljes vesztés (Monocercomonoides).", treeId: "excavates", nodeId: "preaxostyla" }
      ]
    },
    {
      id: "tr-plastids",
      title: "3. Plasztiszok: elsődleges, másodlagos, harmadlagos endoszimbiózis",
      subtitle: "Egy cianobaktériumból hogyan lett a fotoszintézis „vándorló” szervecskéje az eukarióták fáján?",
      steps: [
        { title: "Cianobaktérium: az oxigénes fotoszintézis feltalálója", desc: "PSI + PSII, vízbontás; minden plasztisz végső soron ebből a törzsből ered.", treeId: "bacteria", nodeId: "cyanobacteria" },
        { title: "Elsődleges endoszimbiózis (Archaeplastida, ~1,5 Ga)", desc: "Egy eukarióta bekebelezte a cianobaktériumot → 2 membrános plasztisz: Glaucophyta (mureines), Rhodophyta, Viridiplantae.", treeId: "eukaryotes", nodeId: "archaeplastida_euk" },
        { title: "Másodlagos endoszimbiózis vörösalgával", desc: "Cryptista (nukleomorffal!), Haptista, Stramenopila (4 membrán, kl a + c), Myzozoa (peridinin, 3 membrán) — a pontos események száma vitatott.", treeId: "sar", nodeId: "cryptista" },
        { title: "Másodlagos endoszimbiózis zöldalgával (kétszer, függetlenül)", desc: "Euglenida (3 membrán, Discoba) és Chlorarachniophyta (4 membrán + nukleomorf, Rhizaria).", treeId: "excavates", nodeId: "euglenida" },
        { title: "Harmadlagos endoszimbiózis & plasztiszcsere", desc: "Egyes páncélos ostorosok (Karenia: haptofita; „dinotomák”: kovamoszat) eredeti plasztiszukat egy másodlagos plasztiszú algára cserélték.", treeId: "sar", nodeId: "dinoflagellata" },
        { title: "Második elsődleges endoszimbiózis (Paulinella, ~100 Ma)", desc: "Egy rizária egészen más cianobaktériumot fogadott be — a folyamat ma is „félúton” van.", treeId: "sar", nodeId: "cercozoa" },
        { title: "Fotoszintézis elvesztése, a plasztisz megtartása", desc: "Az Apicomplexa apikoplasztja nem fotoszintetizál, de nélkülözhetetlen; az Oomycota teljesen elvesztette a plasztiszt.", treeId: "sar", nodeId: "apicomplexa" }
      ]
    },
    {
      id: "tr-metabolism",
      title: "4. Anyagcsere-forradalmak és a bioszféra átalakulása",
      subtitle: "Prokarióta „találmányok”, amelyek a Föld kémiáját formálták.",
      steps: [
        { title: "Metanogenezis (csak archeák)", desc: "CO₂ + 4 H₂ → CH₄: a korai légkör üvegházgáza; ma bendőben, mocsarakban, rizsföldeken.", treeId: "archaea", nodeId: "methanogen_grade" },
        { title: "Anoxigén fotoszintézis", desc: "H₂S, H₂ vagy Fe²⁺ az elektronforrás, nincs O₂-termelés: Chloroflexota, Chlorobiota (zöld kénbaktériumok), bíborbaktériumok.", treeId: "bacteria", nodeId: "chloroflexota" },
        { title: "Oxigénes fotoszintézis → GOE", desc: "A cianobaktériumok vízbontása oxigénnel töltötte fel a légkört (~2,4 Ga), ami lehetővé tette az aerob légzést és az ózonréteget.", treeId: "bacteria", nodeId: "cyanobacteria" },
        { title: "Nitrogénkötés & nitrifikáció", desc: "Nitrogenáz (heterociszta, Rhizobium, Frankia); ammónia-oxidáció baktériumokban (Nitrosomonas) és archeákban (Nitrososphaeria).", treeId: "archaea", nodeId: "nitrososphaeria" },
        { title: "Anammox", desc: "NH₄⁺ + NO₂⁻ → N₂ anaerob úton, az anammoxoszómában (Planctomycetota) — a tengeri nitrogénvesztés jelentős része.", treeId: "bacteria", nodeId: "pvc" },
        { title: "Aerob légzés a mitokondriumban", desc: "Az α-proteobakteriális eredetű elektrontranszportlánc az eukarióta sejtek energiaellátásának alapja — ez tette lehetővé a nagy, összetett sejteket.", treeId: "bacteria", nodeId: "alphaproteo" }
      ]
    }
  ],

  SYMBIOSIS_LINKS: [
    {
      type: "Mitokondrium",
      donor: "α-proteobaktérium",
      recipient: "Asgard-archeon gazda (Heimdallarchaeia-rokon)",
      result: "Mitokondrium → az összes eukarióta (~2,0–1,6 Ga)",
      detail: "Az eukarióták egyetlen közös mitokondriális eseményből erednek; a mitokondrium nélküli csoportok (Monocercomonoides) másodlagosan vesztették el.",
      treeId: "archaea", nodeId: "euk_link_arch"
    },
    {
      type: "1° plasztisz",
      donor: "Cianobaktérium (β-cianobaktérium-vonal)",
      recipient: "Archaeplastida őse",
      result: "2 membrános kloroplasztisz (~1,5 Ga)",
      detail: "Glaucophyta (mureines cianella), Rhodophyta (fikoeritrin), Viridiplantae (kl-a + b).",
      treeId: "eukaryotes", nodeId: "archaeplastida_euk"
    },
    {
      type: "Független 1° plasztisz",
      donor: "α-cianobaktérium (Synechococcus/Prochlorococcus-rokon)",
      recipient: "Paulinella (Rhizaria)",
      result: "Kromatofór (~100 Ma)",
      detail: "A második ismert elsődleges endoszimbiózis — sokkal fiatalabb, ezért a génátvitel még csak részleges.",
      treeId: "sar", nodeId: "cercozoa"
    },
    {
      type: "2° plasztisz (vörösalga)",
      donor: "Vörösmoszat (Rhodophyta)",
      recipient: "Cryptista, Haptista, Stramenopila, Myzozoa",
      result: "3–4 membrános plasztisz, kl a + c (Cryptista: nukleomorffal)",
      detail: "A „Chromalveolata”-hipotézis egyetlen eseményt feltételezett — ma valószínűbb a sorozatos (másodlagos → harmadlagos → negyedleges) átadás.",
      treeId: "sar", nodeId: "cryptista"
    },
    {
      type: "2° plasztisz (zöldalga)",
      donor: "Zöldalga (Chlorophyta)",
      recipient: "Euglenida (Discoba) • Chlorarachniophyta (Rhizaria)",
      result: "Két független zöld másodlagos plasztisz",
      detail: "Euglenida: 3 membrán, nukleomorf nincs; Chlorarachnion: 4 membrán + nukleomorf.",
      treeId: "excavates", nodeId: "euglenida"
    },
    {
      type: "Korall-szimbiózis",
      donor: "Symbiodinium (Dinoflagellata)",
      recipient: "Zátonyépítő korallok (Cnidaria)",
      result: "Zooxanthellák: fotoszintetikus cukor a korallnak",
      detail: "Felmelegedéskor a korall kiveti szimbiontáit → korallfehéredés.",
      treeId: "sar", nodeId: "dinoflagellata"
    },
    {
      type: "Archeon–archeon szimbiózis",
      donor: "Nanoarchaeum (DPANN)",
      recipient: "Ignicoccus (Crenarchaeota)",
      result: "Az egyetlen ismert obligát archeon-episzimbiózis-modell",
      detail: "A törpe Nanoarchaeum lipideket és aminosavakat vesz fel gazdájától.",
      treeId: "archaea", nodeId: "dpann_arch"
    },
    {
      type: "Arbuszkuláris mikorrhiza",
      donor: "Glomeromycotina gombák (Mucoromycota)",
      recipient: "Szárazföldi növények (~80%)",
      result: "Foszfor- és vízfelvétel cukorért cserébe (~450 Ma óta)",
      detail: "A szárazföld meghódításának egyik kulcsa (lásd: Növényi Atlasz).",
      treeId: "opisthokonta", nodeId: "zygo_grade"
    }
  ],

  MATRICES: [
    {
      id: "mat-domains",
      title: "A három fő vonal összehasonlítása: Bacteria vs. Archaea vs. Eukarya",
      headers: ["Bélyeg", "Bacteria", "Archaea", "Eukarya"],
      rows: [
        ["Sejtmag, membránnal határolt sejtszervecskék", "Nincs", "Nincs", "Van (sejtmag, mitokondrium, ER, Golgi)"],
        ["Membránlipidek", "Észterkötés, zsírsavak, G3P", "Éterkötés, izoprenoidok, G1P (tetraéter-monoréteg is)", "Észterkötés, zsírsavak, G3P + szterolok"],
        ["Sejtfal", "Peptidoglikán (murein) — kivétel: Mycoplasma", "Nincs murein: S-réteg, pszeudomurein", "Nincs vagy cellulóz / kitin / egyéb"],
        ["RNS-polimeráz", "1 egyszerű (~5 alegység)", "1 összetett (~11–13 alegység)", "3 (Pol I, II, III), összetett"],
        ["Transzkripciós promóter", "σ-faktor, –10/–35 doboz", "TATA-doboz, TBP + TFB", "TATA-doboz, TBP + TFIIB"],
        ["Transzláció indító aminosav", "N-formil-metionin", "Metionin", "Metionin"],
        ["Riboszóma", "70S", "70S (eukarióta-szerű fehérjékkel)", "80S (citoplazma)"],
        ["Hisztonok", "Nincsenek", "Vannak (sok csoportban)", "Vannak (nukleoszóma)"],
        ["Kromoszóma", "Általában 1 cirkuláris", "Általában 1 cirkuláris", "Több lineáris, telomerrel"],
        ["Intronok", "Ritkák (önhasító)", "Ritkák (tRNS-intronok)", "Gyakoriak (spliceoszómás)"],
        ["Mozgásszerv", "Flagellum (rotációs, H⁺/Na⁺)", "Archaellum (IV-es pilus-rokon, ATP)", "9×2+2 ostor/csilló (dinein, ATP)"],
        ["Antibiotikum-érzékenység (sztreptomicin, kloramfenikol)", "Érzékeny", "Nem érzékeny", "Nem érzékeny (de a mitokondrium igen!)"],
        ["Metanogenezis / kemolitotrófia", "Nincs metanogén / gyakori", "Csak itt van metanogén / gyakori", "Nincs"]
      ]
    },
    {
      id: "mat-plastids",
      title: "Plasztisztípusok és eredetük",
      headers: ["Csoport", "Plasztisz eredete", "Membránok száma", "Pigmentek & tartalék", "Különlegesség"],
      rows: [
        ["Glaucophyta, Rhodophyta, Viridiplantae (Archaeplastida)", "1° — cianobaktérium", "2", "kl-a (+ b zöldeknél), fikobilinek; keményítő", "Glaucophyta: murein a plasztisz körül"],
        ["Paulinella (Rhizaria)", "1° — független α-cianobaktérium", "2 (+ peptidoglikán)", "kl-a, fikobilinek", "~100 Ma, „élő átmenet”"],
        ["Cryptista", "2° — vörösalga", "4", "kl a + c, fikobilinek; keményítő", "Nukleomorf"],
        ["Haptista", "2°/3° — vörösalga-eredetű", "4", "kl a + c, fukoxantin; krizolaminarin", "Kokkolitok, haptonéma"],
        ["Stramenopila (kovamoszatok, barnamoszatok)", "2°/3° — vörösalga-eredetű", "4", "kl a + c, fukoxantin; krizolaminarin / laminarin", "Heterokont ostorok"],
        ["Dinoflagellata", "2° (peridinin) vagy 3° (pl. haptofita)", "3 (peridinin)", "kl a + c, peridinin; keményítő", "Plasztiszcserék, dinokarion"],
        ["Apicomplexa", "2° — vörösalga-eredetű", "4", "Nincs (nem fotoszintetizál)", "Apikoplaszt — gyógyszercélpont"],
        ["Euglenida (Discoba)", "2° — zöldalga", "3", "kl a + b; paramilon", "Szemfolt, pellikula"],
        ["Chlorarachniophyta (Rhizaria)", "2° — zöldalga", "4", "kl a + b", "Nukleomorf"]
      ]
    },
    {
      id: "mat-mito",
      title: "A mitokondrium változatai (MRO — mitokondrium-eredetű organellumok)",
      headers: ["Típus", "Példa-génuszok", "ATP-termelés", "Saját genom", "Megjegyzés"],
      rows: [
        ["Aerob mitokondrium (ősi, génekben gazdag)", "Andalucia, Reclinomonas (Jakobida)", "Oxidatív foszforiláció (O₂)", "Van — ~100 gén", "Bakteriális típusú RNS-polimeráz"],
        ["Aerob mitokondrium (tipikus)", "Saccharomyces, Homo", "Oxidatív foszforiláció", "Van — 10–60 gén", "Kinetoplastea: kinetoplaszt + RNS-szerkesztés"],
        ["Anaerob mitokondrium", "Euglena (anaerob körülmények közt)", "Fumarát/nitrát mint elektronakceptor", "Van", "Átmeneti forma"],
        ["Hidrogenoszóma", "Trichomonas, Neocallimastix", "Szubsztrátszintű foszforiláció + H₂", "Általában nincs", "Konvergensen sokszor kialakult"],
        ["Mitoszóma", "Giardia, Entamoeba, Encephalitozoon, Cryptosporidium", "Nincs", "Nincs", "Fe–S klaszter-szintézis"],
        ["Nincs mitokondrium", "Monocercomonoides (Preaxostyla)", "Csak citoszolban", "—", "Fe–S: bakteriális SUF-rendszer (HGT)"]
      ]
    }
  ],

  PARAPHYLY_TRAPS: [
    {
      title: "1. „Prokarióták” mint természetes csoport",
      wrong: "A prokarióták (Bacteria + Archaea) egy rendszertani egység, mert mindkettőből hiányzik a sejtmag.",
      truth: "A sejtmag hiánya ősi bélyeg (szünpleziomorfia): a „prokarióta” egy szerveződési szint, nem klád. Az Archaea közelebbi rokona az eukariótáknak, mint a baktériumoknak — két-doménes fán az eukarióták az archeákból erednek.",
      treeId: "domains", nodeId: "archaea_sl_2d"
    },
    {
      title: "2. „Archaebacteria” — ősi, extremofil baktériumok",
      wrong: "Az archeák a baktériumok egy ősi, csak szélsőséges helyeken élő csoportja.",
      truth: "Az archeák saját, a baktériumokkal egyenrangú vonal (éterlipidek, eukarióta-szerű információs gépezet). Nem „ősibbek”, és sok közülük mérsékelt élőhelyen él (óceáni Nitrososphaeria, bélbeli metanogének).",
      treeId: "archaea", nodeId: "nitrososphaeria"
    },
    {
      title: "3. „Protista” / „Protoctista” ország",
      wrong: "Az egysejtű eukarióták (és algák) önálló országot alkotnak a növények, gombák és állatok mellett (Whittaker 1969).",
      truth: "A „protiszták” parafiletikus gyűjtőcsoport: minden eukarióta szupercsoportban vannak, és a gombák, állatok, szárazföldi növények is belőlük erednek. A galléros ostorosok közelebbi rokonai az állatoknak, mint a többi „protisztának”.",
      treeId: "eukaryotes", nodeId: "leca"
    },
    {
      title: "4. „Algák”",
      wrong: "Az algák (moszatok) egy rokonsági csoportot alkotnak: vízi, fotoszintetizáló, egyszerű testű élőlények.",
      truth: "Polifiletikus gyűjtőnév: cianobaktériumok (Bacteria!), vörös- és zöldmoszatok (Archaeplastida), barnamoszatok és kovamoszatok (Stramenopila), páncélos ostorosok (Alveolata), Euglena (Discoba), Chlorarachnion (Rhizaria) — a plasztisz többször, endoszimbiózissal terjedt.",
      treeId: "sar", nodeId: "stramenopila"
    },
    {
      title: "5. „Gombák” a régi értelemben",
      wrong: "A petespórás gombák (Oomycota) és a nyálkagombák a gombákhoz tartoznak; a gombák a növények rokonai.",
      truth: "A valódi gombák (Fungi) az Opisthokonta tagjai, közelebbi rokonai az állatoknak. Az Oomycota cellulózfalú stramenopila, a nyálkagombák pedig legalább négy független vonalból erednek (Myxogastria, Dictyostelia, Acrasis, Plasmodiophora).",
      treeId: "opisthokonta", nodeId: "fungi"
    },
    {
      title: "6. „Archezoa” — mitokondrium előtti ősi eukarióták",
      wrong: "A Giardia, a Trichomonas, az Entamoeba és a Microsporidia azért nem tartalmaz mitokondriumot, mert a mitokondrium-szerzés előtt váltak le.",
      truth: "Mindegyikben van mitokondrium-eredetű organellum (hidrogenoszóma, mitoszóma) és a magban mitokondriális eredetű gének — a redukció másodlagos. Még a teljesen mitokondrium nélküli Monocercomonoides is mitokondriumos ősöktől származik.",
      treeId: "excavates", nodeId: "metamonada"
    },
    {
      title: "7. Gram-pozitív vs. Gram-negatív mint két klád",
      wrong: "A Gram-festés két természetes baktériumcsoportot választ el.",
      truth: "A Gram-pozitív Bacillota és Actinomycetota egymástól függetlenül vesztette el a külső membránt; a kettős membránú („Gram-negatív”) állapot ősi, tehát parafiletikus. Ráadásul a Deinococcus diderm, mégis Gram-pozitív, a Chloroflexus monoderm, mégis Gram-negatív.",
      treeId: "bacteria", nodeId: "terrabacteria"
    },
    {
      title: "8. „Chromalveolata” & „Excavata”",
      wrong: "A vörösalga-eredetű plasztiszú csoportok (Chromalveolata) és a táplálkozó barázdás ostorosok (Excavata) egy-egy szupercsoportot alkotnak.",
      truth: "A Chromalveolata-t a filogenomika szétbontotta (a Rhizaria a SAR-ba, a Haptista és Cryptista külön kerül); az Excavata monofíliája nem igazolt — a Discoba és a Metamonada külön ágak lehetnek.",
      treeId: "sar", nodeId: "sar_root"
    }
  ],

  QUIZ_QUESTIONS: [
    {
      q: "Melyik bélyeg választja el egyértelműen az archeákat a baktériumoktól és az eukariótáktól?",
      options: ["A sejtmag hiánya", "Éterkötésű, izoprenoid láncú, glicerin-1-foszfát alapú membránlipidek", "70S riboszóma", "Peptidoglikán sejtfal"],
      answer: 1,
      explain: "A sejtmag hiánya és a 70S riboszóma a baktériumokkal közös (ősi) bélyeg; peptidoglikán az archeákban nincs. A G1P-éterlipid („lipid-válaszvonal”) az archeák egyedi bélyege.",
      treeId: "archaea", nodeId: "archaea_root"
    },
    {
      q: "A két-doménes (eocita/Asgard) modell szerint hol ágaznak le az eukarióták?",
      options: ["A Bacteria doménen belül, az α-proteobaktériumok mellett", "Önálló harmadik doménként, az Archaea testvéreként", "Az Archaea-n belül, az Asgard-archeák (Heimdallarchaeia) testvéreként", "A DPANN-archeák között"],
      answer: 2,
      explain: "Eme et al. (2023) szerint az eukarióták az Asgard-archeák Heimdallarchaeia ágán belül, a Hodarchaeales testvéreként ágaznak le. Az α-proteobaktérium a mitokondrium őse, nem a gazdasejté.",
      treeId: "domains", nodeId: "heimdall_2d"
    },
    {
      q: "Melyik csoportban találjuk a mitokondrium bakteriális ősének legközelebbi rokonait?",
      options: ["Cyanobacteriota", "Alphaproteobacteria", "Planctomycetota", "Asgard archeák"],
      answer: 1,
      explain: "A mitokondrium az α-proteobaktériumok közül ered (a Rickettsiales körül vagy közvetlenül előttük leágazó vonalból). A cianobaktériumok a plasztisz ősei.",
      treeId: "bacteria", nodeId: "alphaproteo"
    },
    {
      q: "Mit bizonyít a Cryptista és a Chlorarachniophyta plasztiszai mellett található nukleomorf?",
      options: ["Hogy plasztiszuk közvetlenül cianobaktériumból ered", "Hogy plasztiszuk egy bekebelezett eukarióta algából ered (másodlagos endoszimbiózis)", "Hogy a sejtmagjuk kettéosztódott", "Hogy elvesztették a fotoszintézist"],
      answer: 1,
      explain: "A nukleomorf a bekebelezett eukarióta alga (Cryptistánál vörös-, Chlorarachniophytánál zöldalga) sejtmagjának maradványa — a másodlagos endoszimbiózis közvetlen bizonyítéka.",
      treeId: "sar", nodeId: "cryptista"
    },
    {
      q: "Melyik állítás igaz a petespórás gombákra (Oomycota)?",
      options: ["Kitinfalú valódi gombák az Opisthokonta-ban", "Cellulózfalú, diploid, heterokont rajzóspórás stramenopilák", "Plazmódiumos nyálkagombák az Amoebozoa-ban", "A Basidiomycota egyik osztálya"],
      answer: 1,
      explain: "Az Oomycota (pl. Phytophthora) a Stramenopila tagja: cellulózfal, diploid test, heterokont zoospóra. Gombaszerű megjelenésük konvergencia.",
      treeId: "sar", nodeId: "oomycota"
    },
    {
      q: "Melyik eukarióta veszítette el teljesen a mitokondriumot (még mitoszómája sincs)?",
      options: ["Giardia", "Trichomonas", "Monocercomonoides", "Entamoeba"],
      answer: 2,
      explain: "A Giardia és az Entamoeba mitoszómát, a Trichomonas hidrogenoszómát hordoz; a Monocercomonoides (Preaxostyla) az első ismert, teljesen mitokondrium nélküli eukarióta (Karnkowska et al. 2016).",
      treeId: "excavates", nodeId: "preaxostyla"
    },
    {
      q: "Mi az Apicomplexa apikoplasztja?",
      options: ["Egy fotoszintetizáló, elsődleges plasztisz", "Vörösalga-eredetű, nem fotoszintetizáló, de nélkülözhetetlen másodlagos plasztisz", "A sejtcsúcson lévő mitokondrium", "A konoid része, amely a gazdasejtbe hatol"],
      answer: 1,
      explain: "Az apikoplaszt egy fotoszintézisre már nem képes másodlagos (vörösalga-eredetű) plasztisz, amely zsírsavakat, izoprenoidokat és hemet szintetizál — ezért malária elleni gyógyszer-célpont.",
      treeId: "sar", nodeId: "apicomplexa"
    },
    {
      q: "Melyik csoport az állatok (Metazoa) legközelebbi egysejtű testvércsoportja?",
      options: ["Choanoflagellata (galléros ostorosok)", "Chytridiomycota", "Ciliophora", "Amoebozoa"],
      answer: 0,
      explain: "A galléros ostorosok és az állatok együtt alkotják a Choanozoa kládot; a szivacsok galléros sejtjei (koanociták) a galléros ostorosokra emlékeztetnek.",
      treeId: "opisthokonta", nodeId: "choanozoa"
    },
    {
      q: "Melyik a csillósok (Ciliophora) egyedi bélyege?",
      options: ["Kinetoplaszt", "Magdualizmus (makro- és mikronukleusz)", "Dinokarion", "Haptonéma"],
      answer: 1,
      explain: "A csillósokban a poliploid makronukleusz az anyagcserét, a diploid mikronukleusz az ivaros folyamatokat (konjugáció) szolgálja. A kinetoplaszt a Kinetoplastea, a dinokarion a Dinoflagellata, a haptonéma a Haptista bélyege.",
      treeId: "sar", nodeId: "ciliophora"
    },
    {
      q: "Melyik csoport okozta a Nagy Oxidációs Eseményt (~2,4 Ga)?",
      options: ["Chloroflexota", "Halobacteria", "Cyanobacteriota", "Chlorobiota"],
      answer: 2,
      explain: "Csak a cianobaktériumok végeznek oxigéntermelő (vízbontó, PSI + PSII) fotoszintézist; a Chloroflexota és a Chlorobiota anoxigén fotoszintetizálók, a Halobacteria bakteriorodopszinnal hasznosítja a fényt.",
      treeId: "bacteria", nodeId: "cyanobacteria"
    },
    {
      q: "Miért parafiletikus a régi „Zygomycota” (járomspórás gombák)?",
      options: ["Mert valójában a Stramenopila-ba tartozik", "Mert két külön törzsre (Mucoromycota, Zoopagomycota) bomlik, és a Dikarya kihagyásával nem tartalmazza egy közös ős összes leszármazottját", "Mert ostoros spórái vannak", "Mert tagjai mind parazita életmódúak"],
      answer: 1,
      explain: "A zigospóra ősi bélyeg; a régi Zygomycota a Dikarya felé vezető vonalból leágazó fokozat volt. Ma két törzsre bontják (Spatafora et al. 2016).",
      treeId: "opisthokonta", nodeId: "zygo_grade"
    },
    {
      q: "Mi a Paulinella különlegessége?",
      options: ["Az első ismert sejtmag nélküli eukarióta", "A második, az Archaeplastida-tól független elsődleges endoszimbiózis (kromatofór)", "Harmadlagos plasztisz haptofitából", "Kovavázas foraminifera"],
      answer: 1,
      explain: "A Paulinella (Rhizaria, Cercozoa) ~100 millió éve egy α-cianobaktériumot fogadott be — a második ismert elsődleges endoszimbiózis.",
      treeId: "sar", nodeId: "cercozoa"
    }
  ]
};

// Fogalomtár & Ábra-útmutató: Prokarióták & Eukarióták
window.ATLAS_GLOSSARY = {
  CATEGORIES: [
    { id: "kladisztika", label: "Kladisztika & Módszerek" },
    { id: "prokariota", label: "Prokarióta sejt & Anyagcsere" },
    { id: "eukariota", label: "Eukarióta sejt & Eredete" },
    { id: "endoszimbiozis", label: "Endoszimbiózis & Plasztiszok" },
    { id: "protiszta_gomba", label: "Protiszták & Gombák" }
  ],

  DIAGRAM_GUIDES: {
    domains: {
      title: "1. Nagy kép — Az élet fája (két- vs. háromdoménes modell)",
      howToRead: "Balról jobbra a LUCA-tól indulsz. A bal felső gombokkal válthatsz: a „Két domén” nézetben az eukarióták az Archaea ágon belül, az Asgard → Heimdallarchaeia → Hodarchaeales mellett ágaznak le; a „Három domén” (Woese 1990) nézetben az Archaea és az Eukarya egyenrangú testvérek.",
      keyTakeaway: "Az eukarióták kimérák: információs génjeik (replikáció, átírás, fehérjeszintézis) archeális, anyagcsere-génjeik zöme bakteriális (mitokondriális) eredetű.",
      watchOut: "A „prokarióták” mindkét fán parafiletikusak; a két-doménes fán ráadásul maga az „Archaea” is az, ha kihagyjuk belőle az eukariótákat."
    },
    bacteria: {
      title: "2. Baktériumok — Terrabacteria vs. Gracilicutes",
      howToRead: "A gyökér (LBCA) után két nagy ág: fent a „szárazföldi” Terrabacteria (Bacillota, Actinomycetota, CPR, Chloroflexota, Deinococcota, cianobaktériumok), lent a kettős membránú Gracilicutes (proteobaktériumok, FCB, PVC, spirochéták). A két szupercsoporton belül az ágak sorrendje bizonytalan — ezért politómiák.",
      keyTakeaway: "A mitokondrium (α-proteobaktérium) és a kloroplasztisz (cianobaktérium) ősei két különböző baktérium-szupercsoportból származnak.",
      watchOut: "A Gram-festés nem rokonságot, hanem falszerkezetet mutat: a „Gram-pozitívok” nem klád, a „Gram-negatívok” parafiletikusak (lásd a jobb oldali ⚠ zárójeleket)."
    },
    archaea: {
      title: "3. Archeák — DPANN, Euryarchaeota, TACK, Asgard",
      howToRead: "Az Archaea gyökerétől fentről lefelé: a vitatott helyzetű DPANN, a metanogén–halofil Euryarchaeota, majd a Proteoarchaeota, amely a TACK és az Asgard ágra válik. Az Asgard-on belül a Heimdallarchaeia vezet az eukariótákhoz.",
      keyTakeaway: "Az eukarióta „csomag” egyes elemei (aktin, ESCRT, kis GTPázok, ubikvitin) már az Asgard-archeákban megvoltak — az eukarióta sejt nem a semmiből jött létre.",
      watchOut: "A metanogenezis kizárólag archeális, de a metanogének nem alkotnak kládot (a Halobacteria közülük ered). Az archeák nem mind extremofilek!"
    },
    eukaryotes: {
      title: "4. Eukarióta szupercsoportok",
      howToRead: "A LECA-ból (politómia, mert a gyökér helye bizonytalan) indulva: Amorphea (Amoebozoa + Obazoa → Opisthokonta), CRuMs, Diaphoretickes (Archaeplastida, Cryptista, Haptista, SAR), valamint a két exkavátum-ág: Discoba és Metamonada. Az összefoglaló levelekről a „Részletes fa” gombbal ugorhatsz az 5–7. kladogramra.",
      keyTakeaway: "Az eukarióták diverzitásának zöme egysejtű „protiszta”; a többsejtűség (növények, gombák, állatok, barnamoszatok, vörösmoszatok) egymástól függetlenül, többször alakult ki.",
      watchOut: "A „Protista”, az „Excavata” és az „Algák” nem kládok. A gombák az állatok testvérágán (Opisthokonta) ülnek, nem a növények mellett."
    },
    sar: {
      title: "5. SAR, Haptista & Cryptista — másodlagos plasztiszok",
      howToRead: "A Diaphoretickes részletén fent az elsődleges plasztiszú Archaeplastida, alatta a Cryptista és a Haptista, majd a SAR három ága: Stramenopila (heterokont ostor), Alveolata (alveolusok) és Rhizaria (fonalas állábak).",
      keyTakeaway: "A vörösalgából származó másodlagos plasztisz terjedt szét ezekben a csoportokban — de sok tagjuk (Oomycota, csillósok, foraminiferák) heterotróf, és vagy elvesztette, vagy sosem kapta meg a plasztiszt.",
      watchOut: "A „Chromalveolata” (egyetlen vörösalga-esemény) hipotézisét elvetették; a Paulinella (Rhizaria) plasztisza viszont ELSŐDLEGES, nem másodlagos!"
    },
    excavates: {
      title: "6. Exkavátumok & Amoebozoa",
      howToRead: "A gyökérből (politómia) három ág: Discoba (Jakobida, Heterolobosea, Euglenozoa), Metamonada (Fornicata, Parabasalia, Preaxostyla) és Amoebozoa (Tubulinea, Evosea). A Metamonada ágon a mitokondrium fokozatos redukcióját követheted.",
      keyTakeaway: "Egyetlen fán látszik a mitokondrium teljes „spektruma”: a legbaktériumszerűbb (Jakobida) és a teljesen hiányzó (Monocercomonoides) változat.",
      watchOut: "Az „Archezoa”-elmélet téves: a mitokondrium nélküli formák másodlagosan redukáltak. A „nyálkagomba” életforma konvergens: az Acrasis (Discoba) és a Dictyostelium (Amoebozoa) nem rokonok."
    },
    opisthokonta: {
      title: "7. Opisthokonta — Holomycota & Holozoa",
      howToRead: "Az Opisthokonta két ágra válik: fent a Holomycota (Nucleariida + Fungi: Opisthosporidia → Chytridiomycota → volt Zygomycota → Dikarya), lent a Holozoa (Ichthyosporea → Filasterea → Choanozoa: galléros ostorosok + állatok).",
      keyTakeaway: "A gombák és az állatok közös őse egyetlen hátulsó ostorú egysejtű volt; a többsejtűség a két ágban egymástól függetlenül alakult ki.",
      watchOut: "A régi „Zygomycota” parafiletikus; a Microsporidia nem ősi „Archezoa”, hanem redukált gomba; a galléros ostorosok az állatok legközelebbi élő rokonai."
    }
  },

  SECTION_GUIDES: {
    timeline: {
      title: "Hogyan használd a földtörténeti idősíkot?",
      detail: "Az idősík a LUCA-tól (~4,2 Ga) a Nagy Oxidációs Eseményen, az eukariogenezisen és a LECA-n át az állatok megjelenéséig és a mezozoós fitoplanktonig rendezi a mérföldköveket. A „Teljes idősík” gombbal az egész 4 milliárd éves ívet látod; kattints bármelyik sorra, és a fenti kladogramon is kiemelődik a csomópont."
    },
    relations: {
      title: "4 evolúciós fejlődési sor & endoszimbiózisok",
      detail: "Négy sorban követheted végig az átalakulásokat több kladogramon átívelve: sejtburok, eukariogenezis, plasztiszok és anyagcsere-forradalmak. Az alsó kártyák a sejtek „összeolvadásait” (mitokondrium, plasztiszok, korall- és mikorrhiza-szimbiózis) mutatják."
    },
    tables: {
      title: "Összehasonlító mátrixok & Parafiletikus csapdák",
      detail: "A táblázatok a Bacteria–Archaea–Eukarya bélyegeit, a plasztisztípusokat és a mitokondrium-változatokat állítják egymás mellé; a csapda-kártyák a klasszikus vizsgabuktatókat (prokarióták, protiszták, algák, Archezoa, Gram-csoportok) mutatják. Az önellenőrző kérdéseket a „Gyakorlás & Kvíz” fülön találod."
    }
  },

  TERMS: [
    // ================= 1. KLADISZTIKA & MÓDSZEREK =================
    {
      id: "klad",
      term: "Klád (monofiletikus csoport)",
      aliases: ["klád", "monofiletikus", "monofília"],
      category: "kladisztika",
      short: "Egy közös ősből és annak kivétel nélkül minden leszármazottjából álló természetes leszármazási egység.",
      detail: "A modern rendszertan csak kládokat fogad el. Egy kládot egyetlen „vágással” le lehet választani a fáról. Például az Opisthokonta (gombák + állatok + egysejtű rokonaik) klád, a „Protista” viszont nem.",
      analogy: "Egy családi fotó, amelyen a nagyszülő és MINDEN leszármazottja rajta van.",
      examTrap: "Ha az eukariótákat kivesszük az archeák közül, a maradék „Archaea” a két-doménes fán már nem klád.",
      seeNodes: [
        { treeId: "opisthokonta", nodeId: "opisthokonta_root", label: "Opisthokonta" },
        { treeId: "domains", nodeId: "archaea_sl_2d", label: "Archaea s.l." }
      ]
    },
    {
      id: "parafiletikus",
      term: "Parafiletikus csoport (fokozat, grade)",
      aliases: ["parafiletikus", "parafília", "fokozat"],
      category: "kladisztika",
      short: "Közös ősből származó csoport, amelyből kihagytak egy vagy több leszármazott ágat.",
      detail: "Általában ősi bélyegek (pl. sejtmag hiánya, egysejtűség) alapján jelölik ki. Ilyen a „prokarióták”, a „protiszták”, a „metanogének” és a régi „Zygomycota”.",
      analogy: "Családi fotó, amelyről kihagyták a külföldre költözött unokát, mert „már nem olyan, mint mi”.",
      examTrap: "A „prokarióta” a sejtmag HIÁNYÁN alapul — ami ősi bélyeg, ezért nem alkalmas klád kijelölésére.",
      seeNodes: [
        { treeId: "domains", nodeId: "luca_2d", label: "„Prokarióták”" },
        { treeId: "opisthokonta", nodeId: "zygo_grade", label: "Volt Zygomycota" }
      ]
    },
    {
      id: "polifiletikus",
      term: "Polifiletikus csoport",
      aliases: ["polifiletikus", "polifília"],
      category: "kladisztika",
      short: "Különböző ősökből, konvergens hasonlóság alapján mesterségesen összevont csoport.",
      detail: "A tagok legközelebbi közös őse nem tartozik a csoportba, és a közös bélyeg (pl. fotoszintézis, „nyálkagomba” életmód) egymástól függetlenül alakult ki. Ilyen az „algák” és a „nyálkagombák” csoportja.",
      analogy: "Ha minden szárnyas lényt (madár, denevér, lepke) egy csoportba tennél.",
      examTrap: "Az „algák” polifiletikusak: a cianobaktériumok baktériumok, a barnamoszatok stramenopilák, a vörösmoszatok az Archaeplastida tagjai.",
      seeNodes: [
        { treeId: "sar", nodeId: "phaeophyceae", label: "Barnamoszatok" },
        { treeId: "excavates", nodeId: "dictyostelia", label: "Sejtes nyálkagombák" }
      ]
    },
    {
      id: "szunapomorfia",
      term: "Szünapomorfia vs. szünpleziomorfia",
      aliases: ["szünapomorfia", "szünpleziomorfia", "apomorfia", "pleziomorf"],
      category: "kladisztika",
      short: "A szünapomorfia egy klád közös őseiben megjelent ÚJ bélyeg; a szünpleziomorfia közösen megőrzött ŐSI bélyeg.",
      detail: "Csak szünapomorfia jelöl ki kládot: pl. a hátulsó egyetlen ostor (Opisthokonta), a heterokont ostor (Stramenopila) vagy az éterlipidek (Archaea). A sejtmag hiánya vagy az egysejtűség szünpleziomorfia.",
      analogy: "Szünapomorfia: a nagypapa által bevezetett családi recept; szünpleziomorfia: hogy mindenkinek két keze van.",
      examTrap: "Ugyanaz a bélyeg szinttől függ: a mitokondrium az Eukaryota szintjén szünapomorfia, de a gombákon belül már ősi örökség.",
      seeNodes: [
        { treeId: "sar", nodeId: "stramenopila", label: "Heterokont ostor" },
        { treeId: "archaea", nodeId: "archaea_root", label: "Éterlipidek" }
      ]
    },
    {
      id: "testvercsoport",
      term: "Testvércsoport",
      aliases: ["testvércsoport", "testvérklád", "testvérág"],
      category: "kladisztika",
      short: "Két klád, amelyek közvetlenül ugyanabból a közös ősből váltak ketté.",
      detail: "A testvércsoportok egyidősek, akkor is, ha az egyik „egyszerűbbnek” tűnik. A galléros ostorosok az állatok, a Nucleariida a gombák, a Hodarchaeales az eukarióták testvércsoportja.",
      analogy: "Két testvér közül az egyik maradhat otthon, a másik világot járhat — a szüleik ettől még közösek.",
      examTrap: "A galléros ostorosok nem az állatok ősei, hanem a testvéreik: ma is élő, saját utat bejárt vonal.",
      seeNodes: [
        { treeId: "opisthokonta", nodeId: "choanoflagellata", label: "Choanoflagellata" },
        { treeId: "archaea", nodeId: "hodarchaeales_arch", label: "Hodarchaeales" }
      ]
    },
    {
      id: "domen",
      term: "Domén",
      aliases: ["domén", "doménes", "háromdoménes", "két-doménes"],
      category: "kladisztika",
      short: "Az ország fölötti legmagasabb rendszertani kategória: Bacteria, Archaea és (a háromdoménes rendszerben) Eukarya.",
      detail: "Woese, Kandler és Wheelis (1990) vezette be a riboszomális RNS-fák alapján. A két-doménes modell (Williams et al. 2013, Eme et al. 2023) szerint csak két elsődleges domén van, és az eukarióták az Archaea-ból erednek.",
      analogy: "Mint a kontinensek: a kérdés az, hogy Európa önálló kontinens, vagy csak Eurázsia egy félszigete.",
      examTrap: "A „két domén” nem azt jelenti, hogy az eukarióták baktériumok — hanem hogy az archeák közül erednek, és mitokondriumuk bakteriális.",
      seeNodes: [
        { treeId: "domains", nodeId: "luca_2d", label: "Az élet fája" }
      ]
    },
    {
      id: "riboszomalis_rns",
      term: "16S / 18S rRNS-filogenetika",
      aliases: ["16S", "18S", "rRNS", "riboszomális RNS"],
      category: "kladisztika",
      short: "A riboszóma kis alegységének RNS-e — minden sejtben megtalálható, lassan változó „molekuláris kronométer”.",
      detail: "Carl Woese ennek összehasonlításával fedezte fel az archeákat (1977). Ma a 16S rRNS-szekvenálás a mikrobaközösségek (pl. bélflóra) leírásának alapmódszere.",
      analogy: "Mint egy minden autóban megtalálható alkatrész, amelynek típusszámából kiderül a gyártási év és a gyár.",
      examTrap: "Egyetlen gén fája félrevezető lehet (pl. hosszúág-vonzás); a mai fák több száz gén együttes elemzésén (filogenomika) alapulnak.",
      seeNodes: [
        { treeId: "domains", nodeId: "luca_3d", label: "Woese háromdoménes fája" }
      ]
    },
    {
      id: "metagenomika",
      term: "Metagenomika",
      aliases: ["metagenomika", "metagenom", "metagenomokból", "metagenomikából"],
      category: "kladisztika",
      short: "Környezeti mintából (talaj, tengervíz, üledék) közvetlenül kinyert DNS szekvenálása, tenyésztés nélkül.",
      detail: "A mikrobák túlnyomó többsége nem tenyészthető. A metagenomikával fedezték fel a CPR-baktériumokat, a DPANN- és az Asgard-archeákat — ezek jórészt csak „genomokként” ismertek.",
      analogy: "Mintha egy könyvtár ledarált lapjaiból raknád össze a könyveket anélkül, hogy valaha láttad volna őket egyben.",
      examTrap: "A metagenomból összerakott genom (MAG) szennyeződhet más fajok DNS-ével — az Asgard-eredmények ezért kaptak kezdetben sok kritikát.",
      seeNodes: [
        { treeId: "bacteria", nodeId: "patescibacteria", label: "CPR" },
        { treeId: "archaea", nodeId: "asgard_arch", label: "Asgard" }
      ]
    },
    {
      id: "hosszuag_vonzas",
      term: "Hosszúág-vonzás",
      aliases: ["hosszúág-vonzás", "long branch attraction"],
      category: "kladisztika",
      short: "Filogenetikai műtermék: a gyorsan változó (hosszú ágú) vonalak tévesen egymás mellé vagy a fa tövére kerülnek.",
      detail: "Emiatt került régen a Microsporidia, a Giardia és a Trichomonas a fa tövére („Archezoa”), és emiatt vitatott ma a DPANN-archeák és a CPR-baktériumok helye.",
      analogy: "Két gyorsan öregedő ember jobban hasonlít egymásra, mint a testvéreikre — de ettől nem rokonabbak.",
      examTrap: "Az „ősi, bazális” helyzet sokszor csak gyors evolúció jele, nem valódi ősiségé.",
      seeNodes: [
        { treeId: "archaea", nodeId: "dpann_arch", label: "DPANN" },
        { treeId: "opisthokonta", nodeId: "opisthosporidia", label: "Microsporidia" }
      ]
    },
    {
      id: "hgt",
      term: "Horizontális (laterális) géntranszfer",
      aliases: ["horizontális géntranszfer", "HGT", "laterális géntranszfer"],
      category: "kladisztika",
      short: "Gének átadása nem szülőről utódra, hanem rokon vagy nem rokon szervezetek között (transzformáció, konjugáció, transzdukció).",
      detail: "A prokarióták evolúciójában kiemelkedő: így terjed az antibiotikum-rezisztencia, és így kapott a Halobacteria sok bakteriális gént. Emiatt a prokarióták „élet fája” helyenként inkább „élet hálója”.",
      analogy: "Nemcsak a szüleidtől örökölsz recepteket, hanem a szomszédtól is lemásolhatsz egyet.",
      examTrap: "Az endoszimbiotikus géntranszfer (mitokondriumból/plasztiszból a sejtmagba) a HGT speciális esete.",
      seeNodes: [
        { treeId: "archaea", nodeId: "halobacteria", label: "Halobacteria" },
        { treeId: "excavates", nodeId: "preaxostyla", label: "SUF-rendszer (Monocercomonoides)" }
      ]
    },
    {
      id: "molekularis_ora",
      term: "Molekuláris óra",
      aliases: ["molekuláris óra", "molekuláris órával"],
      category: "kladisztika",
      short: "Elágazási idők becslése a szekvenciák közötti különbségekből, fosszíliákkal kalibrálva.",
      detail: "A LUCA (~4,2 Ga), a LECA (~1,8–1,2 Ga) vagy az állatok eredete (~800–650 Ma) mind molekuláris órával becsült időpont — a bizonytalanság gyakran több száz millió év.",
      analogy: "Mint ha a nyelvek szókincsének eltéréséből becsülnéd, mikor vált el két nép.",
      examTrap: "A molekuláris óra általában korábbi időpontokat ad, mint a legrégebbi fosszília — a fosszília csak minimális kor.",
      seeNodes: [
        { treeId: "eukaryotes", nodeId: "leca", label: "LECA" }
      ]
    },

    // ================= 2. PROKARIÓTA SEJT & ANYAGCSERE =================
    {
      id: "prokariota_eukariota",
      term: "Prokarióta vs. eukarióta",
      aliases: ["prokarióta", "prokarióták", "eukarióta", "eukarióták"],
      category: "prokariota",
      short: "Szerveződési szintek: a prokarióta sejtben nincs sejtmag és membránnal határolt sejtszervecske, az eukarióta sejtben van.",
      detail: "Prokarióták: Bacteria és Archaea (általában 1–5 µm, cirkuláris kromoszóma, 70S riboszóma). Eukarióták: sejtmag, endomembránrendszer, mitokondrium, citoszkeleton, 80S riboszóma, általában 10–100 µm.",
      analogy: "A prokarióta egy egyterű műhely, az eukarióta egy gyár külön irodával (sejtmag) és erőművel (mitokondrium).",
      examTrap: "A „prokarióta” nem klád (parafiletikus) — rendszertani egységként nem használható.",
      seeNodes: [
        { treeId: "domains", nodeId: "luca_2d", label: "Az élet fája" }
      ]
    },
    {
      id: "luca",
      term: "LUCA (Last Universal Common Ancestor)",
      aliases: ["LUCA"],
      category: "prokariota",
      short: "A ma élő összes sejtes élőlény legutolsó közös őse.",
      detail: "Rekonstrukciók szerint már DNS-genommal, ~2600 génnel, riboszómával, ATP-szintázzal és CRISPR-szerű védekezéssel rendelkezett; anaerob, H₂-t és CO₂-t hasznosító prokarióta volt.",
      analogy: "Nem az első ember, hanem a legutolsó közös ük-ük-szülő, akitől minden ma élő rokon származik.",
      examTrap: "A LUCA nem az első élőlény! Előtte is voltak sejtek, csak azok vonalai kihaltak.",
      seeNodes: [
        { treeId: "domains", nodeId: "luca_2d", label: "LUCA" }
      ]
    },
    {
      id: "peptidoglikan",
      term: "Peptidoglikán (murein)",
      aliases: ["peptidoglikán", "murein", "mureines"],
      category: "prokariota",
      short: "A baktériumok sejtfalának cukor- (NAG–NAM) és peptidláncokból álló hálózatos óriásmolekulája.",
      detail: "A penicillin a peptidoglikán keresztkötését, a lizozim a cukorláncot bontja. Az archeákban nincs; a Methanobacteriales pszeudomureinje csak analóg. Érdekesség: a Glaucophyta plasztiszát még peptidoglikán veszi körül.",
      analogy: "Mint egy kosár fonata: a cukorláncok a vesszők, a peptidhidak a kötések.",
      examTrap: "A Mycoplasma baktérium, mégis hiányzik a sejtfala — ezért penicillin-rezisztens.",
      seeNodes: [
        { treeId: "bacteria", nodeId: "bacteria_root", label: "Bacteria" },
        { treeId: "bacteria", nodeId: "bacillota", label: "Mycoplasma" }
      ]
    },
    {
      id: "gram_festes",
      term: "Gram-festés (monoderm vs. diderm)",
      aliases: ["Gram-festés", "Gram-pozitív", "Gram-negatív", "Gram-pozitívok", "Gram-negatívok", "diderm", "monoderm"],
      category: "prokariota",
      short: "Differenciáló festés: a vastag peptidoglikán falú (Gram+) sejtek lilák maradnak, a vékony falú, külső membrános (Gram–) sejtek vörösek lesznek.",
      detail: "Lépések: kristályibolya → Lugol-oldat → alkoholos differenciálás → szafranin. A Gram-negatív sejtek külső membránjában lipopoliszacharid (LPS, endotoxin) van.",
      analogy: "Vastag szivacs (Gram+) megtartja a festéket, a vékony szövet (Gram–) kimosódik.",
      examTrap: "A festés nem rokonsági csoportot jelöl: a Deinococcus diderm, mégis Gram+; a Chloroflexus monoderm, mégis Gram–.",
      seeNodes: [
        { treeId: "bacteria", nodeId: "gracilicutes", label: "Gracilicutes (diderm)" },
        { treeId: "bacteria", nodeId: "deinococcota", label: "Deinococcota" }
      ]
    },
    {
      id: "endospora",
      term: "Endospóra",
      aliases: ["endospóra", "endospórát", "endospóraképző"],
      category: "prokariota",
      short: "Egyes Bacillota (Bacillus, Clostridium) sejten belül képzett, rendkívül ellenálló nyugvóalakja.",
      detail: "Víztartalma alacsony, dipikolinsav–Ca²⁺ komplexet és vastag kérget tartalmaz; túléli a forralást, kiszáradást, sugárzást. Ezért kell az autoklávban 121 °C-on sterilizálni.",
      analogy: "Mint egy túlélőkapszula, amelyben a sejt évezredekig „hibernálhat”.",
      examTrap: "Az endospóra nem szaporítóképlet (1 sejtből 1 spóra lesz), hanem túlélőforma — ellentétben a gombák és növények spóráival.",
      seeNodes: [
        { treeId: "bacteria", nodeId: "bacillota", label: "Bacillota" }
      ]
    },
    {
      id: "eterlipid",
      term: "Éterlipidek & a „lipid-válaszvonal”",
      aliases: ["éterlipid", "éter-lipid", "éterlipidek", "éter-lipidek", "lipid-válaszvonal", "G1P"],
      category: "prokariota",
      short: "Az archeák membránlipidjeiben az izoprenoid láncok éterkötéssel kapcsolódnak a glicerin-1-foszfáthoz (G1P).",
      detail: "A baktériumok és eukarióták zsírsavai észterkötéssel kapcsolódnak a glicerin-3-foszfáthoz (G3P). A G1P és G3P egymás tükörképei, és nem homológ enzimek állítják elő őket. Hipertermofil archeákban a tetraéter-lipidek membránon átérő monoréteget alkotnak.",
      analogy: "Mint ha két gyár ugyanazt a csavart jobbmenetes, illetve balmenetes kivitelben gyártaná.",
      examTrap: "Az eukarióták a „bakteriális” lipideket használják, pedig információs génjeik archeálisak — a lipidváltás az eukariogenezis egyik rejtélye.",
      seeNodes: [
        { treeId: "archaea", nodeId: "archaea_root", label: "Archaea" }
      ]
    },
    {
      id: "archaellum",
      term: "Archaellum vs. bakteriális flagellum vs. eukarióta ostor",
      aliases: ["archaellum", "flagellum", "undulipódium"],
      category: "prokariota",
      short: "Három, egymással NEM homológ mozgásszerv: a bakteriális flagellum (H⁺-hajtású rotor), az archaellum (ATP-hajtású, IV-es pilus-rokon) és az eukarióta ostor (9×2+2 mikrotubulus, dinein).",
      detail: "A bakteriális flagellum és az archaellum is forog, de felépítésük és eredetük különböző; az eukarióta ostor hullámzik, és teljes hosszában membrán veszi körül.",
      analogy: "Három különböző találmány ugyanarra a problémára: hajócsavar, evező és halfarok.",
      examTrap: "Mindhármat hívják „ostornak” — a vizsgán nevezd meg, melyikről van szó! A spirochéták flagelluma a periplazmában fut.",
      seeNodes: [
        { treeId: "archaea", nodeId: "archaea_root", label: "Archaellum" },
        { treeId: "bacteria", nodeId: "spirochaetota", label: "Periplazmatikus flagellum" }
      ]
    },
    {
      id: "metanogenezis",
      term: "Metanogenezis",
      aliases: ["metanogenezis", "metanogén", "metanogének", "metántermelő"],
      category: "prokariota",
      short: "Anaerob energiatermelés, amelynek végterméke metán (pl. CO₂ + 4 H₂ → CH₄ + 2 H₂O) — kizárólag archeák végzik.",
      detail: "Kulcsenzime a metil-koenzim-M-reduktáz (Mcr). Metanogének élnek a kérődzők bendőjében, a termeszek és az ember bélcsatornájában, mocsarakban és rizsföldeken; a légköri metán jelentős része tőlük származik.",
      analogy: "A természet biogázüzeme — oxigén nélkül, hidrogénből és szén-dioxidból.",
      examTrap: "Metanogén baktérium nincs! A metanogének ugyanakkor nem alkotnak kládot (a Halobacteria közülük ered).",
      seeNodes: [
        { treeId: "archaea", nodeId: "methanogen_grade", label: "Metanogének" }
      ]
    },
    {
      id: "bakteriorodopszin",
      term: "Bakteriorodopszin",
      aliases: ["bakteriorodopszin", "rodopszin"],
      category: "prokariota",
      short: "A Halobacteria bíbor membránjában ülő, retinált tartalmazó, fényhajtott protonpumpa.",
      detail: "Fény hatására protonokat pumpál ki a sejtből; a protongradiens ATP-szintézist hajt — klorofill és elektrontranszportlánc nélküli fotoszintézis. A tengeri baktériumok proteorodopszinja hasonló elven működik.",
      analogy: "Napelemmel hajtott szivattyú, amely vizet emel egy víztoronyba, ahonnan az turbinát hajt.",
      examTrap: "Ez nem oxigéntermelő fotoszintézis és nem köt CO₂-t; a Halobacteria heterotróf.",
      seeNodes: [
        { treeId: "archaea", nodeId: "halobacteria", label: "Halobacteria" }
      ]
    },
    {
      id: "oxigenes_fotoszintezis",
      term: "Oxigénes vs. anoxigén fotoszintézis",
      aliases: ["oxigénes fotoszintézis", "anoxigén fotoszintézis", "oxigéntermelő fotoszintézis", "PSII"],
      category: "prokariota",
      short: "Az oxigénes fotoszintézis vizet bont (O₂ keletkezik, PSI + PSII), az anoxigén H₂S-t, H₂-t vagy Fe²⁺-t használ elektronforrásként (egy fotokémiai rendszer).",
      detail: "Oxigénes: csak cianobaktériumok és a belőlük származó plasztiszok. Anoxigén: Chloroflexota, Chlorobiota (zöld kénbaktériumok), bíborbaktériumok (Pseudomonadota), Heliobacteria (Bacillota).",
      analogy: "Az oxigénes fotoszintézis a „vízből” nyeri az elektronokat — ez a legnehezebb, de korlátlan forrás.",
      examTrap: "A Nagy Oxidációs Eseményt (2,4 Ga) a cianobaktériumok okozták, nem a növények — azok csak ~1,5 milliárd évvel később jelentek meg.",
      seeNodes: [
        { treeId: "bacteria", nodeId: "cyanobacteria", label: "Cianobaktériumok" },
        { treeId: "bacteria", nodeId: "chloroflexota", label: "Chloroflexota" }
      ]
    },
    {
      id: "heterociszta",
      term: "Heterociszta & akinéta",
      aliases: ["heterociszta", "heterocisztás", "akinéta"],
      category: "prokariota",
      short: "Fonalas cianobaktériumok (Nostoc, Anabaena) differenciált sejtjei: a heterociszta nitrogént köt, az akinéta nyugvósejt.",
      detail: "A heterocisztában nincs PSII (nem termel O₂-t), vastag fala gátolja az oxigén beáramlását — így védi az oxigénérzékeny nitrogenázt. Prokarióta „munkamegosztás” és sejtdifferenciálódás!",
      analogy: "Egy gyárban a robbanásveszélyes műveletet külön, páncélozott terembe költöztetik.",
      examTrap: "A heterociszta nem spóra és nem szaporodik — a nitrogénkötés helye.",
      seeNodes: [
        { treeId: "bacteria", nodeId: "cyanobacteria", label: "Nostoc, Anabaena" }
      ]
    },
    {
      id: "nitrifikacio",
      term: "Nitrogén-körforgás: N₂-kötés, nitrifikáció, anammox",
      aliases: ["nitrifikáció", "nitrogénkötés", "N₂-kötés", "anammox", "ammónia-oxidáció"],
      category: "prokariota",
      short: "A nitrogén átalakításainak kulcslépései szinte kizárólag prokarióták „találmányai”.",
      detail: "N₂-kötés: nitrogenáz (cianobaktériumok, Rhizobium, Frankia, metanogének egy része). Nitrifikáció: NH₃ → NO₂⁻ (Nitrosomonas, Nitrososphaeria-archeák) → NO₃⁻ (Nitrobacter). Anammox: NH₄⁺ + NO₂⁻ → N₂ (Planctomycetota).",
      analogy: "A bioszféra nitrogén-„pénzváltói”: eukarióta erre egyedül nem képes.",
      examTrap: "A pillangósok NEM kötnek nitrogént — a gyökérgümőikben élő Rhizobium baktériumok teszik.",
      seeNodes: [
        { treeId: "archaea", nodeId: "nitrososphaeria", label: "Nitrososphaeria" },
        { treeId: "bacteria", nodeId: "pvc", label: "Anammox" }
      ]
    },
    {
      id: "goe",
      term: "Nagy Oxidációs Esemény (GOE)",
      aliases: ["Nagy Oxidációs Esemény", "GOE"],
      category: "prokariota",
      short: "A légköri oxigén tartós megjelenése ~2,45–2,32 milliárd éve, a cianobaktériumok működésének következményeként.",
      detail: "Jelei: a kénizotópok tömegfüggetlen frakcionálódásának megszűnése, vörös üledékek, sávos vasércek. Következményei: aerob légzés, ózonréteg, metánoxidáció → Huron-eljegesedés.",
      analogy: "A Föld első globális környezetszennyezése — a „szennyező anyag” az oxigén volt.",
      examTrap: "Az oxigéntermelés megelőzte a GOE-t: az O₂-t a tengervíz Fe²⁺-je és más redukált anyagok százmillió évekig „elnyelték”.",
      seeNodes: [
        { treeId: "bacteria", nodeId: "cyanobacteria", label: "Cyanobacteriota" }
      ]
    },
    {
      id: "sztromatolit",
      term: "Sztromatolit",
      aliases: ["sztromatolit", "sztromatolitok", "mikrobaszőnyeg"],
      category: "prokariota",
      short: "Mikrobaszőnyegek (főleg cianobaktériumok) által csapdázott és kicsapott üledékből rétegesen felépülő kőzetképződmény.",
      detail: "A legrégebbi elfogadott sztromatolitok ~3,48 Ga korúak (Pilbara, Ausztrália). Ma is élnek pl. a Shark Bay túlsós lagúnáiban.",
      analogy: "Mint egy fa évgyűrűi, csak baktériumok rakják le rétegenként.",
      examTrap: "Nem minden réteges kőzet sztromatolit — abiotikus folyamatok is létrehozhatnak hasonló mintázatot, ezért a legősibb példák vitatottak.",
      seeNodes: [
        { treeId: "bacteria", nodeId: "bacteria_root", label: "Első életnyomok" }
      ]
    },

    // ================= 3. EUKARIÓTA SEJT & EREDETE =================
    {
      id: "eukariogenezis",
      term: "Eukariogenezis (FECA → LECA)",
      aliases: ["eukariogenezis", "FECA"],
      category: "eukariota",
      short: "Az eukarióta sejt kialakulása egy archeális gazda és egy α-proteobaktérium (a mitokondrium őse) egyesülésével.",
      detail: "FECA: az első eukarióta közös ős (a vonal leválása az archeáktól). LECA: az utolsó eukarióta közös ős. A kettő között alakult ki a sejtmag, az endomembránrendszer, a mitokondrium, a mitózis és a meiózis. A „mito-early” modell szerint a mitokondrium korán, a „mito-late” szerint a fagocitózis után jött.",
      analogy: "Egy cég felvásárol egy másikat; idővel a felvásárolt cég osztállyá (mitokondrium) válik, iratai (génjei) a központi irattárba (sejtmag) kerülnek.",
      examTrap: "A gazdasejt nem egy „primitív eukarióta” volt (Archezoa-elmélet), hanem egy archeon.",
      seeNodes: [
        { treeId: "archaea", nodeId: "euk_link_arch", label: "Eukaryota eredete" },
        { treeId: "eukaryotes", nodeId: "leca", label: "LECA" }
      ]
    },
    {
      id: "asgard",
      term: "Asgard archeák & eukarióta-szignatúra fehérjék (ESP)",
      aliases: ["Asgard", "Asgard-archeák", "Asgard archeák", "ESP", "eukarióta-szignatúra fehérjék"],
      category: "eukariota",
      short: "Az eukarióták legközelebbi archeális rokonai, amelyek korábban csak eukariótákból ismert fehérjéket (aktin, ESCRT, kis GTPázok, ubikvitin) hordoznak.",
      detail: "Felfedezésük (Spang et al. 2015, Loki vára) a két-doménes életfa legerősebb bizonyítéka. A tenyésztett Prometheoarchaeum (2020) apró, hosszú nyúlványos sejt, amely H₂-cserén alapuló szintrófiában él.",
      analogy: "Mintha egy régi barkácsműhelyben megtalálnád egy modern gyár alkatrészeinek prototípusait.",
      examTrap: "Az Asgard-archeáknak nincs sejtmagja és mitokondriuma — ők csak a „gazdasejt” rokonai.",
      seeNodes: [
        { treeId: "archaea", nodeId: "asgard_arch", label: "Asgard" },
        { treeId: "domains", nodeId: "asgard_2d", label: "Asgard (Nagy kép)" }
      ]
    },
    {
      id: "endoszimbiozis_elmelet",
      term: "Endoszimbiózis-elmélet",
      aliases: ["endoszimbiózis-elmélet", "endoszimbiózis", "endoszimbionta", "szimbiogenezis"],
      category: "eukariota",
      short: "A mitokondrium és a plasztisz egykor szabadon élő baktérium volt, amelyet egy gazdasejt bekebelezett.",
      detail: "Mereschkowsky (1905) vetette fel, Lynn Margulis (1967) népszerűsítette. Bizonyítékok: saját cirkuláris DNS, 70S riboszóma, kettős membrán, osztódással szaporodás, a 16S rRNS rokonsága az α-proteobaktériumokkal, illetve a cianobaktériumokkal.",
      analogy: "Mint egy albérlő, aki idővel a család tagjává válik, és már nem tud önállóan élni.",
      examTrap: "A szervecske génjeinek nagy része a gazdamagba vándorolt (endoszimbiotikus géntranszfer), ezért a mitokondrium ma nem tenyészthető önállóan.",
      seeNodes: [
        { treeId: "bacteria", nodeId: "alphaproteo", label: "α-proteobaktériumok" },
        { treeId: "bacteria", nodeId: "cyanobacteria", label: "Cianobaktériumok" }
      ]
    },
    {
      id: "mitokondrium",
      term: "Mitokondrium",
      aliases: ["mitokondrium", "mitokondriális", "mitokondriumot", "mitokondriuma"],
      category: "eukariota",
      short: "Az α-proteobaktérium eredetű, kettős membránú „sejterőmű”, amely oxidatív foszforilációval termel ATP-t.",
      detail: "Saját, redukált genomja van (ember: 37 gén; Jakobida: ~100 gén). A krisztaforma rendszertani bélyeg: lapos (Opisthokonta), tubuláris (Amoebozoa, SAR), diszkoid (Discoba).",
      analogy: "Egykor önálló áramszolgáltató cég volt, ma a gyár belső erőműve.",
      examTrap: "Minden ma élő eukarióta mitokondriumos ősből ered — a hidrogenoszóma és a mitoszóma is mitokondrium-származék.",
      seeNodes: [
        { treeId: "excavates", nodeId: "jakobida", label: "Jakobida" },
        { treeId: "bacteria", nodeId: "alphaproteo", label: "α-proteobaktériumok" }
      ]
    },
    {
      id: "hidrogenoszoma_mitoszoma",
      term: "Hidrogenoszóma & mitoszóma",
      aliases: ["hidrogenoszóma", "hidrogenoszómás", "mitoszóma", "mitoszómát", "MRO"],
      category: "eukariota",
      short: "Anaerob környezetben redukálódott mitokondrium-változatok: a hidrogenoszóma ATP-t és H₂-t termel, a mitoszóma ATP-t nem, csak Fe–S klasztereket.",
      detail: "Hidrogenoszóma: Trichomonas, Neocallimastix, egyes csillósok. Mitoszóma: Giardia, Entamoeba, Microsporidia, Cryptosporidium. Teljes vesztés: Monocercomonoides.",
      analogy: "Egy bezárt erőmű, amelynek épületében már csak egy kis alkatrészműhely üzemel.",
      examTrap: "Ezek a szervecskék nem „primitívek”, hanem másodlagosan leegyszerűsödtek — ez döntötte meg az Archezoa-hipotézist.",
      seeNodes: [
        { treeId: "excavates", nodeId: "metamonada", label: "Metamonada" },
        { treeId: "opisthokonta", nodeId: "opisthosporidia", label: "Microsporidia" }
      ]
    },
    {
      id: "leca",
      term: "LECA (Last Eukaryotic Common Ancestor)",
      aliases: ["LECA"],
      category: "eukariota",
      short: "A ma élő összes eukarióta legutolsó közös őse — már teljesen „kész” eukarióta sejt.",
      detail: "Rekonstrukció szerint volt sejtmagja, mitokondriuma, endomembránrendszere, peroxiszómája, két bazális testből eredő ostora, mitózisa, meiózisa, fagocitózisa és spliceoszómás intronjai.",
      analogy: "Nem a legelső autó, hanem az a modell, amelyből a ma futó összes márka kifejlődött.",
      examTrap: "A LECA nem egyezik meg a FECA-val: a kettő között hosszú, ma élő képviselő nélküli szakasz van.",
      seeNodes: [
        { treeId: "eukaryotes", nodeId: "leca", label: "LECA" }
      ]
    },
    {
      id: "pszeudopodium",
      term: "Pszeudopódium (álláb) típusai",
      aliases: ["pszeudopódium", "álláb", "állábak", "lobopódium", "filopódium", "retikulopódium", "axopódium"],
      category: "eukariota",
      short: "A sejt ideiglenes kitüremkedései mozgáshoz és táplálkozáshoz: lebenyes (lobopódium), fonalas (filopódium), hálózatos (retikulopódium) és mikrotubulus-tengelyű (axopódium).",
      detail: "Lobopódium: Amoebozoa. Filopódium: Nucleariida, Cercozoa. Retikulopódium: Foraminifera. Axopódium: Radiolaria, napállatkák. Az állábak típusa régen rendszertani alap volt (Sarcodina) — ma tudjuk, hogy konvergens.",
      analogy: "Ugyanaz a „kéz”, de lehet ököl, ujj, háló vagy pálcás horgászbot.",
      examTrap: "A régi „Sarcodina” (gyökérlábúak) polifiletikus: amőbák vannak az Amoebozoa-ban, a Rhizaria-ban, a Discoba-ban és a Holomycota-ban is.",
      seeNodes: [
        { treeId: "excavates", nodeId: "amoebozoa", label: "Amoebozoa" },
        { treeId: "sar", nodeId: "rhizaria", label: "Rhizaria" }
      ]
    },
    {
      id: "opisztokont",
      term: "Opisztokont ostor",
      aliases: ["opisztokont", "opisthokont", "hátulsó ostor"],
      category: "eukariota",
      short: "Egyetlen, a sejt hátsó végén eredő, toló ostor — az Opisthokonta (gombák, állatok és rokonaik) szünapomorfiája.",
      detail: "Ilyen a Chytridiomycota rajzóspórája, a galléros ostorosok és az állati spermium ostora. A legtöbb gomba (és egyes állati sejtek) másodlagosan elvesztette.",
      analogy: "Mint egy motorcsónak: a „hajtómű” hátul van, és előre tolja a hajót.",
      examTrap: "A spermium-ostor és a kitridium-ostor homológ — ez is mutatja, hogy a gombák az állatok rokonai.",
      seeNodes: [
        { treeId: "opisthokonta", nodeId: "opisthokonta_root", label: "Opisthokonta" },
        { treeId: "opisthokonta", nodeId: "chytridiomycota", label: "Chytridiomycota" }
      ]
    },
    {
      id: "galleros_sejt",
      term: "Galléros sejt (koanocita)",
      aliases: ["galléros sejt", "koanocita", "galléros ostoros", "galléros ostorosok"],
      category: "eukariota",
      short: "Ostor körüli, mikrobolyhokból álló gallérral táplálékot szűrő sejt — a galléros ostorosokban és a szivacsokban.",
      detail: "A hasonlóság régóta sejteti, hogy az állatok a galléros ostorosokhoz hasonló egysejtűből erednek; a genomok (kadherinek, tirozin-kinázok) ezt megerősítik.",
      analogy: "Egy kerítéssel körbevett ventilátor: a ventilátor vizet áramoltat, a kerítés kiszűri a „morzsákat”.",
      examTrap: "A szivacsok koanocitája és a galléros ostoros hasonlósága homológ lehet, de a „szivacsok ágaznak le elsőként” állítás még vitatott (Ctenophora-először hipotézis).",
      seeNodes: [
        { treeId: "opisthokonta", nodeId: "choanozoa", label: "Choanozoa" }
      ]
    },

    // ================= 4. ENDOSZIMBIÓZIS & PLASZTISZOK =================
    {
      id: "elsodleges_endoszimbiozis",
      term: "Elsődleges endoszimbiózis",
      aliases: ["elsődleges endoszimbiózis", "elsődleges plasztisz", "1° plasztisz"],
      category: "endoszimbiozis",
      short: "Egy eukarióta közvetlenül egy cianobaktériumot kebelez be, amelyből 2 membrános plasztisz lesz.",
      detail: "Kétszer ismert: az Archaeplastida ősénél (~1,5 Ga; Glaucophyta, Rhodophyta, Viridiplantae) és a Paulinella-nál (~100 Ma). A két membrán a cianobaktérium belső és külső membránjának felel meg.",
      analogy: "Az első „baktérium-napelem” beszerelése közvetlenül a gyártótól.",
      examTrap: "A Paulinella plasztisza nem másodlagos, hanem független elsődleges — pedig a Rhizaria-ban ül!",
      seeNodes: [
        { treeId: "eukaryotes", nodeId: "archaeplastida_euk", label: "Archaeplastida" },
        { treeId: "sar", nodeId: "cercozoa", label: "Paulinella" }
      ]
    },
    {
      id: "masodlagos_endoszimbiozis",
      term: "Másodlagos & harmadlagos endoszimbiózis",
      aliases: ["másodlagos endoszimbiózis", "harmadlagos endoszimbiózis", "másodlagos plasztisz", "2° plasztisz"],
      category: "endoszimbiozis",
      short: "Egy eukarióta egy plasztiszos eukarióta algát kebelez be (másodlagos), vagy egy másodlagos plasztiszú algát (harmadlagos).",
      detail: "Ilyenkor 3–4 membrán veszi körül a plasztiszt (a külső membrán gyakran az ER-rel folytonos). Zöldalga-eredetű: Euglenida, Chlorarachniophyta. Vörösalga-eredetű: Cryptista, Haptista, Stramenopila, Myzozoa. Harmadlagos: egyes páncélos ostorosok (Karenia).",
      analogy: "Nem a gyártótól, hanem egy használt autóból szerelik ki a napelemet — néha az autó maradványaival együtt (nukleomorf).",
      examTrap: "A membránok száma segít: 2 = elsődleges; 3–4 = másodlagos (vagy harmadlagos).",
      seeNodes: [
        { treeId: "excavates", nodeId: "euglenida", label: "Euglenida" },
        { treeId: "sar", nodeId: "dinoflagellata", label: "Dinoflagellata" }
      ]
    },
    {
      id: "nukleomorf",
      term: "Nukleomorf",
      aliases: ["nukleomorf", "nukleomorffal"],
      category: "endoszimbiozis",
      short: "A másodlagos endoszimbiózisban bekebelezett eukarióta alga sejtmagjának erősen redukált maradványa.",
      detail: "Csak két csoportban maradt meg: Cryptista (vörösalga-eredetű) és Chlorarachniophyta (zöldalga-eredetű). A nukleomorf genom a legkisebb ismert eukarióta sejtmag-genomok közé tartozik (~0,4–0,7 Mb, 3 kromoszóma).",
      analogy: "Egy felvásárolt cég egyetlen, még működő irodája a gyár sarkában.",
      examTrap: "A nukleomorf nem a gazdasejt második sejtmagja (az a csillósoknál a makronukleusz) — hanem az endoszimbiontáé.",
      seeNodes: [
        { treeId: "sar", nodeId: "cryptista", label: "Cryptista" },
        { treeId: "sar", nodeId: "cercozoa", label: "Chlorarachnion" }
      ]
    },
    {
      id: "paulinella",
      term: "Paulinella kromatofór",
      aliases: ["kromatofór", "Paulinella"],
      category: "endoszimbiozis",
      short: "A Paulinella (Rhizaria) fotoszintetizáló szervecskéje: egy ~100 millió éve bekebelezett α-cianobaktérium.",
      detail: "A második ismert elsődleges endoszimbiózis. A génátvitel a gazdamagba még csak részleges (~1% génállomány), ezért „pillanatfelvétel” a sejtszervecskévé válás korai szakaszáról.",
      analogy: "Egy fiatal házasság, ahol a közös kassza még csak alakul.",
      examTrap: "A Paulinella kromatofórja és a növényi kloroplasztisz nem közös eredetű — két különböző cianobaktérium-vonalból jött.",
      seeNodes: [
        { treeId: "sar", nodeId: "cercozoa", label: "Cercozoa" }
      ]
    },
    {
      id: "apikoplaszt",
      term: "Apikoplaszt",
      aliases: ["apikoplaszt", "apikoplasztja", "apikoplasztját"],
      category: "endoszimbiozis",
      short: "Az Apicomplexa (pl. Plasmodium, Toxoplasma) nem fotoszintetizáló, 4 membránú, vörösalga-eredetű plasztisza.",
      detail: "Zsírsav-, izoprenoid- és hemszintézis zajlik benne; a parazita nem élheti túl nélküle. Bakteriális eredetű enzimei miatt egyes antibiotikumok (pl. doxiciklin) is hatnak rá.",
      analogy: "Egy egykori napelempark, ahol a paneleket leszerelték, de a vegyi üzem tovább működik.",
      examTrap: "Plasztisz ≠ fotoszintézis: a plasztisz megmaradhat akkor is, ha a fotoszintézis elveszett.",
      seeNodes: [
        { treeId: "sar", nodeId: "apicomplexa", label: "Apicomplexa" }
      ]
    },
    {
      id: "sar",
      term: "SAR szupercsoport",
      aliases: ["SAR", "Harosa"],
      category: "endoszimbiozis",
      short: "Stramenopila + Alveolata + Rhizaria: csak molekuláris adatok alapján összetartozó óriásklád.",
      detail: "Az eukarióta fajok jelentős része ide tartozik: kovamoszatok, barnamoszatok, Oomycota, csillósok, Apicomplexa, páncélos ostorosok, foraminiferák, radioláriák.",
      analogy: "Három, kívülről egészen különböző család, akikről csak a DNS-teszt derítette ki, hogy unokatestvérek.",
      examTrap: "A SAR-on belül a plasztisz eredete és elterjedése vitatott; a Rhizaria tagjai többségükben plasztisz nélküliek.",
      seeNodes: [
        { treeId: "sar", nodeId: "sar_root", label: "SAR" }
      ]
    },

    // ================= 5. PROTISZTÁK & GOMBÁK =================
    {
      id: "protista",
      term: "Protiszták (Protista)",
      aliases: ["protiszta", "protiszták", "Protista", "Protoctista"],
      category: "protiszta_gomba",
      short: "Gyűjtőnév minden olyan eukariótára, amely nem állat, nem szárazföldi növény és nem gomba.",
      detail: "Whittaker (1969) öt országos rendszerében önálló ország volt; ma tudjuk, hogy parafiletikus, és minden eukarióta szupercsoportban vannak protiszták.",
      analogy: "Mint a „nem sportoló diákok” csoportja — egyetlen közös tulajdonságuk, hogy valami NEM jellemző rájuk.",
      examTrap: "„Protiszta” csak leíró szó, nem klád — a vizsgán ne nevezd rendszertani egységnek!",
      seeNodes: [
        { treeId: "eukaryotes", nodeId: "leca", label: "Eukarióta szupercsoportok" }
      ]
    },
    {
      id: "exkavatum",
      term: "Exkavátum (táplálkozó barázda)",
      aliases: ["exkavátum", "exkavátumok", "Excavata", "táplálkozó barázda"],
      category: "protiszta_gomba",
      short: "A sejt hasoldalán húzódó, az ostor által keltett áramlással táplálékot gyűjtő barázda.",
      detail: "A Jakobida, Heterolobosea, Metamonada és rokonaik közös morfológiai bélyege. A barázda valószínűleg ősi (a LECA-ban is meglehetett), így az „Excavata” nem feltétlenül klád.",
      analogy: "Egy csatorna, amelybe a víz a hulladékot sodorja.",
      examTrap: "Az „Excavata” monofíliája nem igazolt — a Discoba és a Metamonada külön ágként kezelendő.",
      seeNodes: [
        { treeId: "excavates", nodeId: "discoba", label: "Discoba" },
        { treeId: "eukaryotes", nodeId: "metamonada_sum", label: "Metamonada" }
      ]
    },
    {
      id: "kinetoplaszt",
      term: "Kinetoplaszt & RNS-szerkesztés",
      aliases: ["kinetoplaszt", "kinetoplasztban", "RNS-szerkesztés", "kDNS"],
      category: "protiszta_gomba",
      short: "A Kinetoplastea egyetlen mitokondriumában lévő, maxi- és minikörökből álló DNS-hálózat (kDNS).",
      detail: "A maxikörök kódolják a mitokondriális géneket, de átirataikat utólag uridinek beépítésével/kivágásával kell „szerkeszteni”; a minikörök a vezető (guide) RNS-eket kódolják.",
      analogy: "Egy hibás kézirat, amelyet csak egy külön javítókulcs-gyűjtemény segítségével lehet elolvasni.",
      examTrap: "A kinetoplaszt nem önálló szervecske, hanem a mitokondrium része (a bazális test közelében).",
      seeNodes: [
        { treeId: "excavates", nodeId: "kinetoplastea", label: "Kinetoplastea" }
      ]
    },
    {
      id: "heterokont",
      term: "Heterokont ostorozat",
      aliases: ["heterokont", "masztigonéma", "masztigonémák"],
      category: "protiszta_gomba",
      short: "Két eltérő ostor: az elülső háromrészes, csöves „szőrökkel” (masztigonémák) borított, a hátulsó sima.",
      detail: "A Stramenopila szünapomorfiája (a név a latin „stramen” = szalma, „pilus” = szőr szavakból). A masztigonémák megfordítják a tolóerőt, így az elülső ostor húzza a sejtet.",
      analogy: "Egy evező, amelyre keresztben tüskéket szereltek — a víz ellenkező irányba tolódik.",
      examTrap: "A barnamoszatok és kovamoszatok vegetatív teste nem ostoros — a bélyeg az ivarsejteken/rajzóspórákon látszik.",
      seeNodes: [
        { treeId: "sar", nodeId: "stramenopila", label: "Stramenopila" }
      ]
    },
    {
      id: "frusztulum",
      term: "Frusztulum (kovaváz)",
      aliases: ["frusztulum", "kovaváz", "epiteka", "hipoteka", "auxospóra"],
      category: "protiszta_gomba",
      short: "A kovamoszatok kétrészes, skatulyaszerű, amorf SiO₂-ből álló sejtfala: a nagyobb epiteka fedőként borul a kisebb hipotekára.",
      detail: "Osztódáskor minden utódsejt egy régi tekát kap, és hozzá egy új, kisebb hipotekát képez → a populáció átlagmérete fokozatosan csökken. Egy kritikus méret alatt ivaros úton auxospóra keletkezik, amely visszaállítja a maximális méretet.",
      analogy: "Matrjoska-baba: minden generáció kicsit kisebb, amíg egy „reset” vissza nem állítja az eredeti méretet.",
      examTrap: "A kovaföld (diatomit) kovamoszat-vázakból áll — a radiolarit viszont radioláriák kovavázaiból.",
      seeNodes: [
        { treeId: "sar", nodeId: "bacillariophyta", label: "Kovamoszatok" }
      ]
    },
    {
      id: "alveolus",
      term: "Alveolusok",
      aliases: ["alveolus", "alveolusok", "alveolusos"],
      category: "protiszta_gomba",
      short: "A plazmamembrán alatt húzódó lapos membránzsákok rendszere — az Alveolata szünapomorfiája.",
      detail: "Csillósokban és Apicomplexa-ban a sejt alakját tartják; páncélos ostorosokban bennük képződnek a cellulóz tekalemezek.",
      analogy: "Mint egy felfújható matracréteg a sátor ponyvája alatt.",
      examTrap: "Az alveolus itt nem a tüdő léghólyagocskája — azonos szó, teljesen más képlet!",
      seeNodes: [
        { treeId: "sar", nodeId: "alveolata", label: "Alveolata" }
      ]
    },
    {
      id: "magdualizmus",
      term: "Magdualizmus & konjugáció",
      aliases: ["magdualizmus", "makronukleusz", "mikronukleusz", "konjugáció"],
      category: "protiszta_gomba",
      short: "A csillósok két sejtmagtípusa: a poliploid makronukleusz (anyagcsere) és a diploid mikronukleusz (ivaros génkicserélés).",
      detail: "Konjugációkor két sejt összetapad, a mikronukleuszok meiózissal osztódnak, és haploid magokat cserélnek; a régi makronukleusz lebomlik, és az új mikronukleuszból újraképződik.",
      analogy: "A makronukleusz a sokszorosított „munkapéldány”, a mikronukleusz a széfben őrzött „mesterpéldány”.",
      examTrap: "A konjugáció nem szaporodás (nem nő az egyedszám), hanem génkicserélés — a szaporodás kettéosztódással történik.",
      seeNodes: [
        { treeId: "sar", nodeId: "ciliophora", label: "Ciliophora" }
      ]
    },
    {
      id: "dinokarion",
      term: "Dinokarion",
      aliases: ["dinokarion"],
      category: "protiszta_gomba",
      short: "A páncélos ostorosok különleges sejtmagja: a kromoszómák folyamatosan kondenzáltak, és a nukleoszóma-hisztonok nagyrészt hiányoznak.",
      detail: "A DNS-t bakteriális és vírus-eredetű fehérjék (DVNP) csomagolják. Genomjuk óriási lehet (akár 200 Gb — az emberinek ~60-szorosa).",
      analogy: "Mint egy könyvtár, ahol a könyvek soha nincsenek kinyitva, mégis olvassák őket.",
      examTrap: "A dinokarion nem prokarióta bélyeg — a páncélos ostorosok valódi eukarióták, a hisztonvesztés másodlagos.",
      seeNodes: [
        { treeId: "sar", nodeId: "dinoflagellata", label: "Dinoflagellata" }
      ]
    },
    {
      id: "nyalkagomba",
      term: "Nyálkagombák (plazmódiumos vs. sejtes)",
      aliases: ["nyálkagomba", "nyálkagombák", "plazmódium", "pszeudoplazmódium"],
      category: "protiszta_gomba",
      short: "Amőboid életszakaszú, termőtestben spórázó protiszták — nem gombák! A plazmódiumos (Myxogastria) egyetlen óriás sokmagvú sejt, a sejtes (Dictyostelia) különálló amőbák aggregátuma.",
      detail: "A „nyálkagomba” életforma legalább négyszer, egymástól függetlenül alakult ki: Myxogastria és Dictyostelia (Amoebozoa), Acrasis (Discoba), Fonticula (Holomycota); a Plasmodiophora (Rhizaria) és a Labyrinthula (Stramenopila) is ide sorolódott régen.",
      analogy: "Plazmódium: egy hatalmas buborék sok szakáccsal; pszeudoplazmódium: egy tömeg, amely ideiglenesen egy testként menetel.",
      examTrap: "A plazmódium (sokmagvú egyetlen sejt) és a pszeudoplazmódium (sok különálló sejt csoportja) nem keverendő össze!",
      seeNodes: [
        { treeId: "excavates", nodeId: "myxogastria", label: "Myxogastria" },
        { treeId: "excavates", nodeId: "dictyostelia", label: "Dictyostelia" }
      ]
    },
    {
      id: "gomba_ozmotrofia",
      term: "Gombák: ozmotrófia, hifa, micélium",
      aliases: ["ozmotróf", "ozmotrófia", "hifa", "hifák", "micélium"],
      category: "protiszta_gomba",
      short: "A gombák a tápanyagot exoenzimekkel a sejten kívül bontják, majd felszívják; fonalas sejtjeik (hifák) szövedéke a micélium.",
      detail: "Sejtfaluk kitin, tartalékuk glikogén — mindkettő „állati” vonás. A hifa lehet szeptált (Dikarya) vagy cönocitikus (volt Zygomycota).",
      analogy: "A gomba „kívül emészt”: kiöntik az emésztőnedvet az ételre, és felszívják a levest.",
      examTrap: "A gombák heterotrófok és nem növények: nincs plasztiszuk, nincs cellulózfaluk (szemben az Oomycota-val!).",
      seeNodes: [
        { treeId: "opisthokonta", nodeId: "fungi", label: "Fungi" },
        { treeId: "sar", nodeId: "oomycota", label: "Oomycota (konvergencia)" }
      ]
    },
    {
      id: "dikarion",
      term: "Dikarion (n + n)",
      aliases: ["dikarion", "dikariotikus", "Dikarya", "plazmogámia", "kariogámia"],
      category: "protiszta_gomba",
      short: "Kétmagvú állapot a tömlős- és bazídiumos gombáknál: a plazmogámia után a két haploid mag sokáig külön marad, csak később olvad össze (kariogámia).",
      detail: "A tömlősgombáknál a kampós hifavég (crozier), a bazídiumosoknál a csatos kapcsolat (clamp) biztosítja, hogy osztódáskor mindkét magtípus átkerüljön az új sejtbe.",
      analogy: "Jegyesség a házasság előtt: összeköltöznek (plazmogámia), de csak később kötik össze az életüket (kariogámia).",
      examTrap: "A dikarion (n + n) nem diploid (2n)! A diploid állapot csak a kariogámia után, rövid ideig áll fenn.",
      seeNodes: [
        { treeId: "opisthokonta", nodeId: "dikarya", label: "Dikarya" }
      ]
    },
    {
      id: "zigospora",
      term: "Zigospóra & rajzóspóra (zoospóra)",
      aliases: ["zigospóra", "zoospóra", "rajzóspóra", "rajzóspórás"],
      category: "protiszta_gomba",
      short: "A zigospóra két gametangium összeolvadásából keletkező vastag falú nyugvóspóra (volt Zygomycota); a rajzóspóra ostoros, úszó spóra (Chytridiomycota, Oomycota).",
      detail: "A kitridiumok rajzóspórája opisztokont (egy hátsó, sima ostor), az Oomycota-é heterokont — a különbség rokonsági bélyeg!",
      analogy: "A zigospóra egy páncélozott bunker, a rajzóspóra egy kis motorcsónak.",
      examTrap: "Rajzóspórája a valódi gombák közül csak a bazális ágaknak (Chytridiomycota és rokonaik) van.",
      seeNodes: [
        { treeId: "opisthokonta", nodeId: "zygo_grade", label: "Zigospóra" },
        { treeId: "opisthokonta", nodeId: "chytridiomycota", label: "Rajzóspóra" }
      ]
    }
  ]
};
