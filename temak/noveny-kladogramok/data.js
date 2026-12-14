// Adatbázis: Az Élővilág Sokfélesége I. — Növény- és Rendszerfejlődés (ElovSokf1.pdf – ElovSokf13.pdf)
// Kizárólag a 13 növénytani/kladisztikai PDF alapján, fajnevek nélkül (kládok, törzsek, osztályok, rendek, családok és kulcsgénuszok).

window.ATLAS_DATA = {
  TREES: [
    {
      id: "master_plants",
      shortTitle: "1. Nagy kép (Archaeplastida)",
      title: "Az Archaeplastida és a Növényvilág Nagy Kladogramja",
      subtitle: "A plasztisztól a kloroplasztiszon, embrión, szállítórendszeren és magon át a termésig és a valódi kétszikűekig.",
      pdfRef: "ElovSokf1–3.pdf",
      paraphylyGroups: [
        { id: "p-alg", label: "„Algák” (parafiletikus)", nodeIds: ["glaucophyta", "rhodophyta", "chlorophyta", "charophytes_grade"] },
        { id: "p-bry", label: "„Mohák” (klasszikus fán parafiletikus)", nodeIds: ["bryophytes_summary"] },
        { id: "p-pte", label: "„Harasztok” (parafiletikus)", nodeIds: ["lyco_sum", "monilo_sum"] }
      ],
      roots: {
        default: {
          id: "arch_master",
          name: "Archaeplastida",
          hun: "Elsődleges plasztiszos növényi vonal",
          group: "plant",
          timeMa: 1500,
          timeLabel: "1,45–1,6 Ga",
          era: "Mezoproterozoikum",
          tick: "1° plasztisz",
          quickTake: "Egyetlen ősi endoszimbiózisban egy eukarióta sejt bekebelezett egy cianobaktériumot, ebből lett minden valódi növény kloroplasztisza.",
          innovations: ["Elsődleges plasztisz (2 membrán, cianobaktériumból)"],
          synapomorphies: [
            "Egyszeri elsődleges endoszimbiózis révén kialakult kloroplasztisz-ős.",
            "Három nagy ág: Glaucophyta, vörösmoszatok (Rhodophyta) és a zöld növények (Viridiplantae)."
          ],
          genera: ["Cyanophora", "Bangiomorpha"],
          genusRoles: {
            Cyanophora: "élő bizonyíték: plasztisza körül még megvan a bakteriális mureinfal",
            Bangiomorpha: "1,05 Ga korú fosszilis vörösmoszat, az ivari szaporodás legősibb nyoma"
          },
          children: [
            {
              id: "glaucophyta",
              name: "Glaucophyta",
              hun: "Ősi édesvízi „kékeszöld” algák (~15 faj)",
              group: "algae",
              tick: "Mureines plasztisz!",
              quickTake: "Azért különlegesek, mert a plasztiszuk körül még megmaradt a cianobaktérium-ős murein (peptidoglikán) sejtfala.",
              innovations: ["Plasztisz körül megmaradt murein sejtfal"],
              synapomorphies: ["Fikobilinek + kl-a; citoplazmatikus keményítő; 2 ostor."],
              genera: ["Cyanophora", "Glaucocystis"],
              genusRoles: { Cyanophora: "mureinfalas cianella (plasztisz)" }
            },
            {
              id: "rhodophyta",
              name: "Rhodophyta",
              hun: "Vörösmoszatok (~6500 faj)",
              group: "algae",
              timeMa: 1200,
              timeLabel: "1,2–1,05 Ga (Bangiomorpha)",
              era: "Mezo–Neoproterozoikum",
              tick: "Nincs ostor; fikoeritrin",
              quickTake: "Nincs ostoruk és centriólumuk, vörös fikoeritrin pigmentjükkel pedig mélyebb tengerrétegekben is fotoszintetizálnak.",
              innovations: ["Ostor és centriólum hiánya", "Trifázisos életciklus", "Florideakeményítő"],
              synapomorphies: [
                "Cyanidiales → Rhodellophyceae → Bangiales → Florideophycidae.",
                "A 1,05 Ga korú Bangiomorpha az ivari elkülönülés legrégebbi fosszilis bizonyítéka."
              ],
              genera: ["Bangiomorpha", "Porphyra"],
              genusRoles: { Bangiomorpha: "legöregebb ivarosan szaporodó eukarióta fosszília (1,05 Ga)" }
            },
            {
              id: "viridiplantae_master",
              name: "Viridiplantae",
              hun: "Zöld növények",
              group: "plant",
              timeMa: 1000,
              timeLabel: "~1,0 Ga",
              era: "Neoproterozoikum",
              tick: "Kloroplasztisz (kl-a+b)",
              innovations: ["Klorofill a + b", "Kötegelt tilakoidok", "Keményítő a plasztiszban"],
              synapomorphies: ["Fikobilinek elvesztése; kettéválik Chlorophyta és Streptophyta ágakra."],
              genera: [],
              children: [
                {
                  id: "chlorophyta",
                  name: "Chlorophyta",
                  hun: "Valódi zöldalgák",
                  group: "algae",
                  tick: "Fikoplaszt + csúcsi ostor",
                  innovations: ["Fikoplaszt (mitózis)", "Fe/Mn-SOD"],
                  synapomorphies: ["Túlnyomórészt tengeri és édesvízi zöldalgák (Ulvophyceae, Chlorophyceae, Trebouxiophyceae)."],
                  genera: ["Chlamydomonas", "Volvox", "Ulva", "Cladophora"]
                },
                {
                  id: "streptophyta_master",
                  name: "Streptophyta",
                  hun: "Szárazföldi növények és édesvízi rokonaik",
                  group: "plant",
                  timeMa: 500,
                  timeLabel: "Kambrium–Ordovícium",
                  era: "Paleozoikum",
                  tick: "Fragmoplaszt + Zn-SOD",
                  innovations: ["Fragmoplaszt (sejtosztódás)", "Zn-SOD", "Sporopollenines zigospóra"],
                  synapomorphies: ["Mindegyik élő alga-rokon édesvízi ((Mesostigmatophyceae + Chlorokybophyceae) → Klebsormidiophyceae → Charophyceae → Zygnematophyceae → Coleochaetophyceae)."],
                  genera: ["Mesostigma", "Chara", "Zygnema", "Coleochaete"],
                  children: [
                    {
                      id: "charophytes_grade",
                      name: "„Charophyta” fokozat",
                      hun: "Mesostigma, Chara, Zygnematophyceae, Coleochaete",
                      group: "algae",
                      tick: "Pszeudoparenchima",
                      innovations: ["Anyanövényen maradó zigóta (Coleochaete)", "Ligninszerű anyagok (Chara)"],
                      synapomorphies: ["Parafiletikus fokozat: a Coleochaete és a Zygnematophyceae áll legközelebb az Embryophyta-hoz."],
                      genera: ["Chara", "Coleochaete", "Spirogyra", "Mesostigma"]
                    },
                    {
                      id: "embryophyta_master",
                      name: "Embryophyta",
                      hun: "Szárazföldi (embriós) növények",
                      group: "plant",
                      timeMa: 470,
                      timeLabel: "~470–450 Ma (LEMCA)",
                      era: "Ordovícium",
                      tick: "Embrió + kutikula",
                      innovations: ["Embrió az anyanövényen", "Diplohaplonta ciklus", "Sporopollenines tetrádspóra", "Mikorrhiza (Glomeromycota)"],
                      synapomorphies: ["Az ordovíciumi tetrád spórák (~450 Ma) és a sziluri ózonpajzs + mikorrhiza nyitotta meg a szárazföldet."],
                      genera: ["Physcomitrium"],
                      children: [
                        {
                          id: "bryophytes_summary",
                          name: "Mohák (Monosporangiophyta)",
                          hun: "Marchantiophyta, Bryophyta, Anthocerotophyta",
                          group: "plant",
                          timeMa: 450,
                          timeLabel: "Ordovícium–Szilur",
                          era: "Ordovícium",
                          tick: "Gametofiton-dominancia",
                          innovations: ["Egyetlen elágazás nélküli sporofiton", "Sztómák (lombos- és becősmoháknál)"],
                          synapomorphies: ["Részletesen a 3. kladogramon (parafiletikus grade vs. Li 2020 monofiletikus Setaphyta)."],
                          genera: ["Marchantia", "Sphagnum", "Polytrichum", "Anthoceros"]
                        },
                        {
                          id: "tracheophyta_master",
                          name: "Tracheophyta",
                          hun: "Hajtásos (edényes) növények",
                          group: "plant",
                          timeMa: 415,
                          timeLabel: "Szilur–Alsó devon (432–415 Ma)",
                          era: "Szilur–Devon",
                          tick: "Szállítószövet-rendszer",
                          innovations: ["Elágazó sporofiton", "Sejtfalvastagodásos xylem/floem", "Sporofiton-dominancia"],
                          synapomorphies: ["Két ősi ág: mikrofillumos Lycopodiophyta és makrofillumos Euphyllophyta."],
                          genera: ["Cooksonia", "Aglaophyton", "Rhynia"],
                          children: [
                            {
                              id: "lyco_sum",
                              name: "Lycopodiophyta",
                              hun: "Korpafűfélék (~1338 faj)",
                              group: "plant",
                              timeMa: 405,
                              timeLabel: "Alsó devon – Karbon",
                              era: "Devon–Karbon",
                              tick: "Mikrofillum",
                              innovations: ["Mikrofillum (enációból, levélrés nélkül)", "Vese alakú adaxiális sporangium"],
                              synapomorphies: ["Lycopodiales (izospóra), Selaginellales és Isoetales (heterospóra, ligula), †Lepidodendrales."],
                              genera: ["Lycopodium", "Selaginella", "Isoetes", "Lepidodendron"]
                            },
                            {
                              id: "euphyllo_master",
                              name: "Euphyllophyta",
                              hun: "Valódi levelűek",
                              group: "plant",
                              timeMa: 400,
                              timeLabel: "Devon (~400 Ma)",
                              era: "Devon",
                              tick: "Makrofillum",
                              innovations: ["Makrofillum (planáció + térkitöltés)", "Sugaras sporangium", "Sokostoros spermium"],
                              synapomorphies: ["Kettéválik a harasztok (Monilophyta) és a magvas növények (Spermatophyta) ágára."],
                              genera: ["Psilophyton"],
                              children: [
                                {
                                  id: "monilo_sum",
                                  name: "Monilophyta (Harasztok s.s.)",
                                  hun: "Zsurlók & Páfrányok",
                                  group: "plant",
                                  timeMa: 385,
                                  timeLabel: "Devon – Kréta radiáció",
                                  era: "Devon–Mezozoikum",
                                  tick: "Szifono- / diktiosztéle",
                                  innovations: ["Eusporangium → Leptosporangium", "Örvös szár (Equisetum)"],
                                  synapomorphies: ["Equisetophyta + (Psilotaceae + Ophioglossales) valamint Marattiales + Leptosporangiatae."],
                                  genera: ["Equisetum", "Psilotum", "Ophioglossum", "Marattia", "Polypodium"]
                                },
                                {
                                  id: "spermatophyta_master",
                                  name: "Spermatophyta",
                                  hun: "Magvas növények",
                                  group: "gymno",
                                  timeMa: 370,
                                  timeLabel: "~370 Ma (Felső devon)",
                                  era: "Devon",
                                  tick: "Mag & kambium",
                                  innovations: ["Bifaciális kambium (Lignophyta)", "Integumentumos magkezdemény → Mag"],
                                  synapomorphies: ["A másodlagos vastagodás (Progymnospermae) megelőzte a mag kialakulását!"],
                                  genera: ["Archaeopteris", "Elkinsia"],
                                  children: [
                                    {
                                      id: "gymno_sum",
                                      name: "Acrogymnospermae (Nyitvatermők)",
                                      hun: "Cikászok, Ginkgo, Fenyők & Gnetophyta",
                                      group: "gymno",
                                      timeMa: 315,
                                      timeLabel: "Karbon (~315 Ma)",
                                      era: "Karbon",
                                      tick: "Szabad magkezdemény",
                                      innovations: ["Zoidogámia → Szifonogámia", "Tobozvirágzat"],
                                      synapomorphies: ["A Gnetophyta molekulárisan a Pinaceae testvére („gnepine” klád)!"],
                                      genera: ["Cycas", "Ginkgo", "Pinus", "Cupressus", "Welwitschia"]
                                    },
                                    {
                                      id: "angio_sum",
                                      name: "Angiospermae (Zárvatermők)",
                                      hun: "~310–400 ezer faj",
                                      group: "angio",
                                      timeMa: 140,
                                      timeLabel: "~140 Ma (korona)",
                                      era: "Kréta",
                                      tick: "Termés, virág & 3n",
                                      innovations: ["Zárt magház (termés)", "Kettős megtermékenyítés (3n)", "Virág, trachea, rostacső"],
                                      synapomorphies: ["„ANITA” (Amborella, Nymphaeales, Austrobaileyales) → Magnoliidae → Monocots + Eudicots."],
                                      genera: ["Amborella", "Nymphaea", "Magnolia", "Lilium", "Quercus"]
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
                }
              ]
            }
          ]
        }
      }
    },

    {
      id: "green_land",
      shortTitle: "2. Zöldalgák & Szárazföld",
      title: "Viridiplantae: Chlorophyta vs. Streptophyta és a Szárazföldre lépés",
      subtitle: "Sejtosztódási újítások (fikoplaszt vs. fragmoplaszt), az édesvízi elődök (Leliaert et al. 2012) és az életfázis-váltakozás eredete.",
      pdfRef: "ElovSokf3.pdf",
      paraphylyGroups: [
        { id: "p-prasi", label: "„Prasinophytes” (parafiletikus)", nodeIds: ["prasinophytes"] },
        { id: "p-charo2", label: "„Charophyta” (parafiletikus az Embryophyta nélkül)", nodeIds: ["meso_chlo", "charophyceae", "zygnema", "coleochaete"] }
      ],
      roots: {
        default: {
          id: "agf_root",
          name: "Ősi zöld ostorosok (AGF → Viridiplantae)",
          hun: "Chlorophyta + Streptophyta szétválása",
          group: "plant",
          timeMa: 1000,
          timeLabel: "~1,0 Ga",
          era: "Neoproterozoikum",
          tick: "Kl-a+b & cellulóz fal",
          innovations: ["Klorofill a+b", "Keményítő a kloroplasztiszban", "Cellulóz sejtfal"],
          synapomorphies: [
            "Leliaert et al. (2012) kladogram: az ős zöld ostorosoktól (AGF) két nagy klád válik el — Chlorophyta (fikoplaszt) és Streptophyta (fragmoplaszt)."
          ],
          genera: [],
          children: [
            {
              id: "chlorophyta_det",
              name: "Chlorophyta (Fikoplaszt klád)",
              hun: "Valódi zöldmoszatok",
              group: "algae",
              infoTermId: "chlorophyta_det",
              tick: "Fikoplaszt + Fe/Mn-SOD",
              quickTake: "Osztódáskor az új sejtfalra párhuzamosan (az orsófonalak eltűnése után) fikoplasztot képeznek, ostoraik pedig a sejt csúcsán ülnek.",
              innovations: ["Fikoplaszt (új falra párhuzamos MT)", "Csúcsi ostor (≥4 vékony köteg)", "Fe- vagy Mn-SOD"],
              synapomorphies: ["Haplonta, izomorf haplodiplonta (Ulva árapály) vagy ritkán diplonta (Acetabularia, Codium) életciklus."],
              genera: ["Chlamydomonas", "Volvox", "Ulva", "Acetabularia"],
              genusRoles: {
                Chlamydomonas: "ostoros egysejtű modellalga",
                Volvox: "gömb alakú cönóbium munkamegosztással",
                Ulva: "izomorf diplohaplonta tengeri saláta (árapályhoz kötött)",
                Acetabularia: "ritka diplonta életciklusú zöldalga"
              },
              children: [
                {
                  id: "prasinophytes",
                  name: "Bazális „Prasinophytes” (parafiletikus)",
                  hun: "7 korai vonal: Palmophyllales, Prasinococcales, Pyramimonadales, Mamiellophyceae stb.",
                  group: "algae",
                  tick: "Ősi pikkelyes ostorosok",
                  innovations: ["Pikkelyes ostor és sejtfelszín"],
                  synapomorphies: ["7 egymás után leágazó korai vonal (Palmophyllales, Prasinococcales, Nephroselmidophyceae, Pycnococcaceae, Pyramimonadales, Mamiellophyceae, Picocystis)."],
                  genera: ["Pyramimonas", "Micromonas"]
                },
                {
                  id: "core_chloro",
                  name: "Core Chlorophytes (+ Chlorodendrophyceae)",
                  hun: "Chlorodendrophyceae → (Trebouxiophyceae, (Chlorophyceae, Ulvophyceae))",
                  group: "algae",
                  tick: "Többsejtűség & cönóbium",
                  innovations: ["Pszeudoparenchimás/fonalas/lemezes test", "Zuzmó-fotobionta (Trebouxia)"],
                  synapomorphies: [
                    "Chlorophyceae: Volvocales (Chlamydomonas, Volvox), Scenedesmus, Fritschiella (fikoplasztos modellalga, cáfolja a szárazföldi rokonságot).",
                    "Ulvophyceae: Ulva (izomorf haplodiplonta), Cladophora, Acetabularia (diplonta), Codium."
                  ],
                  genera: ["Trebouxia", "Chlorella", "Chlamydomonas", "Volvox", "Fritschiella", "Ulva", "Acetabularia", "Codium"]
                }
              ]
            },
            {
              id: "streptophyta_det",
              name: "Streptophyta (Fragmoplaszt klád)",
              hun: "Édesvízi zöldalgák → Embriós növények",
              group: "plant",
              infoTermId: "streptophyta_det",
              timeMa: 500,
              timeLabel: "Kambrium–Ordovícium",
              era: "Paleozoikum",
              tick: "Fragmoplaszt + Zn-SOD",
              quickTake: "Kizárólag édesvízi algákból és a belőlük eredő szárazföldi növényekből álló klád, közös vonásuk a fragmoplasztos sejtosztódás.",
              innovations: ["Fragmoplaszt (orsóra párhuzamos MT)", "Oldalsó ostor", "Zn-SOD", "Sporopollenin"],
              synapomorphies: [
                "Minden ide tartozó alga édesvízi — a szárazföldre lépés édesvízből történt!",
                "Az Arabidopsis génjeinek 66%-a megtalálható a Physcomitrella (Physcomitrium) mohában (ElovSokf3 23. dia)."
              ],
              genera: [],
              children: [
                {
                  id: "meso_chlo",
                  name: "(Mesostigmatophyceae + Chlorokybophyceae) → Klebsormidiophyceae",
                  hun: "Korai egysejtű testvérklád és fonalas Streptophyta",
                  group: "algae",
                  tick: "Édesvízi alapi ágak",
                  innovations: ["Oldalsó ostor megjelenése", "Egyszerű fonalak (Klebsormidium)"],
                  synapomorphies: ["Leliaert et al. (2012) kladogramján (ElovSokf3 19. dia) a Mesostigmatophyceae + Chlorokybophyceae közös testvérkládként válik le a Streptophyta tövén, majd a Klebsormidiophyceae következik."],
                  genera: ["Mesostigma", "Chlorokybus", "Klebsormidium"]
                },
                {
                  id: "charophyceae",
                  name: "Charophyceae (Csillárkamoszatok)",
                  hun: "Charales",
                  group: "algae",
                  tick: "Ligninszerű anyagok",
                  innovations: ["Pszeudoparenchima", "Ligninszerű falanyagok", "Anyanövényen maradó zigóta"],
                  synapomorphies: ["Örvös felépítés, bonyolult oogónium és anterídium; haplonta ciklus."],
                  genera: ["Chara", "Nitella"]
                },
                {
                  id: "zygnema",
                  name: "Zygnematophyceae (Járommoszatok)",
                  hun: "Zygnematales & Desmidiaceae",
                  group: "algae",
                  tick: "Konjugáció (ostorvesztés)",
                  innovations: ["Ostor teljes elvesztése (járomképzés)", "Kitartó zigospóra"],
                  synapomorphies: ["Modern filogenomikában az Embryophyta egyik legközelebbi testvérága!"],
                  genera: ["Spirogyra", "Zygnema", "Mougeotia", "Cosmarium", "Closterium", "Micrasterias"]
                },
                {
                  id: "coleochaete",
                  name: "Coleochaetophyceae (Testvércsoport!)",
                  hun: "Coleochaetales",
                  group: "algae",
                  tick: "Kéregszerű burok a zigótán",
                  quickTake: "Az anyanövényen maradó zigótáját védőkéreggel veszi körül — ezzel már a szárazföldi embrió előfutára.",
                  innovations: ["Háromosztatú vezérsejt", "Kéregszerű fonaltömeg védi az oogóniumban maradó zigótát"],
                  synapomorphies: ["Leliaert et al. (2012) kladogramján az Embryophyta közvetlen testvére."],
                  genera: ["Coleochaete"],
                  genusRoles: { Coleochaete: "zigótavédő fonaltömeg, édesvízi testvércsoport" }
                },
                {
                  id: "embryo_in_green",
                  name: "Embryophyta (Szárazföldi növények)",
                  hun: "Diplohaplonta életciklus & mikorrhiza",
                  group: "plant",
                  timeMa: 450,
                  timeLabel: "~470–450 Ma (mikorrhiza 410–450 Ma)",
                  era: "Ordovícium–Szilur",
                  tick: "Embrió + 2n sporofiton",
                  quickTake: "A zigóta az anyanövényen fejlődik többsejtű diploid embrióvá, miközben a mikorrhiza-gombák segítik a víz- és foszforfelvételt.",
                  innovations: ["Embrió", "Kutikula & lignin/szuberin", "Tetrád spóra (~450 Ma)", "Arbuszkuláris mikorrhiza (Glomeromycota)"],
                  synapomorphies: [
                    "Interpolációs elmélet (Bower: a sporofiton új betoldás a zigóta meióziskésleltetéséből) vs. Transzformációs elmélet (Zimmermann: izomorf ős átalakulása)."
                  ],
                  genera: ["Aglaophyton", "Physcomitrium"],
                  genusRoles: {
                    Aglaophyton: "korai arbuszkuláris mikorrhiza fosszilis bizonyítéka",
                    Physcomitrium: "genomikai modellmoha (66% közös gén az Arabidopsis-szal)"
                  }
                }
              ]
            }
          ]
        }
      }
    },

    {
      id: "bryophytes",
      shortTitle: "3. Mohák (Monosporangiophyta)",
      title: "A Mohák: Becős-, Máj- és Lombosmohák",
      subtitle: "Az elágazás nélküli sporofitonú növények (Monosporangiophyta) és a parafiletikus vs. monofiletikus (Li et al. 2020) vita.",
      pdfRef: "ElovSokf4.pdf",
      variants: [
        { id: "li2020", label: "Li et al. 2020 (monofiletikus mohák / Setaphyta)" },
        { id: "qiu2006", label: "Qiu et al. 2006 (parafiletikus, 6 gén)" },
        { id: "morpho1997", label: "Morfológiai 1997 (parafiletikus)" }
      ],
      paraphylyGroups: [
        { id: "p-bry-qiu", variantId: "qiu2006", label: "Qiu (2006) fáján „Mohák” parafiletikus", nodeIds: ["marchantio_b", "bryo_b", "antho_b"] },
        { id: "p-bry-morpho", variantId: "morpho1997", label: "Morfológiai (1997) fán „Mohák” parafiletikus", nodeIds: ["marchantio_b", "antho_b", "bryo_b"] }
      ],
      roots: {
        li2020: {
          id: "embryo_li",
          name: "Embryophyta (Li et al. 2020 — 742 gén)",
          hun: "Outgroup: Klebsormidium → Chara → Mesotaenium",
          group: "plant",
          timeMa: 470,
          timeLabel: "~470 Ma",
          era: "Ordovícium",
          tick: "Embrió",
          quickTake: "A 742 gént vizsgáló modern elemzés szerint a mohák egyetlen monofiletikus testvérkládot alkotnak az edényes növényekkel szemben.",
          innovations: ["Embrió", "Archegónium & anterídium"],
          synapomorphies: ["A modern 742 génes elemzés szerint a mohák és az edényesek két testvérkládot alkotnak."],
          genera: ["Klebsormidium", "Chara", "Mesotaenium"],
          children: [
            {
              id: "mono_bryo",
              name: "Monosporangiophyta (Monofiletikus Mohák)",
              hun: "Gametofiton-domináns, nem elágazó sporofiton",
              group: "plant",
              subGroup: "bryo",
              infoTermId: "mono_bryo",
              timeMa: 450,
              timeLabel: "Ordovícium–Szilur",
              era: "Ordovícium",
              tick: "1 sporangium / sporofiton",
              quickTake: "A sporofitonjuk soha nem ágazik el, és mindig egyetlen spóratokot hordoz a zöld, tápláló gametofitonon.",
              innovations: ["Poikilohidrikus vízháztartás", "Cauloid – phylloid – rhizoid"],
              synapomorphies: [
                "A sporofiton soha nem ágazik el és egyetlen sporangiumot visel a tápláló gametofitonon.",
                "Két ágra válik: Anthocerotophyta + Setaphyta (Marchantiophyta + Bryophyta)."
              ],
              genera: [],
              children: [
                {
                  id: "antho_b",
                  name: "Anthocerotophyta (Becősmohák, ~220 faj)",
                  hun: "Pyrenoidás plasztisz & Nostoc szimbiózis",
                  group: "plant",
                  subGroup: "antho",
                  tick: "Pyrenoid + Nostoc + sztóma",
                  quickTake: "Telepükben Nostoc cianobaktériumok kötnek nitrogént, csöves tilakoidú pyrenoidás plasztiszuk van, bazális merisztémával növő becős tokjukon pedig sztómák vannak.",
                  innovations: ["Nagy plasztisz pyrenoidával & csöves tilakoidokkal", "Nostoc cianobaktérium-kolóniák", "Bazális merisztémával növekvő becős sporofiton"],
                  synapomorphies: ["Sztómák a zöld sporofitonon, columella, két kopáccsal felülről nyíló tok és soksejtes pszeudoelaterák."],
                  genera: ["Anthoceros", "Phaeoceros", "Notothylas", "Dendroceros", "Megaceros"],
                  genusRoles: { Anthoceros: "Nostoc-üreges telep, becős sporofiton" }
                },
                {
                  id: "setaphyta_b",
                  name: "Setaphyta (Nyeles sporofitonú mohák)",
                  hun: "Marchantiophyta + Bryophyta",
                  group: "plant",
                  subGroup: "marchantio",
                  tick: "Seta (nyeles sporofiton)",
                  quickTake: "A májmohák és lombosmohák közös kládja, amelyek spóratokját nyél (seta) emeli a magasba.",
                  innovations: ["Nyél (seta) emeli ki a spóratokot"],
                  synapomorphies: ["A máj- és lombosmohák közös kládja a genomikai elemzésekben."],
                  genera: [],
                  children: [
                    {
                      id: "marchantio_b",
                      name: "Marchantiophyta (Májmohák, ~7500 faj)",
                      hun: "Olajtestek, elaterák, nincs columella",
                      group: "plant",
                      subGroup: "marchantio",
                      tick: "Olajtestek + elatera",
                      quickTake: "Sejtjeikben egyedi olajtestek és lencse alakú plasztiszok vannak, sporofitonjukból hiányzik a sztóma és a columella, spóráikat spirális elaterák szórják.",
                      innovations: ["Olajtestek a sejtekben", "Spirális sejtfalú elaterák", "Ivari kromoszóma (Sphaerocarpos, Allen 1917)"],
                      synapomorphies: [
                        "Haplomitriopsida (Haplomitrium), Marchantiopsida (telepes, légpórusos: Marchantia, Blasiales), Jungermanniopsida (~7055 faj: Metzgeriidae + mikotróf Aneura, valamint Jungermanniidae ~6400 faj, 3 sor leveles).",
                        "Egysejtű vagy hiányzó rizoid; nincs columella; nyél csak éréskor nyúlik meg, 4 kopáccsal nyíló tok."
                      ],
                      genera: ["Haplomitrium", "Treubia", "Marchantia", "Sphaerocarpos", "Metzgeria", "Aneura"],
                      genusRoles: {
                        Marchantia: "telepes májmoha rügykosárral és légpórusokkal",
                        Sphaerocarpos: "növények közt az első igazolt ivari kromoszóma (Allen 1917)",
                        Aneura: "klorofill nélküli mikotróf májmoha"
                      }
                    },
                    {
                      id: "bryo_b",
                      name: "Bryophyta (Lombosmohák, ~11 700 faj)",
                      hun: "Szár-leveles test, perisztómium & hialocyták",
                      group: "plant",
                      subGroup: "bryo",
                      tick: "Perisztómium + többsejtű rizoid",
                      quickTake: "Többsejtes rizoidjuk, szár-leveles (1 sejtrétegű phylloid, cauloid) felépítésük és perisztómiumfogakkal nyíló, calyptrával védett spóratokjuk van.",
                      innovations: ["Többsejtes rizoidok", "Leptóma & hidróma (Polytrichum)", "Hialocyta + pseudopodium (Sphagnum)", "Nematodont / arthrodont perisztómium"],
                      synapomorphies: [
                        "Osztályok: Takakiopsida (Takakia, n=4), Sphagnopsida & Andreaeopsida (gametofiton eredetű pseudopodium; Andreaea 4 hosszanti hasítékkal nyílik), Oedipodiopsida, Polytrichopsida (nematodont), Tetraphidopsida, Bryopsida (arthrodont: Dicranidae 1 kör, Bryidae & Funariidae 2 kör; acrocarp vs. pleurocarp)."
                      ],
                      genera: ["Takakia", "Sphagnum", "Andreaea", "Oedipodium", "Polytrichum", "Dawsonia", "Funaria", "Physcomitrium", "Bryum", "Hypnum", "Tortula"],
                      genusRoles: {
                        Takakia: "ősi reliktum lombosmoha (n=4)",
                        Sphagnum: "tőzegmoha: hialocyta víztároló sejtek és pseudopodium",
                        Andreaea: "sziklamoha: pseudopodium, 4 hosszanti hasítékkal nyíló tok",
                        Polytrichum: "szállítósejtek (hidróma & leptóma), nematodont perisztómium",
                        Physcomitrium: "genomikai és fejlődésbiológiai modellmoha"
                      }
                    }
                  ]
                }
              ]
            },
            {
              id: "tracheo_in_bryo",
              name: "Tracheophyta (Edényes növények)",
              hun: "Testvércsoport → 4. kladogram",
              group: "plant",
              subGroup: "tracheo",
              timeMa: 415,
              timeLabel: "Szilur–Devon",
              era: "Szilur–Devon",
              tick: "Elágazó sporofiton & xylem",
              innovations: ["Elágazó sporofiton", "Valódi xylem & phloem"],
              synapomorphies: ["Selaginella, páfrányok és magvas növények."],
              genera: ["Selaginella", "Azolla", "Arabidopsis"]
            }
          ]
        },
        qiu2006: {
          id: "embryo_qiu",
          name: "Embryophyta (Qiu et al. 2006 — 6 gén)",
          hun: "Parafiletikus lépcsők: Májmohák → Lombosmohák → Becősmohák → Edényesek",
          group: "plant",
          timeMa: 470,
          timeLabel: "~470 Ma",
          era: "Ordovícium",
          tick: "Embrió",
          quickTake: "A 6 gént vizsgáló Qiu et al. (2006) fán a becősmohák állnak legközelebb az edényes növényekhez.",
          innovations: ["Embrió", "Kutikula"],
          synapomorphies: ["Lépcsőzetes parafiletikus leválás az edényesek felé."],
          genera: [],
          children: [
            {
              id: "marchantio_b",
              name: "1. Marchantiophyta (Májmohák)",
              hun: "Legbazálisabb ág (sztóma nélkül)",
              group: "plant",
              subGroup: "marchantio",
              tick: "Olajtestek + elatera",
              innovations: ["Olajtestek", "Elaterák"],
              synapomorphies: ["Nincs gázcserenyílás a sporofitonon."],
              genera: ["Marchantia", "Sphaerocarpos"]
            },
            {
              id: "stoma_qiu",
              name: "Sztómás növények csomópontja",
              hun: "Gázcserenyílások a sporofitonon",
              group: "plant",
              subGroup: "bryo",
              tick: "Sztómák a sporofitonon",
              innovations: ["Valódi sztómák (zárósejtekkel)"],
              synapomorphies: ["Innen ágaznak le a lombosmohák, majd a becősmohák és az edényesek."],
              genera: [],
              children: [
                {
                  id: "bryo_b",
                  name: "2. Bryophyta (Lombosmohák)",
                  hun: "Leveles gametofiton + perisztómium",
                  group: "plant",
                  subGroup: "bryo",
                  tick: "Perisztómium + többsejtű rizoid",
                  innovations: ["Perisztómium fogak", "Leptóma & hidróma"],
                  synapomorphies: ["Többsejtes rizoid, columella."],
                  genera: ["Sphagnum", "Polytrichum", "Funaria"]
                },
                {
                  id: "antho_tracheo_qiu",
                  name: "Becősmohák + Edényesek csomópontja",
                  hun: "Qiu (2006) testvérkládja",
                  group: "plant",
                  subGroup: "antho",
                  tick: "Tartós sporofiton",
                  innovations: ["Folytonos fotoszintetizáló sporofiton"],
                  synapomorphies: ["A becősmohák közvetlen testvére az edényes növényeknek."],
                  genera: [],
                  children: [
                    {
                      id: "antho_b",
                      name: "3. Anthocerotophyta (Becősmohák)",
                      hun: "Pyrenoidás plasztisz & Nostoc",
                      group: "plant",
                      subGroup: "antho",
                      tick: "Pyrenoid + bazális merisztéma",
                      innovations: ["Pyrenoidás plasztisz", "Nostoc szimbiózis"],
                      synapomorphies: ["Bazális merisztémával növekvő zöld becős sporofiton."],
                      genera: ["Anthoceros", "Phaeoceros"]
                    },
                    {
                      id: "tracheo_in_bryo",
                      name: "4. Tracheophyta (Edényesek)",
                      hun: "Elágazó sporofiton & falvastagodás",
                      group: "plant",
                      subGroup: "tracheo",
                      tick: "Elágazó sporofiton",
                      innovations: ["Elágazó sporofiton", "Valódi sejtfalvastagodás"],
                      synapomorphies: ["Sporofiton-dominancia."],
                      genera: ["Cooksonia", "Rhynia", "Lycopodium"]
                    }
                  ]
                }
              ]
            }
          ]
        },
        morpho1997: {
          id: "embryo_morpho1997",
          name: "Embryophyta (Morfológiai 1997 — ElovSokf4 5. dia)",
          hun: "Májmohák → [1. Sztómák] → Becősmohák → [2. Xylem/phloem] → (Lombosmohák + Polysporangiophyta)",
          group: "plant",
          timeMa: 470,
          timeLabel: "~470 Ma",
          era: "Ordovícium",
          tick: "Embrió",
          quickTake: "Az 1997-es morfológiai kladogramon a lombosmohák (leveles gametofitonnal) állnak közös csomóponton az edényesekkel.",
          innovations: ["Embrió", "Kutikula"],
          synapomorphies: ["A 2. csomóponton (xylem, phloem, merisztéma) válik el a Lombosmoha ág és a Polysporangiophyta."],
          genera: [],
          children: [
            {
              id: "marchantio_b",
              name: "1. Marchantiophyta (Májmohák)",
              hun: "Sztóma nélküli ősi ág",
              group: "plant",
              subGroup: "marchantio",
              tick: "Olajtestek + elatera",
              innovations: ["Olajtestek", "Elaterák"],
              synapomorphies: ["Nincs gázcserenyílás a sporofitonon."],
              genera: ["Marchantia", "Sphaerocarpos", "Jungermannia"]
            },
            {
              id: "stoma_m97",
              name: "1. Sztómás növények csomópontja",
              hun: "Sztómák a sporofitonon",
              group: "plant",
              subGroup: "antho",
              tick: "Sztómák a sporofitonon",
              innovations: ["Gázcserenyílások megjelenése a sporofitonon"],
              synapomorphies: ["Előbb a becősmohák ágaznak le, majd a szállítószövetes csomópont következik."],
              genera: [],
              children: [
                {
                  id: "antho_b",
                  name: "2. Anthocerotophyta (Becősmohák)",
                  hun: "Telepes gametofiton, sztómás becő",
                  group: "plant",
                  subGroup: "antho",
                  tick: "Pyrenoid + Nostoc",
                  innovations: ["Pyrenoidás plasztisz", "Nostoc szimbiózis"],
                  synapomorphies: ["Még nincs szállítósejtes merisztéma-differenciálódás."],
                  genera: ["Anthoceros", "Phaeoceros", "Notothylas"]
                },
                {
                  id: "xylem_phloem_m97",
                  name: "2. Xylem, phloem, merisztéma csomópont",
                  hun: "Szállítósejtek megjelenése",
                  group: "plant",
                  subGroup: "bryo",
                  tick: "Xylem/phloem-kezdemény",
                  innovations: ["Szállítószöveti elemek & apikális merisztéma"],
                  synapomorphies: ["Testvérágak: Lombosmohák (3. Leveles gametofiton) és Polysporangiophyta (4. Elágazó sporofiton)."],
                  genera: [],
                  children: [
                    {
                      id: "bryo_b",
                      name: "3. Bryophyta (Lombosmohák)",
                      hun: "3. Leveles gametofiton (hidróma/leptóma)",
                      group: "plant",
                      subGroup: "bryo",
                      tick: "Leveles gametofiton",
                      innovations: ["Leveles gametofiton", "Perisztómium"],
                      synapomorphies: ["Sphagnales, Andreaeales, Polytrichales, Bryales."],
                      genera: ["Sphagnum", "Andreaea", "Polytrichum", "Funaria"]
                    },
                    {
                      id: "tracheo_in_bryo",
                      name: "4. Polysporangiophyta",
                      hun: "4. Elágazó sporofiton, sejtfalvastagodások",
                      group: "plant",
                      subGroup: "tracheo",
                      tick: "Elágazó sporofiton",
                      innovations: ["Elágazó sporofiton", "Sejtfalvastagodások"],
                      synapomorphies: ["Edényes növények felé vezető fővonal."],
                      genera: ["Cooksonia", "Rhynia", "Lycopodium"]
                    }
                  ]
                }
              ]
            }
          ]
        }
      }
    },

    {
      id: "pteridophytes",
      shortTitle: "4. Harasztok (Korpafüvek & Páfrányok)",
      title: "Polysporangiophyta, Lycopodiophyta és Monilophyta",
      subtitle: "A korai edényesektől (Cooksonia, Rhynia) a mikrofillumos korpafűféléken át a makrofillumos zsurlókig és páfrányokig.",
      pdfRef: "ElovSokf5.pdf, ElovSokf6.pdf, ElovSokf7.pdf",
      paraphylyGroups: [
        { id: "p-pteri", label: "„Harasztok” (parafiletikus a Spermatophyta nélkül)", nodeIds: ["lycopodiophyta", "monilophyta"] }
      ],
      roots: {
        default: {
          id: "polysporangiophyta",
          name: "Polysporangiophyta / Protracheophyta",
          hun: "Elágazó sporofiton (~445–410 Ma)",
          group: "plant",
          timeMa: 432,
          timeLabel: "445–410 Ma (Ordovícium–Alsó devon)",
          era: "Szilur–Devon",
          tick: "Elágazó sporofiton",
          quickTake: "Először itt ágazik el a diploid sporofiton, ami lehetővé teszi, hogy egyetlen növény több sporangiumot hozzon létre.",
          innovations: ["Villás elágazó sporofiton", "Sztómák (445 Ma)", "Kezdetleges centrális nyaláb"],
          synapomorphies: [
            "Cooksonia (432 Ma, sugaras sporangium), Aglaophyton (= korábban a Rhynia nemzetségbe sorolt taxon: centrális nyaláb vastagodás nélkül; gametofitonja a Lyonophyton anizospóriával!), Horneophyton (columella és kezdetleges spirális falvastagodás a szárban!)."
          ],
          genera: ["Cooksonia", "Aglaophyton", "Horneophyton", "Lyonophyton"],
          genusRoles: {
            Cooksonia: "legrégebbi villás elágazó szárazföldi hajtás (432 Ma)",
            Aglaophyton: "korábban a Rhynia nemzetségbe sorolt fosszília — centrális nyaláb valódi vastagodás nélkül; gametofiton: Lyonophyton (anizospória)",
            Horneophyton: "sporangiumában mohaszerű columella + kezdetleges spirális falvastagodás",
            Lyonophyton: "az Aglaophyton kétlaki, anizospóriás gametofitonja"
          },
          children: [
            {
              id: "tracheophyta",
              name: "Tracheophyta (Valódi edényesek)",
              hun: "Sejtfalvastagodásos szállítónyalábok",
              group: "plant",
              timeMa: 415,
              timeLabel: "Alsó devon (~415 Ma)",
              era: "Devon",
              tick: "S & G falvastagodás",
              quickTake: "Valódi sejtfalvastagodásos vízszállító sejtek jelennek meg (S- és G-típus, majd tömör), és a diploid sporofiton végleg átveszi a főszerepet.",
              innovations: ["S-típus (Rhynia/Sennicaulis) → G-típus (Gosslingia) → tömör másodlagos falvastagodás", "Telóma túlnövés (monopódium)", "Vese alakú transzverzális sporangium (Aberlemnia, Renalia)"],
              synapomorphies: [
                "S-típus: vékony belső réteg + külső szivacsos réteg; G-típus: gyűrűs belső réteg gödrökkel. Két fő klád: Lycopodiophyta (mikrofillum) és Euphyllophyta (makrofillum)."
              ],
              genera: ["Rhynia", "Sennicaulis", "Gosslingia", "Renalia", "Aberlemnia", "Crenaticaulis"],
              children: [
                {
                  id: "lycopodiophyta",
                  name: "Lycopodiophyta (Korpafűfélék, ~1338 faj)",
                  hun: "Mikrofillum & vese alakú adaxiális sporangium",
                  group: "plant",
                  subGroup: "lyco",
                  infoTermId: "lycopodiophyta",
                  timeMa: 405,
                  timeLabel: "Alsó devon – Karbon",
                  era: "Devon–Karbon",
                  tick: "Mikrofillum (enáció)",
                  quickTake: "Levelük (mikrofillum) egyetlen erű, levélrés nélküli szárkinövésből alakult ki, sporangiumuk pedig vese alakú és oldalsó állású.",
                  innovations: ["Mikrofillum (enációkból, nincs levélrés)", "Adaxiális vese alakú sporangium", "Aktinosztéle (Asteroxylon)"],
                  synapomorphies: [
                    "Tővonal: †Zosterophyllum, †Sawdonia, †Asteroxylon.",
                    "A kládban kétszer konvergensen kialakult a magszerű képlet (†Miadesmia, †Lepidocarpon)!"
                  ],
                  genera: ["Zosterophyllum", "Sawdonia", "Asteroxylon"],
                  genusRoles: {
                    Zosterophyllum: "korai vese alakú, oldalállású sporangium",
                    Asteroxylon: "csillag alakú aktinosztéle és enáció-levelek"
                  },
                  children: [
                    {
                      id: "lycopodiales",
                      name: "Lycopodiales (Korpafüvek, ~388 faj)",
                      hun: "Izospóriás, nincs ligula",
                      group: "plant",
                      subGroup: "lyco",
                      tick: "Izospória, mikotróf előtelep",
                      innovations: ["Sztrobilusz sporofillumokkal", "Lassú föld alatti mikotróf gametofiton", "2-ostoros hímivarsejt"],
                      synapomorphies: ["Ősi izospóriás vonal a Lycopodiophyta-n belül."],
                      genera: ["Lycopodium", "Huperzia"]
                    },
                    {
                      id: "isoetophytina",
                      name: "Isoetophytina (†Leclercqia + Heterospóriások)",
                      hun: "Ligula & heterospória",
                      group: "plant",
                      subGroup: "lyco",
                      timeMa: 330,
                      timeLabel: "Devon–Karbon",
                      era: "Devon–Karbon",
                      tick: "Ligula + heterospória",
                      innovations: ["Ligula (nyelvecske) a levél tövén", "Heterospória & endospória"],
                      synapomorphies: ["†Leclercqia után: Selaginellales + Isoetopsida (Isoetales + †Lepidodendrales)."],
                      genera: ["Leclercqia"],
                      children: [
                        {
                          id: "selaginellales",
                          name: "Selaginellales (Csipkeharasztok, ~700 faj)",
                          hun: "Heterospória (4 megaspóra) + endospória",
                          group: "plant",
                          subGroup: "lyco",
                          tick: "Endospória",
                          quickTake: "Kétféle spórával (mikro- és megaspóra) szaporodnak, amelyek belsejében fejlődik ki a redukált előtelep.",
                          innovations: ["Redukált endospóriás gametofiton", "Konvergens mag-analóg †Miadesmia"],
                          synapomorphies: ["„Mohaszerű” hajtás, csúcsi sporofillumfüzér, 2-ostoros spermium."],
                          genera: ["Selaginella", "Miadesmia"],
                          genusRoles: {
                            Selaginella: "élő heterospóriás csipkeharaszt ligulával",
                            Miadesmia: "konvergens magszerű képlet fosszilis korpafűben"
                          }
                        },
                        {
                          id: "isoetales_lepi",
                          name: "Isoetales (~250 faj) + †Lepidodendrales",
                          hun: "Durdafüvek & karbon kori óriásfák",
                          group: "plant",
                          subGroup: "lyco",
                          timeMa: 320,
                          timeLabel: "Karbon (~320 Ma)",
                          era: "Karbon",
                          tick: "Fatermet (†) & konv. mag",
                          innovations: ["Másodlagos vastagodás (karbon fák)", "Konvergens magszerű †Lepidocarpon"],
                          synapomorphies: ["Isoetes (gumós föld alatti törzs); †Lepidodendron és †Sigillaria."],
                          genera: ["Isoetes", "Lepidodendron", "Sigillaria", "Lepidocarpon"],
                          genusRoles: {
                            Isoetes: "vízi/mocsári durdafű másodlagos vastagodással",
                            Lepidodendron: "30–40 m-es karbon kori pikkelyfa",
                            Lepidocarpon: "konvergens mag-analóg a karbonból"
                          }
                        }
                      ]
                    }
                  ]
                },
                {
                  id: "euphyllophyta",
                  name: "Euphyllophyta (Valódi levelűek)",
                  hun: "Makrofillum & monopodiális elágazás",
                  group: "plant",
                  subGroup: "monilo",
                  infoTermId: "euphyllophyta",
                  timeMa: 400,
                  timeLabel: "Alsó–Középső devon (~400 Ma)",
                  era: "Devon",
                  tick: "Makrofillum (planáció)",
                  quickTake: "Elágazó tengelyrendszerek síkba rendeződésével (planáció) és összenövésével alakult ki valódi, levélréses levelük (makrofillum).",
                  innovations: ["Makrofillum (telómák planációja + térkitöltése, levélréssel)", "Sugaras sporangium", "Sokostoros spermium"],
                  synapomorphies: ["Két fő koronaág: Monilophyta és Spermatophyta."],
                  genera: ["Psilophyton", "Cladoxylon", "Pseudosporochnus", "Wattieza"],
                  children: [
                    {
                      id: "monilophyta",
                      name: "Monilophyta (Harasztok s.s.)",
                      hun: "Gyöngysorszerű sztéle-ősöktől a mai páfrányokig",
                      group: "plant",
                      subGroup: "monilo",
                      timeMa: 385,
                      timeLabel: "Devon – Kréta",
                      era: "Devon–Mezozoikum",
                      tick: "Szifono- & diktiosztéle",
                      quickTake: "Valódi levelű spórás növények: tővonalukon levéltelen, mesarch protosztélés †Psilophyton és gyöngysorszerű xylemkaréjokból elnevezett devon fák (†Cladoxylon, †Wattieza/†Eospermatopteris) állnak.",
                      innovations: ["Szifonosztéle & diktiosztéle (gyöngysorszerű kladoxiloid sztéléből)", "Abaxiális sporangiumok (†Zygopteris)"],
                      synapomorphies: [
                        "Pan-Monilophyta tővonal: levéltelen lágyszárú †Psilophyton (mesarch protosztéle), majd devon kori fák (†Calamophyton, †Cladoxylon, †Pseudosporochnus/†Wattieza/†Eospermatopteris — Gilboa fosszilis erdő).",
                        "A korona-Monilophyta két fő testvérkládra oszlik: (Equisetophyta + (Psilotaceae + Ophioglossales)) és a Pan-Filicophyta (Marattiales + Leptosporangiatae)."
                      ],
                      genera: ["Psilophyton", "Cladoxylon", "Wattieza", "Eospermatopteris", "Calamophyton", "Rhacophyton", "Zygopteris", "Stauropteris", "Ankyropteris"],
                      children: [
                        {
                          id: "equi_ophio_clade",
                          name: "Equisetophyta + (Psilotaceae + Ophioglossales)",
                          hun: "Zsurlók és eusporangiumos harasztok testvérkládja",
                          group: "plant",
                          subGroup: "monilo",
                          tick: "Eusporangiumos klád",
                          quickTake: "A zsurlók, a vesszőspáfrányok és a kígyónyelvpáfrányok közös, többrétegű eusporangiumot őrző testvérkládja.",
                          innovations: ["Közös eusporangiumos testvérág (ElovSokf6 6. dia; az 1. és ElovSokf4–5 1. dián az Equisetophyta még bazálisabb helyzetben szerepel)"],
                          synapomorphies: ["Molekulárisan egységes testvércsoport a többi valódi páfrány mellett."],
                          genera: [],
                          children: [
                            {
                              id: "equisetophyta",
                              name: "Equisetophyta (Zsurlók)",
                              hun: "†Ibyka → †Pseudobornia → †Calamites → Equisetum (~15 faj)",
                              group: "plant",
                              subGroup: "monilo",
                              timeMa: 320,
                              timeLabel: "Devon–Karbon",
                              era: "Devon–Karbon",
                              tick: "Örvös szár + SiO₂",
                              quickTake: "Ízelt, örvösen elágazó szárú (bélüreg, vallekuláris és karinális járatok) és kovatartalmú falú klád; mai egyetlen génuszuk az Equisetum.",
                              innovations: ["Örvös elágazás", "Kovás (SiO₂) sejtfal", "Bélüreg, vallekuláris & karinális járatok", "Hapterás spórák"],
                              synapomorphies: [
                                "†Ibyka → †Pseudobornia (20 m!) → †Sphenophyllum → †Archaeocalamites → †Calamites (30 m, †Calamocarpon magszerűség!) → Equisetum.",
                                "Ülő eusporangiumok sporangiumtartón; sokostoros spermium; 3 növekedési típus (külön meddő/termő, megzöldülő termő, mindig zöld); ivarváltó női előtelep."
                              ],
                              genera: ["Ibyka", "Pseudobornia", "Sphenophyllum", "Archaeocalamites", "Calamites", "Annularia", "Calamocarpon", "Equisetum"],
                              genusRoles: {
                                Pseudobornia: "20 m-es devon kori ős-zsurló az örvös elágazás kezdeteivel",
                                Calamites: "30 m magas karbon zsurlófa",
                                Equisetum: "az egyetlen ma élő zsurlógénusz (hapterás spóra, 3 hajtástípus)"
                              }
                            },
                            {
                              id: "psilo_ophio",
                              name: "Psilotaceae (~17 faj) + Ophioglossales (~112 faj)",
                              hun: "Vesszőspáfrányok & kígyónyelvpáfrányok",
                              group: "plant",
                              subGroup: "monilo",
                              infoTermId: "psilo_ophio",
                              tick: "Eusporangium & szünangium",
                              quickTake: "A Psilotum nem ősi devon maradvány, hanem gyökerét és levelét másodlagosan elvesztett valódi páfrány az Ophioglossales mellett.",
                              innovations: ["2–3 eusporangium összenövése = szünangium (Psilotaceae)", "Edénynyalábos föld alatti gametofiton"],
                              synapomorphies: [
                                "Psilotum nem Rhynia-rokon, hanem másodlagosan levél- és gyökérmentessé redukált páfrány!",
                                "Ophioglossum rekord kromoszómaszám (n = 720, önmegtermékenyítés)."
                              ],
                              genera: ["Psilotum", "Tmesipteris", "Botrychium", "Ophioglossum"],
                              genusRoles: {
                                Psilotum: "másodlagosan levél- és gyökérmentes páfrány, szünangiummal",
                                Ophioglossum: "élőlények közt rekord kromoszómaszám (n=720)"
                              }
                            }
                          ]
                        },
                        {
                          id: "pan_filicophyta",
                          name: "Pan-Filicophyta (Marattiales + Leptosporangiatae)",
                          hun: "†Stauropteris, †Rhacophyton, †Zygopteris → Valódi páfrányok",
                          group: "plant",
                          subGroup: "monilo",
                          tick: "Pásztorbot + abaxiális sporangium",
                          quickTake: "A devon–karbon átmeneti alakok (†Rhacophyton, †Zygopteris abaxiális sporangiumokkal) vezetnek a trópusi Marattiales és a modern Leptosporangiatae kládokhoz.",
                          innovations: ["Pásztorbot levélfejlődés (circinate vernáció)", "Abaxiális sporangiumok", "Diktiosztéle"],
                          synapomorphies: ["Kihalt tővonalak (†Stauropteris, †Rhacophyton, †Zygopteris, †Ankyropteris) után kettéválik Marattiales és Leptosporangiatae ágra."],
                          genera: ["Stauropteris", "Rhacophyton", "Zygopteris", "Ankyropteris"],
                          children: [
                            {
                              id: "marattiales",
                              name: "Marattiales (~150 faj)",
                              hun: "Trópusi eusporangiumos páfrányok",
                              group: "plant",
                              subGroup: "monilo",
                              timeMa: 310,
                              timeLabel: "Karbon óta",
                              era: "Karbon",
                              tick: "Nagy levél + szünangium",
                              innovations: ["Szünangiumok nagy (<6 m) leveleken", "Nagy (2–3 cm) zöld előtelep"],
                              synapomorphies: ["Többrétegű, ülő eusporangiumokat megőrző valódi páfrányok."],
                              genera: ["Angiopteris", "Marattia", "Danaea"]
                            },
                            {
                              id: "leptosporangiatae",
                              name: "Leptosporangiatae (~10 323 faj)",
                              hun: "Osmundales → Salviniales → Cyatheales → Polypodiales",
                              group: "plant",
                              subGroup: "monilo",
                              infoTermId: "leptosporangiatae",
                              timeMa: 140,
                              timeLabel: "Karbon vége – Kréta fő radiáció",
                              era: "Mezozoikum",
                              tick: "Leptosporangium + annulus",
                              quickTake: "A mai páfrányok 95%-a: nyeles, egyetlen sejtből képződő, egyrétegű falú spóratok (max. 256 spóra) annulus-szal. Kivételként a Salviniales (endospória) és a Platyzoma (exospória!) is heterospóriás.",
                              innovations: ["1 sejtből fejlődő, nyeles leptosporangium (max. 256 spóra) + annulus", "Szórusz & indusium", "Apogámia (diplospória, n=2n) & apospória (poliploidia)"],
                              synapomorphies: [
                                "Sorrend: Osmundales (klorofillos spóra) → Hymenophyllaceae (1-sejtrétegű levél) → Gleicheniales → Schizaeales (Schizaea, Lygodium) → Salviniales (Azolla, Salvinia, Marsilea: 2° heterospória + endospória) → Cyatheales (páfrányfák másodlagos vastagodás nélkül) → Polypodiales (8714 faj: Lindsaeaceae, Pteridaceae [Platyzoma heterospórás de exospóriával!, Adiantum, Gaga], Dennstaedtiaceae [Pteridium], majd Aspleniineae + Polypodiineae)."
                              ],
                              genera: ["Osmunda", "Hymenophyllum", "Schizaea", "Lygodium", "Salvinia", "Marsilea", "Azolla", "Cyathea", "Dicksonia", "Pteridium", "Platyzoma", "Adiantum", "Gaga", "Asplenium", "Blechnum", "Onoclea", "Dryopteris", "Polypodium", "Platycerium"],
                              genusRoles: {
                                Osmunda: "bazális zöld (klorofillos) spórás királypáfrány",
                                Salvinia: "másodlagosan heterospóriás lebegő vízipáfrány (64 mikro / 1 megaspóra)",
                                Marsilea: "zárt sporokarpiumos, endospóriás vízipáfrány",
                                Platyzoma: "Polypodiales kivétel: heterospóriás, DE exospóriás!",
                                Polypodium: "annulusos leptosporangium csupasz szóruszban"
                              }
                            }
                          ]
                        }
                      ]
                    },
                    {
                      id: "sperm_in_pteri",
                      name: "Spermatophyta (Magvas növények)",
                      hun: "Testvércsoport → 5. kladogram",
                      group: "gymno",
                      subGroup: "sperm",
                      timeMa: 370,
                      timeLabel: "~370 Ma (Felső devon)",
                      era: "Devon",
                      tick: "Kambium + mag",
                      innovations: ["Másodlagos vastagodás + mag"],
                      synapomorphies: ["A mag evolúciójának 9 trendje (heterospória → endospória → retenció → integumentum)."],
                      genera: ["Archaeopteris", "Elkinsia"]
                    }
                  ]
                }
              ]
            }
          ]
        }
      }
    },

    {
      id: "gymnosperms",
      shortTitle: "5. Nyitvatermők (Acrogymnospermae)",
      title: "Lignophyta, Előmagvasok és a Nyitvatermők",
      subtitle: "A fásodó elődöktől (Progymnospermae) és a magkezdemény kialakulásától a cikászokon és ginkón át a fenyőkig és a „gnepine” kládig.",
      pdfRef: "ElovSokf8.pdf, ElovSokf9.pdf, ElovSokf10.pdf",
      paraphylyGroups: [
        { id: "p-progym", label: "„Progymnospermae” (parafiletikus)", nodeIds: ["progymnospermae"] },
        { id: "p-taxod", label: "Régi „Taxodiaceae” (parafiletikus a Cupressaceae-ben)", nodeIds: ["cupressaceae_clade"] }
      ],
      roots: {
        default: {
          id: "lignophyta",
          name: "Lignophyta (Fás növények kládja)",
          hun: "Másodlagos vastagodás — megelőzte a magot!",
          group: "gymno",
          timeMa: 390,
          timeLabel: "Középső–Felső devon (~390 Ma)",
          era: "Devon",
          tick: "Bifaciális kambium",
          quickTake: "A fásodás (bifaciális kambium és eusztéle) még a mag megjelenése előtt kialakult a devonban.",
          innovations: ["Bifaciális kambium (másodlagos xylem + floem)", "Eusztéle"],
          synapomorphies: [
            "†Pertica (devon, 4 soros elágazás) után a „Progymnospermae” már másodlagosan vastagodtak, miközben még spórával szaporodtak! (Aneurophyton még cserje protosztélével, Archaeopteris már fa eusztélével és heterospóriával.)"
          ],
          genera: ["Pertica", "Aneurophyton", "Tetraxylopteris", "Archaeopteris", "Callixylon"],
          genusRoles: {
            Pertica: "devon kori 4 soros elágazású előd",
            Archaeopteris: "első valódi fás törzsű fa (fosszilis fája: Callixylon), még spórával!"
          },
          children: [
            {
              id: "progymnospermae",
              name: "†„Progymnospermae” (spórás fás növények)",
              hun: "Aneurophyton (cserje) → Archaeopteris (fa)",
              group: "extinct",
              infoTermId: "progymnospermae",
              extinct: true,
              timeMa: 380,
              timeLabel: "Devon",
              era: "Devon",
              tick: "Fás szár, még spórával!",
              quickTake: "Parafiletikus átmenet: törzsük már fás nyitvatermő-szerű volt (Aneurophyton még cserje protosztélével, Archaeopteris már fa eusztélével), de még spórákkal szaporodtak.",
              innovations: ["Bifaciális kambium (Aneurophyton)", "Heterospória + eusztéle + lomblevél (Archaeopteris)"],
              synapomorphies: ["Parafiletikus grade a fás magvasok felé."],
              genera: ["Aneurophyton", "Tetraxylopteris", "Archaeopteris"],
              genusRoles: {
                Aneurophyton: "korai, cserje termetű, protosztélés és izospórás előnyitvatermő",
                Archaeopteris: "heterospóriás, eusztélés devon óriásfa, még mag nélkül"
              }
            },
            {
              id: "apo_spermatophyta",
              name: "Apo-Spermatophyta (Pre-magvas átmenet)",
              hun: "A magkezdemény & integumentum kialakulása",
              group: "gymno",
              infoTermId: "apo_spermatophyta",
              timeMa: 370,
              timeLabel: "Felső devon (~370–360 Ma)",
              era: "Devon",
              tick: "Integumentum & mikropile",
              quickTake: "Itt nőnek össze a megaspóra körüli meddő telómák védőburkokká (integumentum), létrehozva a korai magkezdeményt.",
              innovations: ["Telómák összenövése → integumentum", "Lagenosztóma, oszlop & pollenkamra", "Prepollen"],
              synapomorphies: [
                "Felső devon leletsorozat (ElovSokf8 9. dia): †Runcaria → †Moresnetia → †Elkinsia → †Archaeosperma → †Hydrasperma → †Lyginopteris."
              ],
              genera: ["Runcaria", "Moresnetia", "Elkinsia", "Archaeosperma", "Hydrasperma", "Lyginopteris"],
              genusRoles: {
                Runcaria: "felső devonba sorolt legkorábbi elő-magkezdemény",
                Elkinsia: "legismertebb korai lebenyes integumentumú pre-mag"
              },
              children: [
                {
                  id: "preseed_grade",
                  name: "†Pre-magvas tőágak (Elkinsia → Lyginopteris)",
                  hun: "Kupulás magkezdemény-elődök",
                  group: "extinct",
                  extinct: true,
                  timeMa: 365,
                  timeLabel: "Felső devon",
                  era: "Devon",
                  tick: "Kupula + lagenosztóma",
                  innovations: ["Szabad lebenyek fokozatos összenövése integumentummá"],
                  synapomorphies: ["Prepollen tetrádnyommal a makrosporangium közelében csírázik."],
                  genera: ["Runcaria", "Elkinsia", "Hydrasperma", "Lyginopteris"]
                },
                {
                  id: "spermatophyta_g",
                  name: "Spermatophyta (Valódi magvasok)",
                  hun: "Nyitvatermők + Zárvatermők",
                  group: "gymno",
                  timeMa: 320,
                  timeLabel: "Karbon (~320 Ma)",
                  era: "Karbon",
                  tick: "Valódi mag (embrióval)",
                  quickTake: "Az embrió már a magon belül védett nyugalmi állapotba kerül — a szaporodás végleg függetlenné válik a külső vízcsepptől.",
                  innovations: ["Érett mag (embrióval)", "Haploid 1° endospermium (nyitvatermők)"],
                  synapomorphies: ["†Medullosa (cikász-irány) és †Callistophyton (fenyő-irány) mellett két koronaág: Acrogymnospermae és Pan-Angiospermae."],
                  genera: ["Medullosa", "Callistophyton", "Cordaites"],
                  children: [
                    {
                      id: "acrogymnospermae",
                      name: "Acrogymnospermae (Mai nyitvatermők, 1139 faj)",
                      hun: "Szabadon álló magkezdemény, tracheidás fa",
                      group: "gymno",
                      timeMa: 315,
                      timeLabel: "Karbon (~315 Ma)",
                      era: "Karbon",
                      tick: "Toboz & szabad ovulum",
                      quickTake: "Ma élő monofiletikus nyitvatermő klád: magkezdeményük szabadon áll a termőlevélen/pikkelyen, faszövetük jellemzően tracheidás.",
                      innovations: ["Tracheidás faszövet (trachea ritka)", "Tobozvirágzat (női gyorsabban evolválódott!)"],
                      synapomorphies: [
                        "ElovSokf8 4. dia: (Cycadophyta, (Ginkgo, Coniferae s.l.)) — a tövön kihalt †Callistophyton, †Peltaspermales és †Cordaitales.",
                        "Átmenet: zoidogámia (csillós spermium: Cycadophyta, Ginkgo) → szifonogámia (pollentömlő: Coniferae, Gnetophyta)."
                      ],
                      genera: ["Cordaites", "Voltzia", "Emporia", "Pseudovoltzia"],
                      children: [
                        {
                          id: "cycadophyta",
                          name: "Cycadophyta (Cikászok, 375 faj)",
                          hun: "Zoidogámia + N-kötő korallgyökerek",
                          group: "gymno",
                          subGroup: "cycad_ginkgo",
                          timeMa: 300,
                          timeLabel: "Karbon megjelenés (Triász–Jura virágkor)",
                          era: "Karbon–Mezozoikum",
                          tick: "Korallgyökér + zoidogámia",
                          quickTake: "Pálmaszerű kétlaki nyitvatermők, amelyek cianobaktériumos korallgyökérrel kötnek nitrogént és csillós spermiummal termékenyítenek (>6 mm-es petesejt!).",
                          innovations: ["Villás korallgyökér N₂-kötő cianobaktériummal", "Csillós spermatozoid (0,3 mm) & >6 mm petesejt", "Makrosporofillum-redukció (Cycas → Zamia)"],
                          synapomorphies: ["Kétlaki, pálmaszerű szár nyálkajáratokkal, rovar- és szélbeporzás; levélerezet: főér (Cycas) → villás oldalér (Stangeria) → párhuzamos/legyezős (Zamia)."],
                          genera: ["Cycas", "Zamia", "Dioon", "Macrozamia", "Encephalartos", "Stangeria", "Bowenia", "Microcycas"]
                        },
                        {
                          id: "ginkgo_conifer",
                          name: "Ginkgo + Coniferae s.l.",
                          hun: "Testvérkládok az Acrogymnospermae-ban",
                          group: "gymno",
                          subGroup: "cupress",
                          tick: "Lombos fás ág",
                          quickTake: "Az aszinkrón kladogramon a Cycadophyta leválása után a Ginkgo és a Coniferae s.l. közös testvérkládot alkot (tövükön †Cordaitales).",
                          innovations: ["Gazdagon elágazó monopodiális koronafa"],
                          synapomorphies: ["(Ginkgo, Coniferae s.l.) az ElovSokf8 4. diáján."],
                          genera: ["Cordaites"],
                          children: [
                            {
                              id: "ginkgo",
                              name: "Ginkgophyta (Ginkgo)",
                              hun: "Lombhullató kétlaki fa (2n = 24)",
                              group: "gymno",
                              subGroup: "cycad_ginkgo",
                              timeMa: 270,
                              timeLabel: "Perm–Jura virágkor",
                              era: "Mezozoikum",
                              tick: "Lombhullató + zoidogámia",
                              innovations: ["Legyezős villás erezetű levél", "Párosával álló magkezdemény", "Ivari meghatározás a 2. kromoszómán (2n=24)"],
                              synapomorphies: ["Csillós spermatozoidok; a megtermékenyítés gyakran a már lehullott magkezdeményben történik."],
                              genera: ["Ginkgo"]
                            },
                            {
                              id: "coniferae_sl",
                              name: "Coniferae s.l. (Cupressophyta + „Gnepine”)",
                              hun: "Szifonogám fenyők + Gnetophyta",
                              group: "gymno",
                              subGroup: "cupress",
                              timeMa: 290,
                              timeLabel: "Perm–Triász (†Voltziales) → Jura",
                              era: "Perm–Mezozoikum",
                              tick: "Szifonogámia (pollentömlő)",
                              quickTake: "Itt váltja fel a csillós spermiumot a pollentömlő (szifonogámia), és két testvérkládra oszlik: Cupressophyta és „Gnepine” (Pinaceae + Gnetophyta).",
                              innovations: ["Szifonogámia (ostor nélküli spermiumok tömlőben)", "Összetett női toboz (†Voltziales: Emporia → Pseudovoltzia)", "Adaxiális ovulum vs. abaxiális pollenzsák"],
                              synapomorphies: ["Két testvérág (ElovSokf9 9. dia, ElovSokf10 14. dia): Cupressophyta és a „gnepine” klád (Pinaceae + Gnetophyta)."],
                              genera: ["Emporia", "Pseudovoltzia"],
                              children: [
                                {
                                  id: "cupressophyta",
                                  name: "Cupressophyta (Pinaceae nélküli fenyők)",
                                  hun: "(Araucariaceae+Podocarpaceae) + (Sciadopitys + (Taxaceae+Cupressaceae))",
                                  group: "gymno",
                                  subGroup: "cupress",
                                  timeMa: 210,
                                  timeLabel: "Triász–Jura (Wollemia-rokonok)",
                                  era: "Mezozoikum",
                                  tick: "Epimatium & arillus",
                                  quickTake: "A fenyők Pinaceae nélküli nagy kládja: bázisán az Araucariaceae + Podocarpaceae, majd a Sciadopitys, végül a Taxaceae és a Cupressaceae testvércsoportja.",
                                  innovations: ["Epimatium (módosult termőpikkely) + húsos arillus", "Méhsejtes gödörkék (Araucariaceae)", "Légzőgyökér & összenőtt tobozpikkely (Cupressaceae)"],
                                  synapomorphies: ["ElovSokf9 9. dia szerinti belső sorrend: (Araucariaceae + Podocarpaceae) → Sciadopitys → (Taxaceae + Cupressaceae). Megjegyzés: az ElovSokf10 14. diáján szereplő 3 gén/3 genomos fán a Sciadopitys áll a Cupressophyta legbazálisabb helyén."],
                                  genera: ["Sciadopitys"],
                                  children: [
                                    {
                                      id: "arau_podo",
                                      name: "Araucariaceae + Podocarpaceae",
                                      hun: "Déli félteke ősi fenyői",
                                      group: "gymno",
                                      subGroup: "cupress",
                                      tick: "Epimatium / légzsákmentes pollen",
                                      quickTake: "Bazális testvérág a Cupressophyta tövén: Araucaria-félék (méhsejtes fa, légzsákmentes pollen) és kőtiszafa-félék (epimatium + arillus, törpe Lepidothamnus és parazita Parasitaxus).",
                                      innovations: ["Epimatium (termőpikkely-eredetű magburok) + húsos arillus (receptaculum+murvalevél)", "Légzsák nélküli pollen (Araucariaceae)"],
                                      synapomorphies: ["Podocarpaceae: 60 m-es fák (Podocarpus) és 30 cm-es törpecserje (Lepidothamnus), parazita Parasitaxus a Falcatifolium-on."],
                                      genera: ["Araucaria", "Agathis", "Wollemia", "Podocarpus", "Lepidothamnus", "Parasitaxus", "Falcatifolium"],
                                      genusRoles: {
                                        Wollemia: "1994-ben felfedezett ausztrál élő kövület (jura rokonok)",
                                        Parasitaxus: "egyetlen ismert élősködő nyitvatermő (Falcatifolium-on)"
                                      }
                                    },
                                    {
                                      id: "cupressaceae_clade",
                                      name: "Sciadopitys → (Taxaceae + Cupressaceae)",
                                      hun: "Tiszafák & Ciprusfélék (benne régi „Taxodiaceae”)",
                                      group: "gymno",
                                      subGroup: "cupress",
                                      tick: "Összenőtt pikkely / arillus",
                                      quickTake: "A Sciadopitys után a Taxaceae (Taxus piros húsos arillusa; Cephalotaxus-nál NINCS arillus!) és a teljes Cupressaceae (elnyelve a parafiletikus „Taxodiaceae”-t).",
                                      innovations: ["Meddő és termő tobozpikkely összenövése (Cupressaceae)", "Arillus toboz helyett (Taxus; Cephalotaxus-nál nincs!)", "Tetraclinis-csapda"],
                                      synapomorphies: [
                                        "Cupressaceae belső sorrend: Cunninghamia → Taiwania → Athrotaxis → Sequoioideae (Metasequoia, Sequoia, Sequoiadendron) → (Cryptomeria+Glyptostrobus) / (Taxodium + (Cupressoideae+Callitroideae)).",
                                        "Tetraclinis (Atlasz hg.): morfológiailag „déli” (Callitroideae), molekulárisan „északi” (Cupressoideae)!"
                                      ],
                                      genera: ["Sciadopitys", "Taxus", "Cephalotaxus", "Cunninghamia", "Taiwania", "Sequoia", "Sequoiadendron", "Metasequoia", "Cryptomeria", "Glyptostrobus", "Taxodium", "Cupressus", "Juniperus", "Biota", "Fitzroya", "Tetraclinis"],
                                      genusRoles: {
                                        Taxus: "toboz helyett piros húsos magköpeny (arillus)",
                                        Cephalotaxus: "Taxaceae-tag, amelynél hiányzik az arillus",
                                        Tetraclinis: "morfológiailag déli, molekulárisan északi Cupressoideae"
                                      }
                                    }
                                  ]
                                },
                                {
                                  id: "gnepine",
                                  name: "„Gnepine” klád (Pinaceae + Gnetophyta)",
                                  hun: "Molekulárisan közvetlen testvércsoportok!",
                                  group: "gymno",
                                  subGroup: "gnepine",
                                  infoTermId: "gnepine",
                                  timeMa: 220,
                                  timeLabel: "Triász–Kréta",
                                  era: "Mezozoikum",
                                  tick: "Molekuláris testvérek!",
                                  quickTake: "Vizsgasláger: a 3 gén/3 genomos fán a lepel- és tracheás Gnetophyta nem a zárvatermők, hanem a Pinaceae testvércsoportja!",
                                  innovations: ["3 gén/3 genom fán bizonyított közös testvérklád"],
                                  synapomorphies: ["Két ágból áll: Pinaceae (~234 faj, 11 génusz) és Gnetophyta (Ephedra + (Welwitschia + Gnetum))."],
                                  genera: [],
                                  children: [
                                    {
                                      id: "pinaceae",
                                      name: "Pinaceae (Erdeifenyő-félék, ~234 faj)",
                                      hun: "Elfásodó toboz, anatrop ovulum, 2 szárnyas mag/pikkely",
                                      group: "gymno",
                                      subGroup: "gnepine",
                                      tick: "Elfásodó toboz + 2 szárnyas mag",
                                      quickTake: "Mindig elfásodó tobozuk, visszafordult (anatrop) magkezdeményük és pikkelyenként 2 szárnyas magjuk van (pollen általában 2 légzsákos, kiv. Larix).",
                                      innovations: ["Mindig elfásodó toboz", "2 szárnyas mag / termőpikkely", "Lombhullató kivételek (Larix, Pseudolarix)"],
                                      synapomorphies: ["(Tsuga + (Abies + Pinus)); Pinus akár ~4851 éves (Matuzsálem), Abies tapadókorongos tű és széteső felálló toboz."],
                                      genera: ["Pinus", "Picea", "Abies", "Larix", "Pseudolarix", "Pseudotsuga", "Tsuga", "Cedrus"],
                                      genusRoles: {
                                        Pinus: "északi félteke, extrém élettartam (~4851 év)",
                                        Abies: "tapadókorongos tűlevél, széteső felálló tobozok",
                                        Pseudolarix: "csomós tűjű lombhullató fenyő",
                                        Pseudotsuga: "háromosztatú kilógó murvalevelek a tobozban"
                                      }
                                    },
                                    {
                                      id: "gnetophyta",
                                      name: "Gnetophyta (Ephedra + (Welwitschia + Gnetum))",
                                      hun: "Zárvatermőszerű konvergens bélyegek!",
                                      group: "gymno",
                                      subGroup: "gnepine",
                                      tick: "Trachea + 2× megterm.",
                                      quickTake: "A zárvatermőkhöz hasonló bélyegeik (trachea, kettős megtermékenyítés, kettős integumentum, lepel) mind konvergenciák a fenyők ágán belül.",
                                      innovations: ["Tracheák (vízszállító csövek)", "Kettős megtermékenyítés", "Kettős integumentum & lepel", "Archegónium elvesztése (kiv. Ephedra)"],
                                      synapomorphies: [
                                        "Ephedra (40 faj: zöld ág, efedrin, archegónium még megvan, nektárcsepp); Gnetum (30 trópusi faj: lomblevél); Welwitschia (Namíbia, kb. 1500 éves, 2 örökzöld szalaglevél, szárnyas mag)."
                                      ],
                                      genera: ["Ephedra", "Welwitschia", "Gnetum"],
                                      genusRoles: {
                                        Ephedra: "archegónium még megmaradt, zöld asszimiláló ágak, efedrin",
                                        Welwitschia: "Namíb-sivatagi, kb. 1500 éves, két örökzöld szalaglevél",
                                        Gnetum: "pántrópusi, lomblevelű liánok/fák"
                                      }
                                    }
                                  ]
                                }
                              ]
                            }
                          ]
                        }
                      ]
                    },
                    {
                      id: "angio_bridge",
                      name: "Pan-Angiospermae (Zárvatermők)",
                      hun: "Testvércsoport → 6–7. kladogram",
                      group: "angio",
                      subGroup: "angio",
                      timeMa: 140,
                      timeLabel: "~200–140 Ma",
                      era: "Jura–Kréta",
                      tick: "Zárt magház & virág",
                      innovations: ["Zárt termőlevél", "Triploid (3n) endospermium"],
                      synapomorphies: ["†Glossopteris és †Caytonia állnak a tövén."],
                      genera: ["Glossopteris", "Caytonia", "Amborella"]
                    }
                  ]
                }
              ]
            }
          ]
        }
      }
    },

    {
      id: "angio_basal_mono",
      shortTitle: "6. Bazális Zárvatermők & Egyszikűek",
      title: "Pan-Angiospermae: „ANITA”, Magnoliidae és Egyszikűek (2024)",
      subtitle: "A Caytonia-tól az ősi monoszulkát zárvatermőkön át az egyszikűek 2024-es magi génes kladogramjáig.",
      pdfRef: "ElovSokf11.pdf, ElovSokf12.pdf, ElovSokf13.pdf",
      paraphylyGroups: [
        { id: "p-anita", label: "„ANITA” (parafiletikus bazális fokozat)", nodeIds: ["amborella", "nymphaeales", "austrobaileyales"] }
      ],
      roots: {
        default: {
          id: "pan_angio",
          name: "Pan-Angiospermae",
          hun: "†Glossopteris & †Caytonia → Zárvatermők",
          group: "angio",
          timeMa: 200,
          timeLabel: "~200 Ma (LAngCA) → 140 Ma",
          era: "Jura–Kréta",
          tick: "Kupulás ősi magház-előd",
          quickTake: "A Caytonia magkezdeményeit már kupula (ősi termőlevél-analóg) zárja körül — innen erednek a valódi zárvatermők.",
          innovations: ["Kupula magkezdeményekkel (†Caytonia)", "Korai levelek és Archaefructus (130–125 Ma)"],
          synapomorphies: ["(†Glossopteris + (†Pentoxylon + †Bennettitales)) → †Caytonia testvércsoportja az Angiospermae-nak."],
          genera: ["Glossopteris", "Caytonia", "Archaefructus", "Montsechia", "Archaeanthus"],
          genusRoles: {
            Caytonia: "kupulás közvetlen testvércsoport az Angiospermae tövén",
            Archaefructus: "korai kréta (130–125 Ma) vízi őszárvatermő"
          },
          children: [
            {
              id: "angio_base",
              name: "Angiospermae (Ősi monoszulkát ágak)",
              hun: "Zárt magház, kettős megtermékenyítés, virág, rostacső",
              group: "angio",
              subGroup: "basal_angio",
              timeMa: 140,
              timeLabel: "~140 Ma korona",
              era: "Alsó kréta",
              tick: "Magház, virág, trachea",
              quickTake: "Zárt termőlevélből (postgenitális fúzióval vagy szekrétummal záródva) termés képződik, a kettős megtermékenyítésből tápláló endospermium lesz, a pollen pedig kezdetben 1-nyílású (monoszulkát).",
              innovations: ["Zárt termőlevél (postgenitális fúzió / szekrétum)", "Kettős megtermékenyítés", "Oszlopos exine (monoszulkát)", "Trachea & rostacső"],
              synapomorphies: ["Lépcsőzetes „ANITA” sorrend (ElovSokf12 3–8. dia): Amborella → Nymphaeales → Austrobaileyales → Mesangiospermae. Fás szár az ősi állapot; lágy szár = progenezis."],
              genera: ["Archaefructus", "Montsechia", "Archaeanthus"],
              children: [
                {
                  id: "amborella",
                  name: "Amborella",
                  hun: "Legbazálisabb recens zárvatermő",
                  group: "angio",
                  subGroup: "basal_angio",
                  infoTermId: "amborella",
                  tick: "9 magvú zsák, 3n endoszp., nincs trachea",
                  quickTake: "Az összes mai zárvatermő testvércsoportja: Új-Kaledónián élő, trachea nélküli cserje; 9-magvú embriózsákja ellenére endospermiuma triploid (3n).",
                  innovations: ["9 sejtmagvú embriózsák (de 3n endospermium!)", "Homoxyl fa (trachea nélkül!)", "Szemcsés exine"],
                  synapomorphies: ["Új-Kaledónia; nagy mitokondriális genom (ElovSokf12 3. dia)."],
                  genera: ["Amborella"],
                  genusRoles: { Amborella: "bazális zárvatermő, trachea nélküli homoxyl fa" }
                },
                {
                  id: "anita_step1",
                  name: "Nymphaeales + további zárvatermők",
                  hun: "Amborella utáni ág",
                  group: "angio",
                  subGroup: "basal_angio",
                  tick: "Lépcsőzetes ANITA átmenet",
                  innovations: ["Többségben megjelenő tracheák"],
                  synapomorphies: ["Nymphaeales testvére a magasabb zárvatermőknek."],
                  genera: [],
                  children: [
                    {
                      id: "nymphaeales",
                      name: "Nymphaeales (Tündérrózsák, 103 faj)",
                      hun: "4 magvú embriózsák & diploid (2n) endospermium",
                      group: "angio",
                      subGroup: "basal_angio",
                      infoTermId: "nymphaeales",
                      tick: "4 mag + 2n endospermium",
                      quickTake: "Ősi kivétel: embriózsákjuk mindössze 4 magvú, és a Nuphar esetében az endospermium csak diploid (2n), még nem triploid!",
                      innovations: ["4 sejtmagvú embriózsák", "Diploid (2n) endospermium (pl. Nuphar)"],
                      synapomorphies: ["Vízi lágyszárúak, szórt nyalábok, erős rizóma."],
                      genera: ["Nuphar", "Nymphaea", "Victoria", "Cabomba"]
                    },
                    {
                      id: "anita_step2",
                      name: "Austrobaileyales + Mesangiospermae",
                      hun: "Nymphaeales utáni ág",
                      group: "angio",
                      subGroup: "basal_angio",
                      tick: "8 magvú embriózsák felé",
                      innovations: ["Illóolajok & éterikus sejtek"],
                      synapomorphies: ["Austrobaileyales testvére a Mesangiospermae kládnak."],
                      genera: [],
                      children: [
                        {
                          id: "austrobaileyales",
                          name: "Austrobaileyales (91 faj)",
                          hun: "Illóolajos fás cserjék, liánok",
                          group: "angio",
                          subGroup: "basal_angio",
                          tick: "Illóolajok",
                          innovations: ["Aromás illóolajok (csillagánizs)"],
                          synapomorphies: ["Az „ANITA” parafiletikus fokozat 3., legmagasabb ága."],
                          genera: ["Illicium", "Trimenia"]
                        },
                        {
                          id: "mesangiospermae",
                          name: "Mesangiospermae",
                          hun: "8 mag / 7 sejt (Polygonum) & triploid (3n) endospermium",
                          group: "angio",
                          subGroup: "basal_angio",
                          timeMa: 135,
                          timeLabel: "Alsó kréta",
                          era: "Kréta",
                          tick: "8 mag / 7 sejt + 3n",
                          quickTake: "A zárvatermők több mint 99,9%-a ide tartozik: 8 magvú/7 sejtes (Polygonum) embriózsákkal és triploid (3n) endospermiummal.",
                          innovations: ["Polygonum-típusú embriózsák", "Triploid (3n) endospermium"],
                          synapomorphies: ["Ceratophyllum, Magnoliidae (homoxyl fájú Magnoliales & Canellales; rostacső-proteinkristályos Aristolochia), Monocotyledoneae és Eudicotyledoneae."],
                          genera: [],
                          children: [
                            {
                              id: "ceratophyllum",
                              name: "Ceratophyllum (Tócsagaz, 6 faj)",
                              hun: "Vízi redukált ág",
                              group: "angio",
                              subGroup: "basal_angio",
                              tick: "Gyökér & sztóma nélküli",
                              innovations: ["Gyökér, kutikula és sztóma elvesztése", "Inaperturát pollen"],
                              synapomorphies: ["Villásan osztott levél; a többi Mesangiospermae testvére."],
                              genera: ["Ceratophyllum"],
                              genusRoles: { Ceratophyllum: "gyökértelen és sztómátlan vízinövény" }
                            },
                            {
                              id: "magnoliidae",
                              name: "Magnoliidae (11 141 faj)",
                              hun: "(Chloranthaceae, ((Magnoliales + Laurales), (Canellales + Piperales)))",
                              group: "angio",
                              subGroup: "basal_angio",
                              tick: "Monoszulkát + illóolaj",
                              innovations: ["Illóolajtartók", "Homoxyl fa (Magnoliales, Canellales)", "Rostacső-proteinkristály (Aristolochia)"],
                              synapomorphies: ["Laurales: parazita Cassytha, 4-sziklevelű Idiospermum; Canellales: nyitott termőlevél (Drimys); Piperales: lágy szár, szórt nyalábok."],
                              genera: ["Magnolia", "Liriodendron", "Laurus", "Cassytha", "Drimys", "Piper", "Peperomia", "Aristolochia"]
                            },
                            {
                              id: "monocots",
                              name: "Monocotyledoneae (Egyszikűek, 80 420 faj)",
                              hun: "1 sziklevél — 2024-es magi génes fa",
                              group: "angio",
                              subGroup: "monocots",
                              timeMa: 120,
                              timeLabel: "Alsó kréta",
                              era: "Kréta",
                              tick: "1 sziklevél",
                              quickTake: "2024-es sorrendjük: Acorus → Alismatales → (Pandanales+Dioscoreales) → Petrosaviaceae → Lilianae → Commelinidae.",
                              innovations: ["1 sziklevél az embrióban", "Párhuzamos erezet & ataktosztéle", "Mellékgyökérzet & 3-as lepel"],
                              synapomorphies: ["Sorrend (2024, ElovSokf12 19. dia): Acorus → Alismatales → (Pandanales+Dioscoreales) → Petrosaviaceae → Lilianae → Commelinidae."],
                              genera: [],
                              children: [
                                {
                                  id: "acorus_node",
                                  name: "Acorales / Acorus (Kálmos, 2 faj)",
                                  hun: "Legbazálisabb egyszikű (2n, 3n, 4n, 6n)",
                                  group: "angio",
                                  subGroup: "monocots",
                                  tick: "Tömött torzsa, 6 lepel",
                                  quickTake: "Az összes többi egyszikű testvére: tömött torzsavirágzata hosszú levél hónaljából ered, 6 lepellel és 6 porzóval.",
                                  innovations: ["2n, 3n, 4n, 6n citotípusok", "Tömött torzsavirágzat"],
                                  synapomorphies: ["Legbazálisabb ág a 2024-es egyszikű-fán."],
                                  genera: ["Acorus"],
                                  genusRoles: { Acorus: "legbazálisabb egyszikű (Acorales)" }
                                },
                                {
                                  id: "alismatales",
                                  name: "Alismatales (4589 faj)",
                                  hun: "Araceae (benne Lemna!) + Vízi klád",
                                  group: "angio",
                                  subGroup: "monocots",
                                  infoTermId: "alismatales",
                                  tick: "Lemna az Araceae-ben!",
                                  quickTake: "Mocsári és vízi egyszikűek: az apró békalencsék (Lemna, Wolffia) az Araceae családba ékelődnek be!",
                                  innovations: ["Zöld embrió, mirigyszőrök", "Egykori „Lemnaceae” (Lemna, Wolffia) az Araceae-ben!"],
                                  synapomorphies: ["Araceae testvére a Vízi kládnak (Alismataceae, Hydrocharitaceae, Potamogetonaceae, Zosteraceae, Posidoniaceae)."],
                                  genera: ["Arum", "Amorphophallus", "Lemna", "Wolffia", "Sagittaria", "Potamogeton"],
                                  genusRoles: {
                                    Lemna: "békalencse — erősen redukált Araceae!",
                                    Wolffia: "a világ legkisebb zárvatermője (Araceae)"
                                  }
                                },
                                {
                                  id: "pand_diosc",
                                  name: "Pandanales + Dioscoreales",
                                  hun: "Testvérrendek: liánok & 2 sziklevél-kivétel",
                                  group: "angio",
                                  subGroup: "monocots",
                                  tick: "Hálózatos levél (konv.)",
                                  innovations: ["Összenőtt porzók (Pandanales)", "Hálózatos erezet, körkörös nyaláb & 2 sziklevél-kivétel (Dioscoreales)"],
                                  synapomorphies: ["A 2024-es fán közös testvérklád az Alismatales után."],
                                  genera: ["Pandanus", "Carludovica", "Dioscorea", "Tamus"]
                                },
                                {
                                  id: "petrosaviaceae_node",
                                  name: "Petrosaviaceae",
                                  hun: "Átmeneti ág a Lilianae + Commelinidae előtt",
                                  group: "angio",
                                  subGroup: "monocots",
                                  tick: "Korai szétválás (2024)",
                                  innovations: ["Önálló leágazás a Lilianae + Commelinidae tövén"],
                                  synapomorphies: ["A 2024-es magi génes fa köztes ága."],
                                  genera: []
                                },
                                {
                                  id: "lilianae",
                                  name: "Lilianae: Liliales + Asparagales (42 524 faj)",
                                  hun: "Liliomok, Orchideák & Spárgafélék",
                                  group: "angio",
                                  subGroup: "monocots",
                                  tick: "Labellum + maghéj-különbség",
                                  quickTake: "Liliales: jól fejlett maghéj-epidermisz, pettyes lepel, a lepel és a porzók tövén lévő nektárium. Asparagales: redukált maghéj, szeptum-nektárium (+ Yucca felső vs. Agave alsó magház!).",
                                  innovations: ["Jól fejlett vs. redukált maghéj-epidermisz", "Lepel- és porzótövi nektárium vs. szeptális nektárium", "Labellum, ivaroszlop & obligát mikorrhiza (Orchidaceae)"],
                                  synapomorphies: [
                                    "Orchidaceae (~30 560 faj): 180° csavarodás, gyökér-fotoszintetizáló Taeniophyllum, mikotróf Rhizanthella (37 cp-gén); Asparagaceae: 5 nagy + 25 kis kromoszóma."
                                  ],
                                  genera: ["Lilium", "Tulipa", "Fritillaria", "Apostasia", "Taeniophyllum", "Vanilla", "Limodorum", "Rhizanthella", "Asparagus", "Dracaena", "Agave", "Yucca", "Iris", "Allium", "Aloe"],
                                  genusRoles: {
                                    Taeniophyllum: "gyökérrel fotoszintetizáló epifiton orchidea",
                                    Rhizanthella: "föld alatti mikotróf orchidea (37 plasztisz-gén)",
                                    Yucca: "felső állású magház (szemben Agave alsó állásával)"
                                  }
                                },
                                {
                                  id: "commelinidae",
                                  name: "Commelinidae (31 071 faj)",
                                  hun: "Poales → Dasypogonaceae → Arecaceae → (Commelinales + Zingiberales)",
                                  group: "angio",
                                  subGroup: "monocots",
                                  tick: "Kovatestek & füzérke",
                                  quickTake: "UV-fluoreszcens sejtfal, kovatestek, kutikuláris viasz és mindig kétkörös lepel. A Poaceae füzérkéje 2 pelyvából, külső/belső toklászból és lodiculából áll.",
                                  innovations: ["UV-fluoreszcens sejtfal, kovatestek & kutikuláris viasz", "Keményítő az endospermiumban (Commelinales+Zingiberales)", "Poaceae füzérke (2 pelyva, toklászok, lodicula) & monoporát pollen"],
                                  synapomorphies: ["Poales: szabad bibeszál, sdh3 gén a sejtmagban; Arecaceae: pálmatörzs elsődleges vastagodással; Zingiberales: staminódiumok, Musaceae áltörzs & 3n."],
                                  genera: ["Ananas", "Tillandsia", "Typha", "Cyperus", "Cortaderia", "Cocos", "Phoenix", "Eichhornia", "Musa"]
                                }
                              ]
                            },
                            {
                              id: "eudicot_bridge",
                              name: "Eudicotyledoneae (Valódi kétszikűek)",
                              hun: "Trikolpát pollen → 7. kladogram",
                              group: "angio",
                              subGroup: "eudicots",
                              timeMa: 110,
                              timeLabel: "Középső kréta (~110 Ma)",
                              era: "Kréta",
                              tick: "Trikolpát pollen",
                              innovations: ["Trikolpát (3 nyílású) pollen"],
                              synapomorphies: ["Ranunculales, Proteales és a Pentapetalae (Superrosidae + Superasteridae)."],
                              genera: ["Ranunculus", "Protea", "Quercus", "Aster"]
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
        }
      }
    },

    {
      id: "eudicots",
      shortTitle: "7. Valódi Kétszikűek (Eudicots)",
      title: "Eudicotyledoneae és a Pentapetalae (2024-es magi génes fa)",
      subtitle: "A trikolpát pollentől az ötszirmú virágokon (Pentapetalae) át a Superrosidae és Superasteridae kládokig.",
      pdfRef: "ElovSokf13.pdf",
      paraphylyGroups: [],
      roots: {
        default: {
          id: "eudicot_root",
          name: "Eudicotyledoneae (~246 000 faj)",
          hun: "Valódi kétszikűek",
          group: "angio",
          timeMa: 110,
          timeLabel: "Középső kréta (~110 Ma)",
          era: "Kréta",
          tick: "Trikolpát (3 nyílású) pollen",
          quickTake: "A zárvatermők legnagyobb kládja (~246 ezer faj): közös eredeti bélyegük a 3 csírázási nyílású (trikolpát) pollen.",
          innovations: ["Trikolpát pollen és származékai (triporát, poliporát, polirugát)"],
          synapomorphies: ["Erős molekuláris támogatottság; az alapi ágak után a Gunnerales testvére a Pentapetalae kládnak."],
          genera: [],
          children: [
            {
              id: "ranunculales",
              name: "Ranunculales (~5900 faj)",
              hun: "Boglárkafélék, Mákfélék",
              group: "angio",
              subGroup: "basal_eudicot",
              tick: "Alkaloidák & tejnedv",
              innovations: ["Sok porzó + trikolpát pollen", "Alkaloidák; tejnedv (Papaveraceae) vs. hiánya (Fumariaceae)"],
              synapomorphies: ["Ősi és újabb virágbélyegek kombinációi."],
              genera: ["Adonis", "Papaver", "Dicentra"]
            },
            {
              id: "proteales",
              name: "Proteales (1970 faj)",
              hun: "Lótuszfélék & Prótavirágúak",
              group: "angio",
              subGroup: "basal_eudicot",
              tick: "Tetramer virág + madárbeporzás",
              innovations: ["Molekulárisan egyesített, morfológiailag diverz rend"],
              synapomorphies: ["Proteaceae: 4-es virágok, látványos virágzat, madár-/erszényesbeporzás (D-Afrika, Ausztrália)."],
              genera: ["Nelumbo", "Protea", "Grevillea", "Banksia", "Leucospermum"]
            },
            {
              id: "troch_bux_gun",
              name: "Trochodendraceae → Buxales → Gunnerales",
              hun: "Köztes alap-Eudicotyledoneae ágak (ElovSokf13 16. dia)",
              group: "angio",
              subGroup: "basal_eudicot",
              tick: "Gunnerales (Pentapetalae testvére)",
              innovations: ["Lépcsőzetes leválás a Ranunculales és Proteales után"],
              synapomorphies: ["ElovSokf13 16. dia sorrendje: Ranunculales → Proteales → Trochodendraceae → Buxales → Gunnerales → Pentapetalae."],
              genera: []
            },
            {
              id: "pentapetalae",
              name: "Pentapetalae (Ötszirmúak, 237 432 faj)",
              hun: "2024-es magi génes fa: Superrosidae vs. Superasteridae",
              group: "angio",
              timeMa: 100,
              timeLabel: "Középső–Felső kréta",
              era: "Kréta",
              tick: "5-ös (pentamer) virág",
              quickTake: "Az öttagú (pentamer) virágkörök kládja (a szirmok jellemzően levéleredetűek, kiv. pl. Caryophyllaceae!), amely Superrosidae és Superasteridae testvérkládokra válik.",
              innovations: ["Pentamer virág (csésze + párta)", "5 vagy 2×5 porzó", "Összetett trikolpát/triporát pollen"],
              synapomorphies: ["A Gunnerales után szétválik Superrosidae és Superasteridae testvérkládokra."],
              genera: [],
              children: [
                {
                  id: "superrosidae",
                  name: "Superrosidae",
                  hun: "Szabadszirmú, 2 porzókörös főág",
                  group: "angio",
                  subGroup: "superrosidae",
                  tick: "Szabadszirmú, 2 kör, 2 integumentum",
                  quickTake: "Jellemzően szabadszirmú pártájuk (ritka kivétel a forrtszirmú Cucurbitaceae!), 2 porzókörük, 2 integumentumuk és sokmagvú endospermiumuk van.",
                  innovations: ["Ált. pálhás, 2 porzókör, szabadszirmú párta", "2 integumentum, crassinucellate ovulum, sokmagvú endospermium"],
                  synapomorphies: ["ElovSokf13 23. dia: (Caryophyllales, Santalales), (Saxifragales, Vitaceae) és Rosidae."],
                  genera: [],
                  children: [
                    {
                      id: "caryo_santa",
                      name: "Caryophyllales (13 137) + Santalales (2464)",
                      hun: "Szegfűvirágúak & Szantálfavirágúak",
                      group: "angio",
                      subGroup: "superrosidae",
                      tick: "Betalain, CAM & rovarevés",
                      innovations: ["Betalainok, CAM fotoszintézis, sótűrés, centrális placentáció (Caryophyllales)", "Rovarevő klád (Drosera, Nepenthes) vs. szukkulensek (Cactaceae)", "Parazitizmus (Santalales)"],
                      synapomorphies: ["Caryophyllales 2 testvérága: (rovarevők + Polygonaceae/Plumbaginaceae) vs. (Caryophyllaceae, Amaranthaceae, Aizoaceae, Cactaceae)."],
                      genera: ["Dianthus", "Drosera", "Nepenthes", "Opuntia", "Carnegiea", "Portulaca", "Balanophora"],
                      genusRoles: {
                        Drosera: "rovarevő klád ragadós mirigyszőrökkel",
                        Nepenthes: "kancsós rovarevő a Caryophyllales-ben"
                      }
                    },
                    {
                      id: "sax_vit",
                      name: "Saxifragales (2894) + Vitaceae (1000)",
                      hun: "Kőtörőfüvek & Szőlőfélék",
                      group: "angio",
                      subGroup: "superrosidae",
                      tick: "CAM pozsgások & liánok",
                      innovations: ["CAM fotoszintézis (éjjeli CO₂-felvétel)", "Lián habitus (Vitaceae)"],
                      synapomorphies: ["A Rosidae melletti korai Superrosidae-ág (ElovSokf13 23., 29. dia)."],
                      genera: ["Crassula", "Parthenocissus"]
                    },
                    {
                      id: "rosidae_node",
                      name: "Rosidae (~102 000 faj)",
                      hun: "(Geraniales + Myrtales) + (Fabidae + Malvidae)",
                      group: "angio",
                      subGroup: "superrosidae",
                      tick: "Rosidae főklád",
                      quickTake: "A Superrosidae legnagyobb kládja: bázisán a (Geraniales, Myrtales) testvércsoport, majd a Fabidae és a Malvidae.",
                      innovations: ["18S rDNS & rbcL támogatottság", "Szélbeporzásos redukciók több vonalon (Urticaceae, Fagaceae)"],
                      synapomorphies: ["((Geraniales, Myrtales), (Fabidae, Malvidae))."],
                      genera: [],
                      children: [
                        {
                          id: "geran_myrt",
                          name: "Geraniales (840) + Myrtales (14 700)",
                          hun: "Gólyaorrvirágúak & Mirtuszvirágúak",
                          group: "angio",
                          subGroup: "superrosidae",
                          tick: "Geraniales + Myrtales",
                          innovations: ["Illóolajtartók és sajátos toktermések (Pelargonium, Geranium)", "Gazdag porzókör (Myrtus, Darwinia)"],
                          synapomorphies: ["Testvérág a Fabidae + Malvidae klád mellett (ElovSokf13 23. dia)."],
                          genera: ["Geranium", "Pelargonium", "Myrtus", "Darwinia"]
                        },
                        {
                          id: "fabidae",
                          name: "Fabidae (40 900 faj)",
                          hun: "Fabales, Rosales, Cucurbitales, Fagales",
                          group: "angio",
                          subGroup: "superrosidae",
                          tick: "N₂-kötő szimbionták!",
                          quickTake: "Ide tartozik az ún. nitrogénkötő (N-) klád: ezekben a rendekben jelent meg a gyökérgümős N₂-kötő baktériumszimbiózis hajlama (Cucurbitaceae: forrt párta kivétel!).",
                          innovations: ["Nitrogénkötő baktérium-szimbiózis hajlama (N-klád)", "Szélbeporzásra redukált virág (Urticaceae, Fagaceae)"],
                          synapomorphies: ["A Malvidae közvetlen testvére."],
                          genera: ["Vicia", "Calliandra", "Rubus", "Urtica", "Begonia", "Ecballium", "Quercus", "Betula"]
                        },
                        {
                          id: "malvidae",
                          name: "Malvidae (41 340 faj)",
                          hun: "Brassicales, Sapindales, Malvales, Oxalidales, Malpighiales",
                          group: "angio",
                          subGroup: "superrosidae",
                          tick: "Mustárolaj / tejnedv / óriásvirág",
                          innovations: ["Glükozinolátok (Brassicales)", "Összenőtt porzócső (Malvales)", "Tejnedv & parazitizmus (Euphorbia, Rafflesia)"],
                          synapomorphies: ["A Rosidae másik csúcskládja a Fabidae mellett."],
                          genera: ["Raphanus", "Lunaria", "Hibiscus", "Acer", "Ailanthus", "Oxalis", "Linum", "Euphorbia", "Rafflesia", "Viola"],
                          genusRoles: { Rafflesia: "1 méteres élősködő óriásvirág (Malpighiales)" }
                        }
                      ]
                    }
                  ]
                },
                {
                  id: "superasteridae",
                  name: "Superasteridae (119 800 faj)",
                  hun: "Berberidopsidales → Asteridae (forrtszirmú főág)",
                  group: "angio",
                  subGroup: "superasteridae",
                  tick: "Forrt párta, 1 kör, iridoidok",
                  quickTake: "Forrtszirmú virág, mindössze 1 porzókör, 1 integumentum, vékonyfalú nucellus (tenuinucellate), sejtes endospermium és iridoidok.",
                  innovations: ["1 porzókör (szirmok számával egyező vagy kevesebb)", "1 integumentum, tenuinucellate ovulum, sejtes endospermium", "Iridoidok"],
                  synapomorphies: ["ElovSokf13 16., 23. dia: Berberidopsidales → Asteridae ((Cornales, Ericales), (Lamiidae, Campanulidae))."],
                  genera: [],
                  children: [
                    {
                      id: "berberidopsidales",
                      name: "Berberidopsidales",
                      hun: "Superasteridae legbazálisabb ága",
                      group: "angio",
                      subGroup: "superasteridae",
                      tick: "Bazális Superasteridae",
                      innovations: ["Az Asteridae előtti legelső leágazás"],
                      synapomorphies: ["ElovSokf13 16. és 23. dia („B.”): a teljes Asteridae testvércsoportja."],
                      genera: []
                    },
                    {
                      id: "asteridae_node",
                      name: "Asteridae",
                      hun: "(Cornales + Ericales) + (Lamiidae + Campanulidae)",
                      group: "angio",
                      subGroup: "superasteridae",
                      tick: "Valódi forrtszirmúak",
                      quickTake: "Bázisán a (Cornales, Ericales) testvérág áll, majd kettéválik a kései (Lamiidae) és a korai forrtszirmúságú (Campanulidae) kládokra.",
                      innovations: ["Forrtszirmú párta (korai vs. kései ontogenezissel)"],
                      synapomorphies: ["((Cornales, Ericales), (Lamiidae, Campanulidae))."],
                      genera: [],
                      children: [
                        {
                          id: "corn_eric",
                          name: "Cornales (700) + Ericales (12 770)",
                          hun: "Somvirágúak & Hangavirágúak",
                          group: "angio",
                          subGroup: "superasteridae",
                          tick: "Cornales + Ericales",
                          innovations: ["Korai forrtszirmú átmenet az Asteridae tövén"],
                          synapomorphies: ["Testvérág a (Lamiidae + Campanulidae) mellett (ElovSokf13 23. dia)."],
                          genera: ["Cornus", "Primula", "Erica"]
                        },
                        {
                          id: "lamiidae",
                          name: "Lamiidae (60 128 faj)",
                          hun: "Gentianales, Lamiales, Solanales, Boraginales",
                          group: "angio",
                          subGroup: "superasteridae",
                          infoTermId: "lamiidae",
                          tick: "KÉSEI forrtszirmúság",
                          quickTake: "Kései forrtszirmúság: a szirmok először külön kezdeményként jelennek meg, és csak később nőnek össze pártacsővé.",
                          innovations: ["Kései forrtszirmúság (külön szirom-primordiumok fúziója)", "Zigomorfia miatt csökkenő porzószám"],
                          synapomorphies: ["A Campanulidae testvére."],
                          genera: ["Gentiana", "Pachypodium", "Sesamum", "Hyoscyamus", "Borago", "Echium"]
                        },
                        {
                          id: "campanulidae",
                          name: "Campanulidae (46 200 faj)",
                          hun: "Aquifoliales, Apiales, Asterales, Dipsacales",
                          group: "angio",
                          subGroup: "superasteridae",
                          infoTermId: "campanulidae",
                          tick: "KORAI forrtszirmúság",
                          quickTake: "Korai forrtszirmúság: a szirmok egyetlen közös merisztémagyűrűből emelkednek ki — ide tartoznak a fészkesek (Asterales).",
                          innovations: ["Korai forrtszirmúság (egy merisztémagyűrűből különülnek a szirmok)", "Fészekvirágzat (Asterales)"],
                          synapomorphies: ["A növényvilág egyik legfajgazdagabb rendje az Asterales (38 675 faj)."],
                          genera: ["Aster", "Campanula", "Dendrosenecio", "Daucus", "Hedera", "Eryngium", "Dipsacus", "Sambucus", "Linnaea"]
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
    }
  ],

  TIMELINE_MILESTONES: [
    {
      id: "tl-arch",
      timeMa: 1500,
      timeLabel: "1,6–1,45 Ga",
      era: "Mezoproterozoikum",
      title: "Elsődleges kloroplasztisz kialakulása",
      group: "Archaeplastida (Cyanophora, Bangiomorpha)",
      innovations: ["2 membrános plasztisz cianobaktériumból", "Fikobiliszómák"],
      detail: "Egyszeri szimbiogenezis után szétválik a Glaucophyta (még mureines plasztisz), a Rhodophyta (1,05–1,2 Ga Bangiomorpha) és a Viridiplantae.",
      treeId: "master_plants",
      nodeId: "arch_master"
    },
    {
      id: "tl-viridi",
      timeMa: 1000,
      timeLabel: "~1,0 Ga",
      era: "Neoproterozoikum",
      title: "Zöld növények szétválása (Chlorophyta & Streptophyta)",
      group: "Viridiplantae (Chlamydomonas, Ulva, Chara)",
      innovations: ["Klorofill a+b", "Plasztisz-keményítő", "Fikoplaszt vs. Fragmoplaszt"],
      detail: "A Chlorophyta fikoplaszttal, míg az édesvízi Streptophyta fragmoplaszttal osztódik (utóbbiból származnak a szárazföldi növények).",
      treeId: "green_land",
      nodeId: "agf_root"
    },
    {
      id: "tl-embryo",
      timeMa: 470,
      timeLabel: "~470–450 Ma",
      era: "Ordovícium",
      title: "Szárazföldre lépés — Embryophyta & tetrád spórák",
      group: "Embryophyta (LEMCA → Mohák & elődök)",
      innovations: ["Embrió az anyanövényen", "Sporopollenines spórafal (~450 Ma)", "Kutikula"],
      detail: "Az édesvízi Coleochaete/Zygnematophyceae rokonságból megjelenik a diploid sporofiton (diplohaplonta ciklus) és az első szárazföldi mohák.",
      treeId: "bryophytes",
      nodeId: "mono_bryo"
    },
    {
      id: "tl-myco",
      timeMa: 432,
      timeLabel: "444–419 Ma",
      era: "Szilur",
      title: "Ózonpajzs, mikorrhiza & elágazó sporofiton",
      group: "Polysporangiophyta (Cooksonia, Aglaophyton)",
      innovations: ["Elágazó sporofiton (432 Ma Cooksonia)", "Sztómák (445 Ma)", "Arbuszkuláris mikorrhiza (410–450 Ma)"],
      detail: "A sziluri ózonpajzs UV-védelme és a Glomeromycota gombaszimbiózis tette lehetővé a magasabb hajtások megjelenését.",
      treeId: "pteridophytes",
      nodeId: "polysporangiophyta"
    },
    {
      id: "tl-tracheo",
      timeMa: 410,
      timeLabel: "415–385 Ma",
      era: "Alsó–Középső devon",
      title: "Tracheophyta, Mikrofillum & Makrofillum",
      group: "Lycopodiophyta (Asteroxylon) & Euphyllophyta (Psilophyton)",
      innovations: ["S- és G-típusú sejtfalvastagodás", "Mikrofillum (enációból)", "Makrofillum (telóma-planáció)"],
      detail: "A Rhynie kovás rétegekben (Aglaophyton, Horneophyton, Rhynia) dokumentált szállítónyalábok; kettéválnak a korpafüvek és a valódi levelűek.",
      treeId: "pteridophytes",
      nodeId: "tracheophyta"
    },
    {
      id: "tl-ligno",
      timeMa: 380,
      timeLabel: "~390–360 Ma",
      era: "Középső–Felső devon",
      title: "Bifaciális kambium & az első magkezdemények",
      group: "Lignophyta → Progymnospermae (Archaeopteris) → Elkinsia",
      innovations: ["Másodlagos fásodás (megelőzte a magot!)", "Integumentum & lagenosztóma", "Heterospória → endospória"],
      detail: "Először alakult ki a fás szár (Archaeopteris még spórával!), majd a felső devonban a telómák összenövéséből az integumentumos magkezdemény (~370 Ma).",
      treeId: "gymnosperms",
      nodeId: "apo_spermatophyta"
    },
    {
      id: "tl-carbon",
      timeMa: 315,
      timeLabel: "~320–290 Ma",
      era: "Karbon–Perm",
      title: "Karbon óriás-harasztok & Mai Nyitvatermők",
      group: "Lepidodendrales, Calamites, Acrogymnospermae (Cycas, Ginkgo, Voltziales)",
      innovations: ["Konvergens mag (†Lepidocarpon)", "Összetett női toboz (†Voltziales)", "Zoidogámia → Szifonogámia"],
      detail: "Kialakulnak a mai nyitvatermő főágak (~315 Ma): Cycadophyta, Ginkgo, és a fenyők ősi Voltziales tobozai.",
      treeId: "gymnosperms",
      nodeId: "acrogymnospermae"
    },
    {
      id: "tl-jurassic",
      timeMa: 195,
      timeLabel: "Triász–Jura (~200–145 Ma)",
      era: "Mezozoikum",
      title: "Araucariaceae virágkor & Zárvatermő-elődök",
      group: "Wollemia-rokonok, Caytonia, LAngCA (~200 Ma)",
      innovations: ["Kupulás ősi magház-analóg (†Caytonia)", "Gnepine szifonogámia & tracheák (Gnetophyta)"],
      detail: "A jura kori Wollemia-rokonok virágzása mellett megjelennek a zárvatermők közvetlen fosszilis elődei (Caytonia).",
      treeId: "angio_basal_mono",
      nodeId: "pan_angio"
    },
    {
      id: "tl-angio",
      timeMa: 135,
      timeLabel: "140–125 Ma",
      era: "Alsó kréta",
      title: "Zárvatermők robbanásszerű megjelenése",
      group: "Angiospermae (Archaefructus, Amborella, Nymphaeales, Monocots)",
      innovations: ["Zárt magház (termés)", "Virág & kettős megtermékenyítés (3n)", "Trachea & rostacső", "1 sziklevél (Monocots)"],
      detail: "Korona ~140 Ma; Archaefructus & Montsechia (130–125 Ma). Az ősi ágak még 1 nyílású (monoszulkát) pollennel rendelkeznek.",
      treeId: "angio_basal_mono",
      nodeId: "angio_base"
    },
    {
      id: "tl-eudicot",
      timeMa: 105,
      timeLabel: "110–100 Ma",
      era: "Középső kréta",
      title: "Trikolpát pollen & Pentapetalae (és páfrány-radiáció)",
      group: "Eudicotyledoneae → Pentapetalae (Superrosidae, Superasteridae) & Leptosporangiatae",
      innovations: ["Trikolpát (3 nyílású) pollen", "Pentamer (5-ös) virág", "Forrt párta (korai vs. kései)", "Leptosporangiatae radiáció"],
      detail: "Középső krétában jelenik meg a trikolpát pollen; ekkor alakul ki a mai fák és lágyszárúak zömét adó Pentapetalae és a modern páfrányok.",
      treeId: "eudicots",
      nodeId: "eudicot_root"
    },
    {
      id: "tl-ceno",
      timeMa: 55,
      timeLabel: "66–0 Ma",
      era: "Kainozoikum",
      title: "K-Pg utáni pázsitfű- és orchidea-diverzifikáció",
      group: "Poaceae, Orchidaceae, Asterales",
      innovations: ["Fűfélék füzérkéje & monoporát pollen", "Orchideák labelluma & obligát mikorrhiza", "Fészekvirágzat (Asterales)"],
      detail: "A kréta végi kihalás (66 Ma) után válnak dominánssá az egyszikű füvek, orchideák és a fészkesvirágzatúak.",
      treeId: "angio_basal_mono",
      nodeId: "commelinidae"
    }
  ],

  EVOLUTION_TRACKS: [
    {
      id: "tr-body",
      title: "1. A növényi test és szállítószövet felépítése",
      subtitle: "Hogyan vált az édesvízi algafonálból 100 méteres fás szárú növény?",
      steps: [
        { title: "Fragmoplaszt (Streptophyta)", desc: "Az új sejtfal az orsófonalakkal párhuzamosan képződik — ez teszi lehetővé a valódi szövetes növekedést.", treeId: "green_land", nodeId: "streptophyta_det" },
        { title: "Embrió, kutikula & nem-edényes test (Mohák)", desc: "Cauloid, phylloid, rhizoid; sztómák és egyszerű szállítósejtek (leptóma/hidróma a Polytrichum-ban).", treeId: "bryophytes", nodeId: "mono_bryo" },
        { title: "S- és G-típusú falvastagodás (Tracheophyta)", desc: "Aglaophyton még vastagodás nélkül → Rhynia (S-típus) → Gosslingia (G-típus) → mai tömör falvastagodás.", treeId: "pteridophytes", nodeId: "tracheophyta" },
        { title: "Mikrofillum vs. Makrofillum", desc: "Lycopodiophyta: enációból levélrés nélküli mikrofillum; Euphyllophyta: telómák planációja + térkitöltése = makrofillum.", treeId: "pteridophytes", nodeId: "euphyllophyta" },
        { title: "Bifaciális kambium (Lignophyta)", desc: "Az Archaeopteris már fás törzset növesztett másodlagos xilemmel és floemmel — megelőzve a mag kialakulását!", treeId: "gymnosperms", nodeId: "lignophyta" },
        { title: "Tracheák és rostacsövek (Angiospermae)", desc: "A nyitvatermő tracheidák helyett vízszállító tracheák és rostacsövek (a Gnetophyta konvergensen szintén szerzett tracheát!).", treeId: "angio_basal_mono", nodeId: "angio_base" }
      ]
    },
    {
      id: "tr-repro",
      title: "2. Spórától a Magig, Virágig és Forrt Pártáig",
      subtitle: "A vízhez kötött megtermékenyítés elhagyása és a zárvatermő virág kialakulása.",
      steps: [
        { title: "Izospória → Heterospória → Endospória", desc: "Korpafűféléknél (Selaginella, Isoetes) és másodlagosan a vízipáfrányoknál (Salviniales) megjelenik a kétféle spóra.", treeId: "pteridophytes", nodeId: "isoetophytina" },
        { title: "A mag 9 lépése & Lagenosztóma", desc: "A megaspóra a sporangiumban marad, körülötte telómákból integumentum nő össze (Elkinsia, Hydrasperma).", treeId: "gymnosperms", nodeId: "apo_spermatophyta" },
        { title: "Zoidogámia → Szifonogámia", desc: "Cycas és Ginkgo még csillós spermiummal úszik; a fenyők (Coniferae) és Gnetophyta már pollentömlővel (szifonogámia) termékenyít.", treeId: "gymnosperms", nodeId: "coniferae_sl" },
        { title: "Zárt magház & kettős megtermékenyítés", desc: "Angiospermae: zárt termőlevél (termés) + zigóta (2n) + tápszövet (Nuphar 2n, Mesangiospermae 3n).", treeId: "angio_basal_mono", nodeId: "angio_base" },
        { title: "Monoszulkát → Trikolpát pollen", desc: "Az „ANITA”, Magnoliidae és Monocots 1-nyílású (monoszulkát) pollenjét a középső krétában az Eudicots 3-nyílású (trikolpát) pollenje váltja.", treeId: "eudicots", nodeId: "eudicot_root" },
        { title: "Pentamer virág → Forrt párta (korai vs. kései)", desc: "Pentapetalae (5-ös körök) → Superasteridae: kései forrtszirmúság (Lamiidae) és korai forrtszirmúság (Campanulidae).", treeId: "eudicots", nodeId: "superasteridae" }
      ]
    },
    {
      id: "tr-lifecycle",
      title: "3. Életfázis-váltakozás (Haplonta → Diplohaplonta → Redukált gametofiton)",
      subtitle: "Hogyan tolódott el a hangsúly a haploid (n) nemzedéktől a diploid (2n) sporofiton felé?",
      steps: [
        { title: "Haplonta ősi ciklus (Charophyceae, Zygnematophyceae)", desc: "Csak a zigóta diploid (2n), amely azonnal meiózissal osztódik (a zöldalgák közül az Acetabularia ritka diplonta, az árapály-övi Ulva pedig izomorf diplohaplonta!).", treeId: "green_land", nodeId: "charophyceae" },
        { title: "Diplohaplonta átmenet (Embryophyta eredete)", desc: "A zigóta meiózisának késleltetésével többsejtű diploid embrió és sporofiton alakul ki (Bower interpolációs vs. Zimmermann transzformációs elmélete).", treeId: "green_land", nodeId: "embryo_in_green" },
        { title: "Gametofiton-dominancia (Mohák / Monosporangiophyta)", desc: "A zöld, tartósan tápláló nemzedék a haploid (n) gametofiton; a sporofiton (2n) rajta élő, elágazás nélküli spóratok.", treeId: "bryophytes", nodeId: "mono_bryo" },
        { title: "Sporofiton-dominancia & szabad előtelep (Harasztok)", desc: "A 2n sporofiton önálló, elágazó növénnyé válik; az izospóriás harasztok előtelepe apró, zöld vagy föld alatti mikotróf.", treeId: "pteridophytes", nodeId: "tracheophyta" },
        { title: "Endospória & heterospória (Selaginella, Isoetes, Salviniales)", desc: "A hím- és női gametofiton a spórafalon belül marad (endospória) — ez készíti elő a magkezdeményt.", treeId: "pteridophytes", nodeId: "isoetophytina" },
        { title: "Erősen redukált gametofiton a magban (Magvasok & Zárvatermők)", desc: "A női gametofiton a magkezdeményben marad (nyitvatermők: 1n endospermium; zárvatermők: 8 mag/7 sejt + 3n endospermium), a hím pedig 2–3 sejtes pollen.", treeId: "angio_basal_mono", nodeId: "mesangiospermae" }
      ]
    },
    {
      id: "tr-stele",
      title: "4. Sztéle-típusok evolúciója (Proto → Aktino → Szifono/Diktio → Eusztéle)",
      subtitle: "A központi nyalábhenger átalakulása a valódi levelek és a másodlagos vastagodás megjelenésével.",
      steps: [
        { title: "Kezdetleges nyaláb & Protosztéle (Aglaophyton, Rhynia, Psilophyton)", desc: "Tömör központi xilemhenger bél nélkül, amelyet körben floem vesz körül (haplosztéle).", treeId: "pteridophytes", nodeId: "polysporangiophyta" },
        { title: "Aktinosztéle (Lycopodiophyta: Asteroxylon, Lycopodium)", desc: "Csillag alakúan karéjos xilemtest a szár közepén; a mikrofillumokhoz levélrés nélkül fut ki nyaláb.", treeId: "pteridophytes", nodeId: "lycopodiophyta" },
        { title: "Szifonosztéle (Monilophyta: Zsurlók & őspáfrányok)", desc: "A központi henger belsejében parenchimás bél alakul ki (ektofloikus vagy amfifloikus gyűrű).", treeId: "pteridophytes", nodeId: "monilophyta" },
        { title: "Diktiosztéle (Leptosporangiatae páfrányok)", desc: "A nagy makrofillumok sűrű levélrései (leaf gaps) miatt a szifonosztéle hálózatosan külön merisztélákra tagolódik.", treeId: "pteridophytes", nodeId: "leptosporangiatae" },
        { title: "Eusztéle & bifaciális kambium (Lignophyta → Nyitvatermők & Kétszikűek)", desc: "Gyűrűbe rendezett különálló nyalábok bél körül — ez teszi lehetővé a másodlagos fásodást.", treeId: "gymnosperms", nodeId: "lignophyta" },
        { title: "Ataktosztéle — szórt nyalábok (Monocotyledoneae, Nymphaeales)", desc: "Kambium nélküli, alapállományban szórtan elhelyezkedő zárt edénynyalábok (egyszikűek tipikus szárszerkezete).", treeId: "angio_basal_mono", nodeId: "monocots" }
      ]
    }
  ],

  SYMBIOSIS_LINKS: [
    {
      type: "1° Kloroplasztisz",
      donor: "Ősi Cyanobacterium",
      recipient: "Archaeplastida őse",
      result: "2 membrános kloroplasztisz (~1,5 Ga)",
      detail: "Glaucophyta (még mureines), Rhodophyta (fikoeritrin), Viridiplantae (kl-a+b).",
      treeId: "master_plants", nodeId: "arch_master"
    },
    {
      type: "Szárazföldi mikorrhiza",
      donor: "Glomeromycota gombák",
      recipient: "Embryophyta (~80% ma is!)",
      result: "Arbuszkuláris mikorrhiza (410–450 Ma)",
      detail: "Foszfor és víz felvétele szerves tápanyagért cserébe — kulcsa volt a szárazföld meghódításának (pl. Aglaophyton).",
      treeId: "green_land", nodeId: "embryo_in_green"
    },
    {
      type: "Cianobaktérium-szimbiózis",
      donor: "Nostoc (N₂-kötő cianobaktérium)",
      recipient: "Anthoceros (becősmoha) • Cycadophyta korallgyökér • Azolla",
      result: "Nitrogénellátás szimbiózisból",
      detail: "Több független növényi ágban is kialakult N₂-kötő partnerkapcsolat.",
      treeId: "bryophytes", nodeId: "antho_b"
    },
    {
      type: "Bakteriális N₂-kötés",
      donor: "Nitrogénkötő baktériumok (pl. Rhizobium)",
      recipient: "Fabidae klád (Fabales, Rosales, Cucurbitales, Fagales)",
      result: "Gyökérgümős N-kötés hajlama",
      detail: "Az úgynevezett nitrogénkötő (N-) klád szünapomorfiára hajlamosító adottsága a Superrosidae-n belül.",
      treeId: "eudicots", nodeId: "fabidae"
    }
  ],

  MATRICES: [
    {
      id: "mat-plant-grades",
      title: "Növényi Főcsoportok Összehasonlítása (ElovSokf3–13)",
      headers: ["Csoport", "Domináns nemzedék", "Szállítószövet & levél", "Szaporodás & spóra/pollen"],
      rows: [
        ["Mohák (Monosporangiophyta)", "Gametofiton (n), elágazás nélküli sporofiton (2n)", "Nincs valódi edénynyaláb (max. leptóma/hidróma); phylloid", "Izospóra (v. homoiospória), vízhez kötött ostoros hímivarsejt"],
        ["Lycopodiophyta (Korpafüvek)", "Sporofiton (2n)", "Aktinosztéle / protosztéle; mikrofillum (levélrés nélkül)", "Izospóra (Lycopodium) vagy heterospória (Selaginella, Isoetes); 2-ostoros"],
        ["Monilophyta (Zsurlók, Páfrányok)", "Sporofiton (2n)", "Szifono- / diktiosztéle; makrofillum (levélréssel)", "Túlnyomórészt izospóra (kiv. Salviniales 2° heterospória); sokostoros"],
        ["Acrogymnospermae (Nyitvatermők)", "Sporofiton (2n), redukált gametofiton", "Eusztéle + bifaciális kambium, tracheida (Gnetophyta: trachea is!)", "Magkezdemény szabadon; 1n endospermium; zoidogámia (Cycas, Ginkgo) → szifonogámia"],
        ["Angiospermae (Zárvatermők)", "Sporofiton (2n), erősen redukált gametofiton", "Eusztéle, trachea & rostacső", "Zárt magház (termés), kettős megtermékenyítés (3n), monoszulkát → trikolpát pollen"]
      ]
    },
    {
      id: "mat-superclades",
      title: "Superrosidae vs. Superasteridae Összehasonlítás (ElovSokf13, 24. dia)",
      headers: ["Bélyeg", "Superrosidae", "Superasteridae"],
      rows: [
        ["Pálha", "Gyakori", "Kevéssé jellemző"],
        ["Porzókörök száma", "Általában 2 kör (pl. 2×5)", "Általában 1 kör (porzók ≤ szirmok)"],
        ["Párta összenövése", "Általában szabadszirmú", "Általában forrtszirmú (Lamiidae: kései; Campanulidae: korai)"],
        ["Integumentumok száma", "Általában 2 (kiv. pl. Fagales)", "Általában 1"],
        ["Nucellus (megasporangium)", "Ált. 2–több sejtsor (crassinucellate)", "1 sejtsor (tenuinucellate, vékonyfalú)"],
        ["Endospermium típusa", "Általában sokmagvú (nukleáris)", "Általában sejtes (celluláris)"],
        ["Iridoidok (kémia)", "Ritkák", "Gyakoriak"]
      ]
    }
  ],

  PARAPHYLY_TRAPS: [
    {
      title: "1. „Gnetophyta” mint külön törzs vs. „Gnepine” klád",
      wrong: "A Gnetophyta a zárvatermők testvére (régi Anthophyta-elmélet) a tracheák és a kettős megtermékenyítés miatt.",
      truth: "A molekuláris fák (3 gén/3 genom) alapján a Gnetophyta beékelődik a fenyőkbe, mint a Pinaceae közvetlen testvére („gnepine” klád)! A tracheák és kettős megtermékenyítés konvergencia.",
      treeId: "gymnosperms", nodeId: "gnepine"
    },
    {
      title: "2. Régi „Taxodiaceae” vs. Cupressaceae",
      wrong: "A Sequoia, Metasequoia és Taxodium külön családba (Taxodiaceae) tartozik a Cupressus-tól.",
      truth: "A Cupressoideae+Callitroideae a Taxodium és Cunninghamia ágain belül ered — a régi „Taxodiaceae” parafiletikus, ma mind a Cupressaceae része.",
      treeId: "gymnosperms", nodeId: "cupressaceae_clade"
    },
    {
      title: "3. „Lemnaceae” (békalencsék) az Araceae-ben",
      wrong: "A Lemna és Wolffia külön család redukált vízi testük miatt.",
      truth: "Beékelődnek az Araceae (kontyvirágfélék) családba az Alismatales renden belül.",
      treeId: "angio_basal_mono", nodeId: "alismatales"
    },
    {
      title: "4. „Psilotaceae” mint ősi Rhynia-rokon",
      wrong: "A levéltelen, gyökértelen Psilotum közvetlen devon kori ősharaszt.",
      truth: "Molekulárisan az Ophioglossales testvércsoportja a Monilophyta kládon belül — másodlagosan redukált páfrány!",
      treeId: "pteridophytes", nodeId: "psilo_ophio"
    },
    {
      title: "5. „Charophyta”, „Bryophytes”, „Pteridophytes”, „Dicots”, „ANITA”",
      wrong: "Valódi monofiletikus kládok.",
      truth: "Parafiletikus fokozatok, mert kihagyják a belőlük eredő nagyobb leszármazott kládokat (Embryophyta, Spermatophyta, Monocots). Kivétel: Li et al. (2020) szerint a mohák alkothatnak monofiletikus kládot (Anthocerotophyta + Setaphyta)!",
      treeId: "bryophytes", nodeId: "mono_bryo"
    }
  ],

  QUIZ_QUESTIONS: [
    {
      q: "Melyik klád közös szünapomorfiája a trikolpát (3 nyílású) pollen megjelenése a középső krétában?",
      options: ["Magnoliidae", "Monocotyledoneae", "Eudicotyledoneae", "Pentapetalae"],
      answer: 2,
      explain: "Az „ANITA” fokozat, a Magnoliidae és a Monocotyledoneae ősi monoszulkát (1 nyílású) pollennel rendelkeznek; a trikolpát pollen az Eudicotyledoneae szünapomorfiája.",
      treeId: "eudicots", nodeId: "eudicot_root"
    },
    {
      q: "A molekuláris (3 gén/3 genom) fák alapján melyik család a Gnetophyta közvetlen testvércsoportja?",
      options: ["Cupressaceae", "Pinaceae („gnepine” klád)", "Cycadophyta", "Angiospermae"],
      answer: 1,
      explain: "A Gnetophyta (Ephedra, Welwitschia, Gnetum) a Pinaceae testvércsoportja („gnepine” klád).",
      treeId: "gymnosperms", nodeId: "gnepine"
    },
    {
      q: "Melyik megállapítás igaz a Lignophyta evolúciójára?",
      options: [
        "A mag kialakulása megelőzte a másodlagos vastagodást",
        "A másodlagos vastagodás (bifaciális kambium) megelőzte a mag kialakulását",
        "A Cycadophyta már szifonogám pollentömlővel termékenyít",
        "Az Amborella fatestében fejlett tracheák vannak"
      ],
      answer: 1,
      explain: "A „Progymnospermae” (pl. Archaeopteris) már rendelkezett bifaciális kambiummal (fás törzzsel), miközben még spórával szaporodott — a mag csak később jelent meg.",
      treeId: "gymnosperms", nodeId: "lignophyta"
    },
    {
      q: "Melyik páfrányrendre jellemző a másodlagos heterospória ÉS az endospóriás gametofiton (zárt sporokarpiummal)?",
      options: ["Osmundales", "Polypodiales (kiv. Platyzoma exospóriával)", "Salviniales", "Marattiales"],
      answer: 2,
      explain: "A Leptosporangiatae túlnyomórészt izospóriás; a heterospória + endospória a vízipáfrányok (Salviniales: Salvinia, Marsilea) jellemzője (a Platyzoma a Polypodiales-ben szintén heterospóriás, de exospóriás!).",
      treeId: "pteridophytes", nodeId: "leptosporangiatae"
    },
    {
      q: "Mi különbözteti meg a Lamiidae és a Campanulidae kládokat a forrtszirmúságban?",
      options: [
        "Lamiidae: kései forrtszirmúság (külön primordiumok fúziója); Campanulidae: korai (egy merisztémagyűrű)",
        "Lamiidae mindig szabadszirmú; Campanulidae forrtszirmú",
        "Lamiidae: 2 porzókör; Campanulidae: 1 porzókör",
        "Lamiidae csak egyszikűekben fordul elő"
      ],
      answer: 0,
      explain: "Mindkettő a Superasteridae része, de a Lamiidae-nél a szirmok külön kezdeményekből nőnek össze később, míg a Campanulidae-nél korán, gyűrűként indulnak.",
      treeId: "eudicots", nodeId: "superasteridae"
    }
  ]
};


// Fogalomtár & Ábra-útmutató: Az Élővilág Sokfélesége I. — Növények (ElovSokf1–13)
// Kizárólag kládok, törzsek, osztályok, rendek, családok és kulcsgénuszok — fajnevek nélkül!

window.ATLAS_GLOSSARY = {
  CATEGORIES: [
    { id: "kladisztika", label: "Kladisztika & Ábrák" },
    { id: "sejt_plasztisz", label: "Sejt & Plasztisz" },
    { id: "szallito_test", label: "Test, Szövetek & Sztéle" },
    { id: "spora_mag", label: "Spóra, Mag & Életciklus" },
    { id: "virag_pollen", label: "Virág, Pollen & Zárvatermők" }
  ],

  DIAGRAM_GUIDES: {
    master_plants: {
      title: "1. Nagy kép (Archaeplastida) — A teljes növényi törzsfa térképe",
      howToRead: "Balról jobbra haladva az egyszeri elsődleges endoszimbiózistól (Archaeplastida) követheted a három nagy ág (Glaucophyta, Rhodophyta, Viridiplantae) szétválását, majd a zöld ágon a szárazföldre lépés és a mag/virág nagy csomópontjait.",
      keyTakeaway: "A zárvatermők és nyitvatermők ugyanannak a mélyen gyökerező zöld ágnak (Streptophyta → Embryophyta → Euphyllophyta → Spermatophyta) a csúcsán ülnek.",
      watchOut: "A sárga „parafiletikus” jelölésű csoportok („Algák”, „Harasztok”, „Kétszikűek”) nem valódi kládok, hanem egymás után leágazó evolúciós fokozatok."
    },
    green_land: {
      title: "2. Zöldalgák & Szárazföld — A kétféle sejtosztódástól a szárazföldig",
      howToRead: "Az ős zöld ostorosoknál (AGF) a fa két fő ágra hasad: fentről a tengeri/édesvízi Chlorophyta (fikoplaszt), alulról a tisztán édesvízi Streptophyta (fragmoplaszt), amelynek végén az Embryophyta áll.",
      keyTakeaway: "A szárazföldre lépés édesvízből történt (Coleochaete és Zygnematophyceae áll legközelebb a szárazföldi növényekhez), és a fragmoplaszt tette lehetővé a valódi szövetek kialakulását.",
      watchOut: "A „Charophyta” és a „Prasinophytes” csak összefoglaló nevek (fokozatok): a Chara nem a közvetlen testvére a szárazföldi növényeknek, hanem távolabb ágazik le, mint a Coleochaete."
    },
    bryophytes: {
      title: "3. Mohák (Monosporangiophyta) — Három nézet (Li 2020 vs. Qiu 2006 vs. Morfológiai 1997)",
      howToRead: "A bal felső gombokkal válthatsz a három fa között: a modern 742 génes elemzés (Li et al. 2020: monofiletikus mohák = Anthocerotophyta + Setaphyta), a 6-génes Qiu et al. (2006: Májmohák → Lombosmohák → Becősmohák → Edényesek) és az 1997-es morfológiai fa (Májmohák → Becősmohák → Lombosmohák + Polysporangiophyta) között.",
      keyTakeaway: "Minden mohánál a haploid (n) gametofiton a domináns, a diploid (2n) sporofiton pedig soha nem ágazik el és egyetlen spóratokot visel rajta.",
      watchOut: "Ne keverd össze a három törzset és a három fát: a májmohákban olajtest és elatera van (nincs sztóma, nincs columella), a becősmohákban pyrenoida és Nostoc, a lombosmohákban perisztómium és többsejtes rizoid (a Sphagnum/Andreaea nyele pedig gametofiton-eredetű pseudopodium!)."
    },
    pteridophytes: {
      title: "4. Harasztok — A mikrofillum és a makrofillum kettéválása",
      howToRead: "A Cooksonia/Aglaophyton elágazó, de még vastagodásmentes hajtásától a Tracheophyta (S- és G-falvastagodás) két nagy útra válik: fent a mikrofillumos korpafüvek (Lycopodiophyta), lent a makrofillumos valódi levelűek (Euphyllophyta).",
      keyTakeaway: "A „harasztok” parafiletikusak, mert az Euphyllophyta kettéválik a páfrányok-zsurlók (Monilophyta) és a magvas növények (Spermatophyta) ágára — a páfrány közelebb áll a fenyőhöz, mint a korpafűhöz!",
      watchOut: "A Psilotum nem ősi Rhynia-maradvány, hanem másodlagosan levél- és gyökérmentessé redukált páfrány az Ophioglossales mellett; a Salviniales (endospória) mellett a Pteridaceae családba tartozó Platyzoma is heterospóriás (de exospóriával!)."
    },
    gymnosperms: {
      title: "5. Nyitvatermők — (Cycadophyta, (Ginkgo, Coniferae s.l.)) és a „Gnepine” klád",
      howToRead: "A Lignophyta tövén (bifaciális kambium + eusztéle) még spórás †Progymnospermae fák állnak, majd az Elkinsia-sorozaton át alakul ki a magkezdemény. Az Acrogymnospermae-n belül a Cycadophyta leválása után a Ginkgo és a Coniferae s.l. testvércsoport, utóbbi pedig Cupressophyta ((Araucariaceae+Podocarpaceae) + (Sciadopitys + (Taxaceae+Cupressaceae))) és „Gnepine” (Pinaceae + Gnetophyta) ágra válik.",
      keyTakeaway: "A fás szár megelőzte a magot, a szaporodás pedig a csillós spermiumtól (zoidogámia: Cycadophyta, Ginkgo) a pollentömlő felé (szifonogámia: Coniferae s.l.) halad.",
      watchOut: "A Gnetophyta nem a zárvatermők testvére, hanem a Pinaceae közvetlen testvére („gnepine” klád); a régi „Taxodiaceae” beolvadt a Cupressaceae-ba, és a Taxaceae-tag Cephalotaxus-nál nincs arillus!"
    },
    angio_basal_mono: {
      title: "6. Bazális Zárvatermők & Egyszikűek — Az „ANITA”-létrától a 2024-es Egyszikű-fáig",
      howToRead: "A fosszilis †Caytonia kupulájától indulva az „ANITA” fokozat lépcsőzetesen válik le (Amborella → Nymphaeales → Austrobaileyales → Mesangiospermae), majd az egyszikűek (2024-es magi génes létra) az Acorus → Alismatales → (Pandanales+Dioscoreales) → Petrosaviaceae → Lilianae → Commelinidae sorrendben követik egymást.",
      keyTakeaway: "Az ősi zárvatermők fás szárúak és monoszulkát pollenűek; az egyszikűeknél az Araceae már tartalmazza a békalencséket (Lemna, Wolffia), a Commelinidae csúcsán pedig a Poaceae füzérkéje áll.",
      watchOut: "Az Amborella fatestéből még hiányzik a trachea, de 9 magvú embriózsákja ellenére már 3n az endospermiuma; a 2n endospermium (pl. Nuphar) a Nymphaeales sajátja!"
    },
    eudicots: {
      title: "7. Valódi Kétszikűek (Eudicots) — Pentapetalae: Rosidae és Asteridae",
      howToRead: "A Ranunculales és Proteales után a Pentapetalae két főágra oszlik: Superrosidae (Caryophyllales+Santalales, Saxifragales+Vitaceae, majd a Rosidae = (Geraniales+Myrtales) + (Fabidae+Malvidae)) és Superasteridae (bazális Berberidopsidales → Asteridae = (Cornales+Ericales) + (Lamiidae+Campanulidae)).",
      keyTakeaway: "A Superrosidae jellemzően szabadszirmú, 2 porzókörös, 2 integumentumú és crassinucellate; a Superasteridae forrtszirmú, 1 porzókörös, 1 integumentumú, tenuinucellate és iridoidos (Campanulidae: korai, Lamiidae: kései forrtszirmúság).",
      watchOut: "A „kétszikűek” összességében parafiletikusak (csak a trikolpát pollenű Eudicotyledoneae klád!); ráadásul a Caryophyllaceae szirmai nem levéleredetűek, a Cucurbitaceae pedig forrtszirmú kivétel a Superrosidae-ban."
    }
  },

  SECTION_GUIDES: {
    timeline: {
      title: "Hogyan használd a földtörténeti idősíkot?",
      detail: "Az idősík a molekuláris óra és a kulcsfosszíliák (Bangiomorpha, ordovíciumi tetrád spórák, Rhynie-kovaréteg, Archaeopteris, Archaefructus) időrendjébe helyezi az evolúciós újításokat. Kapcsold be a „Teljes idősík (1,6 Ga → 0 Ma)” nézetet az 1,5 milliárd éves ívhez, és kattints bármelyik sorra, hogy a fenti kladogramon is lásd a csomópontot."
    },
    relations: {
      title: "4 evolúciós fejlődési sor & szimbiózisok",
      detail: "Itt 4 nagy evolúciós sorban (test/szállítószövet, spóra/mag/virág, életciklus és sztéle-típusok) követheted végig az átalakulásokat több kladogramon átívelve. Külön kártyák mutatják az élővilágot formáló kulcs-endoszimbiózisokat."
    },
    tables: {
      title: "Összehasonlító mátrixok & Parafiletikus csapdák",
      detail: "A táblázatok egymás mellé teszik az öt fő szárazföldi szintet, valamint a Superrosidae és Superasteridae 7 legfontosabb különbségét (ElovSokf13, 24. dia), külön kártyákon pedig a klasszikus parafiletikus vizsgacsapdákat. Az önellenőrző kérdéseket a „4. Gyakorlás & Kvíz” fülön találod."
    }
  },

  TERMS: [
    // ================= 1. KLADISZTIKA & ÁBRÁK =================
    {
      id: "klad",
      term: "Klád (monofiletikus csoport)",
      aliases: ["klád", "monofiletikus", "monofília", "koronaklád"],
      category: "kladisztika",
      short: "Egy közös ősből és annak kivétel nélkül minden leszármazottjából álló természetes leszármazási egység.",
      detail: "A korszerű filogenetikai rendszertan kizárólag kládokat fogad el érvényes rendszertani egységnek. Egy kládot egyetlen „metszéssel” le lehet választani a fáról, és tagjait közös levezetett bélyegek (szünapomorfiák) tartják össze.",
      analogy: "Olyan családi fotó, amelyen a nagyszülő és az összes gyermeke, unokája szerepel — senki nem maradt le a képről.",
      examTrap: "A „növények” szűk értelemben (Viridiplantae vagy Embryophyta) klád, de a „harasztok”, „algák” és „kétszikűek” NEM kládok, mert kihagynak saját leszármazottakat.",
      seeNodes: [
        { treeId: "master_plants", nodeId: "viridiplantae_master", label: "Viridiplantae" },
        { treeId: "eudicots", nodeId: "eudicot_root", label: "Eudicotyledoneae" }
      ]
    },
    {
      id: "parafiletikus",
      term: "Parafiletikus fokozat (grade)",
      aliases: ["parafiletikus", "parafília", "fokozat", "grade"],
      category: "kladisztika",
      short: "Közös ősből származó csoport, amelyből önkényesen kihagytak egy vagy több erősen megváltozott leszármazotti kládot.",
      detail: "Általában ősi (pleziomorf) bélyegek alapján különítik el, például az „algákat” az embrió hiánya vagy a „kétszikűeket” a két sziklevél alapján. Evolúciós fejlődési fokozatként (grade) szemléletes, de kladisztikai értelemben nem valódi egység.",
      analogy: "Olyan családi fotó, ahonnan azért hagytad ki a külföldre költözött unokát, mert ő már más ruhát hord.",
      examTrap: "A vizsgán gyakori kérdés: az „ANITA”, a „Progymnospermae”, a „Charophyta”, a régi „Taxodiaceae” és a „Dicots” mind parafiletikusak (a mohák viszont Li et al. 2020 szerint lehetnek monofiletikusak!).",
      seeNodes: [
        { treeId: "master_plants", nodeId: "charophytes_grade", label: "„Charophyta” fokozat" },
        { treeId: "angio_basal_mono", nodeId: "amborella", label: "„ANITA” fokozat" }
      ]
    },
    {
      id: "polifiletikus",
      term: "Polifiletikus csoport",
      aliases: ["polifiletikus", "polifília"],
      category: "kladisztika",
      short: "Különböző ősöktől származó, egymással nem közvetlenül rokon ágak mesterséges összevonása konvergens hasonlóság alapján.",
      detail: "A polifiletikus csoport nem tartalmazza a tagok legközelebbi közös ősét, csak a különböző ágakon egymástól függetlenül kialakult hasonló jellegek (homopláziák) miatt sorolták őket egybe. A molekuláris fák az ilyen csoportokat gyorsan szétbontják.",
      analogy: "Mintha a denevéreket és a madarakat egy csoportba tennéd csak azért, mert mindkettőnek van szárnya.",
      examTrap: "Ne keverd a parafiletikussal! A parafiletikus egy őstől indul és kihagy egy ágat (pl. „harasztok”), a polifiletikus viszont több külön ág csúcsát köti össze tévesen (pl. régi „spórás és vízi növények” vagy az egykori „Anthophyta” gondolat konvergenciái).",
      seeNodes: [
        { treeId: "gymnosperms", nodeId: "gnetophyta", label: "Gnetophyta (konvergencia)" }
      ]
    },
    {
      id: "szunapomorfia",
      term: "Szünapomorfia",
      aliases: ["szünapomorfia", "apomorfia", "apomorf"],
      category: "kladisztika",
      short: "Két vagy több testvércsoport közös ősében újonnan megjelent, és az utódokban öröklődő levezetett bélyeg.",
      detail: "A szünapomorfia bizonyítja egy klád közös eredetét és összetartozását. Például a trikolpát pollen az Eudicotyledoneae, a fragmoplaszt pedig a Streptophyta szünapomorfiája (még akkor is, ha később egyes ágakban módosul).",
      analogy: "Egy új családi vezetéknév vagy egyedi újítás, amelyet az alapító ős vezetett be, és minden gyermeke továbbvisz.",
      examTrap: "Egy bélyeg szinttől függően változik: az embrió szünapomorfia az Embryophyta szintjén, de az Angiospermae-n belül már csak ősi örökség (szünpleziomorfia).",
      seeNodes: [
        { treeId: "green_land", nodeId: "streptophyta_det", label: "Fragmoplaszt (Streptophyta)" },
        { treeId: "eudicots", nodeId: "eudicot_root", label: "Trikolpát pollen (Eudicots)" }
      ]
    },
    {
      id: "szunpleziomorfia_autapomorfia",
      term: "Szünpleziomorfia vs. autapomorfia",
      aliases: ["szünpleziomorfia", "pleziomorfia", "autapomorfia", "pleziomorf"],
      category: "kladisztika",
      short: "A szünpleziomorfia közösen megőrzött ősi bélyeg, míg az autapomorfia csak egyetlen végágra jellemző egyedi újítás.",
      detail: "Szünpleziomorfia alapján NEM szabad kládot kijelölni — például a két sziklevél vagy a monoszulkát pollen ősi állapot a zárvatermőkön belül, ezért nem bizonyít közeli rokonságot. Az autapomorfia egyetlen terminális ág sajátossága (pl. a Welwitschia két örökzöld szalaglevele), így önmagában nem segít a testvércsoportok összekapcsolásában.",
      analogy: "Szünpleziomorfia, hogy a dédszülő régi házában laksz; autapomorfia egy olyan egyedi tetoválás, ami csak egyetlen unokatestvérnek van.",
      examTrap: "Nagyon gyakori hiba ősi bélyeg (szünpleziomorfia, pl. izospória vagy szabad magkezdemény) alapján csoportot alkotni — ebből lesznek a parafiletikus fokozatok!",
      seeNodes: [
        { treeId: "angio_basal_mono", nodeId: "amborella", label: "Ősi bélyegek (Amborella)" },
        { treeId: "gymnosperms", nodeId: "gnetophyta", label: "Welwitschia egyedisége" }
      ]
    },
    {
      id: "testvercsoport",
      term: "Testvércsoport (testvérklád)",
      aliases: ["testvércsoport", "testvérklád", "testvérág"],
      category: "kladisztika",
      short: "Két olyan klád vagy faj, amelyek közvetlenül ugyanabból a legközelebbi közös ősből váltak ketté.",
      detail: "A testvércsoportok genetikailag ugyanolyan idősek (egyszerre váltak szét), függetlenül attól, hogy az egyik „ősibbnek” tűnik (pl. kevesebb fajt számlál, mint az Amborella a többi zárvatermőhöz képest). A kladogramon a csomópontok két ága szabadon elforgatható egymás körül a rokonság megváltozása nélkül.",
      analogy: "Két testvér közül az egyik lehet konzervatívabb, a másik modernebb életmódú, de mindkettő ugyanazoktól a szülőktől származik.",
      examTrap: "Az „Amborella a legősibb élő zárvatermő” valójában azt jelenti, hogy a többi zárvatermő testvércsoportja — nem az őse a Magnóliának! Ugyanígy a Pinaceae és a Gnetophyta testvérek („gnepine” klád).",
      seeNodes: [
        { treeId: "gymnosperms", nodeId: "gnepine", label: "„Gnepine” testvérklád" },
        { treeId: "angio_basal_mono", nodeId: "amborella", label: "Amborella testvérhelyzet" }
      ]
    },
    {
      id: "konvergencia",
      term: "Konvergencia (homoplázia)",
      aliases: ["konvergencia", "konvergens", "homoplázia"],
      category: "kladisztika",
      short: "Hasonló szelekciós nyomás hatására egymástól független ágakon külön-külön kialakuló hasonló szerkezet vagy funkció.",
      detail: "A növényvilág tele van látványos konvergenciákkal: a magszerű képlet külön alakult ki a korpafűféléknél (†Lepidocarpon, †Miadesmia), a zsurlóknál (†Calamocarpon) és a valódi magvasoknál is. Hasonlóképp konvergens a Gnetophyta tracheája és kettős megtermékenyítése, vagy a Salviniales másodlagos heterospóriája.",
      analogy: "A kaktuszok (Caryophyllales) és egyes pozsgás kutyatejek (Euphorbia, Malvidae) egyaránt sivatagi tövises szukkulensek lettek, mégis távoli rokonok.",
      examTrap: "A morfológiai elemzéseket leggyakrabban a konvergencia vezeti félre: régen emiatt tették a Gnetophyta-t a zárvatermők mellé vagy a Lemnaceae-t külön családba.",
      seeNodes: [
        { treeId: "pteridophytes", nodeId: "isoetales_lepi", label: "Konvergens †Lepidocarpon" },
        { treeId: "gymnosperms", nodeId: "gnetophyta", label: "Gnetophyta konvergenciák" }
      ]
    },
    {
      id: "fa_tipusok",
      term: "Diakrón, akrón, szinkrón és aszinkrón fa",
      aliases: ["diakrón", "akrón", "szinkrón", "aszinkrón"],
      category: "kladisztika",
      short: "Podani 2×2-es mátrixa két tengely mentén (ElovSokf1 26–28. dia, ElovSokf2 18–19., 31. dia): ős-leszármazott („egymásból”) vs. rokoni/testvércsoport-alapú („nem egymásból”), valamint időbeliség számít vs. időbeliség nem számít.",
      detail: "Az ős-leszármazott („egymásból”) típusú ábrák közül a diakrón fán az idő számít (valódi evolúciós fa vagy Coral of Life), az akrón fán az idő nem számít (fokozati vagy „kaktusz”-fa, ElovSokf1 37. dia, pl. Whittaker–Margulis rendszere — NEM kladogram!). A rokoni / testvércsoport-alapú („nem egymásból”) kladogramok közül a szinkrón fán számít az idő / minden végpont egykorú (ma élő fajok „tölgyek”-ábrázolása, ElovSokf2 31. dia), míg az aszinkrón fán az idő nem számít (kihalt és ma élő ágak együtt, csak a csomópontok relatív sorrendjével).",
      analogy: "A 2×2-es táblázat négy sarka: 1) Evolúciós korall = egymásból + idő számít (diakrón); 2) „Kaktusz” (fokozati ábra) = egymásból + idő nem számít (akrón); 3) Mai fajok időskálás kladogramja („tölgyek”) = nem egymásból + idő számít (szinkrón); 4) Fosszíliás + élő kladogram = nem egymásból + idő nem számít (aszinkrón).",
      examTrap: "Nagy vizsgacsapda: az akrón fa (pl. a régi „kaktusz-fák”) NEM kladogram, hanem ős-leszármazott kapcsolat idő nélkül! A kladogramok a rokoni („nem egymásból”, testvércsoport-alapú) ábrák közé tartoznak.",
      seeNodes: [
        { treeId: "master_plants", nodeId: "arch_master", label: "Időhorizontos főfa" },
        { treeId: "gymnosperms", nodeId: "preseed_grade", label: "Kihalt + élő (aszinkrón)" }
      ]
    },
    {
      id: "coral_of_life",
      term: "Coral of Life (BSD / Életkorall)",
      aliases: ["coral of life", "bsd", "elágazó árnyképek", "branching silhouette diagrams", "életkorall"],
      category: "kladisztika",
      short: "Podani diakrón evolúciós ábrázolása (BSD = Branching Silhouette Diagrams, azaz Elágazó árnyképek), amely fa helyett korallként mutatja az élővilágot (ElovSokf1 35–38. dia).",
      detail: "A korall-hasonlat három alapvető okból pontosabb az „Életfánál”: 1) az egész élővilág egyetlen pontból indul (közös gyökér), 2) az ágak bárhol megvastagodhatnak vagy elvékonyodhatnak (a fajgazdagság vagy egyedszám változásának megfelelően, nem csak az alapnál vastagabbak!), 3) élő polipok csak az ágak legvégén vannak (a ma élő fajok a felszínen ülnek, míg a belső, alsó részek az elhalt ősök váza). Az alsó részeken ráadásul endoszimbiózis és hálózatos összefonódás is megjelenik.",
      analogy: "Egy tengeri koralltelep árnyképe: alul egyetlen pontból indul, középen hol kiszélesedik, hol elkeskenyedik, és csak a legkülső felszínen élnek rajta a mai polipok.",
      examTrap: "A BSD rövidítés jelentése pontosan Branching Silhouette Diagrams (Elágazó árnyképek) — ne keverd más rövidítésekkel, és tudd fejből mindhárom okot, miért jobb a korall a fánál!",
      seeNodes: [
        { treeId: "master_plants", nodeId: "arch_master", label: "Endoszimbiózis a gyökéren" }
      ]
    },
    {
      id: "phylocode",
      term: "PhyloCode",
      aliases: ["phylocode", "filogenetikai nevezéktan", "uninominális"],
      category: "kladisztika",
      short: "Uninominális, minden élőlénycsoportra egységes, rangok nélküli filogenetikai nevezéktani szabályzat, amely a fajszintet nem érinti (ElovSokf2).",
      detail: "A hagyományos linnéi rangok (törzs, osztály, rend, család) önkényesek és eltérő kódexekben (növény-, állat-, baktérium-nevezéktan) külön szabályok szerint működnek. A PhyloCode ezzel szemben egységes minden élőlényre, a kládoknak uninominális (egytagú) neveket ad csomópont-, ág- vagy apomorfia-alapú definíciókkal (pl. Pan-Angiospermae, Acrogymnospermae), a fajneveket viszont nem érinti.",
      analogy: "Egységes nemzetközi GPS-címzés rangjelölések nélkül minden élővilág-ágra — de a házszámokat (fajneveket) békén hagyja.",
      examTrap: "Három vizsgakulcsszó a PhyloCode-hoz: uninominális (egyszavas kládnevek), egységes (növény-állat-gomba ugyanazt követi), és a fajszintet NEM érinti!",
      seeNodes: [
        { treeId: "gymnosperms", nodeId: "apo_spermatophyta", label: "Apo-Spermatophyta" },
        { treeId: "angio_basal_mono", nodeId: "pan_angio", label: "Pan-Angiospermae" }
      ]
    },

    // ================= 2. SEJT & PLASZTISZ =================
    {
      id: "elsodleges_kloroplasztisz",
      term: "Elsődleges kloroplasztisz",
      aliases: ["elsődleges kloroplasztisz", "elsődleges plasztisz", "endoszimbiózis", "szimbiogenezis"],
      category: "sejt_plasztisz",
      short: "Egyetlen, ~1,5 milliárd éve történt endoszimbiózis során bekebelezett cianobaktériumból kialakult, kétmembrános sejtszervecske.",
      detail: "Egy heterotróf eukarióta sejt fagocitózissal felvett egy ősi cianobaktériumot, de nem emésztette meg, hanem genetikailag beolvasztotta. A két határoló membrán közül a belső a baktérium, a külső a gazdasejt membránjából származik; ez az Archaeplastida közös szünapomorfiája.",
      analogy: "Mintha egy háztulajdonos befogadna egy napelemszerelőt albérlőnek, aki végül beépül a ház villamoshálózatába.",
      examTrap: "Az elsődleges plasztisz mindig KÉT membránnal határolt (Archaeplastida). A másodlagos/harmadlagos plasztiszos algáknál (pl. barnamoszatok, euglénák) 3–4 membrán van, mert azok egy már plasztiszos algát nyeltek le!",
      seeNodes: [
        { treeId: "master_plants", nodeId: "arch_master", label: "Archaeplastida gyökér" }
      ]
    },
    {
      id: "murein_fal",
      term: "Murein fal (Glaucophyta)",
      aliases: ["murein", "peptidoglikán", "glaucophyta", "cianella"],
      category: "sejt_plasztisz",
      short: "A Glaucophyta plasztiszának két membránja között megmaradt bakteriális peptidoglikán (murein) réteg.",
      detail: "A három ősi Archaeplastida ág közül a vörösmoszatok és a zöld növények elveszítették a bekebelezett cianobaktérium sejtfalát, de a Glaucophyta (pl. Cyanophora) megőrizte a két plasztiszmembrán között. Ez a „cianella” az endoszimbiózis egyik legerősebb élő bizonyítéka.",
      analogy: "Olyan régi családi ereklye (bakteriális kabát), amelyet csak az egyik testvérág őrzött meg a szekrényben.",
      examTrap: "Nem a növény külső sejtfala mureines (az a baktériumoké), hanem kifejezetten a Glaucophyta plasztiszának két membránja közötti réteg!",
      seeNodes: [
        { treeId: "master_plants", nodeId: "glaucophyta", label: "Glaucophyta" }
      ]
    },
    {
      id: "fikobiliszoma",
      term: "Fikobiliszóma & fikoeritrin",
      aliases: ["fikobiliszóma", "fikobilin", "fikoeritrin", "fikocianin"],
      category: "sejt_plasztisz",
      short: "A cianobaktériumokban, a Glaucophyta-ban és a vörösmoszatokban található, tilakoidfelszíni fénygyűjtő fehérjekomplex és vörös pigmentje.",
      detail: "A fikobiliszómák (fikoeritrinnel és fikocianinnal) segítik a fényelnyelést mélyebb vízben, ahol a kék és zöld hullámhosszak dominálnak. A Viridiplantae (zöld növények) őse elveszítette a fikobiliszómákat, és helyettük klorofill-b-vel, valamint kötegelt tilakoidokkal alkalmazkodott a sekélyebb, szárazföldi fényhez.",
      analogy: "Kiegészítő tengeri „éjjellátó” fénygyűjtő antennák, amelyekre a szárazföldön már nem volt szükség.",
      examTrap: "A zöld növényeknél (Viridiplantae) a fikobilinek HIÁNYOZNAK — jelenlétük a Glaucophyta és Rhodophyta közös ősi (pleziomorf) öröksége.",
      seeNodes: [
        { treeId: "master_plants", nodeId: "rhodophyta", label: "Rhodophyta (fikoeritrin)" },
        { treeId: "master_plants", nodeId: "viridiplantae_master", label: "Fikobilinek elvesztése" }
      ]
    },
    {
      id: "fikoplaszt",
      term: "Fikoplaszt",
      aliases: ["fikoplaszt", "fritschiella"],
      category: "sejt_plasztisz",
      short: "A valódi zöldalgák (Chlorophyta) sejtosztódásakor a mitotikus orsó eltűnése UTÁN, az új sejtfal síkjával párhuzamosan kialakuló mikrotubulus-rendszer.",
      detail: "Amikor a Chlorophyta sejtje osztódik, az eredeti osztódási orsó előbb teljesen felbomlik, és utána az új sejtfal síkjával párhuzamosan rendeződnek az új mikrotubulusok (fikoplaszt), megakadályozva a két sejtmag összecsúszását. Bár létezik talajlakó, többsejtű Chlorophyceae modellalga is (Fritschiella), fikoplasztos osztódása egyértelműen cáfolja, hogy a szárazföldi növények a Chlorophyceae-ból erednének.",
      analogy: "Mintha egy elválasztó falat az épülő fal síkjában futó vízszintes gerendákkal támasztanának meg — miután a korábbi állványzatot már lebontották.",
      examTrap: "A Fritschiella kedvenc vizsgabecsapás: külseje miatt sokáig a szárazföldi növények elődjének hitték, de fikoplasztja elárulja, hogy a Chlorophyta klád tagja (a szárazföldiek a fragmoplasztos Streptophyta/Coleochaete ágból származnak)!",
      seeNodes: [
        { treeId: "green_land", nodeId: "chlorophyta_det", label: "Chlorophyta (Fikoplaszt)" },
        { treeId: "green_land", nodeId: "core_chloro", label: "Fritschiella (Chlorophyceae)" }
      ]
    },
    {
      id: "fragmoplaszt",
      term: "Fragmoplaszt",
      aliases: ["fragmoplaszt"],
      category: "sejt_plasztisz",
      short: "A Streptophyta klád sejtosztódásában közvetlenül a mitotikus orsó mikrotubulusaiból kialakuló, az orsóval párhuzamos (az új sejtfalra merőleges) szerkezet.",
      detail: "A fikoplaszttal ellentétben itt az orsó nem tűnik el nyomtalanul: a fragmoplaszt közvetlenül az orsó fonalainak mikrotubulusaiból szerveződik, az orsóval párhuzamosan (az épülő sejtlemezre merőlegesen). A Golgi-vezikulák középről kifelé építik a falat, plazmodezmákat zárva bele — ez alapozta meg az Embryophyta szövetes testét.",
      analogy: "Az eredeti állványzat (orsó) acélrúdjait átalakítják középről kifelé dolgozó darupályává, amely áteresztő ajtókat (plazmodezmákat) is hagy a szomszédos sejtek között.",
      examTrap: "Mechanikai különbség: fikoplaszt = az orsó eltűnése UTÁN, a fallal párhuzamosan; fragmoplaszt = az ORSÓBÓL (orsó mikrotubulusaiból), az orsóval párhuzamosan (a falra merőlegesen)!",
      seeNodes: [
        { treeId: "green_land", nodeId: "streptophyta_det", label: "Streptophyta (Fragmoplaszt)" },
        { treeId: "green_land", nodeId: "coleochaete", label: "Coleochaete (Streptophyta)" }
      ]
    },
    {
      id: "pyrenoida",
      term: "Pyrenoida",
      aliases: ["pyrenoida", "pyrenoid"],
      category: "sejt_plasztisz",
      short: "Sok algában és a becősmohák (Anthocerotophyta) nagy kloroplasztiszában található fehérjedús, szén-dioxid-koncentráló testecske.",
      detail: "A pyrenoida nagy koncentrációban tartalmazza a RuBisCO enzimet, és aktívan dúsítja körülötte a szén-dioxidot, csökkentve a fotorespiráció veszteségét. A növényvilágban érdekes módon a legtöbb szárazföldi növény elveszítette, de a becősmohák megőrizték (vagy visszaszerezték).",
      analogy: "Beépített turbófeltöltő a fotoszintézishez, amely akkor is elég szén-dioxidot szállít az enzimnek, amikor kint kevés van.",
      examTrap: "A szárazföldi növények közül kizárólag a becősmohákra (Anthocerotophyta) jellemző — máj- és lombosmohákban, illetve edényes növényekben nincs!",
      seeNodes: [
        { treeId: "bryophytes", nodeId: "antho_b", label: "Anthocerotophyta" }
      ]
    },
    {
      id: "mikorrhiza",
      term: "Mikorrhiza (arbuszkuláris / Glomeromycota)",
      aliases: ["mikorrhiza", "arbuszkuláris", "glomeromycota", "mikotróf"],
      category: "sejt_plasztisz",
      short: "A Glomeromycota gombák és a szárazföldi növények ősi gyökér–gomba szimbiózisa, amely vízzel és foszforral segítette a partra lépést.",
      detail: "A korai szárazföldi növényeknek (pl. Aglaophyton, Rhynia) még nem volt valódi gyökerük, ezért a talaj tápanyagait, főként a nehezen hozzáférhető foszfort a sejtekbe fácskaszerűen (arbuszkulum) benyúló Glomeromycota gombafonalak vették fel cukrokért cserébe. Ma is a szárazföldi növények ~80%-a él ilyen kapcsolatban, az orchideák és egyes korpafű-előtelepek pedig teljesen rá is utalódnak (mikotrófia).",
      analogy: "Kölcsönösen előnyös bányászati szerződés: a növény adja a napenergiából készült cukrot, a gomba pedig kibányássza a talajból a foszfort és a vizet.",
      examTrap: "Nem kizárólag a fák „gombagyökere”: az arbuszkuláris mikorrhiza már 410–450 millió éve, a valódi gyökerek megjelenése előtt létezett a korai rizómás hajtásokban!",
      seeNodes: [
        { treeId: "green_land", nodeId: "embryo_in_green", label: "Szárazföldi szimbiózis" },
        { treeId: "angio_basal_mono", nodeId: "lilianae", label: "Orchidaceae mikorrhiza" }
      ]
    },

    // ================= 3. TEST, SZÖVETEK & SZTÉLE =================
    {
      id: "embrio",
      term: "Embrió",
      aliases: ["embrió", "embryophyta", "embriós"],
      category: "szallito_test",
      short: "Az anyai gametofitonban (archegóniumban) maradó zigótából fejlődő, az anyanövény által védett és táplált fiatal sporofiton.",
      detail: "Míg az algák többségében a megtermékenyített petesejt kiszabadul a vízbe, az Embryophyta közös szünapomorfiája, hogy a zigóta az anyanövényen marad és többsejtű embrióvá osztódik. Ennek előfutára már az édesvízi Coleochaete-nél megjelenik, ahol fonaltömeg védi az anyanövényen maradó zigótát.",
      analogy: "Az anyaméh növényi megfelelője: a kiszáradás veszélyével teli szárazföldön az utód az anyai szervezet védelmében indul fejlődésnek.",
      examTrap: "Az embrió nem azonos a maggal! A moháknak és a harasztoknak is van embriójuk (mert Embryophyta-k), mégis spórával szaporodnak, magjuk nincs.",
      seeNodes: [
        { treeId: "master_plants", nodeId: "embryophyta_master", label: "Embryophyta" },
        { treeId: "green_land", nodeId: "coleochaete", label: "Coleochaete előfutár" }
      ]
    },
    {
      id: "kutikula_sztoma",
      term: "Kutikula & sztóma",
      aliases: ["kutikula", "sztóma", "gázcserenyílás", "zárósejt"],
      category: "szallito_test",
      short: "A kutikula viaszos párologtatásgátló védőréteg a felszínen, a sztóma pedig az ezt áttörő, szabályozható gázcserenyílás.",
      detail: "A levegőbe kilépő növény kiszáradna, ha nem vonná be külső sejtjeit vízhatlan kutikulával; ugyanakkor a fotoszintézishez szükséges szén-dioxidot valahol be kell engednie. Ezt oldja meg a két zárósejtből álló sztóma, amely már a szilur-ordovíciumi fosszíliákban (~445 Ma) megjelenik, és a lombos- valamint becősmohák sporofitonján is megtalálható.",
      analogy: "A kutikula a vízhatlan esőkabát, a sztóma pedig a cipzáras szellőzőnyílás rajta.",
      examTrap: "A májmohák (Marchantiophyta) sporofitonján nincs valódi zárósejtes sztóma (csak egyszerű, nem záródó légpórusok a telepen). Szintén másodlagosan elvesztette a sztómáját a víz alatti Ceratophyllum.",
      seeNodes: [
        { treeId: "bryophytes", nodeId: "stoma_qiu", label: "Sztómás csomópont (Qiu 2006)" },
        { treeId: "bryophytes", nodeId: "stoma_m97", label: "Sztómás csomópont (Morfológiai)" },
        { treeId: "pteridophytes", nodeId: "polysporangiophyta", label: "445 Ma sztómák" }
      ]
    },
    {
      id: "poikilohidrikus",
      term: "Poikilohidrikus vízháztartás",
      aliases: ["poikilohidrikus", "változó víztartalmú"],
      category: "szallito_test",
      short: "Olyan vízháztartási stratégia, amelyben a növény víztartalma követi a környezet páratartalmát, de károsodás nélkül képes kiszáradni és újraéledni.",
      detail: "Valódi gyökér és belső szállítószövet híján a mohák egész testfelületükön veszik fel a vizet, szárazság idején pedig anyagcseréjüket leállítva (anhidrobiózis) túlélik a kiszáradást. Ezzel szemben az edényes növények (homoiohidrikusak) gyökérrel, szállítónyalábokkal és zárt kutikulával belső vízháztartásukat igyekeznek állandóan tartani.",
      analogy: "A poikilohidrikus moha olyan, mint a vízben megduzzadó, szárazon kőkeményre száradó, majd esőre feléledő szivacs.",
      examTrap: "A poikilohidrikus nem jelent „vízi” növényt — éppen ellenkezőleg, a szárazföldön is működő, kiszáradástűrő stratégiát jelöl (pl. sziklákon élő mohák).",
      seeNodes: [
        { treeId: "bryophytes", nodeId: "mono_bryo", label: "Monosporangiophyta" }
      ]
    },
    {
      id: "cauloid_phylloid_rhizoid",
      term: "Cauloid, phylloid és rhizoid",
      aliases: ["cauloid", "phylloid", "rhizoid", "rizoid", "száracska", "levélke"],
      category: "szallito_test",
      short: "A mohák gametofitonján megjelenő szár-, levél- és gyökérszerű szervek, amelyek nem homológak az edényes növények szerveivel.",
      detail: "A lombos- és leveles májmohák haploid (n) testén cauloid (száracska), phylloid (levélke) és rhizoid (rögzítő fonal) különül el. Mivel azonban ezek a gametofiton nemzedékhez tartoznak és nincs bennük valódi edénynyaláb, anatómiailag és fejlődéstanilag is különböznek a Tracheophyta diploid (2n) szárától, levelétől és gyökerétől.",
      analogy: "Olyan, mintha egy modellvasút sínjeit hasonlítanánk a valódi gyorsvasúthoz: külsőre hasonlít, de más léptékű és szerkezetű.",
      examTrap: "Klasszikus vizsgakérdés: a májmohák rizoidja egysejtű (vagy hiányzik), míg a lombosmoháké többsejtű! És a mohának sosem mondunk „valódi gyökeret”.",
      seeNodes: [
        { treeId: "bryophytes", nodeId: "bryo_b", label: "Bryophyta" },
        { treeId: "bryophytes", nodeId: "marchantio_b", label: "Marchantiophyta" }
      ]
    },
    {
      id: "hialocyta",
      term: "Hialocyta",
      aliases: ["hialocyta", "víztároló sejt"],
      category: "szallito_test",
      short: "A tőzegmohák (Sphagnum) phylloidjában lévő hatalmas, elhalt, pórussal és spirális merevítő léccel ellátott víztároló sejtek.",
      detail: "A Sphagnum levélkéjében a zöld, fotoszintetizáló sejtek (klorociták) között nagy, átlátszó, üres hialocyták hálózata húzódik. Ezek saját száraz tömegük sokszorosát kitevő vizet képesek szivacsszerűen felszívni és megtartani, miközben savasítják is a lápvizet.",
      analogy: "Élő zöld hálóba feszített mikroszkopikus víztartályok vagy beépített szivacskamrák.",
      examTrap: "A hialocyta kizárólag a tőzegmohákra (Sphagnopsida) jellemző, nem általános mohabélyeg!",
      seeNodes: [
        { treeId: "bryophytes", nodeId: "bryo_b", label: "Bryophyta (Sphagnum)" }
      ]
    },
    {
      id: "leptoma_hidroma",
      term: "Leptóma & hidróma",
      aliases: ["leptóma", "hidróma", "hidroid", "leptoid"],
      category: "szallito_test",
      short: "A nagyobb termetű lombosmohák (pl. Polytrichum, Dawsonia) száracskájában található egyszerű, lignines falvastagodás nélküli szállítósejtek.",
      detail: "A belső hidróma a megnyúlt, elhalt hidroid sejtekből áll és vizet vezet; az azt körülvevő leptóma pedig az élő leptoid sejtekkel a szerves tápanyagokat szállítja. Bár működésükben a xylemre és floemre emlékeztetnek, sejtfalaikból hiányzik a valódi edénynyalábokra jellemző lignines másodlagos vastagodás.",
      analogy: "Kerti locsolótömlő a tűzoltótömlő helyett: elvezeti a vizet és a tápanyagot, de nagyobb nyomásra és több méteres magasságra még nem elég erős.",
      examTrap: "Bár néha „szállítósejteknek” hívjuk őket, a Polytrichum-nak sincs valódi edénynyalábja (xylem/floem), csak azok analóg elődei (hidróma/leptóma).",
      seeNodes: [
        { treeId: "bryophytes", nodeId: "bryo_b", label: "Polytrichum (Bryophyta)" }
      ]
    },
    {
      id: "elatera_perisztomium",
      term: "Elatera & perisztómium",
      aliases: ["elatera", "pszeudoelatera", "perisztómium", "nematodont", "arthrodont", "dicranidae", "bryidae", "funariidae"],
      category: "szallito_test",
      short: "A mohák spóraszórását segítő higroszkópos szerkezetek: a májmohák spórák közötti rugalmas szálai (elatera) és a lombosmohák toknyílásán álló fogak (perisztómium).",
      detail: "A májmoháknál (Marchantiophyta) a spórák között elhelyezkedő, spirálisan vastagodott falú elaterák nedvességváltozásra megcsavarodnak és kirúgják a spórákat (a becősmoháknál soksejtes pszeudoelaterák működnek). A lombosmoháknál (Bryophyta) a spóratok kupakjának lehullása után a nyílás peremén lévő perisztómium fogak adagolják a spórákat: a Polytrichopsida osztályé nematodont (egész, elhalt sejtekből álló fogak), a Bryopsida osztályé pedig arthrodont (sejtfalmaradványokból összetett fogak: a Dicranidae alosztályban 1 soros, a Bryidae és Funariidae alosztályokban 2 soros fogazat).",
      analogy: "Az elatera olyan, mint a spórák közé kevert apró rugó; a perisztómium pedig mint a sószóró fogazott teteje (egysoros vagy kétsoros szűrővel), amely száraz időben nyit ki.",
      examTrap: "Soha ne téveszd el: elatera = májmoha (Marchantiophyta), pszeudoelatera = becősmoha (Anthocerotophyta), perisztómium = lombosmoha (nematodont: Polytrichopsida; arthrodont 1 sor: Dicranidae; 2 sor: Bryidae/Funariidae)!",
      seeNodes: [
        { treeId: "bryophytes", nodeId: "marchantio_b", label: "Elatera (Májmohák)" },
        { treeId: "bryophytes", nodeId: "bryo_b", label: "Perisztómium (Lombosmohák)" }
      ]
    },
    {
      id: "pseudopodium_calyptra",
      term: "Pseudopodium, calyptra & columella",
      aliases: ["pseudopodium", "calyptra", "süveg", "columella", "seta"],
      category: "szallito_test",
      short: "A mohák spóratartó szervének eltérő ploiditású részei: a Sphagnum/Andreaea gametofiton-eredetű nyele (pseudopodium), az archegóniumból származó sapka (calyptra) és a tok központi meddő oszlopa (columella).",
      detail: "Míg a Setaphyta valódi nyele (seta) diploid (2n) sporofiton, addig a Sphagnum és az Andreaea spóratokját kiemelő pseudopodium a haploid (n) gametofiton nyúlványa. A fejlődő spóratok tetejét borító calyptra (süveg) szintén az anyai archegóniumból származó haploid (n) védősapka, míg a spóratok belsejében húzódó meddő tengely, a columella diploid (2n) sporofiton-szövet (megtalálható a becős- és lombosmohákban, sőt a fosszilis Horneophyton-ban is!).",
      analogy: "A seta olyan, mint a gyerek saját lába (2n); a pseudopodium viszont olyan, mint amikor az anya (n) emeli a magasba a gyermeket; a calyptra pedig az anya (n) által ráadott védősapka.",
      examTrap: "Két kedvenc vizsgakérdés: 1) a Sphagnum és Andreaea „nyele” NEM seta, hanem gametofiton-eredetű pseudopodium! 2) A májmohákban (Marchantiophyta) NINCS columella!",
      seeNodes: [
        { treeId: "bryophytes", nodeId: "bryo_b", label: "Bryophyta (pseudopodium)" },
        { treeId: "bryophytes", nodeId: "antho_b", label: "Anthocerotophyta (columella)" },
        { treeId: "pteridophytes", nodeId: "polysporangiophyta", label: "Horneophyton (columella)" }
      ]
    },
    {
      id: "acrocarpia_pleurocarpia",
      term: "Acrocarpia vs. pleurocarpia",
      aliases: ["acrocarpia", "acrocarp", "pleurocarpia", "pleurocarp", "csúcstermő", "oldaltermő"],
      category: "szallito_test",
      short: "A valódi lombosmohák (Bryopsida) két növekedési formája: a csúcstermő (acrocarp) párnás–felálló, míg az oldaltermő (pleurocarp) fekvő, dúsan elágazó szőnyegszerű.",
      detail: "Az acrocarp lombosmohák (pl. Funaria, Tortula, Bryum) főtengelye függőlegesen nő, alig ágazik el, és a női ivarszerv (majd a spóratok) a hajtás csúcsán képződik, lezárva annak növekedését. A pleurocarp fajok (pl. Hypnum) vízszintesen kúsznak és tollasan-szabálytalanul elágaznak, a spóratok pedig rövid oldalsó hajtásokon fejlődik, így a főhajtás korlátlanul tovább nőhet.",
      analogy: "Az acrocarp moha olyan, mint egy felfelé törő fáklya, amelynek a csúcsán gyullad meg a spóratok; a pleurocarp pedig mint egy elterülő szőnyeg, amelyből oldalágakon nőnek ki a tokok.",
      examTrap: "Az acrocarp–pleurocarp különbség a Bryopsida osztályon belüli növekedési és szaporodási forma — ne keverd a májmohák telepes vs. leveles felépítésével!",
      seeNodes: [
        { treeId: "bryophytes", nodeId: "bryo_b", label: "Bryophyta (Bryopsida)" }
      ]
    },
    {
      id: "s_g_falvastagodas",
      term: "S- és G-típusú falvastagodás",
      aliases: ["s-típus", "g-típus", "falvastagodás"],
      category: "szallito_test",
      short: "A korai devon edényesek vízszállító sejtjeiben megjelenő két átmeneti sejtfalvastagodási minta a valódi tracheidák felé.",
      detail: "Míg az Aglaophyton vízszállító sejtjeiben még egyáltalán nem volt valódi falvastagodás, addig a Rhynia S-típusú sejtfala vékony, szivacsos szerkezetű gyűrűs/spirális merevítést kapott. Ezt követte a Gosslingia és a Zosterophyllum G-típusú fala, amely már tömörebb, ellenállóbb belső vastagodásával megalapozta a Tracheophyta valódi tracheidáit.",
      analogy: "Mint a csővezetékek fejlődése: előbb csupasz vályogcső (Aglaophyton), majd rugós bélésű cső (S-típus), végül merevített bordás cső (G-típus).",
      examTrap: "Az Aglaophyton (korábban a Rhynia nemzetségbe sorolt fosszília) még Protracheophyta, mert hiányzik belőle az S- és G-típusú falvastagodás — csak a valódi Rhynia (S-típus) tartozik a Tracheophyta-ba!",
      seeNodes: [
        { treeId: "pteridophytes", nodeId: "polysporangiophyta", label: "Aglaophyton (vastagodás nélkül)" },
        { treeId: "pteridophytes", nodeId: "tracheophyta", label: "S- és G-típus (Tracheophyta)" }
      ]
    },
    {
      id: "teloma_hipotezis",
      term: "Telóma-hipotézis (planáció)",
      aliases: ["telóma", "telóma-hipotézis", "planáció", "térkitöltés", "túlnövés"],
      category: "szallito_test",
      short: "Zimmermann elmélete arról, hogyan alakult ki az ősi, villásan elágazó csupasz hajtásvégekből (telómákból) a valódi szár, levél és spóratartó-együttes.",
      detail: "Az ősi edényeseknél a villás elágazás egyenlő ágait (telómák) öt elemi folyamat alakította át: a túlnövésből lett a főtengely (monopódium), a planációból (egy síkba rendeződésből) és térkitöltésből (szövetes összehártyásodásból) alakult ki a lapos lomblevél (makrofillum), a visszahajlásból és összenövésből pedig a sporangiumtartók és a magkezdemény burka (integumentum).",
      analogy: "Képzelj el egy villásan szétálló ágacskát: előbb ellapítod egy síkba (planáció), majd zöld szövettel kitöltöd az ágak közét (térkitöltés) — kész a páfránylevél!",
      examTrap: "A telóma-hipotézis a MAKROFILLUM (Euphyllophyta) és az integumentum eredetét magyarázza, a korpafüvek mikrofilluma NEM telómából, hanem enációból jött létre!",
      seeNodes: [
        { treeId: "pteridophytes", nodeId: "euphyllophyta", label: "Euphyllophyta (planáció)" },
        { treeId: "gymnosperms", nodeId: "apo_spermatophyta", label: "Integumentum telómákból" }
      ]
    },
    {
      id: "mikrofillum",
      term: "Mikrofillum (enáció)",
      aliases: ["mikrofillum", "enáció", "enációs"],
      category: "szallito_test",
      short: "A korpafűfélék (Lycopodiophyta) apró, egyetlen el nem ágazó érrel ellátott levele, amely a szár bőrszöveti kinövéséből (enációból) alakult ki.",
      detail: "A fosszilis átmenetben (†Sawdonia → †Asteroxylon → †Leclercqia) jól látható, hogyan nőtt ki a szárból egy pikkelyszerű nyúlvány (enáció), amelybe később egyetlen szállítónyaláb-ág nyomult be. Mivel csak egy kis oldalágról van szó, a szár központi sztéléjében nem szakad meg a szállítóhenger — nincs levélrés.",
      analogy: "Mintha egy fő vízvezetékből csak egy apró csapot ágaztatnál ki anélkül, hogy magát a főcsövet megbontanád.",
      examTrap: "A „mikro-” nem feltétlenül jelent apró méretet! A karbon kori †Lepidodendron fák mikrofillumai akár 1 méteresek is lehettek, mégis mikrofillumok, mert egyerűek és nincs levélrésük.",
      seeNodes: [
        { treeId: "pteridophytes", nodeId: "lycopodiophyta", label: "Lycopodiophyta" }
      ]
    },
    {
      id: "makrofillum",
      term: "Makrofillum (levélrés)",
      aliases: ["makrofillum", "levélrés", "megafillum"],
      category: "szallito_test",
      short: "A valódi levelűek (Euphyllophyta) elágazó erezetű levele, amely telómarendszer ellaposodásával jött létre és a szárban levélrést hagy.",
      detail: "Mivel a makrofillum egy egész oldalhajtás-rendszer átalakulása (planáció + térkitöltés), a bele lépő nagy nyaláb a szár szállítóhengerében egy parenchimás hézagot (levélrést) szakít ki felette. Ez teszi lehetővé a nagy, összetett, hatékony fotoszintetizáló lomblevelek kialakulását a páfrányokban és magvas növényekben.",
      analogy: "Olyan nagy leágazás a főútról, amelynél magát a főpályát is át kell vágni egy csomóponttal (levélrés).",
      examTrap: "A zsurlók (Equisetum) apró, pikkelyszerű levelei külsőre mikrofillumnak tűnnek, de valójában redukált MAKROFILLUMOK, mert az Euphyllophyta kládhoz tartoznak (a devon őseik még nagy levelűek voltak)!",
      seeNodes: [
        { treeId: "pteridophytes", nodeId: "euphyllophyta", label: "Euphyllophyta" },
        { treeId: "pteridophytes", nodeId: "equisetophyta", label: "Equisetum redukált makrofilluma" }
      ]
    },
    {
      id: "protosztele_aktinosztele",
      term: "Protosztéle & aktinosztéle",
      aliases: ["protosztéle", "aktinosztéle", "plektosztéle"],
      category: "szallito_test",
      short: "Bél nélküli, tömör központi szállítónyaláb-rendszerek: a protosztéle hengeres, az aktinosztéle csillag alakú xylemmaggal rendelkezik.",
      detail: "A legkorábbi edényesekben (Rhynia, Psilophyton) a szár közepén tömör xilemhenger fut, amelyet körben floem ölel át — ez az ősi protosztéle. A korpafűfélékben (†Asteroxylon, Lycopodium) a xilem keresztmetszete csillag alakban karéjossá válik (aktinosztéle, illetve annak lemezes változata, a plektosztéle), növelve a víz és a tápanyagszállító szövet érintkezési felületét.",
      analogy: "A protosztéle egy tömör elektromos kábelmag; az aktinosztéle olyan, mint egy bordázott hűtőborda a kábel közepén a nagyobb érintkezési felületért.",
      examTrap: "Sem a protosztélében, sem az aktinosztélében NINCS központi bél (parenchima) — a bél csak a szifonosztélében jelenik meg!",
      seeNodes: [
        { treeId: "pteridophytes", nodeId: "lycopodiophyta", label: "Aktinosztéle (Asteroxylon)" },
        { treeId: "pteridophytes", nodeId: "monilophyta", label: "Protosztéle-ősök" }
      ]
    },
    {
      id: "mesarch_protosztele",
      term: "Mesarch protosztéle",
      aliases: ["mesarch", "mesarch protosztéle", "protoxilem", "metaxilem"],
      category: "szallito_test",
      short: "Olyan protosztéle-típus, amelyben az elsődleges szűk vízszállító sejtek (protoxilem) belül helyezkednek el, és a metaxilem kifelé és befelé egyaránt differenciálódik.",
      detail: "A vízszállító szövet érési iránya fontos fejlődéstani bélyeg: míg a korpafűféléknél a protoxilem kívül van és befelé érik a nyaláb (exarch), a magvasoknál pedig belül van és kifelé érik (endarch), addig a valódi levelűek és a harasztok tővonalán álló, még levéltelen lágyszárú †Psilophyton szárában a protoxilem középről mindkét irányba (mesarch) növekszik.",
      analogy: "Mint amikor egy építkezésen a középső magból kiindulva egyszerre terjeszkednek befelé a belső udvar és kifelé a homlokzat irányába.",
      examTrap: "A †Psilophyton még levéltelen, villásan elágazó devon növény, mégis mesarch protosztéléje elárulja, hogy az Euphyllophyta / Monilophyta tővonalához tartozik (ellentétben a Rhynia centrarch protosztéléjével)!",
      seeNodes: [
        { treeId: "pteridophytes", nodeId: "monilophyta", label: "Monilophyta (†Psilophyton)" },
        { treeId: "pteridophytes", nodeId: "euphyllophyta", label: "Euphyllophyta" }
      ]
    },
    {
      id: "szifonosztele_diktiosztele",
      term: "Szifonosztéle & diktiosztéle",
      aliases: ["szifonosztéle", "diktiosztéle"],
      category: "szallito_test",
      short: "Központi parenchimás béllel rendelkező, csőszerű (szifonosztéle) vagy a levélrések miatt hálózatosra szabdalt (diktiosztéle) szállítórendszer.",
      detail: "A páfrányok (Monilophyta) szárában a xilem közepe elparenchimásodik (bél alakul ki), így egy csőszerű szifonosztéle jön létre, amely mechanikailag sokkal ellenállóbb a hajlítással szemben. Amikor a nagy makrofillumok sűrűn álló levélrései átfedik egymást, a cső hálószerű, külön nyalábív-darabokra esik szét: ez a diktiosztéle.",
      analogy: "A tömör vasrúd (protosztéle) helyett üreges acélcső (szifonosztéle), amelyen sok kimenő ablaknyílás (levélrés) fut körbe, így rácscsővé (diktiosztélévé) válik.",
      examTrap: "A diktiosztéle keresztmetszetben külön nyalábkörnek tűnhet, de a nyalábjai koncentrikusak (floem veszi körbe a xilemet), míg a magvasok eusztéléjében kollaterális nyalábok vannak!",
      seeNodes: [
        { treeId: "pteridophytes", nodeId: "monilophyta", label: "Monilophyta" },
        { treeId: "pteridophytes", nodeId: "leptosporangiatae", label: "Páfrányok diktiosztéléje" }
      ]
    },
    {
      id: "vallekularis_karinalis",
      term: "Vallekuláris, karinális járat & bélüreg",
      aliases: ["vallekuláris", "karinális", "bélüreg", "vallekuláris járat", "karinális járat"],
      category: "szallito_test",
      short: "A zsurlók (Equisetum) bordázott szárának három jellegzetes ürege: középen a nagy bélüreg, a bordaközök alatt a levegővezető vallekuláris járatok, a nyalábokban pedig a karinális járatok.",
      detail: "A mocsári-vízparti életmódhoz alkalmazkodó Equisetum szárának keresztmetszete összetéveszthetetlen: a központi bélüreg csökkenti a súlyt, a szár külső barázdái (völgyei) alatt húzódó nagy vallekuláris járatok a levegőztetést (aerenchyma) segítik, míg a bordák alatti edénynyalábok xilemoldalán létrejövő karinális járatok vizet vezetnek. Sejtfalaikba szilícium-dioxid (SiO₂) épül be.",
      analogy: "Olyan mérnöki bordázott csőoszlop, amelyben külön légcsatornák (vallekuláris) és belső vízcsövek (karinális) futnak egy üres központi mag körül.",
      examTrap: "Ne keverd a helyüket: a VALLEKULÁRIS (latin vallis = völgy) a barázdák alatt a kéregben van és levegőt tart; a KARINÁLIS a bordák alatti szállítónyalábok belső részében fut!",
      seeNodes: [
        { treeId: "pteridophytes", nodeId: "equisetophyta", label: "Equisetophyta (Equisetum)" }
      ]
    },
    {
      id: "eusztele_kambium",
      term: "Eusztéle & bifaciális kambium",
      aliases: ["eusztéle", "bifaciális kambium", "kambium", "másodlagos vastagodás"],
      category: "szallito_test",
      short: "A magvas és előmagvas növények (Lignophyta) körben elhelyezkedő kollaterális nyalábjaiból álló rendszere (eusztéle) és a befelé fát, kifelé háncsot termelő osztódó gyűrűje.",
      detail: "Az eusztélében a nyalábok belső oldalán a xilem, külső oldalán a floem áll, közöttük pedig ott húzódik a bifaciális (kétirányú) kambium. Ez teszi lehetővé a végtelen másodlagos vastagodást és a hatalmas fatörzseket — és ez a rendszer már a spórás †Archaeopteris fáknál megvolt, megelőzve a mag kialakulását!",
      analogy: "Az eusztéle a körben felállított acéloszlopok váza, a bifaciális kambium pedig az a kétirányú téglagyár, amely befelé folyamatosan vastagítja a fatestet, kifelé pedig új háncsot épít.",
      examTrap: "Az egyszikűek „szórt nyalábos” szerkezete (ataktosztéle) az eusztéléből származik másodlagosan (a kambium elvesztésével), míg a karbon kori †Lepidodendron korpafűfák fásodása csak egyirányú (unifaciális) kambiummal történt!",
      seeNodes: [
        { treeId: "gymnosperms", nodeId: "lignophyta", label: "Lignophyta (Kambium)" },
        { treeId: "angio_basal_mono", nodeId: "monocots", label: "Szórt nyalábok (Monocots)" }
      ]
    },
    {
      id: "ataktosztele",
      term: "Ataktosztéle",
      aliases: ["ataktosztéle", "szórt nyalábok", "szórt edénynyaláb"],
      category: "szallito_test",
      short: "Keresztmetszetben látszólag „szórtan” elhelyezkedő, kambium nélküli (zárt) kollaterális edénynyalábokból álló sztéletípus az egyszikűekben és néhány bazális/magnoliid lágy szárú ágban.",
      detail: "Az ataktosztéle nem ősi forma, hanem az eusztéléből származott másodlagosan a bifaciális kambium elvesztésével és a levélnyomnyalábok beljebb futásával. Jellemző az egyszikűek (Monocotyledoneae) túlnyomó többségére, de konvergensen kialakult a bazális vízi Nymphaeales rendben és a Magnoliidae lágy szárú Piperales ágában is.",
      analogy: "Mintha egy körbe állított oszlopsor (eusztéle) oszlopait szétszórnák a teljes csarnok alapterületén, de közben megszüntetnék a falvastagító gyárat (kambiumot).",
      examTrap: "Mivel a Nymphaeales és a Piperales szárában is ataktosztéle (szórt nyaláb) van, ez önmagában NEM bizonyít egyszikűséget — viszont az egyszikűeknél kivételként a Dioscoreales-ban maradt körkörös nyalábállás!",
      seeNodes: [
        { treeId: "angio_basal_mono", nodeId: "monocots", label: "Monocotyledoneae" },
        { treeId: "angio_basal_mono", nodeId: "nymphaeales", label: "Nymphaeales" },
        { treeId: "angio_basal_mono", nodeId: "magnoliidae", label: "Magnoliidae (Piperales)" }
      ]
    },
    {
      id: "trachea_tracheida_rostacso",
      term: "Trachea, tracheida & rostacső",
      aliases: ["trachea", "tracheida", "rostacső", "kísérősejt", "homoxyl"],
      category: "szallito_test",
      short: "A vízszállító elhalt csövek két szintje (a zártabb végű tracheida és az átszakadt harántfalú trachea) és a zárvatermők sejtmag nélküli cukorszállító rostacsöve.",
      detail: "A harasztok és a nyitvatermők többsége orsó alakú, udvaros gödörkékkel összekapcsolt tracheidákkal szállít vizet (lassabb, de kevésbé hajlamos légbuborék-embóliára). A zárvatermőkben (és konvergensen a Gnetophyta-ban) a harántfalak feloldódásával tág vízvezeték-csövek, tracheák alakultak ki, míg a floemben a rostasejteket az azonos anyasejtből osztódó kísérősejttel segített rostacső váltotta fel.",
      analogy: "A tracheida sok kis kapuval összekötött szobák sora; a trachea egybefüggő autópálya-alagút; a rostacső + kísérősejt pedig olyan teherautó-sofőr és navigátor páros, ahol a teherautó (rostacső) minden felesleges csomagot (sejtmagot) kidobott a nagyobb raktérért.",
      examTrap: "Két kedvenc vizsgacsapda: 1) az Amborella (legbazálisabb zárvatermő) fatestében MÉG NINCS trachea (homoxyl fa); 2) a Gnetophyta nyitvatermő létére KONVERGENSEN szerzett tracheákat!",
      seeNodes: [
        { treeId: "angio_basal_mono", nodeId: "amborella", label: "Amborella (nincs trachea)" },
        { treeId: "gymnosperms", nodeId: "gnetophyta", label: "Gnetophyta (konv. trachea)" },
        { treeId: "angio_basal_mono", nodeId: "angio_base", label: "Trachea & rostacső" }
      ]
    },

    // ================= 4. SPÓRA, MAG & ÉLETCIKLUS =================
    {
      id: "haplonta_diplohaplonta",
      term: "Haplonta vs. diplohaplonta életciklus",
      aliases: ["haplonta", "diplohaplonta", "haplodiplonta", "izomorf", "heteromorf"],
      category: "spora_mag",
      short: "Haplonta ciklusban csak a zigóta diploid (n dominál, nincs többsejtű sporofiton), míg a diplohaplonta ciklusban két többsejtű nemzedék (n és 2n) váltakozik.",
      detail: "A Streptophyta édesvízi algái (Chara, Spirogyra, Coleochaete) haplonták: a zigóta azonnal meiózissal osztódik. Az Embryophyta szünapomorfiája a diplohaplonta nemzedékváltakozás: a meiózis késleltetésével kialakult a többsejtű diploid (2n) sporofiton és a két nemzedék váltakozása. Az Ulva izomorf (n és 2n külsőre egyforma), a szárazföldi növények viszont mind heteromorfak (a moháknál n, az edényeseknél 2n dominál).",
      analogy: "Haplontában csak az alapverzió (n) él önálló életet; diplohaplontában van egy kétpéldányos biztonsági mentésű verzió (2n) is, amely az evolúció során átvette a főszerepet.",
      examTrap: "Az embriós növények spórája MINDIG meiózissal keletkezik (meiospóra, haploid), az ivarsejtek viszont mitózissal jönnek létre a gametofitonon — pont fordítva, mint az állatoknál!",
      seeNodes: [
        { treeId: "green_land", nodeId: "core_chloro", label: "Ulva (izomorf)" },
        { treeId: "green_land", nodeId: "embryo_in_green", label: "Embryophyta (heteromorf)" }
      ]
    },
    {
      id: "diplonta_interpolacio",
      term: "Diplonta ciklus & Interpolációs vs. Transzformációs elmélet",
      aliases: ["diplonta", "interpolációs", "antitetikus", "transzformációs", "homológ", "acetabularia"],
      category: "spora_mag",
      short: "A diplonta ciklusban csak az ivarsejtek haploidok (pl. Acetabularia, Codium); a szárazföldi diplohaplonta ciklus eredetére pedig az interpolációs (Bower) és a transzformációs (Zimmermann) elmélet verseng (ElovSokf3 8–20. dia).",
      detail: "Míg a legtöbb zöldalga haplonta (vagy az Ulva izomorf diplohaplonta), néhány Ulvophyceae (Acetabularia, Codium) ritka diplonta életciklusú (a többsejtű vagy óriássejtű test 2n). A szárazföldi Embryophyta sporofitonjának megjelenésére Bower interpolációs (antitetikus) elmélete azt mondja, hogy a haplonta algák zigótájának meiózisa eltolódott, így egy új 2n szakasz ékelődött be; Zimmermann transzformációs (homológ) elmélete szerint viszont az ős eleve izomorf diplohaplonta volt, és két ellentétes irányba differenciálódott.",
      analogy: "Interpoláció = egy teljesen új másodlagos emeletet húztak fel a régi egyszintes ház tetejére; transzformáció = két egyforma ikerház közül az egyikből emeletes kastély (edényesek), a másikból garázsos nyaraló (mohák) lett.",
      examTrap: "A molekuláris törzsfák (Coleochaete és Chara haplonták!) erősen Bower interpolációs elméletét támogatják, hiszen a legközelebbi édesvízi alga-rokonoknál nincs többsejtű sporofiton!",
      seeNodes: [
        { treeId: "green_land", nodeId: "core_chloro", label: "Acetabularia / Ulva" },
        { treeId: "green_land", nodeId: "embryo_in_green", label: "Embryophyta (elméletek)" }
      ]
    },
    {
      id: "trifazisos",
      term: "Trifázisos életciklus",
      aliases: ["trifázisos", "karposporofiton", "tetrasporofiton"],
      category: "spora_mag",
      short: "A vörösmoszatokra (Rhodophyta) jellemző háromnemzedékes ciklus, amelyben a gametofitont két különböző diploid fázis követi.",
      detail: "Mivel a vörösmoszatok elveszítették az ostort és a centriólumot, a megtermékenyítés esélye kisebb a vízben. Ezt ellensúlyozza a trifázisos ciklus: a megtermékenyített petesejtből az anyanövényen (n) kialakul egy parazita diploid karposporofiton (2n), amely mitózissal sok diploid karpospórát gyárt, és azokból nő ki a szabadon élő tetrasporofiton (2n), amely végül meiózissal hoz létre haploid spórákat.",
      analogy: "Egyetlen sikeres találkozó után a növény „klóngyárat” (karposporofiton) indít, hogy megsokszorozza a diploid egyedek számát.",
      examTrap: "A trifázisos ciklus a Rhodophyta különlegessége — a zöld növények legfeljebb kétfázisosak (diplohaplonták)!",
      seeNodes: [
        { treeId: "master_plants", nodeId: "rhodophyta", label: "Rhodophyta" }
      ]
    },
    {
      id: "izosporia_heterosporia",
      term: "Izospória vs. heterospória",
      aliases: ["izospória", "heterospória", "mikrospóra", "megaspóra", "platyzoma"],
      category: "spora_mag",
      short: "Izospória esetén az egyforma spórákból egylaki (kétivarú) gametofiton nő; heterospória esetén külön hím (mikro-) és női (megasporangium/spóra) ág alakul ki.",
      detail: "Az egylaki mohák, a Lycopodiales korpafüvek, a zsurlók többsége és a szárazföldi páfrányok általában izospóriásak. A heterospória azonban többször konvergensen kialakult: az Isoetophytina kládban (endospória), másodlagosan a Salviniales vízipáfrányoknál (endospória), a Polypodiales rendbe tartozó Pteridaceae-tag Platyzoma génusznál (amely különleges módon heterospóriás, DE EXOSPÓRIÁS!), valamint a magvas növények őseinél (ElovSokf7 10. dia).",
      analogy: "Az izospória egyenméretű univerzális kapszula; a heterospória viszont különválasztja a könnyű „futárt” (mikrospóra) és a tápanyaggal teli „éléskamrát” (megaspóra).",
      examTrap: "Két fontos vizsgakülönbség: 1) az izospóra (egylaki előtelep!) nem azonos a homoiospóriával (külsőre egyforma spórák, de kétlaki előtelep!); 2) a Platyzoma heterospóriás leptosporangiumos páfrány, de a Salviniales-szal ellentétben EXOSPÓRIÁS!",
      seeNodes: [
        { treeId: "pteridophytes", nodeId: "lycopodiales", label: "Lycopodiales (izospória)" },
        { treeId: "pteridophytes", nodeId: "isoetophytina", label: "Isoetophytina (heterospória)" },
        { treeId: "pteridophytes", nodeId: "leptosporangiatae", label: "Salviniales & Platyzoma" }
      ]
    },
    {
      id: "homoiosporia",
      term: "Homoiospória & anizospória",
      aliases: ["homoiospória", "anizospória", "lyonophyton", "törpehím"],
      category: "spora_mag",
      short: "Homoiospória esetén a spórák csak alakilag egyformák, de belőlük kétlaki (elkülönülő hím és női) gametofitonok fejlődnek; az anizospória pedig enyhe, átmeneti spóraméret-különbség valódi heterospória nélkül.",
      detail: "Az ElovSokf4 (30. dia) különválasztja az izospóriát és a homoiospóriát: az izospória egylaki gametofitont ad, míg a homoiospória (pl. számos kétlaki lombos- és májmohánál) már ivari meghatározottsággal jár a spórák egyforma mérete ellenére. Amikor a spórák mérete kismértékben vagy kétcsúcsúan szétválik, de még nem különül el mikro- és megasporangiumra (ElovSokf5 5. dia: pl. az Aglaophyton gametofitonja, a devon †Lyonophyton, vagy egyes mohák törpehímes fajai), anizospóriáról beszélünk.",
      analogy: "A homoiospória olyan, mint az egyforma külső dobozba csomagolt kék és rózsaszín készlet; az anizospória pedig amikor az egyik doboz már egy kicsivel nagyobb kezd lenni a másiknál.",
      examTrap: "Gyakran szinonimaként használják az izospóriát és a homoiospóriát a középiskolában, de egyetemi vizsgán (ElovSokf4) pontos különbség van: izospória → egylaki, homoiospória → kétlaki gametofiton!",
      seeNodes: [
        { treeId: "bryophytes", nodeId: "bryo_b", label: "Bryophyta (kétlaki/törpehím)" },
        { treeId: "pteridophytes", nodeId: "polysporangiophyta", label: "Aglaophyton / Lyonophyton" }
      ]
    },
    {
      id: "haptera",
      term: "Haptera",
      aliases: ["haptera", "hapterás"],
      category: "spora_mag",
      short: "A zsurlók (Equisetum) zöld, klorofillos spóráin található négy rugalmas, nedvességre mozgó külső szalagfüggelék, amely segíti a spórák együttes szétszórását.",
      detail: "Az Equisetum spóráinak külső rétege (perispórium) négy, végén kanálszerűen kiszélesedő szalagra (hapterára) hasad fel. Száraz levegőn a hapterák szétcsapódnak, nedvesen pedig összegöngyölődnek — így a spórák szétugrálnak, ugyanakkor összekapaszkodva kis csomókban landolnak, növelve a kétlaki előtelepek közötti megtermékenyítés esélyét.",
      analogy: "Mintha minden egyes spórára négy kis higroszkópos pók-lábat szereltek volna, amelyek ugrálnak és összekapaszkodnak a szélben.",
      examTrap: "Ne keverd a májmohák elaterájával! Az Equisetum hapterája magának a spórának a külső fala (perispórium), míg a Marchantiophyta elaterája különálló, spórák közötti meddő sejt!",
      seeNodes: [
        { treeId: "pteridophytes", nodeId: "equisetophyta", label: "Equisetophyta (Equisetum)" }
      ]
    },
    {
      id: "endosporia_ligula",
      term: "Endospória & ligula",
      aliases: ["endospória", "endospóriás", "ligula", "nyelvecske"],
      category: "spora_mag",
      short: "Az endospória a gametofiton spórafalon belüli, védett fejlődése; a ligula pedig a heterospóriás korpafüvek levelének tövén ülő apró nyelvecske.",
      detail: "Az exospóriás előtelep (pl. Lycopodium) felrepeszti a spórafalat és szabadon növekszik a talajban, míg az endospóriás gametofiton (Selaginella, Isoetes, Salviniales és minden magvas növény!) erősen redukálódik és a spóra falán belül fejlődik. Az Isoetophytina kládban (már a devon †Leclercqia óta) a ligula megjelenése pontosan jelzi a heterospóriás vonal kezdetét.",
      analogy: "Az endospória olyan, mint az előtelep „lakókocsiba” költözése: a gametofiton nem épít külön külső testet, hanem a spóra páncélján belül marad.",
      examTrap: "A ligulát ne keverd össze a pázsitfüvek nyelvecskéjével (az szintén ligula néven fut, de egészen más szerv az egyszikű fűleveleken)! Itt az Isoetophytina szünapomorfiájáról van szó.",
      seeNodes: [
        { treeId: "pteridophytes", nodeId: "isoetophytina", label: "Isoetophytina (ligula)" },
        { treeId: "pteridophytes", nodeId: "selaginellales", label: "Selaginella (endospória)" }
      ]
    },
    {
      id: "eusporangium_leptosporangium",
      term: "Eusporangium vs. leptosporangium & annulus",
      aliases: ["eusporangium", "leptosporangium", "annulus"],
      category: "spora_mag",
      short: "Az eusporangium több sejtből, többrétegű fallal fejlődő ősi spóratartó sok spórával; a leptosporangium egyetlen sejtből képződő, egyrétegű falú, gyűrűvel (annulus) katapultáló típus.",
      detail: "Minden moha, korpafű, zsurló, a Psilotaceae–Ophioglossales és a Marattiales (valamint a magvasok pollenzsákja/nucellusa) eusporangiumos. Csak a modern páfrányok (Leptosporangiatae) fejlesztették ki az 1 sejtből eredő, vékony falú, nyeles leptosporangiumot, amelyen az egyoldalasan megvastagodott falú sejtsor (annulus) kiszáradáskor megfeszül, majd katapultszerűen kiszórja a spórákat (ElovSokf6 16. dia: max. 256, ritkábban 2 magasabb hatványai; 64 spóra pl. a Salvinia mikrosporangiumában, ElovSokf7 2. dia).",
      analogy: "Az eusporangium nagy, többfalú gabonasiló sok spórával; a leptosporangium pedig egy hajszálvékony, rugós katapult (annulus), amely pontosan kilövi a spórákat.",
      examTrap: "A Marattiales már nagy, pásztorbot-levelű trópusi páfrány, mégis EUSPORANGIUMOS (ráadásul szünangiumos)! Az annulus és a leptosporangium kizárólag a Leptosporangiatae szünapomorfiája.",
      seeNodes: [
        { treeId: "pteridophytes", nodeId: "marattiales", label: "Marattiales (eusporangium)" },
        { treeId: "pteridophytes", nodeId: "leptosporangiatae", label: "Leptosporangiatae (annulus)" }
      ]
    },
    {
      id: "szunangium",
      term: "Szünangium",
      aliases: ["szünangium"],
      category: "spora_mag",
      short: "Több szomszédos eusporangium összenövésével létrejövő, többkamrás közös spóratartó szerv.",
      detail: "A Monilophyta két külön ágában is látványos: a redukált vesszőspáfrányoknál (Psilotum) három, illetve a Tmesipteris-nél két eusporangium forr össze három-, illetve kétkaréjú szünangiummá; a trópusi Marattiales páfrányoknál pedig a levelek fonákján akár tucatnyi eusporangium nő össze hosszúkás szünangiumba.",
      analogy: "Mintha több különálló sátrat egyetlen közös nagy csarnokká varrnának össze, benne elválasztott rekeszekkel.",
      examTrap: "Ne keverd a szóruszszal! A szünangium összenőtt eusporangiumokból áll; a szóruszban viszont a leptosporangiumok KÜLÖNÁLLÓAK maradnak, csak egy csoportban ülnek.",
      seeNodes: [
        { treeId: "pteridophytes", nodeId: "psilo_ophio", label: "Psilotaceae szünangium" },
        { treeId: "pteridophytes", nodeId: "marattiales", label: "Marattiales szünangium" }
      ]
    },
    {
      id: "szorusz_indusium",
      term: "Szórusz & indusium",
      aliases: ["szórusz", "indusium", "fátyolka"],
      category: "spora_mag",
      short: "A páfrányok levelének fonákján csoportosan ülő leptosporangium-csomó (szórusz) és az azt gyakran védő hártyás fátyolka (indusium).",
      detail: "A Leptosporangiatae páfrányok (pl. Polypodiales: Dryopteris, Asplenium) spóratartói ritkán állnak egyesével; jellemzően kerek vagy vonalas szóruszokba tömörülnek. Sok családban a levél bőrszövetéből fejlődő vese, pajzs vagy szalag alakú indusium (vagy visszahajló levélszél, ál-indusium, pl. Pteridium) védi az érő sporangiumokat a kiszáradástól.",
      analogy: "A szórusz a spóratartók napernyő alatti csoportja, az indusium pedig maga a vékony napernyő.",
      examTrap: "Az indusium gyakran az éréskor összepöndörödik vagy teljesen hiányozhat (pl. Polypodium csupasz szóruszai), ezért a szórusz nem jelent automatikusan indusiumot.",
      seeNodes: [
        { treeId: "pteridophytes", nodeId: "leptosporangiatae", label: "Leptosporangiatae" }
      ]
    },
    {
      id: "sporokarpium",
      term: "Sporokarpium",
      aliases: ["sporokarpium"],
      category: "spora_mag",
      short: "A vízipáfrányok (Salviniales) kemény, módosult levélből zárt, borsó- vagy babszerű tokja, amely a sporangiumokat védi.",
      detail: "A másodlagosan heterospóriássá vált Salviniales (Salvinia, Marsilea) kiszáradó vízterekben él. A Marsilea kemény falú, több szóruszt rejtő sporokarpiuma évtizedekig képes nyugalmi állapotban túlélni a szárazságot, majd vízbe kerülve felnyílik és kocsonyás fonalon húzza ki a mikro- és megasporangiumokat.",
      analogy: "Kétéltű túlélőkapszula: amíg az időszakos tó ki van száradva, páncélban várja a következő áradást.",
      examTrap: "Bár nevében és kinézetében termésre vagy magra emlékeztet, a sporokarpium nem mag és nem is termés, hanem egy páfrány módosult levélből zárt sporangiumtartó tokja!",
      seeNodes: [
        { treeId: "pteridophytes", nodeId: "leptosporangiatae", label: "Salviniales (Leptosporangiatae)" }
      ]
    },
    {
      id: "apogamia_aposporia",
      term: "Apogámia & apospória (diplospória & poliploidia)",
      aliases: ["apogámia", "apospória", "diplospória", "poliploidia"],
      category: "spora_mag",
      short: "A nemzedékváltakozás lerövidítései: apogámiában a sporofiton ivarsejt-fúzió nélkül nő ki a gametofitonból (gyakran diplospóriával, n = 2n), apospóriában a gametofiton meiózis nélkül képződik (és 2n gamétái poliploidiát okoznak) (ElovSokf6 27. dia).",
      detail: "A Leptosporangiatae páfrányoknál (~10%!) száraz élőhelyen az előtelep testi sejtjeiből megtermékenyítés nélkül hajt ki a sporofiton (apogámia); ehhez gyakran meiózis nélküli vagy helyreállított kromoszómaszámú (n = 2n) diplospória társul, hogy a ploiditás megmaradjon. Fordítva, az apospória során a levél vagy spóratok vegetatív sejtjeiből meiózis nélkül nő ki egy diploid (2n) előtelep, amelynek 2n ivarsejtjei egyesülve könnyen poliploid (3n, 4n) utódokat hoznak létre.",
      analogy: "Két „kiskapu” az életciklusban: az apogámia a diplospóriás spórával kikerüli a megtermékenyítést; az apospória pedig spóra nélkül ugrik az előtelepbe, ami gyakran poliploid szintemelkedéshez vezet.",
      examTrap: "Figyelj a következményükre (ElovSokf6 27. dia): apogámia + diplospória → n = 2n spórákból változatlan kromoszómaszámú klón; apospória → 2n gametofiton → 2n ivarsejtek → poliploidia!",
      seeNodes: [
        { treeId: "pteridophytes", nodeId: "leptosporangiatae", label: "Leptosporangiatae (~10%)" }
      ]
    },
    {
      id: "integumentum_lagenosztoma",
      term: "Integumentum, lagenosztóma & mikropile",
      aliases: ["integumentum", "lagenosztóma", "mikropile", "pollenkamra"],
      category: "spora_mag",
      short: "A magkezdemény kialakulásának három kulcsstruktúrája: a megasporangiumot védő burok (integumentum), a tetején lévő pollencsapda-tölcsér (lagenosztóma) és a burok nyílása (mikropile).",
      detail: "A felső devoni fosszíliákban (†Runcaria → †Moresnetia → †Elkinsia → †Archaeosperma → †Hydrasperma → †Lyginopteris) lépésről lépésre látható, hogyan nőttek össze a megasporangium körüli meddő telómák védőburokká (integumentum), hagyva a csúcson egy pici kaput, a mikropilét. A megasporangium csúcsa alatt kialakult a tölcsérszerű lagenosztóma és a pollenkamra, amely egy központi oszlop segítségével bezárta a beérkező prepollent.",
      analogy: "Az integumentum a várfallá összenőtt őrség, a mikropile a szűk várkapu, a lagenosztóma pedig a kapu mögötti szélfogó csarnok, ahol a pollen megpihen a megtermékenyítésig.",
      examTrap: "A nyitvatermőknél jellemzően EGY integumentum van (kiv. Gnetophyta kettős burka), a zárvatermők ősi állapota (és a Superrosidae) viszont KÉT integumentum — ebből a Superasteridae másodlagosan redukált egyre!",
      seeNodes: [
        { treeId: "gymnosperms", nodeId: "apo_spermatophyta", label: "Apo-Spermatophyta" },
        { treeId: "gymnosperms", nodeId: "preseed_grade", label: "Elkinsia → Lyginopteris" }
      ]
    },
    {
      id: "prepollen",
      term: "Prepollen",
      aliases: ["prepollen", "tetrádnyom", "proximális csírázás"],
      category: "spora_mag",
      short: "A korai magvasok és előmagvasok (†Elkinsia, †Lyginopteris, †Medullosa) még tetrádnyomot viselő őspollenje, amely a proximális oldalon csírázik a makrosporangium közelében.",
      detail: "Míg a valódi pollen a disztális oldalán (szulkuszon vagy pórusokon át) növeszt szifonogám pollentömlőt, addig a paleozoikumi prepollen megőrizte a spórák Y-alakú proximális tetrádnyomát, és azon át nyílik fel. Miután a pollencsepp behúzza a lagenosztómába/pollenkamrába, a makrosporangium közvetlen közelében csírázik és csillós hímivarsejteket bocsát ki (tápláló tömlő nélküli vagy csak rögzítő haustoriumos állapot).",
      analogy: "Átmeneti „kétirányú” őscsomag: már a levegőben utazik el a női szervbe (mint a pollen), de még a régi hátsó ajtón (tetrádnyomon) át bújik ki belőle a hímivarsejt (mint a spóránál).",
      examTrap: "Ne keverd a valódi monoszulkát pollennel: a prepollen proximálisan (a tetrádnyomnál) csírázik, míg a valódi magvasok pollenje már elvesztette a tetrádnyomot és disztálisan csírázik!",
      seeNodes: [
        { treeId: "gymnosperms", nodeId: "apo_spermatophyta", label: "Apo-Spermatophyta" },
        { treeId: "gymnosperms", nodeId: "spermatophyta_g", label: "Spermatophyta (†Medullosa)" }
      ]
    },
    {
      id: "magvaspafranyok",
      term: "„Magvaspáfrányok” („Pteridospermopsida”)",
      aliases: ["magvaspáfrány", "magvaspáfrányok", "pteridospermopsida", "pteridospermae"],
      category: "spora_mag",
      short: "Páfrányszerű lomblevelekkel, de már valódi maggal vagy elő-maggal rendelkező paleozoikumi–mezozoikumi növények (†Lyginopteris, †Medullosa, †Callistophyton, †Glossopteris, †Caytonia) elvetett, parafiletikus gyűjtőneve.",
      detail: "Régebben a nagy, összetett, páfrányszerű leveleken ülő magkezdemények miatt külön osztályba („magvaspáfrányok” / Pteridospermopsida) sorolták ezeket a kihalt csoportokat. A modern kladisztika kimutatta, hogy ezek nem alkotnak egységes kládot, hanem a magvas növények tővonalának egymást követő ágai: †Lyginopteris a pre-magvasoknál, †Medullosa és †Callistophyton a mai nyitvatermők tövén, míg †Glossopteris és †Caytonia már a zárvatermők (Pan-Angiospermae) előterében állnak.",
      analogy: "Olyan, mintha minden régi, csőrös, de még tollas dinoszauruszt egyetlen „madárhüllő” csoportba tennénk — valójában a főfa külön lépcsőfokai a modern ágak felé.",
      examTrap: "A „magvaspáfrány” szó megtévesztő: NEM páfrányok (Monilophyta), hanem korai magvas/előmagvas ágak (Spermatophyta / Apo-Spermatophyta), és a név parafiletikus/polifiletikus!",
      seeNodes: [
        { treeId: "gymnosperms", nodeId: "preseed_grade", label: "†Lyginopteris" },
        { treeId: "gymnosperms", nodeId: "spermatophyta_g", label: "†Medullosa & †Callistophyton" },
        { treeId: "angio_basal_mono", nodeId: "pan_angio", label: "†Glossopteris & †Caytonia" }
      ]
    },
    {
      id: "zoidogamia_szifonogamia",
      term: "Zoidogámia vs. szifonogámia",
      aliases: ["zoidogámia", "szifonogámia", "spermatozoid", "pollentömlő"],
      category: "spora_mag",
      short: "Zoidogámia esetén a pollenszemben kialakuló csillós hímivarsejt még saját folyadékcseppben úszik a petesejthez; szifonogámiában a pollentömlő juttatja el az ostor nélküli spermiumokat.",
      detail: "A két legősibb élő nyitvatermő ág, a cikászok (Cycadophyta) és a Ginkgo megőrizte az ősi zoidogámiát: pollentömlőjük csak rögzít és tápanyagot szív (haustorium), majd felszakadva kiengedi a hatalmas (akár 0,3 mm-es), sokostoros spermatozoidokat a petesejt fölötti cseppbe. A fenyők (Coniferae s.l., beleértve a Gnetophyta-t) és a zárvatermők viszont valódi szifonogámiával közvetlenül a petesejthez növesztik a pollentömlőt, teljesen függetlenedve a külső víztől.",
      analogy: "Zoidogámiában a hímivarsejteknek saját úszómedencére van szükségük a célba éréshez; szifonogámiában viszont zárt csőpostával érkeznek meg pontosan az ajtóig.",
      examTrap: "A Cycas és a Ginkgo már MAGVAS növény (van pollenjük is!), mégis csillós spermatozoidokkal termékenyít (zoidogámia) — ne mondd, hogy minden magvas növény szifonogám!",
      seeNodes: [
        { treeId: "gymnosperms", nodeId: "cycadophyta", label: "Cycadophyta (zoidogámia)" },
        { treeId: "gymnosperms", nodeId: "ginkgo", label: "Ginkgo (zoidogámia)" },
        { treeId: "gymnosperms", nodeId: "coniferae_sl", label: "Coniferae s.l. (szifonogámia)" }
      ]
    },
    {
      id: "epimatium_arillus",
      term: "Epimatium & arillus",
      aliases: ["epimatium", "arillus", "magköpeny", "cephalotaxus", "receptaculum"],
      category: "spora_mag",
      short: "A Cupressophyta fenyőfélék húsos, állatok általi terjesztést segítő magburkai: a Podocarpaceae epimatiuma a termőpikkely módosulása, míg az arillus a magkezdemény alapjáról (Podocarpaceae-ban receptaculum + murvalevélből) nő körbe.",
      detail: "A déli féltekén elterjedt Podocarpaceae családban a magkezdeményt közvetlenül a termőpikkely módosulásából létrejött húsos epimatium öleli át, alatta pedig a receptaculum és murvalevél duzzadásából képződő színes, húsos arillus ül. A tiszafaféléknél (Taxaceae) a toboz visszafejlődik: a Taxus magját élénkpiros, édes magköpeny (arillus) veszi körül — ezzel szemben a szintén Taxaceae családba tartozó Cephalotaxus-nál NINCS arillus (ElovSokf9 20. dia)!",
      analogy: "Olyan, mintha a Cupressophyta fenyők különböző szervekből (termőpikkelyből vagy tengelyalapból) álcáznák húsos „bogyónak” a magjaikat a madarak számára.",
      examTrap: "Három klasszikus vizsgacsapda: 1) Podocarpaceae-ban epimatium = termőpikkely, az alatta lévő arillus = receptaculum + murvalevél! 2) A Taxaceae-tag Cephalotaxus-nál HIÁNYZIK az arillus! 3) Sem a Taxus arillusa, sem a Juniperus tobozbogyója nem valódi termés.",
      seeNodes: [
        { treeId: "gymnosperms", nodeId: "arau_podo", label: "Araucariaceae + Podocarpaceae" },
        { treeId: "gymnosperms", nodeId: "cupressaceae_clade", label: "Taxaceae (Taxus vs. Cephalotaxus)" }
      ]
    },
    {
      id: "gnepine_klad",
      term: "„Gnepine” klád",
      aliases: ["gnepine", "gnepine klád"],
      category: "spora_mag",
      short: "A Pinaceae (fenyőfélék) és a Gnetophyta közös molekuláris testvérkládja, amely megdöntötte a korábbi „Anthophyta” elméletet.",
      detail: "Régebben a Gnetophyta (Ephedra, Welwitschia, Gnetum) tracheái, lepel-szerű murvalevelei és kettős megtermékenyítése miatt sokan a zárvatermők közvetlen testvércsoportjának vélték őket. A 3 génes és 3 genomos (magi, plasztisz, mitokondriális) molekuláris fák azonban egyértelműen bizonyították, hogy a Gnetophyta mélyen a tobozosok közé ágyazódik, közvetlenül a Pinaceae testvéreként („Gne-pine” = Gnetophyta + Pinaceae).",
      analogy: "Olyan, mint amikor két testvér közül az egyik nagyon megváltozik a sivatagi-trópusi életmódhoz (Gnetophyta), külsőre már más családra hasonlít, de a DNS-teszt kimutatja, hogy a fenyők (Pinaceae) közvetlen ikertestvére.",
      examTrap: "Ha vizsgán a fenyők (Coniferae) monofiletikusságáról kérdeznek: a fenyők csak a Gnetophyta-val EGYÜTT (Coniferae s.l.) alkotnak kládot; a Gnetophyta nélkül a „fenyők” parafiletikusak!",
      seeNodes: [
        { treeId: "gymnosperms", nodeId: "gnepine", label: "„Gnepine” klád" },
        { treeId: "gymnosperms", nodeId: "coniferae_sl", label: "Coniferae s.l." }
      ]
    },
    {
      id: "progymnospermae",
      term: "„Progymnospermae”",
      aliases: ["progymnospermae", "előnyitvatermők"],
      category: "spora_mag",
      short: "Devon kori, már valódi másodlagos fásodással (bifaciális kambium, eusztéle) rendelkező, de még spórával szaporodó fák parafiletikus fokozata.",
      detail: "Az egyik legfontosabb paleobotanikai felismerés, hogy a fás törzs és a másodlagos vastagodás (~390 Ma) MEGELŐZTE a mag kialakulását (~370 Ma). Az olyan devon ősfák, mint az Aneurophyton vagy az akár 30 méteres Archaeopteris (fatestének neve Callixylon), már valódi fenyőszerű fatesttel és heterospóriával rendelkeztek, de még nem volt magkezdeményük.",
      analogy: "Olyan autót építettek előbb a devonban, amelynek már modern páncélozott karosszériája volt (fatest), de a motorja még a régi spórás rendszerrel ment.",
      examTrap: "A „Progymnospermae” NEM monofiletikus klád, hanem parafiletikus átmeneti fokozat a Lignophyta tövén az első valódi magvasok (Apo-Spermatophyta) felé!",
      seeNodes: [
        { treeId: "gymnosperms", nodeId: "lignophyta", label: "Lignophyta" },
        { treeId: "gymnosperms", nodeId: "progymnospermae", label: "†„Progymnospermae”" }
      ]
    },

    // ================= 5. VIRÁG, POLLEN & ZÁRVATERMŐK =================
    {
      id: "zart_maghaz",
      term: "Zárt magház (postgenitális fúzió)",
      aliases: ["zárt magház", "postgenitális fúzió", "termőlevél", "angiospermy"],
      category: "virag_pollen",
      short: "A zárvatermők (Angiospermae) fő névadó szünapomorfiája: a magkezdeményeket magában záró termőlevél (vagy termőlevelek), amelyből a termés fejlődik.",
      detail: "A fosszilis elődöknél (†Caytonia) a magkezdeményeket még csak egy visszahajló kupula borította részlegesen. Az ősi zárvatermőkben a termőlevél szélei az egyedfejlődés során összehajlanak és utólagosan, váladékos érintkezéssel vagy szöveti összeforrással (postgenitális fúzió) záródnak be, megkövetelve, hogy a pollen a bibén csírázzon meg.",
      analogy: "Míg a nyitvatermőnél a magkezdemény egy nyitott pikkelyen ül, a zárvatermő bezárja a „kincset” egy összecipzárazott páncélterembe (magház), amelynek a tetején csak egy ellenőrző pult (bibe) fogadja a pollent.",
      examTrap: "A Canellales egyik ősi ágában (Drimys) a termőlevelek még részben nyitottak (ElovSokf12 15. dia) — a zárt magház mégis alapállapota a zárvatermőknek.",
      seeNodes: [
        { treeId: "angio_basal_mono", nodeId: "angio_base", label: "Angiospermae (magház)" },
        { treeId: "angio_basal_mono", nodeId: "pan_angio", label: "†Caytonia kupula" }
      ]
    },
    {
      id: "kettos_megtermekenyites",
      term: "Kettős megtermékenyítés",
      aliases: ["kettős megtermékenyítés", "szinergida"],
      category: "virag_pollen",
      short: "A zárvatermőkre jellemző folyamat, amelyben a pollentömlő két hímivarsejtje közül az egyik a petesejttel (zigóta), a másik pedig az embriózsák központi sejtjével egyesül (endospermium).",
      detail: "A kettős megtermékenyítés hatalmas erőforrás-takarékosság: a növény nem halmoz fel felesleges tápszövetet olyan magkezdeményben, amely nem termékenyült meg (szemben a nyitvatermőkkel). A két hímivarsejt az embriózsákba jutva egyszerre hozza létre a diploid (2n) embriót és az azt tápláló endospermiumot.",
      analogy: "Nem előre főzünk meg egy teljes lakomát minden lehetséges vendégnek, csak akkor gyújtjuk be a konyhát (endospermium), amikor a vendég (hímivarsejt) ténylegesen megérkezett.",
      examTrap: "A Gnetophyta csoportnál is van egyfajta „kettős megtermékenyítés”, de ott a második hímivarsejt a petesejt testvérsejtjével (ventrális csatornasejt) egyesül, és egy második (elpusztuló) embriót képez — ez tiszta konvergencia!",
      seeNodes: [
        { treeId: "angio_basal_mono", nodeId: "angio_base", label: "Angiospermae" },
        { treeId: "gymnosperms", nodeId: "gnetophyta", label: "Gnetophyta (konvergencia)" }
      ]
    },
    {
      id: "endospermium",
      term: "Endospermium (1n vs. 2n vs. 3n)",
      aliases: ["endospermium", "tápszövet", "embriózsák", "polygonum-típus", "nuphar"],
      category: "virag_pollen",
      short: "A magban az embriót tápláló szövet, amelynek ploiditása és eredete az evolúció egyik legjobb jelzőbélyege (1n → 2n → 3n) (ElovSokf11 2. dia).",
      detail: "A nyitvatermőknél a tápszövet még a megtermékenyítés ELŐTT képződő haploid (1n) női gametofiton. A zárvatermők tövén az Amborella 9 sejtmagvú embriózsákja ellenére MÁR triploid (3n) endospermiummal rendelkezik (a 9. sejtmag egy extra szinergidából adódik, nem egy 3. poláris magból!). Ezzel szemben a Nymphaeales (nevesített példája a Nuphar) és az Austrobaileyales 4 sejtmagvú embriózsákja miatt csak diploid (2n) endospermiumot hoz létre, míg a Mesangiospermae (8 magvú, 7 sejtes Polygonum-típus) véglegesíti a triploid (3n) endospermiumot.",
      analogy: "Három fokozat az útravaló csomagban: a nyitvatermő csak anyai csomagot ad (1n), a Nuphar tündérrózsa 1:1 anyai-apai csomagot (2n), az Amborella és a Mesangiospermae pedig két anyai + egy apai arányú tartalékot (3n).",
      examTrap: "Nagyon fontos vizsgacsapda: az Amborella embriózsákja 9 magvú, mégis TRIPLOID (3n) az endospermiuma (mert a plusz sejtmag extra szinergida!), míg a DIPLOID (2n) endospermium nevesített példája a Nuphar (Nymphaeales)!",
      seeNodes: [
        { treeId: "angio_basal_mono", nodeId: "amborella", label: "Amborella (9 mag, 3n)" },
        { treeId: "angio_basal_mono", nodeId: "nymphaeales", label: "Nymphaeales (Nuphar, 2n)" },
        { treeId: "angio_basal_mono", nodeId: "mesangiospermae", label: "Mesangiospermae (3n)" }
      ]
    },
    {
      id: "progenesis",
      term: "Progenesis (progenezis)",
      aliases: ["progenesis", "progenezis", "lágyszárúság", "paedomorfózis"],
      category: "virag_pollen",
      short: "Az ivarérettség felgyorsult elérése még fiatal, lágy szárú testállapotban, így alakultak ki a zárvatermő lágyszárúak fás ősökből.",
      detail: "Az ősi zárvatermők (pl. Amborella, Austrobaileyales, korai Magnoliidae) fás szárú cserjék vagy fák voltak. Amikor a korai zárvatermők (pl. Nymphaeales, Piperales, valamint az egyszikű Alismatales rend vízi és mocsári növényei — pl. a végletekig redukált Lemna és Wolffia az Araceae családon belül) nyíltabb vagy vízi élőhelyekre kerültek, a másodlagos vastagodás megvárása nélkül, még „fiatalkori” lágy hajtásként virágba borultak (progenesis).",
      analogy: "Mint amikor valaki már középiskolásan családot alapít és leéli az életét anélkül, hogy megvárná a nyugdíjas életkort — így születik meg az egyéves lágy szárú növény vagy a parányi Lemna.",
      examTrap: "A zárvatermők ősi állapota NEM a lágy szár, hanem a FÁS szár! A lágy szárúság (pl. fűfélék, tündérrózsák, Alismatales / Lemna) másodlagosan alakult ki progenezissel.",
      seeNodes: [
        { treeId: "angio_basal_mono", nodeId: "angio_base", label: "Fás ős → lágy szár" },
        { treeId: "angio_basal_mono", nodeId: "magnoliidae", label: "Piperales lágy szár" },
        { treeId: "angio_basal_mono", nodeId: "alismatales", label: "Alismatales (Lemna)" }
      ]
    },
    {
      id: "monoszulk_trikolpat",
      term: "Monoszulkát vs. trikolpát pollen",
      aliases: ["monoszulkát", "trikolpát", "triporát", "inaperturát", "exine"],
      category: "virag_pollen",
      short: "Az ősi zárvatermők és egyszikűek pollenszemén egyetlen nyílás (szulkusz) van (monoszulkát), míg a valódi kétszikűek (Eudicotyledoneae) szünapomorfiája a három nyílású (trikolpát) pollen.",
      detail: "A zárvatermő pollen oszlopos (tektátus-kolumellátus) exinéjében a monoszulkát típus az ősi örökség: megtalálható az „ANITA” fokozatban, a Magnoliidae-ban és az egyszikűek többségében is. A középső krétában (~110 Ma) megjelent trikolpát (3 barázdás) pollen és annak származékai (triporát, poliporát, polirugát) egyértelműen kijelölik a növényvilág legnagyobb kládját, az Eudicotyledoneae-t.",
      analogy: "A monoszulkát pollenen egyetlen ajtó van, ahol a pollentömlő kibújhat; a trikolpát pollenen három kijárat is nyílik, így bárhogy esik a bibére, gyorsan tud csírázni.",
      examTrap: "A Magnoliidae „kétszikű” növény, mégis MONOSZULKÁT pollenje van — pontosan ez bizonyítja, hogy a klasszikus „kétszikűek” nem alkotnak egységes kládot!",
      seeNodes: [
        { treeId: "angio_basal_mono", nodeId: "magnoliidae", label: "Magnoliidae (monoszulkát)" },
        { treeId: "eudicots", nodeId: "eudicot_root", label: "Eudicotyledoneae (trikolpát)" }
      ]
    },
    {
      id: "monoporat_fuzerke",
      term: "Monoporát pollen & füzérke",
      aliases: ["monoporát", "füzérke", "poaceae", "kovatest"],
      category: "virag_pollen",
      short: "A pázsitfűfélék (Poaceae) szélbeporzásra redukált apró virágainak jellegzetes összetett egysége (füzérke) és egyetlen kerek pórusú (monoporát) pollene.",
      detail: "A Commelinidae kládon belül a Poales rendben (különösen a Poaceae-ban) a virágtakaró pelyvákra, toklászokra és lodiculákra redukálódik, a virágok pedig füzérkékbe rendeződnek. A levegőben szálló pollen egyetlen kerek póruson át csírázik (monoporát), miközben a sejtfalakban szilícium-dioxid kovatestek védik a leveleket a legeléstől.",
      analogy: "A füzérke egy szélcsatornába állított, takarékos mini-virágcsomag: elhagyta a színes szirmokat, és minden energiáját a könnyű szálló pollenre fordítja.",
      examTrap: "A monoporát (1 kerek pórus) nem ugyanaz, mint az ősi monoszulkát (1 hosszúkás barázda), és mindkettő egyszikűben/bazális zárvatermőben fordul elő, míg a triporát már Eudicots!",
      seeNodes: [
        { treeId: "angio_basal_mono", nodeId: "commelinidae", label: "Commelinidae (Poaceae)" }
      ]
    },
    {
      id: "fuzerke_lodicula",
      term: "Füzérke: pelyva, toklász & lodicula",
      aliases: ["pelyva", "toklász", "lodicula", "szálka"],
      category: "virag_pollen",
      short: "A pázsitfűfélék (Poaceae) füzérkéjének egymásba boruló murva- és lepelfüggelékei: két pelyva fogja közre a füzérkét, minden virágot külső és belső toklász fed, belül pedig a lepel maradványa (lodicula) segíti a nyílást (ElovSokf13 9. dia).",
      detail: "A Poaceae szélbeporzású virágzatának alapegysége a füzérke. Alján rendszerint 2 meddő pelyva ül, fölötte pedig a tengelyen ülnek az apró virágok, egyenként külső toklásszal (gyakran szálkával) és belső toklásszal fedve. A sziromszerű virágtakaró maradványa az apró, hártyás-duzzadó lepelpikkely (lodicula), amely megduzzadva feszíti szét a toklászokat virágzáskor, kiengedve a kilógó porzókat és a tollas bibéket.",
      analogy: "A füzérke olyan, mint egy zsindelyezett páncélhüvely: a pelyvák a külső kapuszárnyak, a toklászok az egyes lakások ajtajai, a lodiculák pedig a belső hidraulikus emelők, amelyek nyitáskor szétfeszítik az ajtót.",
      examTrap: "Ne keverd a pelyvát a toklásszal: a pelyva (gluma) a teljes füzérke tövén áll, a toklászok (külső és belső) az egyes virágokat ölelik, és kizárólag a lodicula képviseli magát a leplet!",
      seeNodes: [
        { treeId: "angio_basal_mono", nodeId: "commelinidae", label: "Commelinidae (Poaceae)" }
      ]
    },
    {
      id: "staminodium_altorzs",
      term: "Staminódium, áltörzs & szeptális/lepel-nektárium",
      aliases: ["staminódium", "áltörzs", "szeptális nektárium", "lepel-nektárium", "fitomelán"],
      category: "virag_pollen",
      short: "A Zingiberales látványos meddő porzói (staminódiumok) és a Musaceae levélhüvelyekből álló áltörzse, valamint a Liliales (a lepel és a porzók tövén lévő nektárium, fejlett maghéj) és Asparagales (szeptális nektárium, redukált maghéj) közötti fő különbség.",
      detail: "A Commelinidae csúcsán a Zingiberales rendben (pl. Musa) a porzók egy része nagy, sziromszerű staminódiummá alakul át, a banánfélék magas „törzse” pedig nem fás szár, hanem egymásba boruló levélhüvelyekből felépülő áltörzs. A Lilianae két nagy rendjének szétválasztásában kulcsfontosságú, hogy a Liliales virágaiban a nektár a lepel és a porzók tövén termelődik (ElovSokf12 29. dia) és a maghéj-epidermisz jól fejlett, míg az Asparagales-ban a termőlevelek közötti válaszfalban (szeptális nektárium) van, és a maghéj külső rétege redukált (sokszor fekete fitomelánnal).",
      analogy: "A staminódium „nyugdíjazott porzó”, amely szirmot játszik; az áltörzs olyan, mint egy egymásba csúsztatott papírpohár-oszlop fás szár nélkül.",
      examTrap: "A Liliales vs. Asparagales vizsgakérdésben figyelj a két párra: Liliales = lepel-nektárium + fejlett maghéj (+ pettyes lepel); Asparagales = szeptális nektárium + redukált maghéj!",
      seeNodes: [
        { treeId: "angio_basal_mono", nodeId: "commelinidae", label: "Commelinidae (Zingiberales)" },
        { treeId: "angio_basal_mono", nodeId: "lilianae", label: "Lilianae (Liliales vs. Asparagales)" }
      ]
    },
    {
      id: "labellum_ivaroszlop",
      term: "Labellum & ivaroszlop",
      aliases: ["labellum", "mézajak", "ivaroszlop", "gynostemium", "pollinium"],
      category: "virag_pollen",
      short: "Az orchideák (Orchidaceae) zigomorf virágának két csúcsszerkezete: a leszállópályává módosult középső lepellevél (labellum) és a porzók–bibe összenövéséből kialakult ivaroszlop.",
      detail: "Az egyszikű Lilianae (Asparagales) legnagyobb családjában a virág fejlődése során gyakran 180°-kal megcsavarodik (rezupináció), így a felső lepellevél alulra kerülve színes mézajakként (labellum) csalogatja a beporzókat. Vele szemben a porzók és a bibe egyetlen közös ivaroszloppá (gynostemium) nőnek össze, amely tapadó pollencsomókat (polliniumokat) ragaszt a rovarra.",
      analogy: "A labellum a beporzó rovar színes leszállópályája, az ivaroszlop pedig az automata bélyegzőgép, amely pontosan a rovar hátára nyomja a pollencsomagot.",
      examTrap: "Az ősi orchidea-nemzetségnél (Apostasia) a porzók még kevésbé forrtak össze és a labellum sem különült el élesen — azaz a csúcsadaptációk fokozatosan alakultak ki!",
      seeNodes: [
        { treeId: "angio_basal_mono", nodeId: "lilianae", label: "Lilianae (Orchidaceae)" }
      ]
    },
    {
      id: "anita_fokozat",
      term: "„ANITA” fokozat",
      aliases: ["anita", "amborella", "nymphaeales", "austrobaileyales"],
      category: "virag_pollen",
      short: "A zárvatermők legbazálisabb, egymás után leágazó három ősi vonalának betűszavas, parafiletikus összefoglaló neve.",
      detail: "A név eredetileg az Amborella, a Nymphaeales és az Illiciales–Trimeniaceae–Austrobaileya (ma együttesen Austrobaileyales) kezdőbetűiből állt össze. Ezek az ágak a Mesangiospermae (a zárvatermők >99%-a) előtt váltak le, megőrizve a monoszulkát pollent, az ősi spirális virágokat és a 2n (vagy Amborellánál 9 magvú zsákból eredő) endospermiumot.",
      analogy: "A zárvatermők „előszobájában” ülő három külön ág: nem egymás testvérei egy közös alcsoportban, hanem lépcsőzetesen válnak le a főtörzsről.",
      examTrap: "Az „ANITA” SOHA nem egy valódi klád, hanem parafiletikus fokozat! Sorrendje alulról felfelé: Amborella → Nymphaeales → Austrobaileyales → Mesangiospermae.",
      seeNodes: [
        { treeId: "angio_basal_mono", nodeId: "amborella", label: "Amborella" },
        { treeId: "angio_basal_mono", nodeId: "nymphaeales", label: "Nymphaeales" },
        { treeId: "angio_basal_mono", nodeId: "austrobaileyales", label: "Austrobaileyales" }
      ]
    },
    {
      id: "pentamer_virag",
      term: "Pentamer virág (Pentapetalae)",
      aliases: ["pentamer", "pentapetalae", "ötszirmú", "caryophyllaceae", "cucurbitaceae"],
      category: "virag_pollen",
      short: "A valódi kétszikűek >96%-át adó Pentapetalae klád szünapomorfiája: csészére és levéleredetű pártára különült, ötös szimmetriájú (5 vagy 2×5 tagú) körkörös virág.",
      detail: "Míg a bazális zárvatermőknél és a korai Eudicotyledoneae ágaknál (Ranunculales, Proteales) még gyakori a spirális elrendezés, a sok porzó vagy a 4-es/változó tagolás, addig a Gunnerales után a Pentapetalae-nél rögzül az 5 csészelevélből, 5 (jellemzően levéleredetű) sziromlevélből és 5 vagy 2×5 porzóból álló szigorú körös alaprajz. Két fontos kivétel a Superrosidae-n belül: a Caryophyllaceae szirmai nem levéleredetűek (ElovSokf13 22. dia), a Cucurbitaceae pedig forrt pártájú (ElovSokf13 25. dia).",
      analogy: "Szabványosított, ötpontos virágtervrajz, amelyből később a Superrosidae és a Superasteridae összes különleges virága továbbfejlődött.",
      examTrap: "Két kedvenc kivétel vizsgára: 1) a Caryophyllaceae szirmai NEM levéleredetűek (hanem porzóeredetűek / sztaminódiálisak); 2) a Cucurbitaceae Superrosidae létére FORRTSZIRMÚ!",
      seeNodes: [
        { treeId: "eudicots", nodeId: "pentapetalae", label: "Pentapetalae" },
        { treeId: "eudicots", nodeId: "caryo_santa", label: "Caryophyllaceae kivétel" },
        { treeId: "eudicots", nodeId: "fabidae", label: "Cucurbitaceae (forrt párta)" }
      ]
    },
    {
      id: "crassinucellate_tenuinucellate",
      term: "Crassinucellate vs. tenuinucellate ovulum",
      aliases: ["crassinucellate", "tenuinucellate", "nucellus"],
      category: "virag_pollen",
      short: "A magkezdemény belső tápláló szövetének (nucellus = megasporangium fala) vastagsága: több sejtsornyi a Superrosidae-ban (crassinucellate), egyetlen vékony sejtréteg a Superasteridae-ben (tenuinucellate).",
      detail: "Az ElovSokf13 (24. dia) kulcstáblázata szerint a Superrosidae 2 integumentummal, vastag nucellusszal (crassinucellate) és sokmagvú (nukleáris) endospermiummal rendelkezik. Ezzel szemben a Superasteridae spóráskamrája takarékosabb: 1 integumentuma, vékony egysejtsoros nucellusa (tenuinucellate) és sejtes (celluláris) endospermiuma van.",
      analogy: "A crassinucellate ovulum vastag téglafalú, tágas éléskamra; a tenuinucellate pedig egy vékony, könnyű sátorfal, amely hamar átadja helyét az endospermiumnak.",
      examTrap: "Ez a két idegen kifejezés a Superrosidae vs. Superasteridae összehasonlítás egyik legkedveltebb vizsgapárja: CRASSI = vastag (Superrosidae, 2 integumentum); TENUI = vékony (Superasteridae, 1 integumentum)!",
      seeNodes: [
        { treeId: "eudicots", nodeId: "superrosidae", label: "Superrosidae (crassi)" },
        { treeId: "eudicots", nodeId: "superasteridae", label: "Superasteridae (tenui)" }
      ]
    },
    {
      id: "korai_kesei_forrtszirmusag",
      term: "Korai vs. kései forrtszirmúság",
      aliases: ["korai forrtszirmúság", "kései forrtszirmúság", "forrtszirmú", "párta"],
      category: "virag_pollen",
      short: "A Superasteridae két nagy csúcskládját elválasztó egyedfejlődési különbség: korai forrtszirmúságban (Campanulidae) a szirmok egy közös gyűrűből nőnek ki, késeiben (Lamiidae) külön kezdemények forrnak össze.",
      detail: "Mind a Lamiidae (pl. ajakosok, burgonyafélék), mind a Campanulidae (pl. fészkesek, harangvirágok) forrt pártájú. Azonban a Campanulidae bimbójában már a legelején egy egységes merisztémagyűrű emelkedik ki, és annak a tetején különülnek el a sziromcimpák (korai forrtszirmúság); a Lamiidae-nél viszont öt különálló szirom-primordium indul, és ezek csak később olvadnak össze csővé (kései forrtszirmúság).",
      analogy: "Korai forrtszirmúság: egy darabból öntik ki a csészét, és csak a szélét csipkézik ki; kései forrtszirmúság: öt külön cseréplapból indítják, majd alul összeragasztják őket.",
      examTrap: "Könnyű fordítva megtanulni! Segít a betűrend/mássalhangzó: Campanulidae = Korai (egy gyűrű); Lamiidae = Kései (külön primordiumok fúziója).",
      seeNodes: [
        { treeId: "eudicots", nodeId: "lamiidae", label: "Lamiidae (kései)" },
        { treeId: "eudicots", nodeId: "campanulidae", label: "Campanulidae (korai)" }
      ]
    },
    {
      id: "iridoidok",
      term: "Iridoidok",
      aliases: ["iridoid", "iridoidok"],
      category: "virag_pollen",
      short: "A Superasteridae (különösen az Asteridae: Cornales, Ericales, Lamiidae és Dipsacales) növényevők elleni, keserű ízű másodlagos kémiai védelmi vegyületei (ElovSokf13 24. dia).",
      detail: "Az iridoidok ciklopentán-pirán vázas monoterpén-származékok, amelyek rágás közben vagy enzimatikus hasítással keserű, fehérjekárosító és gombaellenes anyagokká alakulnak. Míg a Superrosidae fajokban az iridoidok rendkívül ritkák (helyettük gyakoriak a cserzőanyagok vagy mustárolajok), addig a Superasteridae kládban (már a Cornales–Ericales szintjétől, különösen a Gentianales, Lamiales és Dipsacales rendekben) az egyik legfőbb kemotaxonómiai jellemzőnek számítanak.",
      analogy: "A Superasteridae beépített keserű „riasztó-vegyszerei”, amelyek elveszik a hernyók és legelők étvágyát.",
      examTrap: "A Superrosidae vs. Superasteridae összehasonlító táblázatban (ElovSokf13 24. dia) mindig szerepel: iridoidok = Superasteridae-ben gyakoriak, Superrosidae-ben ritkák (ne keverd össze a Caryophyllales betalainjaival vagy a Brassicales glükozinolátjaival)!",
      seeNodes: [
        { treeId: "eudicots", nodeId: "superasteridae", label: "Superasteridae" },
        { treeId: "eudicots", nodeId: "corn_eric", label: "Cornales + Ericales" }
      ]
    },
    {
      id: "betalainok_cam",
      term: "Betalainok & CAM fotoszintézis",
      aliases: ["betalain", "betalainok", "cam", "cam fotoszintézis", "antocián"],
      category: "virag_pollen",
      short: "A Caryophyllales rend két jellegzetes biokémiai adaptációja: a nitrogéntartalmú vörös–sárga betalain színanyagok (amelyek kizárják az antociánokat) és a szárazságtűrő éjjeli szén-dioxid-megkötés (CAM).",
      detail: "A legtöbb növény antociánokkal színezi a virágait és leveleit, a Caryophyllales szukkulens/sótűrő ágában (pl. kaktuszok, kristályvirágok, libatopok) viszont a betalainok vették át ezt a szerepet — a kettő együtt soha nem fordul elő egy fajban. Ugyanebben a rendben (és a Saxifragales Crassulaceae pozsgásaiban) alakult ki a CAM fotoszintézis, amely éjjel nyitja meg a sztómákat, hogy nappal a forró sivatagban zárva tarthassa azokat.",
      analogy: "A CAM olyan, mint a sivatagi piacozás: csak éjszaka, hűvösben nyitod ki az ablakot bevásárolni (CO₂), nappal pedig bezárt zsalukkal dolgozod fel.",
      examTrap: "A Caryophyllales nem mindegyik családja betalainos! A szegfűfélék (Dianthus) és a rovarevő + Polygonaceae testvérág megőrizte az antociánokat — a betalain és az antocián pedig kölcsönösen kizárja egymást.",
      seeNodes: [
        { treeId: "eudicots", nodeId: "caryo_santa", label: "Caryophyllales" },
        { treeId: "eudicots", nodeId: "sax_vit", label: "Saxifragales (CAM)" }
      ]
    }
  ]
};

