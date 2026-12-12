// Alles, was diese Familie erlebt, ist eine erfundene Geschichte.
function choice(label, next, patch, title, text) {
  return { label, next, patch, card: { title, text } };
}

function chapter(day, time, place, title, image, caption, sources, paragraphs, action) {
  return { day, time, place, title, image, caption, sources, paragraphs, choices: [], ...action };
}

function forBreakfast(s, { food, store, seed }) {
  let meal;
  if (!food) {
    meal =
      s.route === 'kinder'
        ? 'Die Essschale ist leer. Nio holt die Nüsse aus Elas Tuch. „Die können wir doch auch auf dem Stein klein machen.“ Er schiebt dir einen Kern zu.'
        : 'Nio kippt die leere Essschale über dem Stein um. Er schaut dich an. „Fragen wir Ina, ob sie noch etwas von ihrem Fladen hat?“';
  } else if (s.breakfast === 'teilen') {
    meal =
      'Nio öffnet die Faust. „Eins für dich, eins für mich.“ Genau wie am ersten Morgen. ' +
      (food === 1 ? 'Die eine Handvoll teilt ihr euch.' : 'Diesmal darfst du zuerst mahlen.');
  } else {
    meal =
      'Nio tastet nach den zwei Linien. „Den hier hab ich wiedererkannt!“ Er greift zur Essschale und schüttet ' +
      (food === 1 ? 'die letzte Handvoll' : 'die erste Handvoll') +
      ' auf den Stein.';
  }
  const reserve =
    store === 0
      ? 'Der leere Vorratstopf klingt hohl unter seinem Finger.'
      : 'Den Vorratstopf schiebt er für die nächsten Tage zur Seite.';
  let sowing;
  if (seed === 0) {
    sowing =
      store > 0
        ? '„Der Saattopf ist leer. Wollen wir vom Vorrat etwas fürs Feld aufheben?“'
        : '„Wir haben keine Saat mehr“, sagst du. Nio nimmt den leeren Topf. „Komm. Wir fragen die anderen.“';
  } else {
    sowing =
      seed === 1
        ? 'Nio legt den Deckel auf die einzige Handvoll Saat. „Ich will mit dir säen.“'
        : 'Auf den Saattopf legt Nio den Deckel. „Die Körner kommen in die Erde. Zum Säen weckst du mich, ja?“';
  }
  return [meal, reserve + ' ' + sowing];
}

function lastMorning(id, s, grain) {
  const { name, promise } = s;
  const captions = {
    'ende-ina-gehalten':
      'Ina und Nio am Mahlstein. Hinter ihnen stehen der Krug und die Schale mit dem Weidenring.',
    'ende-ina-geteilt': 'Vor Nio und Ela liegen ein Becher und eine geknotete Schnur. Ina steht in der Tür.',
    'ende-kinder-gehalten':
      'Neben Nio sitzen Tavi und seine kleine Schwester. Auf dem Stein liegen zwei Haselnüsse.',
    'ende-kinder-geteilt': 'Nio und du entdecken eine letzte Nuss in der Falte des grünen Tuchs.',
  };
  const endings = {
    'ende-ina-gehalten': [
      promise === 'wasser' ? 'Der Krug am Mahlstein' : 'Ein Ring um die Schale',
      promise === 'wasser'
        ? 'Ina bringt die Gefäße vom Brett zum Mahlstein. Nio trägt Meras Krug. Gestern hast du ihn für sie gefüllt. „Heute trage ich ihn mit dir, ' +
          name +
          '.“ Er hält den Henkel mit beiden Händen.'
        : 'Ina stellt die Gefäße am Mahlstein ab. An der Essschale hängt ein Ring aus euren Weidenruten. Mera hat ihn gebogen. Nio fährt mit dem Finger darüber. „Die finden wir jetzt sogar im Dunkeln, ' +
          name +
          '.“',
    ],
    'ende-ina-geteilt': [
      promise === 'wasser' ? 'Ein Becher für Mera' : 'Nios erster Knoten',
      promise === 'wasser'
        ? 'Gestern habt ihr den Krug nach dem Essen zu dritt getragen. Heute schiebt Nio dir am Mahlstein einen kleinen Becher hin. „Der ist für Mera, ' +
          name +
          '. Kann ich ihn ihr selber bringen?“'
        : 'Gestern durfte Nio beim Nachholen helfen. Er schlang die Schnur um Meras Weiden. Heute legt er sie dir neben den Mahlstein. „Mach die Augen zu, ' +
          name +
          '. Den Knoten kann ich jetzt allein.“',
    ],
    'ende-kinder-gehalten': [
      'Ein Platz neben Nio',
      promise === 'nuesse'
        ? 'Tavi bringt den Nussbeutel zurück. Gestern hast du ihn gefüllt bei ihm abgegeben. Heute sitzt er mit seiner kleinen Schwester am Mahlstein. Nio rückt ein Stück. „Hier passt sie hin, ' +
          name +
          '.“'
        : 'Tavi hat gestern den Zweig gefunden, mit dem Nio den Haselplatz markiert hat. Heute legt er Nio zwei Haselnüsse auf den Mahlstein. Nio schiebt eine zu dir. „Die knackst du, ' +
          name +
          '.“',
    ],
    'ende-kinder-geteilt': [
      'Das grüne Tuch',
      promise === 'nuesse'
        ? 'Tavis kleine Schwester hat gestern die Nusskerne von deinem Tuch gepickt. Heute faltet Nio Elas grünes Tuch neben dem Mahlstein auf. Ein Kern steckt noch in der Falte. „Den kriegst du, ' +
          name +
          '.“'
        : 'Gestern habt ihr Tavis Schwester zusammen hierher geholt. Heute zeigt Nio dir neben dem Mahlstein das grüne Tuch. „Sie hat meine Hand gar nicht mehr losgelassen, ' +
          name +
          '.“',
    ],
  };
  const [title, opening] = endings[id];
  return chapter(
    4,
    'Frühstück',
    'Am Mahlstein',
    title,
    id,
    captions[id],
    ['grinding', 'seed'],
    [opening, ...forBreakfast(s, grain)],
    { ending: id },
  );
}

