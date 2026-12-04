const params = new URLSearchParams(window.location.search);
const projectId = params.get("id") || "project-01";
const projectNumber = Math.max(1, Number(projectId.replace("project-", "")) || 1);
const day24Images = ["01", "05", "02", "03", "06", "07", "09", "08", "12"]
    .map((image) => `images/24h-${image}.jpg`)
    .concat("images/24h-spread-701.jpg");
const day24ProcessImages = [
    { src: "images/24h-process/01-fotografie-skizzen.jpg", alt: "Fotografie-Skizzen für die Szenen und Raumaufteilung." },
    { src: "images/24h-process/02-uhr-analog.jpg", alt: "Analoge Armbanduhr als Zeitmotiv." },
    { src: "images/24h-process/03-uhr-1232.jpg", alt: "Digitale Armbanduhr mit der Anzeige 12:32." },
    { src: "images/24h-process/04-uhr-1228.jpg", alt: "Digitale Armbanduhr mit der Anzeige 12:28." },
    { src: "images/24h-process/05-uhr-0420.jpg", alt: "Digitale Armbanduhr mit grüner Anzeige 4:20." },
    { src: "images/24h-process/06-verblindet.jpg", alt: "Porträt einer Person mit verbundenen Augen." },
    { src: "images/24h-process/07-schrei-profil.jpg", alt: "Seitliches Porträt einer schreienden Person." },
    { src: "images/24h-process/08-mehrfachbelichtung.jpg", alt: "Mehrfachbelichtung eines Gesichts in Bewegung." },
    { src: "images/24h-process/09-verzerrte-gesichter.jpg", alt: "Verzerrte, übereinanderliegende Gesichter." },
    { src: "images/24h-process/10-schrei-dunkel.jpg", alt: "Schwarz-weisses Bild eines Schreis im Dunkeln." },
    { src: "images/24h-process/11-kellerraum.jpg", alt: "Dunkler, leerer Kellerraum." },
    { src: "images/24h-process/12-treppenhaus.jpg", alt: "Betontreppe in einem schmalen Treppenhaus." },
    { src: "images/24h-process/13-gruenes-treppenhaus.jpg", alt: "Person in einem grün beleuchteten Treppenhaus." },
    { src: "images/24h-process/14-schwere-tuer.jpg", alt: "Schwere Tür am Ende eines Betonflurs." }
];
const blickwechselProcessImages = [
    { src: "images/blickwechsel-process/01-pflanzenform.jpg", alt: "Fotografiertes und freigestelltes Pflanzenfragment." },
    { src: "images/blickwechsel-process/02-waffen-silhouetten.jpg", alt: "Schwarze Silhouetten verschiedener Waffen auf hellem Grund." },
    { src: "images/blickwechsel-process/03-formstudien.jpg", alt: "Formstudien verschiedener Werkzeuge und Waffen." },
    { src: "images/blickwechsel-process/04-materialsammlung.jpg", alt: "Materialbogen aus fotografierten Pflanzenteilen und Holzstücken." },
    { src: "images/blickwechsel-process/05-form-und-pflanze.jpg", alt: "Freigestellte Pflanzenform über vereinfachten Waffensilhouetten." },
    { src: "images/blickwechsel-process/06-live-evil-schrift.jpg", alt: "Typografischer LIVE EVIL Entwurf in Fraktur." },
    { src: "images/blickwechsel-process/07-umwelt-gegen-krieg.jpg", alt: "Plakatstudie mit dem Schriftzug MORE ENVIRONMENT LESS WAR." },
    { src: "images/blickwechsel-process/08-war-or-nature.jpg", alt: "Plakatentwurf mit der Frage WAR OR NATURE?" },
    { src: "images/blickwechsel-process/09-waffenreferenz.jpg", alt: "Fotografische Referenz eines Gewehrs mit Patronen aus Blättern." },
    { src: "images/blickwechsel-process/10-live-evil-entwurf.jpg", alt: "Früher LIVE EVIL Entwurf mit grosser Pflanzenform." },
    { src: "images/blickwechsel-process/11-final-vital-rot.jpg", alt: "Roter FINAL VITAL Schriftentwurf mit Pflanzenmotiv." },
    { src: "images/blickwechsel-process/12-final-vital-weiss.jpg", alt: "Weisser FINAL VITAL Entwurf, durch ein Pflanzenmotiv unterbrochen." },
    { src: "images/blickwechsel-process/13-live-evil-pflanzen.jpg", alt: "LIVE EVIL Typografie mit einer waagrecht verlaufenden Pflanzenform." },
    { src: "images/blickwechsel-process/14-letterform-pflanzen.jpg", alt: "Pflanzenteile in und zwischen geometrischen Buchstabenformen." },
    { src: "images/blickwechsel-process/15-blickwechsel-komposition.jpg", alt: "Späte Blickwechsel Komposition aus Pflanzenfragmenten und Typografie." }
];
const hkxpProcessImages = [
    { src: "images/hkxp/repro-666.jpeg", alt: "Fotografie einer aufgeschlagenen Doppelseite des HKXP-Hefts." },
    { src: "images/hkxp/repro-663.jpeg", alt: "Fotografie einer typografischen Doppelseite im gedruckten HKXP-Heft." },
    { src: "images/hkxp/repro-668.jpeg", alt: "Fotografie einer weiteren Doppelseite des gedruckten HKXP-Hefts." },
    { src: "images/hkxp/hkxp-spread-700.jpg", alt: "Fotografie der roten Doppelseite im aufgeschlagenen HKXP-Heft." }
];
const londonProcessImages = [
    { src: "images/london-process/01-field-sketches.jpg", alt: "Skizzierte Porträts und Beobachtungen aus den Corner Shops neben ersten Fotografien." },
    { src: "images/london-process/02-portraits-and-studies.jpg", alt: "Porträtfotos und Zeichnungen verschiedener Ladenbesitzer." },
    { src: "images/london-process/03-first-street-panorama.jpg", alt: "Erste Panorama-Montage der untersuchten Ladenfronten." },
    { src: "images/london-process/04-panorama-sequence.jpg", alt: "Neu angeordnete Ladenfronten als vertikale Bildsequenz." },
    { src: "images/london-process/05-interview-text-layout.jpg", alt: "Frühe zweiseitige Textsetzung mit Beobachtungen aus dem Ladenbesuch." },
    { src: "images/london-process/06-page-number-experiments.jpg", alt: "Versuche mit Seitenzahlen und Textblöcken im Buchraster." },
    { src: "images/london-process/07-column-grid-experiments.jpg", alt: "Variationen von Satzspiegel, Seitenzahlen und Textbreite." },
    { src: "images/london-process/08-shop-interior-image.jpg", alt: "Einzelfotografie aus dem Ladeninneren als ruhige Buchseite." },
    { src: "images/london-process/09-interior-to-street.jpg", alt: "Übergang zwischen Ladeninterieur und Strassenszene." },
    { src: "images/london-process/10-street-portrait.jpg", alt: "Sitzende Person am Strassenrand in einer Londoner Strassenszene." },
    { src: "images/london-process/11-serif-text-spread.jpg", alt: "Textseite in Serifenschrift neben einem angeschnittenen Strassenfoto." },
    { src: "images/london-process/12-shopfront-panorama.jpg", alt: "Zusammengesetzte Ladenfronten in einer horizontalen Panoramaansicht." },
    { src: "images/london-process/13-page-number-story-layout.jpg", alt: "Mehrspaltiges Layout mit grosser Seitenzahl und Ladenfotografien." },
    { src: "images/london-process/14-story-and-shop-photo.jpg", alt: "Lange Textspalte neben einer Fotografie aus dem Ladeninneren." },
    { src: "images/london-process/15-final-shopfront-sequence.jpg", alt: "Ausgearbeitete Panorama-Sequenz mehrerer Corner Shops." }
];
const masterProcessImages = [
    { src: "images/master-process/01-komp-3.jpg", alt: "Früher Master-Entwurf mit radialen Linien in Rot und Blau." },
    { src: "images/master-process/02-komp-9.jpg", alt: "Typografische Master-Variante über einer radialen Linienform." },
    { src: "images/master-process/03-komp-8.jpg", alt: "Grüne und blaue Linien fächern sich kreisförmig über die Fläche." },
    { src: "images/master-process/04-neue-idee.jpg", alt: "Überarbeiteter Entwurf mit grünem Linienfächer und Titel." },
    { src: "images/master-process/05-neue-idee-3.jpg", alt: "Schwarzer Entwurf mit grün gesetztem Schriftzug MASTER." },
    { src: "images/master-process/06-neue-idee-6.jpg", alt: "Grüne konzentrische Linien bilden eine kreisförmige Lautsprechermembran." },
    { src: "images/master-process/07-neue-idee-6-variation.jpg", alt: "Typografie MASTER als helle Variante über dem grünen Linienmuster." },
    { src: "images/master-process/08-komp-4.jpg", alt: "Blaue und rote radiale Linien mit überlagerter Typografie." },
    { src: "images/master-process/09-komp-10.jpg", alt: "Master-Komposition aus blauen und roten Linien auf schwarzem Grund." },
    { src: "images/master-process/10-komp-10-variation.jpg", alt: "Farbvariante der radialen Master-Komposition." },
    { src: "images/master-process/11-neue-idee-5.jpg", alt: "Grüner Strahlenkranz mit gross gesetzten schwarzen Buchstaben." },
    { src: "images/master-process/12-neue-idee-6-final.jpg", alt: "Finale grüne Lautsprechermembran mit dichter werdenden konzentrischen Linien." },
    { src: "images/master-process/13-mak26-01.jpg", alt: "Übersichtsblatt mit fünf schwarz-weissen Studien zu konzentrischen Formen." },
    { src: "images/master-process/14-mak26-02.jpg", alt: "Übersichtsblatt mit typografischen Master-Varianten und grafischen Studien." },
    { src: "images/master-process/15-masterdings.jpg", alt: "Finales Master-Plakat mit grünem Schriftzug, Linienmotiv und Konzertangaben." }
];
const masterProcessVideos = [
    { kind: "video", src: "media/master/01-ex1-01.mov", mimeType: "video/quicktime", poster: "images/master-process/01-komp-3.jpg", width: 1080, height: 1920, alt: "Frühe Master-Animation, Studie 1." },
    { kind: "video", src: "media/master/02-ex1-02.mov", mimeType: "video/quicktime", poster: "images/master-process/02-komp-9.jpg", width: 1080, height: 1920, alt: "Frühe Master-Animation, Studie 2." },
    { kind: "video", src: "media/master/03-ex2-01.mov", mimeType: "video/quicktime", poster: "images/master-process/03-komp-8.jpg", width: 956, height: 648, alt: "Zweite Animationsrunde mit einer kreisförmigen Lautsprechermembran, Studie 1." },
    { kind: "video", src: "media/master/04-ex2-02.mov", mimeType: "video/quicktime", poster: "images/master-process/08-komp-4.jpg", width: 932, height: 644, alt: "Zweite Animationsrunde mit einer kreisförmigen Lautsprechermembran, Studie 2." },
    { kind: "video", src: "media/master/05-finale-schwarz-01.mp4", mimeType: "video/mp4", poster: "images/master-process/15-masterdings.jpg", width: 1080, height: 1080, alt: "Finale Master-Animation in Schwarz, Version 1." },
    { kind: "video", src: "media/master/06-finale-schwarz-02.mp4", mimeType: "video/mp4", poster: "images/master-process/15-masterdings.jpg", width: 1080, height: 1080, alt: "Finale Master-Animation in Schwarz, Version 2." },
    { kind: "video", src: "media/master/07-finale-weiss.mp4", mimeType: "video/mp4", poster: "images/master-process/07-neue-idee-6-variation.jpg", width: 1080, height: 1080, alt: "Finale Master-Animation in Weiss." },
    { kind: "video", src: "media/master/08-remix-01.mp4", mimeType: "video/mp4", poster: "images/master-process/15-masterdings.jpg", width: 1080, height: 1920, alt: "Remix der Master-Abschlusskonzert-Animation, Version 1." },
    { kind: "video", src: "media/master/09-remix-02.mp4", mimeType: "video/mp4", poster: "images/master-process/15-masterdings.jpg", width: 1080, height: 1920, alt: "Remix der Master-Abschlusskonzert-Animation, Version 2." },
    { kind: "video", src: "media/master/10-mak26-ausstellung-animation.mp4", mimeType: "video/mp4", poster: "images/master/ausstellungsplakat.jpg", alt: "Master-Abschlusskonzert-Animation für die Ausstellung 2027." }
];
const masterProcessSequence = [
    ...masterProcessImages.slice(0, 2),
    ...masterProcessVideos.slice(0, 2),
    ...masterProcessImages.slice(2, 5),
    ...masterProcessVideos.slice(2, 4),
    ...masterProcessImages.slice(5, 12),
    ...masterProcessVideos.slice(4, 7),
    ...masterProcessImages.slice(12),
    ...masterProcessVideos.slice(7)
];
const parisProcessImages = [
    { src: "images/paris-process/01-autopsie-paris-titel.jpg", alt: "Frühe Titelstudie mit dem Schriftzug Autopsie Paris." },
    { src: "images/paris-process/02-abfallobjekte-skizzen.jpg", alt: "Handgezeichnete Studien weggeworfener Verpackungen und Behälter." },
    { src: "images/paris-process/03-abfall-im-strassenraum.jpg", alt: "Überquellender Abfalleimer und achtlos abgestellte Verpackungen auf einer Pariser Strasse." },
    { src: "images/paris-process/04-fundstuecke-im-stadtraum.jpg", alt: "Fotografische Beobachtungen von Abfall und Gegenständen im Stadtraum." },
    { src: "images/paris-process/05-abfallbehaelter-entwurf.jpg", alt: "Entwurfsseite mit einer gezeichneten Abfallstation und gesammelten Gegenständen." },
    { src: "images/paris-process/06-buchseite-mit-fotografie.jpg", alt: "Frühe Buchseite mit einer Fotografie von Strassenabfall und begleitendem Text." },
    { src: "images/paris-process/07-buchlayout-typografie.jpg", alt: "Buchlayout mit grosser Textspalte und Fotografie eines Abfalleimers." },
    { src: "images/paris-process/08-pariser-strassen-skizze.jpg", alt: "Skizzierte Pariser Häuserzeile als Ortsstudie." },
    { src: "images/paris-process/09-karte-der-fundorte.jpg", alt: "Rote Kartenstudie zu Rue de Hesse und Place des Vosges." },
    { src: "images/paris-process/10-abfallobjekte-katalog.jpg", alt: "Gezeichneter Katalog verschiedener Verpackungen und weggeworfener Gegenstände." },
    { src: "images/paris-process/11-bac-a-ordures-farbentwurf.jpg", alt: "Rote Titelstudie Bac à ordures mit Abfallmotiven." },
    { src: "images/paris-process/12-fotografie-und-erzaehlung.jpg", alt: "Buchseite mit erzählendem Text und einer Fotografie eines Pariser Abfalleimers." },
    { src: "images/paris-process/13-partout-et-pourtant-unique.jpg", alt: "Doppelseitiger Entwurf Partout et pourtant unique mit einer fotografischen Gegenüberstellung." },
    { src: "images/paris-process/14-rote-buchseite-mit-fotografie.jpg", alt: "Rote Textseite neben einer grossformatigen Fotografie von Strassenabfall." },
    { src: "images/paris-process/15-bac-a-ordures-final-layout.jpg", alt: "Später Entwurf mit gerastertem Abfallmotiv und dem Titel Bac à ordures." }
];
const honProcessImages = [
    { src: "images/hon-process/01-geraet-studie-wiederhergestellt.jpg", alt: "Wiederhergestellte Entwurfsseite mit einer schematischen Anordnung der Gerätebauteile." },
    { src: "images/hon-process/02-tastatur-und-trackpad.jpg", alt: "Technische Zeichnung eines MacBook-Innenaufbaus mit Tastatur und Trackpad." },
    { src: "images/hon-process/03-anschluesse-und-seitenansichten.jpg", alt: "Zeichnungen der Geräteanschlüsse und seitlichen Gehäuseformen." },
    { src: "images/hon-process/04-geraeteaufbau.jpg", alt: "Zusammenstellung von Geräteaufbau, Tastatur und Gehäuseansichten." },
    { src: "images/hon-process/06-gehaeusezeichnung.jpg", alt: "Umrisszeichnung des Gerätegehäuses als Vorlage für weitere Formversuche." },
    { src: "images/hon-process/07-bestandteile-uebersicht.jpg", alt: "Übersicht zerlegter MacBook-Bestandteile und ihrer Formen." },
    { src: "images/hon-process/08-buchstaben-aus-bestandteilen.jpg", alt: "Erste Buchstabenformen aus ausgewählten Gerätebestandteilen." },
    { src: "images/hon-process/09-tastenteile-muster.jpg", alt: "Wiederholte Bauteilformen als dichtes Muster angeordnet." },
    { src: "images/hon-process/10-raster-und-ausschnitte.jpg", alt: "Raster aus länglichen Öffnungen und kreisförmigen Ausschnitten." },
    { src: "images/hon-process/11-buchstabenexperimente.jpg", alt: "Konturstudien und zusammengesetzte Buchstaben aus Geräteteilen." },
    { src: "images/hon-process/12-wortform-studie.jpg", alt: "Freie, verzerrte Schriftstudie aus verformten Buchstabenfragmenten." },
    { src: "images/hon-process/13-geraetekonturen-und-typografie.jpg", alt: "Gerätekonturen und freie Linienformen in einer typografischen Studie." },
    { src: "images/hon-process/14-aufbauvarianten.jpg", alt: "Varianten, die technische Geräteansichten mit veränderten Formen kombinieren." },
    { src: "images/hon-process/15-konturenstudien.jpg", alt: "Überlagerte Konturen und Bauteilzeichnungen als Formexperimente." },
    { src: "images/hon-process/16-objekt-und-formversuche.jpg", alt: "Grafische Versuche mit ausgewählten Objekt- und Buchstabenformen." },
    { src: "images/hon-process/17-linien-und-komponenten.jpg", alt: "Abstrahierte Linien und Komponenten in verschiedenen Anordnungen." },
    { src: "images/hon-process/18-abschliessende-formstudien.jpg", alt: "Späte Formstudien aus Geräteteilen und entwickelten Buchstabenfragmenten." },
    { src: "images/hon/hon-type-specimen.jpg", alt: "Ausgearbeiteter Schriftsatz der eigens entwickelten Schrift Hon." }
];
const schnittundformProcessImages = [
    { src: "images/schnittundform-process/01-kammzeichen-formstudien.jpg", alt: "Drei erste Silhouetten eines japanischen Kamms mit gebogenen Zähnen." },
    { src: "images/schnittundform-process/02-linien-und-negativform.jpg", alt: "Abstrakte Zeichenstudien mit eingeschnittenen Linien und wechselnden Ausrichtungen." },
    { src: "images/schnittundform-process/03-bogenformen.jpg", alt: "Varianten des Kammzeichens aus hohen und flachen Bogenformen." },
    { src: "images/schnittundform-process/04-ovale-symbolvarianten.jpg", alt: "Ovale Symbolstudien mit horizontaler Öffnung und feinem Linienraster." },
    { src: "images/schnittundform-process/05-logo-mit-namenszug.jpg", alt: "Drei Logoentwürfe, kombiniert mit dem Namen Tanja Haegeli." },
    { src: "images/schnittundform-process/06-waagerechte-formstudien.jpg", alt: "Längliche Formstudien mit waagerechten Linien im Inneren." },
    { src: "images/schnittundform-process/07-kamm-und-bogenvarianten.jpg", alt: "Kammzeichen und Bogenformen in mehreren grafischen Varianten." },
    { src: "images/schnittundform-process/08-symbol-und-wortmarke.jpg", alt: "Drei Kombinationen aus abstraktem Symbol und Namenszug." },
    { src: "images/schnittundform-process/09-groessen-und-schrifttests.jpg", alt: "Grössen- und Schriftproben für das Kammzeichen und den Namen." },
    { src: "images/schnittundform-process/10-positionierung-wortmarke.jpg", alt: "Studien zur Position des Namenszugs an länglichen Symbolformen." },
    { src: "images/schnittundform-process/11-logo-groessenvergleich.jpg", alt: "Vier Grössenvarianten des Kammzeichens mit Namenszug." },
    { src: "images/schnittundform-process/12-schriftvergleiche.jpg", alt: "Vergleich verschiedener Schriftstile für Tanja Haegeli." },
    { src: "images/schnittundform-process/13-farbvarianten.jpg", alt: "Zwei graue Farbvarianten des Logos mit Namenszug." },
    { src: "images/schnittundform-process/14-gebogener-namenszug.jpg", alt: "Studien mit gebogen gesetztem Namen unter dem Kammzeichen." },
    { src: "images/schnittundform-process/15-kreisfoermige-wortmarke.jpg", alt: "Kreisförmige Anordnung des Namens und zweizeilige Wortmarke." },
    { src: "images/schnittundform-process/16-ausgearbeitetes-logo.jpg", alt: "Ausgearbeitete Kombination aus Kammzeichen und Tanja Haegeli." },
    { src: "images/schnittundform-process/17-logo-varianten.jpg", alt: "Zwei fein abgestimmte Logo- und Schriftvarianten." },
    { src: "images/schnittundform-process/18-finale-logoform.jpg", alt: "Finale Logoform mit Kammzeichen und Namenszug." }
];
const cornerShopImages = [
    "repro-550.jpeg", "repro-554.jpeg", "repro-599.jpeg", "repro-555.jpeg", "repro-602.jpeg",
    "repro-603.jpeg", "repro-581.jpeg", "repro-609.jpeg", "repro-601.jpeg", "london-spread-105-106.jpg"
].map((image) => `images/just-around-the-corner/${image}`);
const bookImages = [
    "images/buecher/repro-566.jpeg",
    "images/buecher/repro-567.jpeg",
    "images/buecher/repro-670.jpeg",
    "images/just-around-the-corner/london-spread-105-106.jpg",
    "images/paris-autopsie/paris-spread-699.jpg",
    "images/hkxp/hkxp-spread-700.jpg",
    "images/24h-spread-701.jpg",
    "images/buecher/repro-704.jpg",
    "images/buecher/repro-705.jpg"
];
const hkxpImages = [
    "images/hkxp/repro-666.jpeg",
    "images/hkxp/repro-663.jpeg",
    "images/hkxp/repro-668.jpeg",
    "images/hkxp/hkxp-spread-700.jpg"
];
const parisAutopsieImages = [
    "repro-545.jpeg", "repro-624.jpeg", "repro-546.jpeg", "repro-617.jpeg", "repro-626.jpeg",
    "repro-548.jpeg", "repro-625.jpeg", "repro-635.jpeg", "repro-634.jpeg"
].map((image) => `images/paris-autopsie/${image}`)
    .concat("images/paris-autopsie/paris-spread-699.jpg");
