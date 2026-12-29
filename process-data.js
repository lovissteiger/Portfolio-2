window.portfolioProcessGalleryData = (() => {
    const day24ProcessImages = [
        { src: "images/24h-process/01-fotografie-skizzen.webp", alt: "Fotografie-Skizzen für die Szenen und Raumaufteilung." },
        { src: "images/24h-process/02-uhr-analog.webp", alt: "Analoge Armbanduhr als Zeitmotiv." },
        { src: "images/24h-process/03-uhr-1232.webp", alt: "Digitale Armbanduhr mit der Anzeige 12:32." },
        { src: "images/24h-process/04-uhr-1228.webp", alt: "Digitale Armbanduhr mit der Anzeige 12:28." },
        { src: "images/24h-process/05-uhr-0420.webp", alt: "Digitale Armbanduhr mit grüner Anzeige 4:20." },
        { src: "images/24h-process/06-verblindet.webp", alt: "Porträt einer Person mit verbundenen Augen." },
        { src: "images/24h-process/07-schrei-profil.webp", alt: "Seitliches Porträt einer schreienden Person." },
        { src: "images/24h-process/08-mehrfachbelichtung.webp", alt: "Mehrfachbelichtung eines Gesichts in Bewegung." },
        { src: "images/24h-process/09-verzerrte-gesichter.webp", alt: "Verzerrte, übereinanderliegende Gesichter." },
        { src: "images/24h-process/10-schrei-dunkel.webp", alt: "Schwarz-weisses Bild eines Schreis im Dunkeln." },
        { src: "images/24h-process/11-kellerraum.webp", alt: "Dunkler, leerer Kellerraum." },
        { src: "images/24h-process/12-treppenhaus.webp", alt: "Betontreppe in einem schmalen Treppenhaus." },
        { src: "images/24h-process/13-gruenes-treppenhaus.webp", alt: "Person in einem grün beleuchteten Treppenhaus." },
        { src: "images/24h-process/14-schwere-tuer.webp", alt: "Schwere Tür am Ende eines Betonflurs." }
    ];
    const blickwechselProcessImages = [
        { src: "images/blickwechsel-process/01-pflanzenform.webp", alt: "Fotografiertes und freigestelltes Pflanzenfragment." },
        { src: "images/blickwechsel-process/02-waffen-silhouetten.webp", alt: "Schwarze Silhouetten verschiedener Waffen auf hellem Grund." },
        { src: "images/blickwechsel-process/03-formstudien.webp", alt: "Formstudien verschiedener Werkzeuge und Waffen." },
        { src: "images/blickwechsel-process/04-materialsammlung.webp", alt: "Materialbogen aus fotografierten Pflanzenteilen und Holzstücken." },
        { src: "images/blickwechsel-process/05-form-und-pflanze.webp", alt: "Freigestellte Pflanzenform über vereinfachten Waffensilhouetten." },
        { src: "images/blickwechsel-process/06-live-evil-schrift.webp", alt: "Typografischer LIVE EVIL Entwurf in Fraktur." },
        { src: "images/blickwechsel-process/07-umwelt-gegen-krieg.webp", alt: "Plakatstudie mit dem Schriftzug MORE ENVIRONMENT LESS WAR." },
        { src: "images/blickwechsel-process/08-war-or-nature.webp", alt: "Plakatentwurf mit der Frage WAR OR NATURE?" },
        { src: "images/blickwechsel-process/09-waffenreferenz.webp", alt: "Fotografische Referenz eines Gewehrs mit Patronen aus Blättern." },
        { src: "images/blickwechsel-process/10-live-evil-entwurf.webp", alt: "Früher LIVE EVIL Entwurf mit grosser Pflanzenform." },
        { src: "images/blickwechsel-process/11-final-vital-rot.webp", alt: "Roter FINAL VITAL Schriftentwurf mit Pflanzenmotiv." },
        { src: "images/blickwechsel-process/12-final-vital-weiss.webp", alt: "Weisser FINAL VITAL Entwurf, durch ein Pflanzenmotiv unterbrochen." },
        { src: "images/blickwechsel-process/13-live-evil-pflanzen.webp", alt: "LIVE EVIL Typografie mit einer waagrecht verlaufenden Pflanzenform." },
        { src: "images/blickwechsel-process/14-letterform-pflanzen.webp", alt: "Pflanzenteile in und zwischen geometrischen Buchstabenformen." },
        { src: "images/blickwechsel-process/15-blickwechsel-komposition.webp", alt: "Späte Blickwechsel Komposition aus Pflanzenfragmenten und Typografie." }
    ];
    const hkxpProcessImages = [
        { src: "images/hkxp/repro-666.webp", alt: "Fotografie einer aufgeschlagenen Doppelseite des HKXP-Hefts." },
        { src: "images/hkxp/repro-663.webp", alt: "Fotografie einer typografischen Doppelseite im gedruckten HKXP-Heft." },
        { src: "images/hkxp/repro-668.webp", alt: "Fotografie einer weiteren Doppelseite des gedruckten HKXP-Hefts." },
        { src: "images/hkxp/hkxp-spread-700.webp", alt: "Fotografie der roten Doppelseite im aufgeschlagenen HKXP-Heft." }
    ];
    const londonProcessImages = [
        { src: "images/london-process/01-field-sketches.webp", alt: "Skizzierte Porträts und Beobachtungen aus den Corner Shops neben ersten Fotografien." },
        { src: "images/london-process/02-portraits-and-studies.webp", alt: "Porträtfotos und Zeichnungen verschiedener Ladenbesitzer." },
        { src: "images/london-process/03-first-street-panorama.webp", alt: "Erste Panorama-Montage der untersuchten Ladenfronten." },
        { src: "images/london-process/04-panorama-sequence.webp", alt: "Neu angeordnete Ladenfronten als vertikale Bildsequenz." },
        { src: "images/london-process/05-interview-text-layout.webp", alt: "Frühe zweiseitige Textsetzung mit Beobachtungen aus dem Ladenbesuch." },
        { src: "images/london-process/06-page-number-experiments.webp", alt: "Versuche mit Seitenzahlen und Textblöcken im Buchraster." },
        { src: "images/london-process/07-column-grid-experiments.webp", alt: "Variationen von Satzspiegel, Seitenzahlen und Textbreite." },
        { src: "images/london-process/08-shop-interior-image.webp", alt: "Einzelfotografie aus dem Ladeninneren als ruhige Buchseite." },
        { src: "images/london-process/09-interior-to-street.webp", alt: "Übergang zwischen Ladeninterieur und Strassenszene." },
        { src: "images/london-process/10-street-portrait.webp", alt: "Sitzende Person am Strassenrand in einer Londoner Strassenszene." },
        { src: "images/london-process/11-serif-text-spread.webp", alt: "Textseite in Serifenschrift neben einem angeschnittenen Strassenfoto." },
        { src: "images/london-process/12-shopfront-panorama.webp", alt: "Zusammengesetzte Ladenfronten in einer horizontalen Panoramaansicht." },
        { src: "images/london-process/13-page-number-story-layout.webp", alt: "Mehrspaltiges Layout mit grosser Seitenzahl und Ladenfotografien." },
        { src: "images/london-process/14-story-and-shop-photo.webp", alt: "Lange Textspalte neben einer Fotografie aus dem Ladeninneren." },
        { src: "images/london-process/15-final-shopfront-sequence.webp", alt: "Ausgearbeitete Panorama-Sequenz mehrerer Corner Shops." }
    ];
    const masterProcessImages = [
        { src: "images/master-process/01-komp-3.webp", alt: "Früher Master-Entwurf mit radialen Linien in Rot und Blau." },
        { src: "images/master-process/02-komp-9.webp", alt: "Typografische Master-Variante über einer radialen Linienform." },
        { src: "images/master-process/03-komp-8.webp", alt: "Grüne und blaue Linien fächern sich kreisförmig über die Fläche." },
        { src: "images/master-process/04-neue-idee.webp", alt: "Überarbeiteter Entwurf mit grünem Linienfächer und Titel." },
        { src: "images/master-process/05-neue-idee-3.webp", alt: "Schwarzer Entwurf mit grün gesetztem Schriftzug MASTER." },
        { src: "images/master-process/06-neue-idee-6.webp", alt: "Grüne konzentrische Linien bilden eine kreisförmige Lautsprechermembran." },
        { src: "images/master-process/07-neue-idee-6-variation.webp", alt: "Typografie MASTER als helle Variante über dem grünen Linienmuster." },
        { src: "images/master-process/08-komp-4.webp", alt: "Blaue und rote radiale Linien mit überlagerter Typografie." },
        { src: "images/master-process/09-komp-10.webp", alt: "Master-Komposition aus blauen und roten Linien auf schwarzem Grund." },
        { src: "images/master-process/10-komp-10-variation.webp", alt: "Farbvariante der radialen Master-Komposition." },
        { src: "images/master-process/11-neue-idee-5.webp", alt: "Grüner Strahlenkranz mit gross gesetzten schwarzen Buchstaben." },
        { src: "images/master-process/12-neue-idee-6-final.webp", alt: "Finale grüne Lautsprechermembran mit dichter werdenden konzentrischen Linien." },
        { src: "images/master-process/13-mak26-01.webp", alt: "Übersichtsblatt mit fünf schwarz-weissen Studien zu konzentrischen Formen." },
        { src: "images/master-process/14-mak26-02.webp", alt: "Übersichtsblatt mit typografischen Master-Varianten und grafischen Studien." },
        { src: "images/master-process/15-masterdings.webp", alt: "Finales Master-Plakat mit grünem Schriftzug, Linienmotiv und Konzertangaben." }
    ];
    const masterProcessVideos = [
        { kind: "video", src: "media/master/01-ex1-01.mov", mimeType: "video/quicktime", poster: "images/master-process/01-komp-3.webp", width: 1080, height: 1920, alt: "Frühe Master-Animation, Studie 1." },
        { kind: "video", src: "media/master/02-ex1-02.mov", mimeType: "video/quicktime", poster: "images/master-process/02-komp-9.webp", width: 1080, height: 1920, alt: "Frühe Master-Animation, Studie 2." },
        { kind: "video", src: "media/master/03-ex2-01.mov", mimeType: "video/quicktime", poster: "images/master-process/03-komp-8.webp", width: 956, height: 648, alt: "Zweite Animationsrunde mit einer kreisförmigen Lautsprechermembran, Studie 1." },
        { kind: "video", src: "media/master/04-ex2-02.mov", mimeType: "video/quicktime", poster: "images/master-process/08-komp-4.webp", width: 932, height: 644, alt: "Zweite Animationsrunde mit einer kreisförmigen Lautsprechermembran, Studie 2." },
        { kind: "video", src: "media/master/05-finale-schwarz-01.mp4", mimeType: "video/mp4", poster: "images/master-process/15-masterdings.webp", width: 1080, height: 1080, alt: "Finale Master-Animation in Schwarz, Version 1." },
        { kind: "video", src: "media/master/06-finale-schwarz-02.mp4", mimeType: "video/mp4", poster: "images/master-process/15-masterdings.webp", width: 1080, height: 1080, alt: "Finale Master-Animation in Schwarz, Version 2." },
        { kind: "video", src: "media/master/07-finale-weiss.mp4", mimeType: "video/mp4", poster: "images/master-process/07-neue-idee-6-variation.webp", width: 1080, height: 1080, alt: "Finale Master-Animation in Weiss." },
        { kind: "video", src: "media/master/08-remix-01.mp4", mimeType: "video/mp4", poster: "images/master-process/15-masterdings.webp", width: 1080, height: 1920, alt: "Remix der Master-Abschlusskonzert-Animation, Version 1." },
        { kind: "video", src: "media/master/09-remix-02.mp4", mimeType: "video/mp4", poster: "images/master-process/15-masterdings.webp", width: 1080, height: 1920, alt: "Remix der Master-Abschlusskonzert-Animation, Version 2." },
        { kind: "video", src: "media/master/10-mak26-ausstellung-animation.mp4", mimeType: "video/mp4", poster: "images/master/ausstellungsplakat.webp", alt: "Master-Abschlusskonzert-Animation für die Ausstellung 2027." }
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
        { src: "images/paris-process/01-autopsie-paris-titel.webp", alt: "Frühe Titelstudie mit dem Schriftzug Autopsie Paris." },
        { src: "images/paris-process/02-abfallobjekte-skizzen.webp", alt: "Handgezeichnete Studien weggeworfener Verpackungen und Behälter." },
        { src: "images/paris-process/03-abfall-im-strassenraum.webp", alt: "Überquellender Abfalleimer und achtlos abgestellte Verpackungen auf einer Pariser Strasse." },
        { src: "images/paris-process/04-fundstuecke-im-stadtraum.webp", alt: "Fotografische Beobachtungen von Abfall und Gegenständen im Stadtraum." },
        { src: "images/paris-process/05-abfallbehaelter-entwurf.webp", alt: "Entwurfsseite mit einer gezeichneten Abfallstation und gesammelten Gegenständen." },
        { src: "images/paris-process/06-buchseite-mit-fotografie.webp", alt: "Frühe Buchseite mit einer Fotografie von Strassenabfall und begleitendem Text." },
        { src: "images/paris-process/07-buchlayout-typografie.webp", alt: "Buchlayout mit grosser Textspalte und Fotografie eines Abfalleimers." },
        { src: "images/paris-process/08-pariser-strassen-skizze.webp", alt: "Skizzierte Pariser Häuserzeile als Ortsstudie." },
        { src: "images/paris-process/09-karte-der-fundorte.webp", alt: "Rote Kartenstudie zu Rue de Hesse und Place des Vosges." },
        { src: "images/paris-process/10-abfallobjekte-katalog.webp", alt: "Gezeichneter Katalog verschiedener Verpackungen und weggeworfener Gegenstände." },
        { src: "images/paris-process/11-bac-a-ordures-farbentwurf.webp", alt: "Rote Titelstudie Bac à ordures mit Abfallmotiven." },
        { src: "images/paris-process/12-fotografie-und-erzaehlung.webp", alt: "Buchseite mit erzählendem Text und einer Fotografie eines Pariser Abfalleimers." },
        { src: "images/paris-process/13-partout-et-pourtant-unique.webp", alt: "Doppelseitiger Entwurf Partout et pourtant unique mit einer fotografischen Gegenüberstellung." },
        { src: "images/paris-process/14-rote-buchseite-mit-fotografie.webp", alt: "Rote Textseite neben einer grossformatigen Fotografie von Strassenabfall." },
        { src: "images/paris-process/15-bac-a-ordures-final-layout.webp", alt: "Später Entwurf mit gerastertem Abfallmotiv und dem Titel Bac à ordures." }
    ];
    const honProcessImages = [
        { src: "images/hon-process/01-geraet-studie-wiederhergestellt.webp", alt: "Wiederhergestellte Entwurfsseite mit einer schematischen Anordnung der Gerätebauteile." },
        { src: "images/hon-process/02-tastatur-und-trackpad.webp", alt: "Technische Zeichnung eines MacBook-Innenaufbaus mit Tastatur und Trackpad." },
        { src: "images/hon-process/03-anschluesse-und-seitenansichten.webp", alt: "Zeichnungen der Geräteanschlüsse und seitlichen Gehäuseformen." },
        { src: "images/hon-process/04-geraeteaufbau.webp", alt: "Zusammenstellung von Geräteaufbau, Tastatur und Gehäuseansichten." },
        { src: "images/hon-process/06-gehaeusezeichnung.webp", alt: "Umrisszeichnung des Gerätegehäuses als Vorlage für weitere Formversuche." },
        { src: "images/hon-process/07-bestandteile-uebersicht.webp", alt: "Übersicht zerlegter MacBook-Bestandteile und ihrer Formen." },
        { src: "images/hon-process/08-buchstaben-aus-bestandteilen.webp", alt: "Erste Buchstabenformen aus ausgewählten Gerätebestandteilen." },
        { src: "images/hon-process/09-tastenteile-muster.webp", alt: "Wiederholte Bauteilformen als dichtes Muster angeordnet." },
        { src: "images/hon-process/10-raster-und-ausschnitte.webp", alt: "Raster aus länglichen Öffnungen und kreisförmigen Ausschnitten." },
        { src: "images/hon-process/11-buchstabenexperimente.webp", alt: "Konturstudien und zusammengesetzte Buchstaben aus Geräteteilen." },
        { src: "images/hon-process/12-wortform-studie.webp", alt: "Freie, verzerrte Schriftstudie aus verformten Buchstabenfragmenten." },
        { src: "images/hon-process/13-geraetekonturen-und-typografie.webp", alt: "Gerätekonturen und freie Linienformen in einer typografischen Studie." },
        { src: "images/hon-process/14-aufbauvarianten.webp", alt: "Varianten, die technische Geräteansichten mit veränderten Formen kombinieren." },
        { src: "images/hon-process/15-konturenstudien.webp", alt: "Überlagerte Konturen und Bauteilzeichnungen als Formexperimente." },
        { src: "images/hon-process/16-objekt-und-formversuche.webp", alt: "Grafische Versuche mit ausgewählten Objekt- und Buchstabenformen." },
        { src: "images/hon-process/17-linien-und-komponenten.webp", alt: "Abstrahierte Linien und Komponenten in verschiedenen Anordnungen." },
        { src: "images/hon-process/18-abschliessende-formstudien.webp", alt: "Späte Formstudien aus Geräteteilen und entwickelten Buchstabenfragmenten." },
        { src: "images/hon/hon-type-specimen.webp", alt: "Ausgearbeiteter Schriftsatz der eigens entwickelten Schrift Hon." }
    ];
    const schnittundformProcessImages = [
        { src: "images/schnittundform-process/01-kammzeichen-formstudien.webp", alt: "Drei erste Silhouetten eines japanischen Kamms mit gebogenen Zähnen." },
        { src: "images/schnittundform-process/02-linien-und-negativform.webp", alt: "Abstrakte Zeichenstudien mit eingeschnittenen Linien und wechselnden Ausrichtungen." },
        { src: "images/schnittundform-process/03-bogenformen.webp", alt: "Varianten des Kammzeichens aus hohen und flachen Bogenformen." },
        { src: "images/schnittundform-process/04-ovale-symbolvarianten.webp", alt: "Ovale Symbolstudien mit horizontaler Öffnung und feinem Linienraster." },
        { src: "images/schnittundform-process/05-logo-mit-namenszug.webp", alt: "Drei Logoentwürfe, kombiniert mit dem Namen Tanja Haegeli." },
        { src: "images/schnittundform-process/06-waagerechte-formstudien.webp", alt: "Längliche Formstudien mit waagerechten Linien im Inneren." },
        { src: "images/schnittundform-process/07-kamm-und-bogenvarianten.webp", alt: "Kammzeichen und Bogenformen in mehreren grafischen Varianten." },
        { src: "images/schnittundform-process/08-symbol-und-wortmarke.webp", alt: "Drei Kombinationen aus abstraktem Symbol und Namenszug." },
        { src: "images/schnittundform-process/09-groessen-und-schrifttests.webp", alt: "Grössen- und Schriftproben für das Kammzeichen und den Namen." },
        { src: "images/schnittundform-process/10-positionierung-wortmarke.webp", alt: "Studien zur Position des Namenszugs an länglichen Symbolformen." },
        { src: "images/schnittundform-process/11-logo-groessenvergleich.webp", alt: "Vier Grössenvarianten des Kammzeichens mit Namenszug." },
        { src: "images/schnittundform-process/12-schriftvergleiche.webp", alt: "Vergleich verschiedener Schriftstile für Tanja Haegeli." },
        { src: "images/schnittundform-process/13-farbvarianten.webp", alt: "Zwei graue Farbvarianten des Logos mit Namenszug." },
        { src: "images/schnittundform-process/14-gebogener-namenszug.webp", alt: "Studien mit gebogen gesetztem Namen unter dem Kammzeichen." },
        { src: "images/schnittundform-process/15-kreisfoermige-wortmarke.webp", alt: "Kreisförmige Anordnung des Namens und zweizeilige Wortmarke." },
        { src: "images/schnittundform-process/16-ausgearbeitetes-logo.webp", alt: "Ausgearbeitete Kombination aus Kammzeichen und Tanja Haegeli." },
        { src: "images/schnittundform-process/17-logo-varianten.webp", alt: "Zwei fein abgestimmte Logo- und Schriftvarianten." },
        { src: "images/schnittundform-process/18-finale-logoform.webp", alt: "Finale Logoform mit Kammzeichen und Namenszug." }
    ];
    const bookImages = [
        "images/buecher/repro-566.webp",
        "images/buecher/repro-567.webp",
        "images/buecher/repro-670.webp",
        "images/just-around-the-corner/london-spread-105-106.webp",
        "images/paris-autopsie/paris-spread-699.webp",
        "images/hkxp/hkxp-spread-700.webp",
        "images/24h-spread-701.webp",
        "images/buecher/repro-704.webp",
        "images/buecher/repro-705.webp"
    ];
    return {
        day24ProcessImages,
        blickwechselProcessImages,
        hkxpProcessImages,
        londonProcessImages,
        masterProcessImages,
        masterProcessVideos,
        masterProcessSequence,
        parisProcessImages,
        honProcessImages,
        schnittundformProcessImages,
        bookImages
    };
})();