export function sceneFor(id, s) {
  const name = s.name;
  const knownIna = s.bond === 'ina';
  const hunger = s.breakfast === 'teilen';
  const bank = s.exercise?.karte?.path === 'ufer';
  const portions = s.exercise?.gefaesse || {};
  const traces = {
    boden: 'Nio zieht mit einem Stock die Wasserlinie an der Wand nach. „So hoch, ' + name + '!“',
    korb: 'Nio wischt den feuchten Finger an seinem Ärmel ab. Dann hilft er Mutter, den nassen Korb von den guten Ähren wegzuziehen.',
    brett:
      'Nio reckt dir den Saattopf entgegen. „Stell ihn wieder da oben hin, ' + name + '. Da war es trocken.“',
  };
  const knowsWater = s.promise === 'wasser';
  const owesNuts = s.promise === 'nuesse';
  const pot = 'Am Rand des Mahlsteins steht der Topf mit den zwei Linien.';
  const house = 'Ina trägt das rotbraune Tuch. Neben ihr ist ihre Mutter Mera.';
  const threshold = 'Tavi sitzt mit seiner kleinen Schwester auf der Schwelle. Nio und Ela hocken daneben.';
  const map = 'Ein Pfad folgt dem Bach. Der andere führt oben am Hang entlang.';
  const bowls = 'Essschale, Vorratstopf und der Saattopf mit den zwei Linien.';
  const look = (exercise, next) => ({ exercise, next });
  const forward = (label, next) => ({ choices: [{ label, next }] });
  const options = (...choices) => ({ choices });

  switch (id) {
    case 'fruehstueck':
      return chapter(
        1,
        'Frühstück',
        'Am Mahlstein',
        'Körner in der Faust',
        'mahlstein',
        pot,
        ['grain', 'grinding'],
        [
          'Nach dem heftigen Regen tropft es noch vom Dach. Dein kleiner Bruder Nio sitzt schon am Mahlstein. Mit dem Zeigefinger schiebt er die letzten trockenen Körner zusammen. Als er dich sieht, macht er die Faust zu.',
          '„Ich hab solchen Hunger, ' +
            name +
            '.“ Neben seinem Knie steht der offene Topf. Zwei Linien quer über den Bauch. Gestern hast du selbst die Saat hineingetan. Jedes Korn, das ihr jetzt esst, fehlt beim Säen.',
        ],
        options(
          choice(
            'Die Hand hinhalten und mit Nio teilen',
            'speicher',
            { breakfast: 'teilen' },
            'Zwei offene Hände',
            '„Eins für dich, ' + name + '.“ Nio hat seine Faust geöffnet und mit dir geteilt.',
          ),
          choice(
            'Nio die zwei Linien am Topf zeigen',
            'speicher',
            { breakfast: 'linien' },
            'Zwei Linien im Ton',
            'Nio ist den Rillen mit dem Finger gefolgt. „Den erkenne ich wieder, ' + name + '.“',
          ),
        ),
      );

    case 'speicher':
      return chapter(
        1,
        'Früher Morgen',
        'Im Vorratshaus',
        'Bis hier stand das Wasser',
        'speicher',
        'Ein Blick durch die Wand des kleinen Vorratshauses.',
        ['store', 'pottery'],
        [
          hunger
            ? 'Nio schiebt dir ein Korn in den Mund. Mehr ist es nicht. Ihr tragt den leeren Saattopf ins Vorratshaus zurück.'
            : 'Nio fährt über die Rillen. „Die hab ich im Dunkeln nicht gesehen.“ Er kaut die Körner. Gemeinsam tragt ihr den leeren Saattopf zurück.',
          'Nach dem Regen klebt der Boden unter deinen Füßen. Bis wohin ist das Wasser gekommen? Ihr schaut euch den Boden, den Korb und das Brett darüber an.',
        ],
        look('speicher', 'aufbruch'),
      );

    case 'aufbruch':
      return chapter(
        1,
        'Vormittag',
        'Vor dem Vorratshaus',
        'Wer braucht dich heute?',
        'hero',
        'Zwischen den Häusern glänzen noch Pfützen.',
        ['store', 'grain'],
        [
          (traces[s.exercise?.speicher?.active] || traces.brett) +
            ' Unter dem Vordach hängen noch ganze Ähren. Mutter nimmt ein Bündel ab. „Die öffne ich. Mal sehen, wie viel drin ist.“',
          knownIna
            ? 'Ina winkt dir wie sonst beim Töpfern. „Oben bei uns ist der Boden trocken, ' +
              name +
              '!“ Ela sucht derweil ihren Nussbeutel. Nio zupft an deinem Ärmel.'
            : 'Ela hält dir ihr grünes Tuch hin, das ihr sonst in den Wald mitnehmt. „Du kennst den Haselplatz, ' +
              name +
              '.“ Ina ruft vom Weg, dass sie euch einen trockenen Platz zeigen kann.',
        ],
        options(
          choice(
            'Mit Ina einen trockenen Platz suchen',
            'ina-haus',
            { route: 'ina' },
            'Ein Platz bei Ina',
            'Ina hat dich am Ärmel zu sich gezogen. „Komm, ' + name + ', ich muss dir erst etwas zeigen.“',
          ),
          choice(
            'Bei Nio und Ela bleiben und Essen suchen',
            'kinder-rand',
            { route: 'kinder' },
            'Elas grünes Tuch',
            'Ela hat dir einen Zipfel ihres Tuchs gegeben. „Halt fest, ' +
              name +
              '. So tragen wir es zu zweit.“',
          ),
        ),
      );

    case 'ina-haus':
      return chapter(
        1,
        'Mittag',
        'Am Dorfzaun',
        'Ein Stück vom Fladen',
        'mera',
        'Vor Ina und Mera liegen ein geteilter Fladen und Weidenruten.',
        ['landscape', 'pottery'],
        [
          'Ina knotet ihr Schultertuch auf. Darin steckt ein Stück Fladen für ihre Mutter Mera. Mera bricht dir ein Stück ab. Sie blickt vom leeren Krug zu den Weidenruten. „Wie soll ich das bloß alles schaffen?“',
          knownIna
            ? 'Du erkennst Meras Krug. Deinen schiefen Fingerabdruck am Rand sieht man immer noch. „' +
              name +
              ', wenn wir morgen bei uns Platz für euer Korn machen, wer hilft mir dann am Morgen danach?“'
            : 'Meras Wasserkrug ist leer. Neben ihr liegt ein Armvoll Weidenruten zum Flechten. „Wenn Ina morgen mit dir Platz für euer Korn macht, wer hilft mir dann am Morgen danach?“',
        ],
        options(
          choice(
            '„Übermorgen hole ich dir Wasser.“',
            'ina-karte',
            { promise: 'wasser' },
            'Meras Wasserkrug',
            name + ' hat Mera versprochen, ihr am dritten Morgen den schweren Krug zu füllen.',
          ),
          choice(
            '„Übermorgen binde ich dir die Weiden zusammen.“',
            'ina-karte',
            { promise: 'weiden' },
            'Eine Schnur für die Weiden',
            'Mera hat dir die Schnur gegeben. „Für meine Ruten, ' + name + '. Übermorgen früh.“',
          ),
        ),
      );

    case 'kinder-rand':
      return chapter(
        1,
        'Mittag',
        'Bei Tavis Tür',
        'Eine Nuss für Nio',
        'tavi',
        threshold,
        ['gather'],
        [
          'Das Nachbarskind Tavi hockt auf seiner Schwelle. Auf seinem Schoß schläft seine kleine Schwester. Er knackt seine letzte Haselnuss mit einem Kiesel. Beide Hälften gibt er Nio.',
          knownIna
            ? '„Da hinten hinter der Weide ist ein Strauch voll Nüsse“, flüstert er. „Morgen muss ich wieder bei ihr bleiben. Was mache ich, wenn ich selbst Hunger kriege?“'
            : '„' +
              name +
              ', weißt du noch, wie wir drei letztes Jahr unterm Haselstrauch lagen? Morgen muss ich wieder bei ihr bleiben. Was mache ich, wenn ich selbst Hunger kriege?“',
        ],
        options(
          choice(
            '„Übermorgen bringe ich dir einen Beutel Nüsse.“',
            'kinder-karte',
            { promise: 'nuesse' },
            'Tavis leerer Beutel',
            'Tavi hat dir seinen geflickten Beutel anvertraut. „Übermorgen früh, ' + name + '.“',
          ),
          choice(
            '„Übermorgen passe ich auf sie auf. Dann kannst du sammeln.“',
            'kinder-karte',
            { promise: 'wache' },
            'Ein Platz an der Schwelle',
            name + ' hat Tavi versprochen, am dritten Morgen bei seiner kleinen Schwester zu bleiben.',
          ),
        ),
      );

    case 'ina-karte':
      return chapter(
        2,
        'Sonnenaufgang',
        'Vom Vorratshaus zum Hang',
        'Ein Korb für zwei',
        'karte',
        map,
        ['landscape'],
        [
          'Mutter hat gestern genug Körner aus den Ähren gelöst, um deine Hand sechsmal zu füllen. Das Korn liegt in einem Tuch im Korb. Ina fasst den anderen Griff. Oben an ihrem Haus wollt ihr es trocken unterbringen.',
          '„Wenn meine Füße rutschen, lass bloß deinen Griff nicht los, ' + name + '.“',
        ],
        look('karte', 'ina-ankunft'),
      );

    case 'kinder-karte':
      return chapter(
        2,
        'Sonnenaufgang',
        'Vom Dorf zum Waldrand',
        'Bis unter die Haseln',
        'karte',
        map,
        ['landscape', 'gather'],
        [
          'Beim ersten Licht schlüpft ihr hinaus. Ela bindet den Nussbeutel an ihren Gürtel. Nio will unbedingt mit. Seine kurzen Schritte machen euch langsam.',
          'Am Bach gluckst das Wasser zwischen den Steinen. Oben am Hang hört ihr eine Amsel. Von beiden Seiten erreicht ihr die Haseln. Wo sollen die drei Geschwister gehen?',
        ],
        look('karte', 'kinder-ankunft'),
      );

    case 'ina-ankunft':
      return chapter(
        2,
        'Vormittag',
        'Bei Meras Haus',
        'Was auf dem Brett liegt',
        bank ? 'ankunft-ina-ufer' : 'ankunft-ina-hang',
        bank
          ? 'Außen klebt Schlamm am Korb. Gemeinsam hebt ihr den trockenen Kornbeutel heraus.'
          : 'Nach dem langen Hangweg macht ihr vor Meras Haus eine Pause. Der Korb ist trocken geblieben.',
        ['pottery', 'store'],
        [
          bank
            ? 'Am Bach ist euch der Korb in den Schlamm gerutscht. Jetzt hebt ihr den Beutel heraus. Du drehst ihn um. Sogar unten ist das Tuch trocken. „Gut, dass du den zweiten Griff erwischt hast“, sagt Ina.'
            : 'Vor Meras Haus setzt ihr den Korb ab. Vom Hang her hört ihr noch den Bach. „Der kurze Weg klingt jetzt gut“, sagst du. Ina lacht und deutet auf den trockenen Korb. „Für den hier war unser Weg genau richtig.“',
          'Drinnen stehen Meras Töpfe dicht an dicht auf dem Brett. „Hilfst du mir beim Umräumen, ' +
            name +
            '?“, fragt sie.',
        ],
        { ...forward('Die Gefäße für euer Korn holen', 'ina-schalen'), discovery: true },
      );

    case 'kinder-ankunft':
      return chapter(
        2,
        'Vormittag',
        'Unter dem Haselstrauch',
        'Es raschelt im Tuch',
        bank ? 'ankunft-kinder-ufer' : 'ankunft-kinder-hang',
        bank
          ? 'Am Bach tropft es noch von Nios Ärmel.'
          : 'Zwischen den trockenen Blättern entdecken Ela und Nio braune Haselnüsse.',
        ['gather'],
        [
          bank
            ? 'Am Ufer rutschte Nio von einem Stein. Ela half ihm zurück auf den Weg. Jetzt ist er wieder bei euch. Er schüttelt den nassen Ärmel. Ein paar Tropfen landen auf deinen Zehen.'
            : 'Nach dem langen Hangweg setzt sich Nio ins Laub. Dort entdeckt er die ersten braunen Nüsse. Ela hockt sich zu ihm. Eine Nuss fällt ihr genau auf die Nasenspitze.',
          'Ela breitet ihr grünes Tuch aus. ' +
            (owesNuts
              ? '„Erst sammeln wir fürs Abendessen, dann füllen wir Tavis Beutel.“'
              : '„Merk dir einen guten Platz für Tavi. Morgen kann er selber sammeln.“'),
        ],
        { ...forward('Mit den Nüssen zu Mutter zurückkehren', 'kinder-schalen'), discovery: true },
      );

    case 'ina-schalen':
      return chapter(
        2,
        'Abend',
        'Am trockenen Brett',
        'Was bleibt hier oben?',
        'gefaesse',
        bowls,
        ['storedGrain', 'seed'],
        [
          'Mutter bringt Nio mit. Heute teilt Ina ihren Fladen mit euch. Auf Meras Brett ist Platz für drei Gefäße. In die Essschale kommt das Frühstück für übermorgen. Den Vorrat hebt ihr für später auf. Die Saat gehört in den Topf mit den zwei Linien.',
          '„Wie viele Handvoll mahlen wir dann?“, fragt Nio.',
        ],
        look('gefaesse', 'ina-wort'),
      );

    case 'kinder-schalen':
      return chapter(
        2,
        'Abend',
        'Bei der Feuerstelle',
        'Nüsse und sechs Handvoll Korn',
        'gefaesse',
        bowls,
        ['storedGrain', 'seed', 'gather'],
        [
          'Ela knackt Nüsse fürs Abendessen. Mutter öffnet die Hände. Aus den Ähren unter dem Vordach hat sie Körner gelöst. Du kannst damit sechsmal deine Hand füllen.',
          'Nio schaut von den Nüssen zum Saattopf. „Heute essen wir Nüsse, ' +
            name +
            '. Wie viel wollen wir übermorgen früh mahlen?“ Auf dem trockenen Brett ist Platz für die Essschale und die beiden Töpfe.',
        ],
        look('gefaesse', 'kinder-wort'),
      );

    case 'ina-wort':
      return chapter(
        3,
        'Früher Morgen',
        'Zwischen den Häusern',
        'Mera wartet',
        'mera',
        house,
        ['pottery'],
        [
          knowsWater
            ? 'Mera steht schon mit dem Krug vor ihrer Tür. „Hör mal, ' +
              name +
              '.“ Sie tippt an den Bauch des Krugs. Er ist leer, wie sie es dir gesagt hat.'
            : 'Mera hat die Weidenruten ausgebreitet. Mit einer Hand hält sie die Enden zusammen. Sobald sie nach der Schnur greift, rollen die Ruten wieder auseinander.',
          (portions.food
            ? 'Nio weiß, dass für morgen Korn zum Mahlen auf ihn wartet.'
            : 'Nio weiß, dass die Essschale für morgen leer ist. Heute ist noch etwas von Inas Fladen da.') +
            ' Jetzt will Nio dir zeigen, wie seine kleine Hand den Läuferstein hält. „Jetzt, ' +
            name +
            '! Komm mal!“ Mera hört es auch.',
        ],
        options(
          choice(
            knowsWater ? 'Erst mit Meras Krug zum Wasser gehen' : 'Erst mit Mera die Weiden zusammenbinden',
            'ina-nachmittag',
            { kept: true },
            'Ein Wort gehalten',
            knowsWater
              ? name + ' ist mit dem Krug losgegangen. Ina blieb bei Nio, bis das Wasser da war.'
              : name + ' hat die Enden der Ruten gehalten. Mera konnte die Schnur selbst knoten.',
          ),
          choice(
            'Mera fragen, ob ihr nach dem Essen zu zweit kommen dürft',
            'ina-nachmittag',
            { kept: false },
            'Eine neue Zeit',
            '„Dann bring Nio mit, ' +
              name +
              '.“ Mera hat gewartet. Nach dem Essen seid ihr zusammen zu ihr gegangen.',
          ),
        ),
      );

    case 'kinder-wort':
      return chapter(
        3,
        'Früher Morgen',
        'Auf Tavis Schwelle',
        'Tavi wartet auf dich',
        'tavi-wach',
        'Tavis kleine Schwester ist wach. Sie schaut Nio an.',
        ['gather'],
        [
          owesNuts
            ? 'Tavi steht an der Tür. Nio hält seinen geflickten Beutel fest. „Ich hab ihm Nüsse versprochen“, sagst du. Nio hält noch fester. „Aber ich hab sie doch gefunden!“'
            : 'Tavi hat seinen Beutel über die Schulter geworfen. Seine kleine Schwester streckt die Arme nach dir aus. Nio steht mit dem Läuferstein in der Hand daneben. „Du wolltest mit mir üben, ' +
              name +
              '.“',
          portions.food
            ? 'Tavi hört euch beide an. Seine kleine Schwester kaut schon auf dem Beutelband.'
            : 'Nio erinnert sich an die leere Essschale für morgen. Er schaut nach unten. „Wenn ich nachher wieder Hunger habe?“',
        ],
        options(
          choice(
            owesNuts
              ? 'Nio helfen, Tavi den ganzen Beutel zu geben'
              : 'Bei Tavis Schwester bleiben, bis Tavi wiederkommt',
            'kinder-nachmittag',
            { kept: true },
            'Wie versprochen',
            owesNuts
              ? '„Wir beide haben sie getragen, ' + name + '.“ Nio hat Tavi den gefüllten Beutel überlassen.'
              : name + ' hat mit der Kleinen auf der Schwelle gesessen. Tavi konnte in Ruhe Nüsse sammeln.',
          ),
          choice(
            owesNuts
              ? 'Vorschlagen, die Nüsse hier zu knacken und zu teilen'
              : 'Fragen, ob die Kleine mit zu Nios Mahlstein darf',
            'kinder-nachmittag',
            { kept: false },
            'Zusammen geht es anders',
            owesNuts
              ? 'Tavi hat Elas Tuch ausgebreitet. „Hier, ' + name + '. Eine Hälfte für euch, eine für uns.“'
              : 'Tavi hat seiner Schwester das grüne Tuch mitgegeben. ' +
                  name +
                  ' und Nio haben die Kleine zum Mahlstein begleitet.',
          ),
        ),
      );

    case 'ina-nachmittag': {
      let help;
      if (knowsWater) {
        help = s.kept
          ? 'Am Bach war der Krug ganz leicht. Voll ist er so schwer, dass du auf dem Rückweg zweimal absetzen musst. Mera wartet am Zaun. Sie schöpft dir den ersten Becher.'
          : 'Nach dem Essen seid ihr wie besprochen wieder da. Du und Ina tragt den Krug. Nio läuft mit einem Becher nebenher. „Gib mir auch ein bisschen Gewicht ab!“ Mera hört ihn schon von Weitem und lacht.';
      } else {
        help = s.kept
          ? 'Mera nimmt eine Schnur aus dem geflickten Topf. Du hältst die Ruten fest, sie bindet sie zu einem Bündel. „Ab morgen krieg ich das allein hin, ' +
            name +
            '.“'
          : 'Mera hat nach dem Essen noch auf euch gewartet. Nio holt die Schnur aus dem geflickten Topf und wickelt sie um die Weiden. Mera zieht den Knoten zu. Allein wäre euch das Bündel dreimal auseinandergerutscht.';
      }
      return chapter(
        3,
        'Nach dem Essen',
        'Vor Meras Haus',
        knowsWater ? 'Der erste Becher' : 'Der Knoten hält',
        knowsWater ? 'mera-wasser' : 'mera-weiden',
        knowsWater
          ? 'Der volle Krug steht vor Nio, Ina und Mera. Daneben wartet ein Becher.'
          : 'Nio und Mera betrachten das fest verschnürte Bündel Weidenruten.',
        ['pottery'],
        [
          help,
          portions.store
            ? 'Beim Gehen tippt Nio ans Brett. Euer Vorratstopf steht sicher neben Meras Schalen.'
            : 'Das Brett ist fast frei. Mera kann einen ihrer Töpfe zurückstellen. Euer Vorratstopf ist leer geblieben.',
        ],
        forward('Am nächsten Morgen zum Mahlstein gehen', s.kept ? 'ende-ina-gehalten' : 'ende-ina-geteilt'),
      );
    }

    case 'kinder-nachmittag': {
      let help;
      if (owesNuts) {
        help = s.kept
          ? 'Du setzt dich neben Nio. Er stellt den vollen Beutel auf die Bank. „Der ist für euch“, sagt er. Tavi setzt sich mit seiner Schwester zum Knacken auf die Schwelle. „Wir bringen den Beutel morgen zurück.“'
          : '„Wir knacken alles hier und teilen“, schlägt Nio vor. Tavi überlegt kurz. Dann breitet er Elas Tuch aus. Seine kleine Schwester sammelt einen Kern nach dem anderen ein. Nur die Schalen wirft sie dir vor die Füße.';
      } else {
        help = s.kept
          ? 'Die Kleine schläft ein, den Kopf auf deinem Knie. Als Tavi zurückkommt, ist sein Beutel so voll, dass die Naht spannt. „Du hast mir einen ganzen Vormittag geschenkt, ' +
            name +
            '.“'
          : 'Tavi nickt. Ihr nehmt seine Schwester mit zum Mahlstein und breitet das grüne Tuch für sie aus. Nio lässt sie den glatten Läufer berühren. Als Tavi euch wieder abholt, ist sie auf dem grünen Tuch eingeschlafen.';
      }
      const picture = 'kinder-' + (owesNuts ? 'nuesse' : 'wache') + (s.kept ? '-gehalten' : '-geteilt');
      const captions = {
        'kinder-nuesse-gehalten': 'Tavis geflickter Nussbeutel steht wieder voll auf der Bank.',
        'kinder-nuesse-geteilt': 'Auf dem grünen Tuch liegen frisch geknackte Nusskerne.',
        'kinder-wache-gehalten': 'Die Kleine schläft auf deinem Knie. Tavi kommt vom Sammeln zurück.',
        'kinder-wache-geteilt': 'Tavis Schwester legt die Hand auf den kleinen Reibstein. Nio schaut ihr zu.',
      };
      return chapter(
        3,
        'Nach dem Essen',
        'Bei den Kindern',
        owesNuts ? 'Der geflickte Beutel' : 'Eine kleine Hand',
        picture,
        captions[picture],
        ['gather'],
        [
          help,
          portions.store
            ? 'Für die nächsten Tage steht daheim Korn auf dem Brett. Heute darf der Nussbeutel bei den Kindern bleiben.'
            : 'Zu Hause ist der Vorratstopf leer. Ela merkt sich, an welchen Ästen noch Nüsse hängen.',
        ],
        forward(
          'Am nächsten Morgen zum Mahlstein gehen',
          s.kept ? 'ende-kinder-gehalten' : 'ende-kinder-geteilt',
        ),
      );
    }

    case 'ende-ina-gehalten':
    case 'ende-ina-geteilt':
    case 'ende-kinder-gehalten':
    case 'ende-kinder-geteilt':
      return lastMorning(id, s, portions);
  }
  throw new Error('Unbekannte Szene: ' + id);
}