const newspaperImages = ["images/zeitung/repro-562.jpeg"];
const newspaperSpreads = [
    "images/zeitung/spreads/blickwechsel-01.jpg",
    "images/zeitung/spreads/blickwechsel-02.jpg",
    "images/zeitung/spreads/blickwechsel-03.jpg",
    "images/zeitung/spreads/blickwechsel-04.jpg"
];
const masterProjectImages = [
    "images/master/ausstellungsplakat.jpg",
    "images/master/hslu-wettbewerb-plakat-im-schaukasten.jpg"
];
const honImages = [
    "images/hon/hon-type-specimen.jpg",
    "images/hon/font-design-2025-display.jpg",
    "images/hon/font-design-2025-glyphs.jpg"
];
const schnittundformImages = [
    "images/schnittundform/repro-707.jpg",
    "images/schnittundform/repro-711.jpg",
    "images/schnittundform/repro-713.jpg",
    "images/schnittundform/repro-718.jpg",
    "images/schnittundform/repro-720.jpg",
    "images/schnittundform/repro-721.jpg"
];
const projectCatalog = [
    {
        id: "project-01",
        title: "24 H",
        shortTitle: "24H",
        images: day24Images,
        description: [
            "Fourteen people and 24 hours. Each person was assigned a specific time slot to help tell the story of a full day. They wrote a story about an event taking place during their assigned time and brought it to life through photography. The book presents all the stories and photographs in chronological order. I chose a clear layout that separates each kind of text, including dialogue and narration. To make the stories easy to navigate, each section opens with a poster page showing its title. This gives the layout an organised, clear feel."
        ]
    },
    {
        id: "project-02",
        title: "Just Around the Corner",
        shortTitle: "LONDON",
        images: cornerShopImages,
        description: [
            "Twenty-eight graphic design students, one city: twenty each focused on a single corner shop, while the other eight were asked to visit every corner shop and briefly document what happened there. Each person experienced London in their own way, through different conversations, sounds and sights. At the heart of the project is an image sequence that runs throughout the book. Arranged chronologically, it traces a long street, bringing every corner shop into view. As they turn the pages, readers are invited to step into the streets of London themselves."
        ]
    },
    {
        id: "project-03",
        title: "Bücher",
        shortTitle: "BOOKS",
        images: bookImages,
        description: [
            "Alongside exploring different areas of design, I learned the craft of bookbinding and hand-bound all of my layout books. I have also made several other books. Combining digital design with analogue processes is important to me and brings an engaging contrast to my work."
        ]
    },
    {
        id: "project-04",
        title: "HKXP",
        shortTitle: "HKXP",
        images: hkxpImages,
        description: [
            "The brochure is an information booklet in which five students explain the typographic line system through graphics. In my visualisation, lines and columns take centre stage, forming a visible grid for the text. On the central poster page, I visualised the lines using HKXP. On the pages before and after it, the grid is built from the lines and columns described above. The first page uses the grid of a sans-serif typeface, while the last uses that of a serif typeface."
        ]
    },
    {
        id: "project-05",
        title: "Paris Autopsie",
        shortTitle: "PARIS",
        images: parisAutopsieImages,
        description: [
            "Paris is full of crowds, luxury boutiques and traffic, but not every part of the city is clean. In some neighbourhoods, you will not find a single cigarette butt; in others, rubbish bags overflow and waste piles up in the streets. This waste also includes personal belongings that people no longer need. Inspired by Marcel Duchamp’s “Fountain”, my book presents only these discarded objects, repositioned in a new setting to explore whether and how their value changes. The glass on the cover resembles a display case in which the objects are exhibited."
        ]
    },
    {
        id: "project-06",
        title: "Zeitung",
        shortTitle: "BLICKWECHSEL",
        images: newspaperImages,
        spreads: newspaperSpreads,
        media: {
            openingPhotos: [
                {
                    src: "images/zeitung/media/blickwechsel-plakatfoto-schwarz.jpg",
                    alt: "Person hält das schwarz-weisse Blickwechsel-Plakat."
                },
                {
                    src: "images/zeitung/media/blickwechsel-plakatfoto-pflanzen.jpg",
                    alt: "Person hält das Blickwechsel-Plakat mit Pflanzenmotiv."
                }
            ],
            photo: "images/zeitung/media/blickwechsel-plakat-im-schaukasten.jpg",
            poster: "images/zeitung/media/blickwechsel-plakatentwurf.jpg",
            video: "images/zeitung/media/blickwechsel-screen-gun.mp4"
        },
        description: [
            "The poster is provocative: it confronts viewers directly with the silhouette of a pistol. Wrapped in plants, the weapon refers to the current state of the world, where many countries are focused on war rather than environmental protection. The gun’s silhouette stands in stark contrast to the mass of flowers and foliage draped over it. The wordplay LIVE EVIL, in which only the E in LIVE is reversed, reinforces the message typographically. The poster is a cry against violence and the destruction of further habitats. It stands up for the environment and calls on others to do the same."
        ]
    },
    {
        id: "project-07",
        title: "Neue Idee 6",
        shortTitle: "MASTER",
        images: masterProjectImages,
        media: {
            videos: [
                { src: "media/master/10-mak26-ausstellung-animation.mp4", type: "video/mp4", poster: "images/master/ausstellungsplakat.jpg", width: 1080, height: 1920, alt: "Finale Master-Abschlusskonzert-Animation für die Ausstellung 2027." }
            ]
        },
        description: [
            "The poster was designed as an entry for a competition organized by HSLU for its music graduation concert. The slogan “MASTER ABSCHLUSSKONZERTE” is pushed forward like a bass note, then pulled back, echoing the movement of sound. A green bass-inspired form accompanies the scene, shifting and swelling in rhythm with the music. The objects move like a speaker membrane, adding energy and momentum to the composition. Together, the typography and motion create a dynamic visual identity for the concert."
        ]
    },
    {
        id: "project-08",
        title: "Hon",
        shortTitle: "TYPO",
        images: honImages,
        description: [
            "Inspired by the interior of an old MacBook, I developed an original typeface. I took the laptop apart, recreated each layer in Adobe Illustrator, and began experimenting with its shapes and details. By distorting different objects, I created new forms and used them to design an initial version of the typeface. After many revisions, the final version took shape. At first glance, its connection to a MacBook is not obvious; it becomes clear only when you follow the design process and see where the letterforms came from."
        ]
    },
    {
        id: "project-09",
        title: "Schnitt und Form",
        shortTitle: "SCHNITTUNDFORM",
        images: schnittundformImages,
        description: [
            "Schnittundform was my first commissioned project for a hair salon. The brief included a new logo and typeface, plus supporting materials such as receipts and other business documents. The comb symbol draws on a traditional Japanese comb, which I adapted and developed into a new form. The project also included the entrance door lettering and a window film featuring the logo, creating a cohesive visual identity for the salon."
        ]
    }
];
const fallbackProject = {
    id: `project-${String(projectNumber).padStart(2, "0")}`,
    title: `Projekt ${String(projectNumber).padStart(2, "0")}`,
    shortTitle: `PROJEKT ${String(projectNumber).padStart(2, "0")}`,
    images: ["images/store-spread.png", "images/pavement-texture.png"]
};
const currentProject = projectCatalog[projectNumber - 1] || fallbackProject;
const projectImages = currentProject.images;
const projectTitle = currentProject.title;
const gallery = document.querySelector("[data-project-gallery]");
const descriptionTarget = document.querySelector("[data-project-description]");
const workLink = document.querySelector(".project-work-link");
const processLink = document.querySelector(".project-process-link");
const processFlow = document.body.classList.contains("process-flow-page");
const requestedImage = Math.max(0, Number.parseInt(params.get("image") || "0", 10) || 0);
const columnCount = () => window.matchMedia("(max-width: 420px)").matches
    ? 1
    : window.matchMedia("(max-width: 760px)").matches ? 2 : 3;

