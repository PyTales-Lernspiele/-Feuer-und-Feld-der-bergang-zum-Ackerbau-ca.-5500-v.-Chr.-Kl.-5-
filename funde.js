// Die Fundkarten werden bei der jeweils passenden Szene geöffnet.
const tegel = {
  author: 'Willy Tegel u. a. (2012)',
  title: 'Early Neolithic Water Wells Reveal the World’s Oldest Wood Architecture',
  journal: 'PLOS ONE 7(12), e51374',
  url: 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0051374',
  textUrl:
    'https://github.com/cstahmer/text_mining_with_r/blob/eaddfd78239de1171689ba424e29a55d3c9f90b2/data/plosONE/0051374.txt#L28-L34',
};

const fuller = {
  author: 'Dorian Q. Fuller (2007)',
  title:
    'Contrasting Patterns in Crop Domestication and Domestication Rates: Recent Archaeobotanical Insights from the Old World',
  journal: 'Annals of Botany 100(5), 903–924',
  url: 'https://doi.org/10.1093/aob/mcm048',
  textUrl:
    'https://github.com/Marowalker/retrain_w2v/blob/53bfc557ec72762aff57cdeb64cb654b5d126adb/data/pmc_data/non_comm_use.0-9A-B_txt/Ann_Bot/Ann_Bot_2007_Oct_10_100(5)_903-924.txt#L21-L30',
};

const lassau = {
  author: 'Guido Lassau (2024)',
  title: 'Frühe Siedlungsspuren',
  journal: 'Stadt.Geschichte.Basel, Band 1, S. 36–67',
  url: 'https://emono.unibas.ch/stadtgeschichtebasel/catalog/book/band1/chapter/284',
  textUrl:
    'https://github.com/Stadt-Geschichte-Basel/stadt-geschichte-basel.github.io/blob/5ba14c88b6fa8ca1164690a0551491fe4220d378/volumes/band-01/sgb-01.02-993418/index.qmd#L61-L62',
};

export const archaeology = {
  grinding: {
    title: 'Eine Reibplatte und eine Schale',
    find: 'In Vedrovice im heutigen Tschechien wurden eine steinerne Reibplatte und eine Schale im selben Grab gefunden. Was jemand zuletzt auf der Platte zerrieben hat, bleibt offen.',
    fiction:
      'Die Reibplatte im Spiel gehört den Geschwistern. Ihre Handbewegungen und das Frühstück sind Teil der erfundenen Geschichte.',
    source: {
      author: 'Petr Pajdla (2022)',
      title:
        'Spatial patterns and grave goods differences at the Cemetery of Vedrovice (Czech Republic): A resampling approach to the Early Neolithic identity markers',
      journal: 'Fundtabelle zur Ausgrabung, Forschungsdaten DOI 10.5281/zenodo.4899652',
      url: 'https://github.com/petrpajdla/article_vedrovice/blob/4ca4e1bb3dcc77e81b70dde835ad4e8fe4c17a57/data/data_vedrovice_v02.csv#L8',
      textUrl:
        'https://github.com/petrpajdla/article_vedrovice/blob/4ca4e1bb3dcc77e81b70dde835ad4e8fe4c17a57/text/article_vedrovice.Rmd#L139-L148',
    },
    location:
      'Vedrovice–Široká u lesa, Grab 15/75, Fundtabelle Zeile 8, Spalten „grinding“ und „pot_bowl“. Im Text unter „Material and Methods“. Grundlage ist der Grabungsbericht von Vladimír Ondruš (2002), „Dvě pohřebiště lidu s neolitickou lineární keramikou ve Vedrovicích“, in V. Podborský (Hg.), Brno, S. 9–149.',
  },
  grain: {
    title: 'Eine Ähre aus dem Brunnen',
    find: 'In Altscherbitz bei Leipzig blieb eine ganze Ähre im Brunnen erhalten. Sie gehört zum Einkorn, einer Weizenart. Auch Emmer, eine zweite Weizenart, wurde dort gefunden.',
    fiction:
      'Der Brunnen stammt aus der Zeit um 5100 v. Chr., etwa 200 Jahre nach unserer Geschichte. Das Frühstück der Geschwister haben wir erfunden.',
    source: tegel,
    location: 'Altscherbitz, Brunnen A, Abb. 6C und Text unmittelbar nach Abb. 6.',
  },
  store: {
    title: 'Wo war Platz für den Vorrat?',
    find: 'Bei Ausgrabungen am Oberrhein kamen Spuren langer Häuser zum Vorschein. Der Archäologe Guido Lassau erklärt, dass darin Menschen wohnten und Vorräte lagerten.',
    fiction:
      'Den Speicher unserer Familie haben wir gezeichnet. Wie seine Gefäße standen und wo Regen eindrang, ist für die Geschichte erfunden.',
    source: lassau,
    location:
      'S. 47, „Neolithikum, 5700–2200 v. Chr.“, erster Absatz, Anm. 21–22. Dort werden u. a. Bischoffsheim, Entzheim und Sierentz besprochen.',
  },
  storedGrain: {
    title: 'Was lag in diesem Topf?',
    find: 'In Pokrovnik im heutigen Kroatien lagen verkohlte Einkornkörner in einem Vorratsgefäß. Der Inhalt blieb also teilweise erhalten. Das ist eine Spur dafür, wie Menschen Getreide aufbewahrten.',
    fiction:
      'Der Fund stammt aus einem anderen Dorf. Ob eine Familie ihr Korn essen oder aussäen wollte, verraten die Körner nicht.',
    source: {
      author: 'Thomas Huet u. a. (2022)',
      title:
        'NeoNet Dataset. Radiocarbon Dates for the Late Mesolithic/Early Neolithic Transition in the North Central-Western Mediterranean Basin',
      journal: 'Journal of Open Archaeology Data, DOI 10.5334/joad.87',
      url: 'https://github.com/zoometh/neonet/blob/cb7dc7cf1b4eda80f1e7ec84398ff30c946736b1/doc/chrn/data/Binder.csv#L1853',
      textUrl: 'https://openarchaeologydata.metajnl.com/articles/10.5334/joad.87',
    },
    location:
      'Pokrovnik, Vorratsgefäß, Probe Z-895, Eintrag A053_PKR#Storage-jar. Datentabelle Binder.csv, Zeile 1853, nach Chapman und Müller (1990).',
  },
  landscape: {
    title: 'Wie ein Dorf wieder sichtbar wird',
    find: 'Häuser aus Holz können ganz vergehen. Spuren im Boden verraten, wo die Pfosten standen. So wurde in Altscherbitz ein Plan mit vielen langen Häusern gezeichnet.',
    fiction: 'Die Pfade, das Ufer und die Häuser unserer Familien auf der Spielkarte sind erfunden.',
    source: tegel,
    location:
      'Altscherbitz, Siedlungsplan in Abb. S1. Der Haupttext nach Abb. 1 erklärt, welche Spuren von Häusern erhalten blieben.',
  },
  pottery: {
    title: 'Ein Topf bekommt ein zweites Leben',
    find: 'In Altscherbitz lagen Töpfe und Schalen im alten Brunnen. Einige Gefäße hatten Risse. Jemand hatte sie mit schwarzem Birkenpech geflickt.',
    fiction:
      'Meras Topf und ihre Schnüre haben wir uns ausgedacht. Am Pech im Riss erkennst du, wie so eine Reparatur aussehen konnte.',
    source: tegel,
    location: 'Altscherbitz, Brunnen A, Abb. 6A–B und Absatz über die geflickten Gefäße nach Abb. 6.',
  },
  gather: {
    title: 'Haselnüsse neben Getreide',
    find: 'In der Füllung des Brunnens von Altscherbitz fanden sich Reste von Haselnüssen, Schlehen und wilden Äpfeln. Die Menschen konnten neben ihrem Getreide auch wilde Früchte nutzen.',
    fiction:
      'Wer die Nüsse gesammelt hat und wer sie mit wem teilte, wissen wir nicht. Das entscheidest du in unserer Geschichte.',
    source: tegel,
    location: 'Altscherbitz, Brunnen A, Absatz zu den Pflanzenresten unmittelbar nach Abb. 6C.',
  },
  seed: {
    title: 'Manche Körner müssen ganz bleiben',
    find: 'Für eine neue Aussaat hoben Menschen Körner von einer früheren Ernte auf. Aus gemahlenem Mehl wächst keine neue Pflanze.',
    fiction:
      'Die Schalen im Spiel helfen beim Vergleichen. Wie viel eine Familie aß, aufhob oder säte, haben wir für diese Familie erfunden.',
    source: fuller,
    location:
      'Abschnitt „Agriculture evolving: the interplay of cultural behaviour and plant genetics“, Absatz vor Punkt 1 zur Aussaat aus der vorigen Ernte.',
  },
};