document.title = processFlow ? "PROCESS — Lovis Steiger" : `${projectTitle} — Lovis Steiger`;

if (workLink) {
    const destination = new URL("index.html", window.location.href);
    destination.searchParams.set("view", processFlow ? "scroll" : "overview");
    if (!processFlow) destination.hash = "work";
    workLink.dataset.destination = destination.href;
}

if (processLink) {
    const destination = new URL("process-flow.html", window.location.href);
    destination.searchParams.set("id", currentProject.id);
    destination.searchParams.set("image", "0");
    processLink.dataset.destination = destination.href;
}

if (!processFlow) {
    if (currentProject.id === "project-06") gallery?.classList.add("project-gallery--newspaper");
    if (currentProject.id === "project-07") gallery?.classList.add("project-gallery--master");

    const cover = document.querySelector("[data-project-cover]");
    const hero = cover?.closest(".project-hero");
    if (cover) {
        const revealCover = () => hero?.classList.add("is-ready");
        cover.addEventListener("load", revealCover, { once: true });
        cover.src = projectImages[0];
        cover.alt = `Titelbild zu ${projectTitle}`;
        if (cover.complete && cover.naturalWidth) revealCover();
    }

    const galleryItems = currentProject.spreads || projectImages.slice(1);
    const galleryImageCount = galleryItems.length;
    const makeFinalImageWide = currentProject.id === "project-07"
        ? false
        : [1, 3].includes(galleryImageCount % 5);

    galleryItems.forEach((item, index) => {
        const step = document.createElement("article");
        step.className = "project-image-step";
        if (currentProject.id === "project-07") step.classList.add("master-feature-media");
        const isSpread = currentProject.id === "project-06";
        if (isSpread) {
            step.classList.add("is-spread", "is-full-width");
        } else if (index % 5 === 4 || (makeFinalImageWide && index === galleryImageCount - 1)) {
            step.classList.add("is-full-width");
        }

        const frame = document.createElement("figure");
        frame.className = "project-image-frame";

        if (isSpread) {
            const image = document.createElement("img");
            image.className = "project-spread-composite";
            image.src = item;
            image.alt = `${projectTitle}, Doppelseite ${index + 1}`;
            image.loading = "lazy";
            frame.append(image);
        } else {
            const image = document.createElement("img");
            image.src = item;
            image.alt = `${projectTitle}, Projektansicht ${index + 2} von ${projectImages.length}`;
            image.loading = index === 0 ? "eager" : "lazy";
            frame.append(image);
        }

        step.append(frame);
        gallery.append(step);
    });

    if (currentProject.media) {
        const appendMediaStep = (content, stepClass = "", galleryRole = "") => {
            const step = document.createElement("article");
            step.className = "project-image-step";
            if (stepClass) step.classList.add(stepClass);
            if (galleryRole) step.dataset.galleryRole = galleryRole;
            const frame = document.createElement("figure");
            frame.className = "project-image-frame";
            frame.append(content);
            step.append(frame);
            gallery.append(step);
        };

        currentProject.media.openingPhotos?.forEach(({ src, alt }) => {
            const image = document.createElement("img");
            image.src = src;
            image.alt = alt;
            image.loading = "lazy";
            appendMediaStep(image, "is-opening-photo");
        });

        if (currentProject.media.poster) {
            const poster = document.createElement("img");
            poster.src = currentProject.media.poster;
            poster.alt = "Plakatentwurf";
            poster.loading = "lazy";
            appendMediaStep(poster, "", "poster");
        }

        if (currentProject.media.videos?.length) {
            const autoplayObserver = "IntersectionObserver" in window
                ? new IntersectionObserver((entries) => {
                    entries.forEach(({ target, isIntersecting }) => {
                        if (isIntersecting) {
                            const source = target.querySelector("source");
                            if (!source.hasAttribute("src")) {
                                source.src = source.dataset.src;
                                target.load();
                            }
                            target.play().catch(() => {});
                        } else target.pause();
                    });
                }, { threshold: 0.35 })
                : null;

            currentProject.media.videos.forEach((clip) => {
                const video = document.createElement("video");
                video.muted = true;
                video.loop = true;
                video.controls = false;
                video.playsInline = true;
                video.preload = "none";
                video.width = clip.width;
                video.height = clip.height;
                video.poster = clip.poster;
                video.setAttribute("muted", "");
                video.setAttribute("playsinline", "");
                video.setAttribute("aria-label", clip.alt);
                const videoSource = document.createElement("source");
                videoSource.dataset.src = clip.src;
                videoSource.type = clip.type;
                video.append(videoSource);
                appendMediaStep(video, currentProject.id === "project-07" ? "master-feature-media" : "");
                if (autoplayObserver) autoplayObserver.observe(video);
                else {
                    videoSource.src = clip.src;
                    video.autoplay = true;
                    video.load();
                    video.play().catch(() => {});
                }
            });
        }

        if (currentProject.media.video) {
            const video = document.createElement("video");
            video.autoplay = true;
            video.controls = true;
            video.muted = true;
            video.playsInline = true;
            video.preload = "auto";
            video.setAttribute("aria-label", "Screen Gun");
            const videoSource = document.createElement("source");
            videoSource.src = currentProject.media.video;
            videoSource.type = "video/mp4";
            video.append(videoSource);
            appendMediaStep(video, "is-centered-video", "movie");
        }

        if (currentProject.media.photo) {
            const photo = document.createElement("img");
            photo.src = currentProject.media.photo;
            photo.alt = "Blickwechsel-Plakat in einem Schaukasten an einer Hausfassade.";
            photo.loading = "lazy";
            appendMediaStep(photo, "", "mockup");
        }
    }

    if (currentProject.id === "project-06") {
        const openingPhotos = [...gallery.querySelectorAll(".project-image-step.is-opening-photo")];
        const spreads = [...gallery.querySelectorAll(".project-image-step.is-spread")];
        const endingMedia = ["poster", "mockup", "movie"]
            .map((role) => gallery.querySelector(`.project-image-step[data-gallery-role="${role}"]`))
            .filter(Boolean);
        gallery.replaceChildren(...openingPhotos, ...spreads, ...endingMedia);
    }

    if (currentProject.description) {
        document.body.classList.add("has-project-description");
        currentProject.description.forEach((paragraph) => {
            const text = document.createElement("p");
            text.lang = "en";
            text.textContent = paragraph;
            descriptionTarget?.append(text);
        });
    }
} else {
    const processList = document.querySelector("[data-process-projects]");
    const selectedProjectIndex = projectCatalog.findIndex((project) => project.id === currentProject.id);
    const processVideoObserver = "IntersectionObserver" in window
        ? new IntersectionObserver((entries) => {
            entries.forEach(({ target, isIntersecting }) => {
                const source = target.querySelector("source");
                if (isIntersecting) {
                    if (!source.hasAttribute("src")) {
                        source.src = source.dataset.src;
                        target.load();
                    }
                    target.play().catch(() => {});
                } else target.pause();
            });
        }, { threshold: 0.3 })
        : null;
    let selectedMedia = null;
    const projectSections = projectCatalog.map((project, index) => {
        const section = document.createElement("section");
        section.className = "process-project";
        section.dataset.projectId = project.id;
        section.setAttribute("aria-label", `${String(index + 1).padStart(2, "0")}: ${project.shortTitle}`);

        const note = document.createElement("a");
        note.className = "process-project-note";
        note.textContent = `${String(index + 1).padStart(2, "0")}  ·  ${project.shortTitle}`;
        const projectDestination = new URL("project.html", window.location.href);
        projectDestination.searchParams.set("id", project.id);
        note.dataset.destination = projectDestination.href;
        note.setAttribute("role", "link");
        note.tabIndex = 0;
        section.append(note);

        const allProcessItems = project.id === "project-01"
            ? day24ProcessImages
            : project.id === "project-02" ? londonProcessImages
                : project.id === "project-04" ? hkxpProcessImages
                    : project.id === "project-06" ? blickwechselProcessImages
                        : project.id === "project-07" ? masterProcessSequence
                            : project.id === "project-05" ? parisProcessImages
                                : project.id === "project-08" ? honProcessImages
                                    : project.id === "project-09" ? schnittundformProcessImages : project.images;
        const processItemIndexes = new Map();
        const processItems = [];
        allProcessItems.forEach((entry) => {
            const source = typeof entry === "string"
                ? entry
                : entry.kind === "video" ? entry.poster || entry.src : entry.src;
            if (!source) return;

            if (!processItemIndexes.has(source)) {
                processItemIndexes.set(source, processItems.length);
                processItems.push(entry);
                return;
            }

            const existingIndex = processItemIndexes.get(source);
            const existingEntry = processItems[existingIndex];
            if (entry.kind === "video" && existingEntry.kind !== "video") {
                processItems[existingIndex] = entry;
            }
        });
        processItems.forEach((entry, imageIndex) => {
            const isVideo = typeof entry === "object" && entry.kind === "video";
            const media = document.createElement(isVideo ? "video" : "img");
            media.className = "process-project-media";
            const alt = typeof entry === "string"
                ? `${project.title}, Bild ${imageIndex + 1} von ${processItems.length}`
                : `${project.title}, Prozessbild ${imageIndex + 1}: ${entry.alt}`;

            if (isVideo) {
                media.muted = true;
                media.loop = true;
                media.playsInline = true;
                media.preload = "none";
                media.poster = entry.poster;
                if (entry.width) media.width = entry.width;
                if (entry.height) media.height = entry.height;
                media.setAttribute("muted", "");
                media.setAttribute("playsinline", "");
                media.setAttribute("aria-label", alt);
                const source = document.createElement("source");
                source.dataset.src = entry.src;
                source.type = entry.mimeType;
                media.append(source);
                if (processVideoObserver) processVideoObserver.observe(media);
                else {
                    source.src = entry.src;
                    media.controls = true;
                    media.load();
                }
            } else {
                media.src = typeof entry === "string" ? entry : entry.src;
                media.alt = alt;
                media.loading = index < selectedProjectIndex
                    || (index === selectedProjectIndex && imageIndex <= requestedImage)
                    ? "eager"
                    : "lazy";
            }
            media.dataset.imageIndex = String(imageIndex);

            if (index === selectedProjectIndex && imageIndex === Math.min(requestedImage, processItems.length - 1)) {
                media.dataset.selected = "true";
                selectedMedia = media;
            }
            section.append(media);
        });
        processList.append(section);
        return section;
    });

    const arrangeProcessProjects = () => {
        const columns = columnCount();
        projectSections.forEach((section) => {
            const note = section.querySelector(".process-project-note");
            const images = [...section.querySelectorAll(".process-project-media")];
            note.style.gridRow = "1";

            if (columns === 3) {
                note.style.gridColumn = "1";
                images.forEach((image, index) => {
                    const row = Math.floor(index / 2) + 1;
                    const position = index % 2;
                    const snakeColumns = [[2, 3], [3, 1], [1, 2]];
                    const column = snakeColumns[(row - 1) % snakeColumns.length][position];
                    image.style.gridColumn = String(column);
                    image.style.gridRow = String(row);
                });
                return;
            }

            note.style.gridColumn = "1 / -1";
            images.forEach((image, index) => {
                if (columns === 2) {
                    const row = Math.floor(index / 2) + 2;
                    const position = index % 2;
                    const column = row % 2 === 0 ? position + 1 : 2 - position;
                    image.style.gridColumn = String(column);
                    image.style.gridRow = String(row);
                } else {
                    image.style.gridColumn = "1";
                    image.style.gridRow = String(index + 2);
                }
            });
        });
    };

    arrangeProcessProjects();
    window.addEventListener("resize", arrangeProcessProjects);

    if (selectedMedia) {
        requestAnimationFrame(() => selectedMedia.scrollIntoView({ behavior: "smooth", block: "center" }));
    }

    let scrollZoomFrame = 0;
    const updateProcessFlowZoom = () => {
        scrollZoomFrame = 0;
        const centerY = window.innerHeight / 2;
        const range = window.innerHeight * 1.1;
        document.querySelectorAll(".process-project-media").forEach((image) => {
            const bounds = image.getBoundingClientRect();
            const proximity = Math.max(0, 1 - Math.abs(bounds.top + bounds.height / 2 - centerY) / range);
            image.style.setProperty("--process-scroll-scale", (0.82 + proximity * 0.2).toFixed(3));
            image.style.setProperty("--process-scroll-opacity", (0.5 + proximity * 0.5).toFixed(3));
        });
    };
    const scheduleProcessFlowZoom = () => {
        if (!scrollZoomFrame) scrollZoomFrame = requestAnimationFrame(updateProcessFlowZoom);
    };
    window.addEventListener("scroll", scheduleProcessFlowZoom, { passive: true });
    window.addEventListener("resize", scheduleProcessFlowZoom);
    scheduleProcessFlowZoom();
}