// Pro Karte steht eine belegte Aussage einem Detail aus der Familie gegenüber.
export function evidenceCards(state) {
  const withIna = state.route === 'ina';
  return [
    {
      image: 'objekt-stein',
      source: 'grinding',
      answer: 1,
      lines: [
        'Nio hat am Morgen die letzten Körner vom Stein genommen.',
        'In einem Grab lagen eine Reibplatte und eine Schale zusammen.',
      ],
      hint: 'Die Steine bleiben erhalten. Kann man ihnen ansehen, wer einmal Hunger hatte?',
      reason: 'In Vedrovice wurden beide Dinge im selben Grab gefunden. Nio haben wir erfunden.',
    },
    withIna
      ? {
          image: 'topf-pech',
          source: 'pottery',
          answer: 0,
          lines: [
            'Menschen flickten Risse im Ton mit Birkenpech.',
            'Mera hob in ihrem geflickten Topf Schnüre auf.',
          ],
          hint: 'Schau auf die dunkle Linie im Ton. Was könnte davon heute noch zu sehen sein?',
          reason:
            'An Gefäßen aus Altscherbitz blieb das Pech im Riss erhalten. Was Mera im Topf aufhebt, gehört zu unserem Spiel.',
        }
      : {
          image: 'objekt-hasel',
          source: 'gather',
          answer: 0,
          lines: [
            'Im Brunnen von Altscherbitz lagen Reste von Haselnüssen.',
            'Ela und Nio sammelten die Haselnüsse in einem grünen Tuch.',
          ],
          hint: 'Wer die Nüsse gesammelt hat und wie, wissen wir heute nicht mehr.',
          reason:
            'Im Brunnen blieben Pflanzenreste erhalten. Das grüne Tuch und die Kinder gehören zu unserem Spiel.',
        },
    {
      image: 'objekt-topf',
      source: 'storedGrain',
      answer: 1,
      lines: [
        'Die Körner im Vorratsgefäß von Pokrovnik waren für die nächste Saat bestimmt.',
        'Im Vorratsgefäß von Pokrovnik lagen verkohlte Getreidekörner.',
      ],
      hint: 'Du hast selbst Korn aufgeteilt. Sehen die Körner fürs Frühstück anders aus als die zum Säen?',
      reason:
        'Die verkohlten Körner zeigen, dass jemand Getreide im Gefäß aufbewahrte. Ob es zum Essen oder zum Säen gedacht war, bleibt offen.',
    },
  ];
}
