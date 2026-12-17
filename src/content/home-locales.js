import {
  homeFaqs,
  homeFeatures,
  homeIntro,
  homeSteps,
} from "./home";

const enUS = {
  path: "/",
  language: "en-US",
  openGraphLocale: "en_US",
  schemaAlternateName: "AI Rock Identifier",
  metadata: {
    title: "AI Rock Identifier: Discover Any Stone | Rock Identifier",
    description:
      "Use AI Rock Identifier to identify rocks, minerals, crystals, and gemstones from a photo in seconds. Get helpful insights for every find, and try the app today.",
  },
  hero: {
    titleLead: "AI Rock Identifier:",
    titleRest: "Discover What Your Rock Really Is",
    intro: homeIntro,
    featuresCta: "Explore AI Features",
    appCta: "Try AI Rock Identifier",
    appCtaAria: "Download Rock Identifier on the App Store",
    imageAlt: "AI Rock Identifier app analyzing a rock from a photo",
  },
  simple: {
    titleLead: "What Is an",
    titleHighlight: "AI Rock Identifier?",
    subtitle:
      "A faster, simpler way to learn what you found without searching through field guides.",
    imageAlt:
      "Rock identification app with gemstones, a magnifying glass, and field notes",
    description:
      "An AI rock identifier is a photo-based tool that studies visible details such as color, texture, shape, and crystal patterns to suggest a likely match. This rock identification app combines an AI stone scanner, mineral and gemstone information, authenticity checks, and helpful answers in one place, making identification easier for beginners, collectors, hikers, and jewelry buyers.",
  },
  featuresSection: {
    titleLead: "AI Rock Identifier",
    titleHighlight: "Features",
    titleTail: "and Benefits",
    subtitle:
      "Go beyond a simple match with practical tools for learning, comparing, and keeping track of the stones you discover.",
  },
  features: homeFeatures,
  stepsSection: {
    titleLead: "How the",
    titleHighlight: "AI Rock Identifier",
    titleTail: "Works",
    subtitle: "Identify a rock from a photo in three straightforward steps.",
  },
  steps: homeSteps,
  audienceSection: {
    titleLead: "A Rock Identification App for Every",
    titleHighlight: "Explorer",
    subtitle:
      "Practical AI mineral identification for curious beginners, trail explorers, collectors, and everyday jewelry buyers.",
    openAppAria: "Open {audience} in the App Store",
  },
  audiences: [
    {
      title: "Collectors",
      text: "Catalog your mineral finds, track rare pieces, and organize your personal stone vault with ease.",
      image: "/home-images/Collectors.png",
    },
    {
      title: "Jewelry Buyers",
      text: "Check stones before you buy, spot metal imitations early, and shop with clearer confidence.",
      image: "/home-images/Jewelry-Buyers.png",
    },
    {
      title: "Hikers & Travelers",
      text: "Scan interesting rocks along trails and trips to learn what you found right in the moment.",
      image: "/home-images/Hikers-Travelers.png",
    },
    {
      title: "Curious Minds",
      text: "Turn everyday curiosity into quick geology lessons, crystal meanings, and clear answers.",
      image: "/home-images/Curious-Minds.png",
    },
  ],
  stonesSection: {
    titleLead: "Explore",
    titleTail: "Rare & Popular Stones",
    subtitle:
      "Browse our extensive database from raw minerals to precious gemstones.",
  },
  stones: [
    { name: "Ruby Stone", image: "/home-images/Ruby-Stone.jpg" },
    { name: "Gemstone", image: "/home-images/Gemstone.jpg" },
    { name: "Aquarius", image: "/home-images/Aquarius.jpg" },
    { name: "Gemini", image: "/home-images/Gemini.jpg" },
    { name: "Libra", image: "/home-images/Libra.jpg" },
    { name: "Virgo", image: "/home-images/Virgo.jpg" },
  ],
  faqSection: {
    title: "AI Rock Identifier FAQs",
    subtitle:
      "Clear answers about photo-based rock, mineral, crystal, and gemstone identification.",
  },
  faqs: homeFaqs,
  contact: {
    title: "Contact Us",
    intro:
      "We are committed to processing the information in order to contact you and talk about your project.",
    fullName: "Full Name",
    fullNamePlaceholder: "Your full name",
    email: "Email",
    emailPlaceholder: "you@example.com",
    phone: "Phone Number",
    phonePlaceholder: "Your phone number",
    message: "Message",
    messagePlaceholder: "How can we help?",
    securityCheck: "Security check",
    securityInstruction: "Enter the 6 letters and numbers shown.",
    newCode: "Get a new security code",
    captchaAlt: "Visual security code",
    securityCode: "Security code",
    codePlaceholder: "Enter code",
    verifyCode: "Verify code",
    verified: "Verified",
    loadingCode: "Loading code...",
    unavailableCode: "Code unavailable",
    captchaLoadError: "Could not load the security check. Please try again.",
    captchaIncorrect:
      "That code does not match. Check it and try again.",
    captchaExpired: "This security code expired. A new code has been loaded.",
    captchaVerifyError:
      "The security code could not be verified. Please try again.",
    captchaSuccess: "Code verified. You can now send your message.",
    sendMessage: "Send Message",
    sending: "Sending...",
    submitError: "Your message could not be sent. Please try again.",
    successEyebrow: "Message received",
    successTitle: "Thank you for reaching out!",
    successMessage:
      "Your message has been sent successfully. Our team will get back to you as soon as possible.",
    successStatus: "Thanks for reaching out. Your message has been sent.",
  },
};

function localizeEnglish(value) {
  if (typeof value === "string") {
    return value
      .replace(/\bpersonalized\b/gi, (word) =>
        word[0] === "P" ? "Personalised" : "personalised",
      )
      .replace(/\bpersonalize\b/gi, "personalise")
      .replace(/\borganize\b/gi, "organise")
      .replace(/\borganized\b/gi, "organised")
      .replace(/\borganizing\b/gi, "organising")
      .replace(/\borganization\b/gi, "organisation")
      .replace(/\bjewelry\b/gi, "jewellery")
      .replace(/\btravelers\b/gi, "travellers")
      .replace(/\bcentered\b/gi, "centred")
      .replace(/\bcolor\b/gi, "colour");
  }
  if (Array.isArray(value)) {
    return value.map(localizeEnglish);
  }
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [
        key,
        localizeEnglish(item),
      ]),
    );
  }
  return value;
}

const enGB = {
  ...localizeEnglish(enUS),
  path: "/uk",
  language: "en-GB",
  openGraphLocale: "en_GB",
  metadata: {
    title: "AI Rock Identifier: Discover Any Stone | Rock Identifier",
    description:
      "Identify rocks, minerals, crystals and gemstones from a photo with AI Rock Identifier. Explore useful details about every find and try the app today.",
  },
};

const deDE = {
  path: "/de",
  language: "de-DE",
  openGraphLocale: "de_DE",
  schemaAlternateName: "KI-Gesteinsbestimmung",
  metadata: {
    title: "KI-Gesteinsbestimmung: Entdecke jeden Stein | Rock Identifier",
    description:
      "Bestimme Gesteine, Mineralien, Kristalle und Edelsteine anhand eines Fotos. Entdecke mit Rock Identifier hilfreiche Informationen zu jedem Fund.",
  },
  hero: {
    titleLead: "KI-Gesteinsbestimmung:",
    titleRest: "Finde heraus, was in deinem Stein steckt",
    intro:
      "Rock Identifier hilft dir, Gesteine, Mineralien, Kristalle und Edelsteine anhand eines Fotos zu bestimmen und die Besonderheiten jedes Fundes zu entdecken.",
    featuresCta: "KI-Funktionen entdecken",
    appCta: "Rock Identifier ausprobieren",
    appCtaAria: "Rock Identifier im App Store laden",
    imageAlt:
      "Die Rock-Identifier-App analysiert einen Stein anhand eines Fotos",
  },
  simple: {
    titleLead: "Was ist eine",
    titleHighlight: "KI-Gesteinsbestimmung?",
    subtitle:
      "Finde schneller und einfacher heraus, was du entdeckt hast – ganz ohne lange Suche in Bestimmungsbüchern.",
    imageAlt:
      "App zur Gesteinsbestimmung mit Edelsteinen, Lupe und Notizen",
    description:
      "Eine KI-Gesteinsbestimmung analysiert sichtbare Merkmale wie Farbe, Struktur, Form und Kristallmuster auf einem Foto und schlägt eine passende Bestimmung vor. Diese App verbindet einen KI-Steinscanner mit Informationen zu Mineralien und Edelsteinen, Echtheitsprüfungen und hilfreichen Antworten. So können Einsteiger, Sammler, Wanderer und Schmuckkäufer ihre Funde leichter einordnen.",
  },
  featuresSection: {
    titleLead: "Rock Identifier",
    titleHighlight: "Funktionen",
    titleTail: "und Vorteile",
    subtitle:
      "Mehr als nur eine Vermutung: Entdecke praktische Werkzeuge zum Lernen, Vergleichen und Organisieren deiner Steinfunde.",
  },
  features: [
    {
      title: "Gesteine sofort bestimmen",
      text: "Fotografiere einen Stein oder lade ein klares Bild hoch. Erhalte in wenigen Sekunden eine wahrscheinliche Bestimmung mit hilfreichen Details.",
      image: homeFeatures[0].image,
    },
    {
      title: "Hilfreicher KI-Chat",
      text: "Stelle Fragen zu Merkmalen, Pflege, Bedeutung oder möglichem Wert eines Steins und erhalte verständliche Antworten an einem Ort.",
      image: homeFeatures[1].image,
    },
    {
      title: "Echtheit von Steinen prüfen",
      text: "Achte auf Hinweise, die natürliche Steine von Metallimitaten unterscheiden können, bevor du ein Stück kaufst oder sammelst.",
      image: homeFeatures[2].image,
    },
    {
      title: "Edelsteine passend zum Sternzeichen",
      text: "Entdecke Edelsteine zu deinem Sternzeichen und erfahre mehr über die traditionellen Bedeutungen.",
      image: homeFeatures[3].image,
    },
  ],
  stepsSection: {
    titleLead: "So funktioniert",
    titleHighlight: "Rock Identifier",
    titleTail: "",
    subtitle:
      "Bestimme einen Stein anhand eines Fotos in drei einfachen Schritten.",
  },
  steps: [
    {
      title: "Ein klares Foto aufnehmen",
      text: "Öffne die App und fotografiere deinen Stein bei gutem Licht oder lade ein scharfes Bild aus deiner Galerie hoch.",
    },
    {
      title: "Die KI analysiert den Stein",
      text: "Der KI-Steinscanner untersucht sichtbare Farben, Strukturen, Formen und Kristallmuster, um ähnliche Funde zu erkennen.",
    },
    {
      title: "Das Ergebnis entdecken",
      text: "Sieh dir die Bestimmungsdetails an, stelle Rückfragen, prüfe Hinweise zur Echtheit und speichere deinen Fund.",
    },
  ],
  audienceSection: {
    titleLead: "Die App zur Gesteinsbestimmung für alle",
    titleHighlight: "Entdecker",
    subtitle:
      "Praktische KI-Mineralbestimmung für Neugierige, Wanderer, Sammler und Schmuckkäufer.",
    openAppAria: "{audience} im App Store öffnen",
  },
  audiences: [
    {
      title: "Sammler",
      text: "Katalogisiere deine Mineralienfunde, behalte seltene Stücke im Blick und organisiere deine persönliche Steinsammlung.",
      image: "/home-images/Collectors.png",
    },
    {
      title: "Schmuckkäufer",
      text: "Prüfe Steine vor dem Kauf, erkenne mögliche Metallimitate und triff deine Kaufentscheidung mit mehr Sicherheit.",
      image: "/home-images/Jewelry-Buyers.png",
    },
    {
      title: "Wanderer und Reisende",
      text: "Scanne interessante Steine unterwegs und erfahre direkt mehr über deine Entdeckung.",
      image: "/home-images/Hikers-Travelers.png",
    },
    {
      title: "Neugierige",
      text: "Verwandle deine Neugier in kurze Geologie-Lektionen, Einblicke in Kristalle und verständliche Antworten.",
      image: "/home-images/Curious-Minds.png",
    },
  ],
  stonesSection: {
    titleLead: "Entdecke",
    titleTail: "seltene und beliebte Steine",
    subtitle:
      "Entdecke unsere umfangreiche Datenbank – von Rohmineralien bis zu wertvollen Edelsteinen.",
  },
  stones: [
    { name: "Rubin", image: "/home-images/Ruby-Stone.jpg" },
    { name: "Edelstein", image: "/home-images/Gemstone.jpg" },
    { name: "Wassermann", image: "/home-images/Aquarius.jpg" },
    { name: "Zwillinge", image: "/home-images/Gemini.jpg" },
    { name: "Waage", image: "/home-images/Libra.jpg" },
    { name: "Jungfrau", image: "/home-images/Virgo.jpg" },
  ],
  faqSection: {
    title: "Häufige Fragen zu Rock Identifier",
    subtitle:
      "Antworten zur Fotobestimmung von Gesteinen, Mineralien, Kristallen und Edelsteinen.",
  },
  faqs: [
    {
      question: "Was ist eine KI-Gesteinsbestimmung?",
      answer:
        "Eine KI-Gesteinsbestimmung vergleicht sichtbare Merkmale wie Farbe, Struktur, Form und Kristallmuster auf einem Foto. So schlägt sie ein wahrscheinlich passendes Gestein, Mineral, einen Kristall oder Edelstein vor.",
    },
    {
      question: "Kann die App einen Stein anhand eines Fotos bestimmen?",
      answer:
        "Ja. Nimm ein klares Foto bei gutem Licht auf oder lade eines aus deiner Galerie hoch. Für bessere Ergebnisse sollte der Stein mittig zu sehen sein. Vermeide starke Schatten und fotografiere ihn bei wichtigen Details aus einem zweiten Winkel.",
    },
    {
      question: "Wie genau ist die KI-Gesteinsbestimmung?",
      answer:
        "Das Ergebnis hängt von der Bildqualität und davon ab, wie gut sich der Fund anhand seines Aussehens unterscheiden lässt. Die App liefert eine wahrscheinliche Bestimmung, keinen Labortest. Klare Fotos und mehrere Blickwinkel können helfen.",
    },
    {
      question: "Kann die App auch Mineralien, Kristalle und Edelsteine erkennen?",
      answer:
        "Ja. Die Mineralien- und Edelsteinbestimmung ist darauf ausgelegt, viele gängige Gesteine, Mineralien, Kristalle und Edelsteine zu erkennen und hilfreiche Informationen zu einem wahrscheinlichen Treffer bereitzustellen.",
    },
    {
      question: "Kann ich meine gescannten Steine speichern?",
      answer:
        "Ja. Du kannst jeden Scan in deiner persönlichen Steinsammlung speichern, später wieder aufrufen und deine Funde jederzeit organisieren.",
    },
  ],
  contact: {
    title: "Kontakt",
    intro:
      "Wir verwenden deine Angaben, um dich zu kontaktieren und mit dir über dein Projekt zu sprechen.",
    fullName: "Vollständiger Name",
    fullNamePlaceholder: "Dein vollständiger Name",
    email: "E-Mail",
    emailPlaceholder: "du@beispiel.de",
    phone: "Telefonnummer",
    phonePlaceholder: "Deine Telefonnummer",
    message: "Nachricht",
    messagePlaceholder: "Wie können wir helfen?",
    securityCheck: "Sicherheitsprüfung",
    securityInstruction: "Gib die angezeigten 6 Buchstaben und Zahlen ein.",
    newCode: "Neuen Sicherheitscode laden",
    captchaAlt: "Visueller Sicherheitscode",
    securityCode: "Sicherheitscode",
    codePlaceholder: "Code eingeben",
    verifyCode: "Code prüfen",
    verified: "Bestätigt",
    loadingCode: "Code wird geladen...",
    unavailableCode: "Code nicht verfügbar",
    captchaLoadError:
      "Die Sicherheitsprüfung konnte nicht geladen werden. Bitte versuche es erneut.",
    captchaIncorrect:
      "Der Code stimmt nicht. Bitte überprüfe deine Eingabe und versuche es erneut.",
    captchaExpired:
      "Der Sicherheitscode ist abgelaufen. Ein neuer Code wurde geladen.",
    captchaVerifyError:
      "Der Sicherheitscode konnte nicht bestätigt werden. Bitte versuche es erneut.",
    captchaSuccess:
      "Code bestätigt. Du kannst deine Nachricht jetzt senden.",
    sendMessage: "Nachricht senden",
    sending: "Wird gesendet...",
    submitError:
      "Deine Nachricht konnte nicht gesendet werden. Bitte versuche es erneut.",
    successEyebrow: "Nachricht erhalten",
    successTitle: "Vielen Dank für deine Nachricht!",
    successMessage:
      "Deine Nachricht wurde erfolgreich gesendet. Unser Team meldet sich so bald wie möglich bei dir.",
    successStatus: "Vielen Dank. Deine Nachricht wurde gesendet.",
  },
};

const frFR = {
  path: "/fr",
  language: "fr-FR",
  openGraphLocale: "fr_FR",
  schemaAlternateName: "Identification de roches par IA",
  metadata: {
    title: "Identifier les roches avec l’IA | Rock Identifier",
    description:
      "Identifiez les roches, minéraux, cristaux et pierres précieuses à partir d’une photo. Découvrez facilement les caractéristiques de chaque trouvaille avec Rock Identifier.",
  },
  hero: {
    titleLead: "Identification de roches par IA :",
    titleRest: "Découvrez la véritable nature de votre roche",
    intro:
      "Rock Identifier vous aide à identifier les roches, minéraux, cristaux et pierres précieuses à partir d’une photo, puis à en apprendre davantage sur chaque trouvaille.",
    featuresCta: "Découvrir les fonctions IA",
    appCta: "Essayer Rock Identifier",
    appCtaAria: "Télécharger Rock Identifier sur l’App Store",
    imageAlt:
      "L’application Rock Identifier analyse une roche à partir d’une photo",
  },
  simple: {
    titleLead: "Qu’est-ce que",
    titleHighlight: "l’identification de roches par IA ?",
    subtitle:
      "Découvrez rapidement et facilement votre trouvaille, sans parcourir des guides de terrain.",
    imageAlt:
      "Application d’identification de roches avec des pierres précieuses, une loupe et des notes",
    description:
      "Un outil d’identification de roches par IA analyse une photo et étudie des détails visibles comme la couleur, la texture, la forme et les motifs des cristaux pour proposer une correspondance probable. Cette application réunit un scanner de pierres par IA, des informations sur les minéraux et les pierres précieuses, des vérifications d’authenticité et des réponses utiles pour simplifier l’identification.",
  },
  featuresSection: {
    titleLead: "Fonctions et avantages de",
    titleHighlight: "Rock Identifier",
    titleTail: "",
    subtitle:
      "Allez au-delà d’une simple identification grâce à des outils pratiques pour apprendre, comparer et suivre vos découvertes.",
  },
  features: [
    {
      title: "Identifier une roche instantanément",
      text: "Prenez une roche en photo ou importez une image nette. Obtenez en quelques secondes une identification probable accompagnée de détails utiles.",
      image: homeFeatures[0].image,
    },
    {
      title: "Un assistant IA utile",
      text: "Posez vos questions sur les caractéristiques, l’entretien, la signification ou la valeur possible d’une pierre et obtenez des réponses claires.",
      image: homeFeatures[1].image,
    },
    {
      title: "Vérifier l’authenticité d’une pierre",
      text: "Repérez les indices qui peuvent distinguer une pierre naturelle d’une imitation métallique avant de l’acheter ou de l’ajouter à votre collection.",
      image: homeFeatures[2].image,
    },
    {
      title: "Des pierres selon votre signe astrologique",
      text: "Découvrez les pierres associées à votre signe astrologique et leurs significations traditionnelles.",
      image: homeFeatures[3].image,
    },
  ],
  stepsSection: {
    titleLead: "Comment fonctionne",
    titleHighlight: "Rock Identifier",
    titleTail: "",
    subtitle:
      "Identifiez une roche à partir d’une photo en trois étapes simples.",
  },
  steps: [
    {
      title: "Prenez une photo nette",
      text: "Ouvrez l’application et photographiez votre roche sous un bon éclairage, ou importez une image nette depuis votre galerie.",
    },
    {
      title: "L’IA analyse la roche",
      text: "Le scanner de roches par IA étudie les couleurs, les textures, les formes et les motifs des cristaux visibles pour trouver des spécimens similaires.",
    },
    {
      title: "Découvrez le résultat",
      text: "Consultez les détails de l’identification, posez des questions, vérifiez les indices d’authenticité et enregistrez votre trouvaille.",
    },
  ],
  audienceSection: {
    titleLead: "Une application d’identification de roches pour chaque",
    titleHighlight: "explorateur",
    subtitle:
      "L’identification des minéraux par IA pour les curieux, les randonneurs, les collectionneurs et les amateurs de bijoux.",
    openAppAria: "Ouvrir {audience} dans l’App Store",
  },
  audiences: [
    {
      title: "Collectionneurs",
      text: "Répertoriez vos minéraux, suivez vos pièces rares et organisez facilement votre collection de pierres.",
      image: "/home-images/Collectors.png",
    },
    {
      title: "Acheteurs de bijoux",
      text: "Vérifiez les pierres avant d’acheter, repérez les imitations et faites vos achats en toute confiance.",
      image: "/home-images/Jewelry-Buyers.png",
    },
    {
      title: "Randonneurs et voyageurs",
      text: "Scannez les roches intéressantes pendant vos randonnées et vos voyages pour découvrir immédiatement ce que vous avez trouvé.",
      image: "/home-images/Hikers-Travelers.png",
    },
    {
      title: "Curieux",
      text: "Transformez votre curiosité en leçons de géologie, en découvertes sur les cristaux et en réponses claires.",
      image: "/home-images/Curious-Minds.png",
    },
  ],
  stonesSection: {
    titleLead: "Découvrez",
    titleTail: "des pierres rares et populaires",
    subtitle:
      "Parcourez notre vaste base de données, des minéraux bruts aux pierres précieuses.",
  },
  stones: [
    { name: "Rubis", image: "/home-images/Ruby-Stone.jpg" },
    { name: "Pierre précieuse", image: "/home-images/Gemstone.jpg" },
    { name: "Verseau", image: "/home-images/Aquarius.jpg" },
    { name: "Gémeaux", image: "/home-images/Gemini.jpg" },
    { name: "Balance", image: "/home-images/Libra.jpg" },
    { name: "Vierge", image: "/home-images/Virgo.jpg" },
  ],
  faqSection: {
    title: "Questions fréquentes sur Rock Identifier",
    subtitle:
      "Réponses sur l’identification des roches, minéraux, cristaux et pierres précieuses à partir de photos.",
  },
  faqs: [
    {
      question: "Qu’est-ce que l’identification de roches par IA ?",
      answer:
        "L’identification de roches par IA compare les caractéristiques visibles d’une photo, comme la couleur, la texture, la forme et les motifs des cristaux. Elle propose ainsi une roche, un minéral, un cristal ou une pierre précieuse qui pourrait correspondre.",
    },
    {
      question: "L’application peut-elle identifier une roche à partir d’une photo ?",
      answer:
        "Oui. Prenez une photo nette sous un bon éclairage ou importez-en une depuis votre galerie. Pour de meilleurs résultats, placez la roche au centre de l’image, évitez les ombres marquées et photographiez les détails importants sous un autre angle.",
    },
    {
      question: "Quelle est la précision de l’identification par IA ?",
      answer:
        "Le résultat dépend de la qualité de l’image et de la facilité avec laquelle la roche peut être distinguée visuellement. L’application fournit une identification probable, et non une analyse en laboratoire. Des photos nettes prises sous plusieurs angles peuvent aider.",
    },
    {
      question: "L’application peut-elle aussi reconnaître les minéraux, cristaux et pierres précieuses ?",
      answer:
        "Oui. La fonction d’identification des minéraux et des pierres précieuses est conçue pour reconnaître de nombreuses roches, de nombreux minéraux, cristaux et pierres précieuses courants, et pour fournir des informations utiles sur les résultats probables.",
    },
    {
      question: "Puis-je enregistrer les roches que j’ai scannées ?",
      answer:
        "Oui. Enregistrez chaque scan dans votre collection personnelle, consultez-le plus tard et organisez vos découvertes quand vous le souhaitez.",
    },
  ],
  contact: {
    title: "Contactez-nous",
    intro:
      "Nous utilisons vos informations pour vous contacter et échanger avec vous au sujet de votre projet.",
    fullName: "Nom complet",
    fullNamePlaceholder: "Votre nom complet",
    email: "E-mail",
    emailPlaceholder: "vous@exemple.fr",
    phone: "Numéro de téléphone",
    phonePlaceholder: "Votre numéro de téléphone",
    message: "Message",
    messagePlaceholder: "Comment pouvons-nous vous aider ?",
    securityCheck: "Vérification de sécurité",
    securityInstruction: "Saisissez les 6 lettres et chiffres affichés.",
    newCode: "Obtenir un nouveau code de sécurité",
    captchaAlt: "Code de sécurité visuel",
    securityCode: "Code de sécurité",
    codePlaceholder: "Saisissez le code",
    verifyCode: "Vérifier le code",
    verified: "Vérifié",
    loadingCode: "Chargement du code...",
    unavailableCode: "Code indisponible",
    captchaLoadError:
      "Impossible de charger la vérification de sécurité. Veuillez réessayer.",
    captchaIncorrect:
      "Le code ne correspond pas. Vérifiez-le et réessayez.",
    captchaExpired:
      "Ce code de sécurité a expiré. Un nouveau code a été chargé.",
    captchaVerifyError:
      "Impossible de vérifier le code de sécurité. Veuillez réessayer.",
    captchaSuccess:
      "Code vérifié. Vous pouvez maintenant envoyer votre message.",
    sendMessage: "Envoyer le message",
    sending: "Envoi en cours...",
    submitError:
      "Impossible d’envoyer votre message. Veuillez réessayer.",
    successEyebrow: "Message reçu",
    successTitle: "Merci de nous avoir contactés !",
    successMessage:
      "Votre message a bien été envoyé. Notre équipe vous répondra dès que possible.",
    successStatus: "Merci. Votre message a bien été envoyé.",
  },
};

const ruRU = {
  path: "/ru",
  language: "ru-RU",
  openGraphLocale: "ru_RU",
  schemaAlternateName: "Определение горных пород с помощью ИИ",
  metadata: {
    title: "Определение горных пород по фото с ИИ | Rock Identifier",
    description:
      "Определяйте горные породы, минералы, кристаллы и драгоценные камни по фото. Узнавайте больше о каждой находке с Rock Identifier.",
  },
  hero: {
    titleLead: "Определение горных пород с ИИ:",
    titleRest: "Узнайте, что за камень вы нашли",
    intro:
      "Rock Identifier помогает определять горные породы, минералы, кристаллы и драгоценные камни по фото и узнавать больше о каждой находке.",
    featuresCta: "Возможности ИИ",
    appCta: "Попробовать Rock Identifier",
    appCtaAria: "Скачать Rock Identifier в App Store",
    imageAlt: "Приложение Rock Identifier анализирует камень по фотографии",
  },
  simple: {
    titleLead: "Что такое",
    titleHighlight: "определение камней с помощью ИИ?",
    subtitle:
      "Узнайте, что вы нашли, быстро и просто — без долгого поиска в справочниках.",
    imageAlt:
      "Приложение для определения камней с драгоценными камнями, лупой и заметками",
    description:
      "Сервис для определения камней с помощью ИИ анализирует фото и изучает видимые признаки: цвет, текстуру, форму и рисунок кристаллов, чтобы предложить вероятный вариант. В приложении есть сканер камней на базе ИИ, сведения о минералах и драгоценных камнях, проверка подлинности и полезные ответы — всё для удобного определения находок.",
  },
  featuresSection: {
    titleLead: "Возможности и преимущества",
    titleHighlight: "Rock Identifier",
    titleTail: "",
    subtitle:
      "Больше, чем просто определение: изучайте, сравнивайте и сохраняйте найденные камни с помощью удобных инструментов.",
  },
  features: [
    {
      title: "Мгновенное определение камня",
      text: "Сфотографируйте камень или загрузите чёткое изображение. За несколько секунд получите вероятный вариант и полезные сведения.",
      image: homeFeatures[0].image,
    },
    {
      title: "Полезный чат с ИИ",
      text: "Задавайте вопросы о свойствах, уходе, значении или примерной стоимости камня и получайте понятные ответы в одном месте.",
      image: homeFeatures[1].image,
    },
    {
      title: "Проверка подлинности камня",
      text: "Обращайте внимание на признаки, которые помогают отличить природный камень от металлической имитации перед покупкой или добавлением в коллекцию.",
      image: homeFeatures[2].image,
    },
    {
      title: "Камни по знаку зодиака",
      text: "Узнайте, какие камни связаны с вашим знаком зодиака, и познакомьтесь с их традиционными значениями.",
      image: homeFeatures[3].image,
    },
  ],
  stepsSection: {
    titleLead: "Как работает",
    titleHighlight: "Rock Identifier",
    titleTail: "",
    subtitle: "Определите камень по фото за три простых шага.",
  },
  steps: [
    {
      title: "Сделайте чёткое фото",
      text: "Откройте приложение и сфотографируйте камень при хорошем освещении или загрузите чёткое изображение из галереи.",
    },
    {
      title: "ИИ анализирует камень",
      text: "Сканер изучает видимые цвета, текстуры, формы и рисунок кристаллов, чтобы найти похожие образцы.",
    },
    {
      title: "Изучите результат",
      text: "Посмотрите подробности определения, задайте уточняющие вопросы, проверьте признаки подлинности и сохраните находку.",
    },
  ],
  audienceSection: {
    titleLead: "Приложение для определения камней для каждого",
    titleHighlight: "исследователя",
    subtitle:
      "Определение минералов с помощью ИИ для любознательных, туристов, коллекционеров и покупателей украшений.",
    openAppAria: "Открыть раздел «{audience}» в App Store",
  },
  audiences: [
    {
      title: "Коллекционеры",
      text: "Каталогизируйте минералы, следите за редкими экземплярами и удобно организуйте свою коллекцию камней.",
      image: "/home-images/Collectors.png",
    },
    {
      title: "Покупатели украшений",
      text: "Проверяйте камни перед покупкой, замечайте имитации и выбирайте украшения увереннее.",
      image: "/home-images/Jewelry-Buyers.png",
    },
    {
      title: "Туристы и путешественники",
      text: "Сканируйте интересные камни на маршруте или в поездке и сразу узнавайте, что нашли.",
      image: "/home-images/Hikers-Travelers.png",
    },
    {
      title: "Любознательные",
      text: "Превращайте любопытство в короткие уроки геологии, интересные факты о кристаллах и понятные ответы.",
      image: "/home-images/Curious-Minds.png",
    },
  ],
  stonesSection: {
    titleLead: "Откройте для себя",
    titleTail: "редкие и популярные камни",
    subtitle:
      "Изучите нашу обширную базу — от необработанных минералов до драгоценных камней.",
  },
  stones: [
    { name: "Рубин", image: "/home-images/Ruby-Stone.jpg" },
    { name: "Драгоценный камень", image: "/home-images/Gemstone.jpg" },
    { name: "Водолей", image: "/home-images/Aquarius.jpg" },
    { name: "Близнецы", image: "/home-images/Gemini.jpg" },
    { name: "Весы", image: "/home-images/Libra.jpg" },
    { name: "Дева", image: "/home-images/Virgo.jpg" },
  ],
  faqSection: {
    title: "Частые вопросы о Rock Identifier",
    subtitle:
      "Ответы об определении горных пород, минералов, кристаллов и драгоценных камней по фото.",
  },
  faqs: [
    {
      question: "Что такое определение камней с помощью ИИ?",
      answer:
        "Сервис сравнивает видимые на фото признаки — цвет, текстуру, форму и рисунок кристаллов — и предлагает вероятный вариант: горную породу, минерал, кристалл или драгоценный камень.",
    },
    {
      question: "Можно ли определить камень по фотографии?",
      answer:
        "Да. Сделайте чёткое фото при хорошем освещении или загрузите изображение из галереи. Для лучшего результата поместите камень в центр кадра, избегайте резких теней и снимите важные детали с другого ракурса.",
    },
    {
      question: "Насколько точно приложение определяет камни?",
      answer:
        "Результат зависит от качества изображения и того, насколько хорошо камень можно отличить по внешнему виду. Приложение предлагает вероятное определение, а не лабораторный анализ. Чёткие фото с нескольких ракурсов могут повысить точность.",
    },
    {
      question: "Распознаёт ли приложение минералы, кристаллы и драгоценные камни?",
      answer:
        "Да. Функция определения минералов и драгоценных камней создана для распознавания многих распространённых горных пород, минералов, кристаллов и камней, а также предоставляет полезную информацию о вероятном совпадении.",
    },
    {
      question: "Можно ли сохранить отсканированные камни?",
      answer:
        "Да. Сохраняйте результаты сканирования в личной коллекции, возвращайтесь к ним позже и упорядочивайте находки в любое время.",
    },
  ],
  contact: {
    title: "Связаться с нами",
    intro:
      "Мы используем ваши данные, чтобы связаться с вами и обсудить ваш проект.",
    fullName: "Имя и фамилия",
    fullNamePlaceholder: "Ваше имя и фамилия",
    email: "Электронная почта",
    emailPlaceholder: "you@example.com",
    phone: "Номер телефона",
    phonePlaceholder: "Ваш номер телефона",
    message: "Сообщение",
    messagePlaceholder: "Чем мы можем помочь?",
    securityCheck: "Проверка безопасности",
    securityInstruction: "Введите 6 показанных букв и цифр.",
    newCode: "Получить новый код безопасности",
    captchaAlt: "Визуальный код безопасности",
    securityCode: "Код безопасности",
    codePlaceholder: "Введите код",
    verifyCode: "Проверить код",
    verified: "Проверено",
    loadingCode: "Загрузка кода...",
    unavailableCode: "Код недоступен",
    captchaLoadError:
      "Не удалось загрузить проверку безопасности. Попробуйте ещё раз.",
    captchaIncorrect:
      "Код не совпадает. Проверьте его и попробуйте ещё раз.",
    captchaExpired: "Срок действия кода истёк. Загружен новый код.",
    captchaVerifyError:
      "Не удалось проверить код безопасности. Попробуйте ещё раз.",
    captchaSuccess:
      "Код подтверждён. Теперь вы можете отправить сообщение.",
    sendMessage: "Отправить сообщение",
    sending: "Отправка...",
    submitError:
      "Не удалось отправить сообщение. Попробуйте ещё раз.",
    successEyebrow: "Сообщение получено",
    successTitle: "Спасибо, что связались с нами!",
    successMessage:
      "Ваше сообщение успешно отправлено. Наша команда ответит вам как можно скорее.",
    successStatus: "Спасибо! Ваше сообщение отправлено.",
  },
};

const zhCN = {
  path: "/cn",
  language: "zh-CN",
  openGraphLocale: "zh_CN",
  schemaAlternateName: "AI 岩石识别",
  metadata: {
    title: "AI 岩石识别：拍照识别岩石与矿物 | Rock Identifier",
    description:
      "通过照片识别岩石、矿物、水晶和宝石。使用 Rock Identifier 轻松了解每一件发现的特点。",
  },
  hero: {
    titleLead: "AI 岩石识别：",
    titleRest: "看看你发现的究竟是什么岩石",
    intro:
      "Rock Identifier 帮助你通过照片识别岩石、矿物、水晶和宝石，并了解每一件发现的更多信息。",
    featuresCta: "探索 AI 功能",
    appCta: "体验 Rock Identifier",
    appCtaAria: "在 App Store 下载 Rock Identifier",
    imageAlt: "Rock Identifier 应用正在通过照片分析一块岩石",
  },
  simple: {
    titleLead: "什么是",
    titleHighlight: "AI 岩石识别？",
    subtitle: "无需翻阅野外指南，快速、轻松地了解你发现的岩石。",
    imageAlt: "岩石识别应用，展示宝石、放大镜和野外记录",
    description:
      "AI 岩石识别工具会分析照片中的颜色、纹理、形状和晶体纹路等可见特征，并提供可能的匹配结果。这款应用将 AI 岩石扫描、矿物与宝石信息、真伪检查和实用问答整合在一起，让岩石识别更简单。",
  },
  featuresSection: {
    titleLead: "Rock Identifier 的",
    titleHighlight: "功能与优势",
    titleTail: "",
    subtitle: "不止于识别：使用实用工具学习、比较并记录你发现的石头。",
  },
  features: [
    {
      title: "快速识别岩石",
      text: "拍摄岩石或上传清晰照片，几秒钟即可获得可能的识别结果和实用信息。",
      image: homeFeatures[0].image,
    },
    {
      title: "实用 AI 助手",
      text: "询问岩石的特征、养护、寓意或参考价值，在一个地方获得清晰易懂的回答。",
      image: homeFeatures[1].image,
    },
    {
      title: "检查石头真伪",
      text: "购买或收藏前，了解哪些特征可能有助于区分天然石头与金属仿制品。",
      image: homeFeatures[2].image,
    },
    {
      title: "探索星座对应宝石",
      text: "探索与你的星座相关的宝石，了解它们的传统寓意。",
      image: homeFeatures[3].image,
    },
  ],
  stepsSection: {
    titleLead: "Rock Identifier",
    titleHighlight: "使用方法",
    titleTail: "",
    subtitle: "只需三个简单步骤，即可通过照片识别岩石。",
  },
  steps: [
    {
      title: "拍摄清晰照片",
      text: "打开应用，在光线良好的地方拍摄岩石，或从相册上传清晰照片。",
    },
    {
      title: "AI 分析岩石",
      text: "AI 扫描工具会分析可见的颜色、纹理、形状和晶体纹路，寻找相似样本。",
    },
    {
      title: "查看识别结果",
      text: "查看识别详情、提出后续问题、了解真伪线索，并保存你的发现。",
    },
  ],
  audienceSection: {
    titleLead: "适合每一位",
    titleHighlight: "探索者的岩石识别应用",
    subtitle: "为好奇的新手、徒步旅行者、收藏家和珠宝买家提供实用的 AI 矿物识别工具。",
    openAppAria: "在 App Store 中打开“{audience}”",
  },
  audiences: [
    {
      title: "收藏家",
      text: "记录发现的矿物、追踪稀有藏品，并轻松整理个人石头收藏。",
      image: "/home-images/Collectors.png",
    },
    {
      title: "珠宝买家",
      text: "购买前检查宝石，留意仿制品，更安心地挑选珠宝。",
      image: "/home-images/Jewelry-Buyers.png",
    },
    {
      title: "徒步与旅行爱好者",
      text: "在徒步或旅行途中扫描有趣的岩石，随时了解自己的发现。",
      image: "/home-images/Hikers-Travelers.png",
    },
    {
      title: "好奇探索者",
      text: "把日常好奇心变成简短的地质知识、晶体介绍和清晰解答。",
      image: "/home-images/Curious-Minds.png",
    },
  ],
  stonesSection: {
    titleLead: "探索",
    titleTail: "热门与珍稀石头",
    subtitle: "浏览丰富的数据库，从原矿到珍贵宝石，一览无余。",
  },
  stones: [
    { name: "红宝石", image: "/home-images/Ruby-Stone.jpg" },
    { name: "宝石", image: "/home-images/Gemstone.jpg" },
    { name: "水瓶座", image: "/home-images/Aquarius.jpg" },
    { name: "双子座", image: "/home-images/Gemini.jpg" },
    { name: "天秤座", image: "/home-images/Libra.jpg" },
    { name: "处女座", image: "/home-images/Virgo.jpg" },
  ],
  faqSection: {
    title: "Rock Identifier 常见问题",
    subtitle: "了解如何通过照片识别岩石、矿物、水晶和宝石。",
  },
  faqs: [
    {
      question: "什么是 AI 岩石识别？",
      answer:
        "AI 岩石识别会比较照片中的颜色、纹理、形状和晶体纹路等可见特征，并推荐可能匹配的岩石、矿物、水晶或宝石。",
    },
    {
      question: "应用可以通过照片识别岩石吗？",
      answer:
        "可以。在光线良好的地方拍摄清晰照片，或从相册上传照片。为了获得更好的结果，请让岩石位于画面中央，避免明显阴影，并从其他角度拍摄重要细节。",
    },
    {
      question: "AI 岩石识别的准确度如何？",
      answer:
        "识别结果取决于照片质量，以及岩石外观是否容易区分。应用提供的是可能的识别结果，并非实验室检测。清晰的多角度照片有助于提升识别效果。",
    },
    {
      question: "应用也能识别矿物、水晶和宝石吗？",
      answer:
        "可以。矿物和宝石识别功能旨在识别许多常见岩石、矿物、水晶和宝石，并提供可能匹配结果的实用信息。",
    },
    {
      question: "我可以保存扫描过的石头吗？",
      answer:
        "可以。你可以将扫描结果保存到个人收藏中，之后随时查看和整理自己的发现。",
    },
  ],
  contact: {
    title: "联系我们",
    intro: "我们会使用你提供的信息与你联系，并沟通你的项目。",
    fullName: "姓名",
    fullNamePlaceholder: "请输入姓名",
    email: "电子邮箱",
    emailPlaceholder: "you@example.com",
    phone: "电话号码",
    phonePlaceholder: "请输入电话号码",
    message: "留言",
    messagePlaceholder: "我们能为你提供什么帮助？",
    securityCheck: "安全验证",
    securityInstruction: "请输入图中显示的 6 个字母和数字。",
    newCode: "获取新的验证码",
    captchaAlt: "图形验证码",
    securityCode: "验证码",
    codePlaceholder: "请输入验证码",
    verifyCode: "验证",
    verified: "已验证",
    loadingCode: "正在加载验证码...",
    unavailableCode: "验证码不可用",
    captchaLoadError: "无法加载安全验证，请重试。",
    captchaIncorrect: "验证码不匹配，请检查后重试。",
    captchaExpired: "验证码已过期，已加载新的验证码。",
    captchaVerifyError: "无法验证验证码，请重试。",
    captchaSuccess: "验证成功，现在可以发送留言。",
    sendMessage: "发送留言",
    sending: "正在发送...",
    submitError: "留言发送失败，请重试。",
    successEyebrow: "已收到留言",
    successTitle: "感谢你的联系！",
    successMessage: "留言已成功发送，我们的团队会尽快回复你。",
    successStatus: "感谢联系，留言已发送。",
  },
};

const ptBR = {
  path: "/br",
  language: "pt-BR",
  openGraphLocale: "pt_BR",
  schemaAlternateName: "Identificador de Rochas com IA",
  metadata: {
    title: "Identifique Rochas com IA por Foto | Rock Identifier",
    description:
      "Identifique rochas, minerais, cristais e pedras preciosas por foto. Descubra detalhes úteis sobre cada achado com o Rock Identifier.",
  },
  hero: {
    titleLead: "Identificador de Rochas com IA:",
    titleRest: "Descubra o que sua pedra realmente é",
    intro:
      "O Rock Identifier ajuda você a identificar rochas, minerais, cristais e pedras preciosas por foto e descobrir mais sobre cada achado.",
    featuresCta: "Conheça os recursos de IA",
    appCta: "Experimente o Rock Identifier",
    appCtaAria: "Baixe o Rock Identifier na App Store",
    imageAlt: "O aplicativo Rock Identifier analisa uma rocha a partir de uma foto",
  },
  simple: {
    titleLead: "O que é um",
    titleHighlight: "identificador de rochas com IA?",
    subtitle:
      "Descubra o que você encontrou de forma rápida e simples, sem precisar consultar guias de campo.",
    imageAlt:
      "Aplicativo de identificação de rochas com pedras preciosas, uma lupa e anotações de campo",
    description:
      "Um identificador de rochas com IA analisa uma foto e observa características visíveis, como cor, textura, formato e padrões de cristais, para sugerir uma possível correspondência. Este aplicativo reúne um scanner de pedras com IA, informações sobre minerais e pedras preciosas, verificações de autenticidade e respostas úteis para facilitar a identificação.",
  },
  featuresSection: {
    titleLead: "Recursos e benefícios do",
    titleHighlight: "Rock Identifier",
    titleTail: "",
    subtitle:
      "Vá além de uma identificação simples com ferramentas práticas para aprender, comparar e acompanhar suas descobertas.",
  },
  features: [
    {
      title: "Identifique rochas na hora",
      text: "Fotografe uma rocha ou envie uma imagem nítida. Em poucos segundos, receba uma identificação provável com detalhes úteis.",
      image: homeFeatures[0].image,
    },
    {
      title: "Converse com a IA",
      text: "Pergunte sobre características, cuidados, significados ou valor aproximado de uma pedra e receba respostas claras em um só lugar.",
      image: homeFeatures[1].image,
    },
    {
      title: "Verifique se uma pedra é verdadeira",
      text: "Observe indícios que podem ajudar a diferenciar pedras naturais de imitações metálicas antes de comprar ou colecionar.",
      image: homeFeatures[2].image,
    },
    {
      title: "Pedras do seu signo",
      text: "Descubra pedras associadas ao seu signo e conheça seus significados tradicionais.",
      image: homeFeatures[3].image,
    },
  ],
  stepsSection: {
    titleLead: "Como o",
    titleHighlight: "Rock Identifier",
    titleTail: "funciona",
    subtitle: "Identifique uma rocha por foto em três passos simples.",
  },
  steps: [
    {
      title: "Tire uma foto nítida",
      text: "Abra o aplicativo e fotografe sua rocha em um local bem iluminado ou envie uma imagem nítida da galeria.",
    },
    {
      title: "A IA analisa a rocha",
      text: "O scanner com IA analisa cores, texturas, formatos e padrões de cristais visíveis para encontrar exemplares semelhantes.",
    },
    {
      title: "Confira o resultado",
      text: "Veja os detalhes da identificação, tire dúvidas, confira indícios de autenticidade e salve sua descoberta.",
    },
  ],
  audienceSection: {
    titleLead: "Um aplicativo para identificar rochas para cada",
    titleHighlight: "explorador",
    subtitle:
      "Identificação prática de minerais com IA para curiosos, trilheiros, colecionadores e quem compra joias.",
    openAppAria: "Abrir {audience} na App Store",
  },
  audiences: [
    {
      title: "Colecionadores",
      text: "Catalogue seus minerais, acompanhe peças raras e organize sua coleção de pedras com facilidade.",
      image: "/home-images/Collectors.png",
    },
    {
      title: "Quem compra joias",
      text: "Confira as pedras antes de comprar, perceba imitações e escolha com mais segurança.",
      image: "/home-images/Jewelry-Buyers.png",
    },
    {
      title: "Trilheiros e viajantes",
      text: "Escaneie rochas interessantes durante trilhas e viagens para descobrir o que encontrou na hora.",
      image: "/home-images/Hikers-Travelers.png",
    },
    {
      title: "Curiosos",
      text: "Transforme a curiosidade do dia a dia em lições rápidas de geologia, curiosidades sobre cristais e respostas claras.",
      image: "/home-images/Curious-Minds.png",
    },
  ],
  stonesSection: {
    titleLead: "Explore",
    titleTail: "pedras raras e populares",
    subtitle:
      "Explore nosso amplo banco de dados, de minerais brutos a pedras preciosas.",
  },
  stones: [
    { name: "Rubi", image: "/home-images/Ruby-Stone.jpg" },
    { name: "Pedra preciosa", image: "/home-images/Gemstone.jpg" },
    { name: "Aquário", image: "/home-images/Aquarius.jpg" },
    { name: "Gêmeos", image: "/home-images/Gemini.jpg" },
    { name: "Libra", image: "/home-images/Libra.jpg" },
    { name: "Virgem", image: "/home-images/Virgo.jpg" },
  ],
  faqSection: {
    title: "Perguntas frequentes sobre o Rock Identifier",
    subtitle:
      "Respostas sobre como identificar rochas, minerais, cristais e pedras preciosas por foto.",
  },
  faqs: [
    {
      question: "O que é a identificação de rochas com IA?",
      answer:
        "A identificação de rochas com IA compara características visíveis na foto, como cor, textura, formato e padrões de cristais, para sugerir uma rocha, um mineral, um cristal ou uma pedra preciosa provável.",
    },
    {
      question: "O aplicativo identifica uma rocha por foto?",
      answer:
        "Sim. Tire uma foto nítida em um local bem iluminado ou envie uma imagem da galeria. Para melhores resultados, deixe a rocha no centro, evite sombras fortes e fotografe os detalhes importantes de outro ângulo.",
    },
    {
      question: "Qual é a precisão da identificação por IA?",
      answer:
        "O resultado depende da qualidade da imagem e de como a rocha pode ser diferenciada pela aparência. O aplicativo oferece uma identificação provável, não uma análise de laboratório. Fotos nítidas de vários ângulos podem ajudar.",
    },
    {
      question: "O aplicativo também reconhece minerais, cristais e pedras preciosas?",
      answer:
        "Sim. O recurso de identificação de minerais e pedras preciosas foi desenvolvido para reconhecer muitas rochas, minerais, cristais e pedras preciosas comuns e fornecer informações úteis sobre uma possível correspondência.",
    },
    {
      question: "Posso salvar as pedras que escaneei?",
      answer:
        "Sim. Salve cada escaneamento na sua coleção pessoal, consulte-o depois e organize suas descobertas quando quiser.",
    },
  ],
  contact: {
    title: "Fale conosco",
    intro:
      "Usamos suas informações para entrar em contato e conversar sobre seu projeto.",
    fullName: "Nome completo",
    fullNamePlaceholder: "Seu nome completo",
    email: "E-mail",
    emailPlaceholder: "voce@exemplo.com",
    phone: "Telefone",
    phonePlaceholder: "Seu número de telefone",
    message: "Mensagem",
    messagePlaceholder: "Como podemos ajudar?",
    securityCheck: "Verificação de segurança",
    securityInstruction: "Digite as 6 letras e números exibidos.",
    newCode: "Gerar novo código de segurança",
    captchaAlt: "Código visual de segurança",
    securityCode: "Código de segurança",
    codePlaceholder: "Digite o código",
    verifyCode: "Verificar código",
    verified: "Verificado",
    loadingCode: "Carregando código...",
    unavailableCode: "Código indisponível",
    captchaLoadError:
      "Não foi possível carregar a verificação de segurança. Tente novamente.",
    captchaIncorrect:
      "O código não corresponde. Confira e tente novamente.",
    captchaExpired:
      "Este código de segurança expirou. Um novo código foi carregado.",
    captchaVerifyError:
      "Não foi possível verificar o código de segurança. Tente novamente.",
    captchaSuccess:
      "Código verificado. Agora você pode enviar sua mensagem.",
    sendMessage: "Enviar mensagem",
    sending: "Enviando...",
    submitError: "Não foi possível enviar sua mensagem. Tente novamente.",
    successEyebrow: "Mensagem recebida",
    successTitle: "Agradecemos seu contato!",
    successMessage:
      "Sua mensagem foi enviada. Nossa equipe responderá assim que possível.",
    successStatus: "Agradecemos o contato. Sua mensagem foi enviada.",
  },
};

const jaJP = {
  path: "/jp",
  language: "ja-JP",
  openGraphLocale: "ja_JP",
  schemaAlternateName: "AI岩石鑑定",
  metadata: {
    title: "写真から岩石・鉱物をAI鑑定 | Rock Identifier",
    description:
      "写真から岩石、鉱物、結晶、宝石を鑑定。Rock Identifierで見つけた石の特徴を手軽に調べましょう。",
  },
  hero: {
    titleLead: "AI岩石鑑定：",
    titleRest: "見つけた石の正体を調べよう",
    intro:
      "Rock Identifierは、写真から岩石、鉱物、結晶、宝石を鑑定し、見つけた石について詳しく知るためのアプリです。",
    featuresCta: "AI機能を見る",
    appCta: "Rock Identifierを試す",
    appCtaAria: "App StoreでRock Identifierをダウンロード",
    imageAlt: "Rock Identifierアプリが写真から岩石を分析している画面",
  },
  simple: {
    titleLead: "AI岩石鑑定アプリとは？",
    titleHighlight: "",
    subtitle:
      "図鑑を探し回らなくても、見つけた石のことをすばやく簡単に調べられます。",
    imageAlt: "宝石、ルーペ、フィールドノートを表示した岩石鑑定アプリ",
    description:
      "AI岩石鑑定アプリは、写真に写った色、質感、形、結晶の模様などを分析し、石の種類を推定します。AIスキャナーに加え、鉱物や宝石の情報、真贋の確認、便利な質問機能をひとつにまとめ、初心者からコレクターまで使いやすくしています。",
  },
  featuresSection: {
    titleLead: "Rock Identifierの",
    titleHighlight: "機能とメリット",
    titleTail: "",
    subtitle:
      "鑑定だけでなく、石について学び、比較し、見つけたものを記録するための便利な機能を利用できます。",
  },
  features: [
    {
      title: "写真からすばやく岩石を鑑定",
      text: "石を撮影するか、鮮明な画像をアップロード。数秒で鑑定候補と参考情報を確認できます。",
      image: homeFeatures[0].image,
    },
    {
      title: "便利なAIチャット",
      text: "石の特徴、お手入れ方法、意味、価値の目安などを質問して、わかりやすい回答を確認できます。",
      image: homeFeatures[1].image,
    },
    {
      title: "石の真贋をチェック",
      text: "購入や収集の前に、天然石と金属製の模造品を見分ける手がかりを確認できます。",
      image: homeFeatures[2].image,
    },
    {
      title: "星座に合わせた宝石",
      text: "自分の星座に関連する宝石や、伝統的に伝えられている意味を調べられます。",
      image: homeFeatures[3].image,
    },
  ],
  stepsSection: {
    titleLead: "Rock Identifierの",
    titleHighlight: "使い方",
    titleTail: "",
    subtitle: "3つの簡単なステップで写真から岩石を鑑定できます。",
  },
  steps: [
    {
      title: "鮮明な写真を撮る",
      text: "アプリを開き、明るい場所で石を撮影するか、ギャラリーから鮮明な画像を選びます。",
    },
    {
      title: "AIが石を分析",
      text: "AIスキャナーが色、質感、形、結晶の模様を分析し、似た特徴を持つ石を探します。",
    },
    {
      title: "鑑定結果を確認",
      text: "鑑定の詳細を確認し、質問したり、真贋の手がかりを調べたりして、見つけた石を保存できます。",
    },
  ],
  audienceSection: {
    titleLead: "あらゆる",
    titleHighlight: "探究者のための岩石鑑定アプリ",
    subtitle:
      "好奇心旺盛な方、ハイカー、コレクター、ジュエリーを購入する方に便利なAI鉱物鑑定。",
    openAppAria: "App Storeで「{audience}」を開く",
  },
  audiences: [
    {
      title: "コレクター",
      text: "鉱物の発見を記録し、珍しい標本を管理して、自分だけの石のコレクションを整理できます。",
      image: "/home-images/Collectors.png",
    },
    {
      title: "ジュエリーを購入する方",
      text: "購入前に石を確認し、模造品の可能性に気づいて、納得して選べます。",
      image: "/home-images/Jewelry-Buyers.png",
    },
    {
      title: "ハイカー・旅行者",
      text: "ハイキングや旅行中に気になる石をスキャンして、その場で種類を調べられます。",
      image: "/home-images/Hikers-Travelers.png",
    },
    {
      title: "知りたいことがある方",
      text: "日々の好奇心を、地質学のミニ知識や結晶の情報、わかりやすい答えにつなげましょう。",
      image: "/home-images/Curious-Minds.png",
    },
  ],
  stonesSection: {
    titleLead: "見つけよう",
    titleTail: "珍しい石と人気の石",
    subtitle: "原石から宝石まで、豊富なデータベースをチェックできます。",
  },
  stones: [
    { name: "ルビー", image: "/home-images/Ruby-Stone.jpg" },
    { name: "宝石", image: "/home-images/Gemstone.jpg" },
    { name: "みずがめ座", image: "/home-images/Aquarius.jpg" },
    { name: "ふたご座", image: "/home-images/Gemini.jpg" },
    { name: "てんびん座", image: "/home-images/Libra.jpg" },
    { name: "おとめ座", image: "/home-images/Virgo.jpg" },
  ],
  faqSection: {
    title: "Rock Identifierについてよくある質問",
    subtitle: "写真を使った岩石、鉱物、結晶、宝石の鑑定についてお答えします。",
  },
  faqs: [
    {
      question: "AI岩石鑑定とは何ですか？",
      answer:
        "AI岩石鑑定は、写真に写った色、質感、形、結晶の模様などを比較し、岩石、鉱物、結晶、宝石の候補を推定する機能です。",
    },
    {
      question: "写真から石の種類を調べられますか？",
      answer:
        "はい。明るい場所で鮮明な写真を撮るか、ギャラリーから画像をアップロードしてください。石を画面の中央に置き、強い影を避け、重要な部分は別の角度からも撮影すると役立ちます。",
    },
    {
      question: "AIによる鑑定はどのくらい正確ですか？",
      answer:
        "結果は画像の品質や、見た目から石を区別しやすいかどうかによって変わります。アプリが提示するのは鑑定候補であり、実験室での分析ではありません。複数の角度から撮影した鮮明な写真が役立ちます。",
    },
    {
      question: "鉱物、結晶、宝石も鑑定できますか？",
      answer:
        "はい。鉱物・宝石鑑定機能は、よく見られる岩石、鉱物、結晶、宝石を識別し、候補に関する情報を表示するよう設計されています。",
    },
    {
      question: "スキャンした石を保存できますか？",
      answer:
        "はい。スキャン結果を自分のコレクションに保存し、あとから見返したり整理したりできます。",
    },
  ],
  contact: {
    title: "お問い合わせ",
    intro: "お客様の情報をもとにご連絡し、プロジェクトについてお話しします。",
    fullName: "氏名",
    fullNamePlaceholder: "氏名を入力",
    email: "メールアドレス",
    emailPlaceholder: "you@example.com",
    phone: "電話番号",
    phonePlaceholder: "電話番号を入力",
    message: "メッセージ",
    messagePlaceholder: "ご用件を入力してください",
    securityCheck: "セキュリティ確認",
    securityInstruction: "表示されている6文字の英数字を入力してください。",
    newCode: "新しい確認コードを取得",
    captchaAlt: "画像認証コード",
    securityCode: "確認コード",
    codePlaceholder: "コードを入力",
    verifyCode: "コードを確認",
    verified: "確認済み",
    loadingCode: "コードを読み込み中...",
    unavailableCode: "コードを利用できません",
    captchaLoadError: "セキュリティ確認を読み込めませんでした。もう一度お試しください。",
    captchaIncorrect: "コードが一致しません。確認してもう一度お試しください。",
    captchaExpired: "確認コードの有効期限が切れました。新しいコードを読み込みました。",
    captchaVerifyError: "確認コードを検証できませんでした。もう一度お試しください。",
    captchaSuccess: "コードを確認しました。メッセージを送信できます。",
    sendMessage: "メッセージを送信",
    sending: "送信中...",
    submitError: "メッセージを送信できませんでした。もう一度お試しください。",
    successEyebrow: "メッセージを受信しました",
    successTitle: "お問い合わせありがとうございます！",
    successMessage: "メッセージを送信しました。担当チームよりできるだけ早くご連絡します。",
    successStatus: "お問い合わせありがとうございます。メッセージを送信しました。",
  },
};

const esMX = {
  path: "/mx",
  language: "es-MX",
  openGraphLocale: "es_MX",
  schemaAlternateName: "Identificador de Rocas con IA",
  metadata: {
    title: "Identifica rocas con IA a partir de una foto | Rock Identifier",
    description:
      "Identifica rocas, minerales, cristales y piedras preciosas con una foto. Descubre información útil sobre cada hallazgo con Rock Identifier.",
  },
  hero: {
    titleLead: "Identificador de rocas con IA:",
    titleRest: "Descubre qué es realmente esa piedra",
    intro:
      "Rock Identifier te ayuda a identificar rocas, minerales, cristales y piedras preciosas a partir de una foto, y a conocer más sobre cada hallazgo.",
    featuresCta: "Explora las funciones de IA",
    appCta: "Prueba Rock Identifier",
    appCtaAria: "Descarga Rock Identifier en App Store",
    imageAlt: "La aplicación Rock Identifier analiza una roca a partir de una foto",
  },
  simple: {
    titleLead: "¿Qué es un",
    titleHighlight: "identificador de rocas con IA?",
    subtitle:
      "Descubre lo que encontraste de forma rápida y sencilla, sin buscar en guías de campo.",
    imageAlt:
      "Aplicación para identificar rocas con piedras preciosas, una lupa y notas de campo",
    description:
      "Un identificador de rocas con IA analiza una foto y estudia características visibles como el color, la textura, la forma y los patrones de cristales para sugerir una posible coincidencia. Esta aplicación reúne un escáner de piedras con IA, información sobre minerales y piedras preciosas, revisiones de autenticidad y respuestas útiles para facilitar la identificación.",
  },
  featuresSection: {
    titleLead: "Funciones y beneficios de",
    titleHighlight: "Rock Identifier",
    titleTail: "",
    subtitle:
      "Ve más allá de una simple identificación con herramientas prácticas para aprender, comparar y llevar un registro de tus hallazgos.",
  },
  features: [
    {
      title: "Identifica rocas al instante",
      text: "Toma una foto de una roca o sube una imagen clara. En segundos recibirás una posible identificación con información útil.",
      image: homeFeatures[0].image,
    },
    {
      title: "Chatea con la IA",
      text: "Pregunta sobre las características, los cuidados, el significado o el valor aproximado de una piedra y recibe respuestas claras en un solo lugar.",
      image: homeFeatures[1].image,
    },
    {
      title: "Revisa si una piedra es auténtica",
      text: "Busca pistas que puedan distinguir las piedras naturales de las imitaciones metálicas antes de comprar o coleccionar.",
      image: homeFeatures[2].image,
    },
    {
      title: "Piedras según tu signo zodiacal",
      text: "Descubre las piedras relacionadas con tu signo zodiacal y conoce sus significados tradicionales.",
      image: homeFeatures[3].image,
    },
  ],
  stepsSection: {
    titleLead: "Cómo funciona",
    titleHighlight: "Rock Identifier",
    titleTail: "",
    subtitle: "Identifica una roca a partir de una foto en tres sencillos pasos.",
  },
  steps: [
    {
      title: "Toma una foto clara",
      text: "Abre la aplicación y fotografía tu roca con buena iluminación, o sube una imagen nítida desde tu galería.",
    },
    {
      title: "La IA analiza la roca",
      text: "El escáner con IA analiza los colores, las texturas, las formas y los patrones de cristales visibles para encontrar ejemplares parecidos.",
    },
    {
      title: "Consulta el resultado",
      text: "Revisa los detalles de la identificación, haz preguntas, busca indicios de autenticidad y guarda tu hallazgo.",
    },
  ],
  audienceSection: {
    titleLead: "Una aplicación para identificar rocas para cada",
    titleHighlight: "explorador",
    subtitle:
      "Identificación práctica de minerales con IA para personas curiosas, excursionistas, coleccionistas y quienes compran joyería.",
    openAppAria: "Abrir {audience} en App Store",
  },
  audiences: [
    {
      title: "Coleccionistas",
      text: "Cataloga tus minerales, lleva un registro de piezas raras y organiza fácilmente tu colección de piedras.",
      image: "/home-images/Collectors.png",
    },
    {
      title: "Quienes compran joyería",
      text: "Revisa las piedras antes de comprar, detecta imitaciones y elige con mayor confianza.",
      image: "/home-images/Jewelry-Buyers.png",
    },
    {
      title: "Excursionistas y viajeros",
      text: "Escanea rocas interesantes durante tus recorridos y viajes para descubrir al momento qué encontraste.",
      image: "/home-images/Hikers-Travelers.png",
    },
    {
      title: "Personas curiosas",
      text: "Convierte la curiosidad diaria en breves lecciones de geología, datos sobre cristales y respuestas claras.",
      image: "/home-images/Curious-Minds.png",
    },
  ],
  stonesSection: {
    titleLead: "Explora",
    titleTail: "piedras raras y populares",
    subtitle:
      "Explora nuestra amplia base de datos, desde minerales en bruto hasta piedras preciosas.",
  },
  stones: [
    { name: "Rubí", image: "/home-images/Ruby-Stone.jpg" },
    { name: "Piedra preciosa", image: "/home-images/Gemstone.jpg" },
    { name: "Acuario", image: "/home-images/Aquarius.jpg" },
    { name: "Géminis", image: "/home-images/Gemini.jpg" },
    { name: "Libra", image: "/home-images/Libra.jpg" },
    { name: "Virgo", image: "/home-images/Virgo.jpg" },
  ],
  faqSection: {
    title: "Preguntas frecuentes sobre Rock Identifier",
    subtitle:
      "Respuestas sobre cómo identificar rocas, minerales, cristales y piedras preciosas con fotos.",
  },
  faqs: [
    {
      question: "¿Qué es la identificación de rocas con IA?",
      answer:
        "La identificación de rocas con IA compara características visibles de una foto, como el color, la textura, la forma y los patrones de cristales, para sugerir una posible roca, mineral, cristal o piedra preciosa.",
    },
    {
      question: "¿La aplicación puede identificar una roca a partir de una foto?",
      answer:
        "Sí. Toma una foto clara con buena iluminación o sube una desde tu galería. Para obtener mejores resultados, coloca la roca al centro, evita las sombras marcadas y fotografía los detalles importantes desde otro ángulo.",
    },
    {
      question: "¿Qué tan precisa es la identificación con IA?",
      answer:
        "El resultado depende de la calidad de la imagen y de qué tan fácil sea distinguir la roca por su apariencia. La aplicación ofrece una identificación probable, no un análisis de laboratorio. Las fotos claras desde varios ángulos pueden ayudar.",
    },
    {
      question: "¿La aplicación también reconoce minerales, cristales y piedras preciosas?",
      answer:
        "Sí. La función de identificación de minerales y piedras preciosas está diseñada para reconocer muchas rocas, minerales, cristales y piedras preciosas comunes, y proporcionar información útil sobre una posible coincidencia.",
    },
    {
      question: "¿Puedo guardar las piedras que escaneé?",
      answer:
        "Sí. Guarda cada escaneo en tu colección personal, consúltalo después y organiza tus hallazgos cuando quieras.",
    },
  ],
  contact: {
    title: "Contáctanos",
    intro:
      "Usamos tu información para comunicarnos contigo y platicar sobre tu proyecto.",
    fullName: "Nombre completo",
    fullNamePlaceholder: "Tu nombre completo",
    email: "Correo electrónico",
    emailPlaceholder: "tu@ejemplo.com",
    phone: "Teléfono",
    phonePlaceholder: "Tu número de teléfono",
    message: "Mensaje",
    messagePlaceholder: "¿Cómo podemos ayudarte?",
    securityCheck: "Verificación de seguridad",
    securityInstruction: "Escribe las 6 letras y números que aparecen.",
    newCode: "Obtener un nuevo código de seguridad",
    captchaAlt: "Código visual de seguridad",
    securityCode: "Código de seguridad",
    codePlaceholder: "Escribe el código",
    verifyCode: "Verificar código",
    verified: "Verificado",
    loadingCode: "Cargando código...",
    unavailableCode: "Código no disponible",
    captchaLoadError:
      "No se pudo cargar la verificación de seguridad. Inténtalo de nuevo.",
    captchaIncorrect:
      "El código no coincide. Revísalo e inténtalo de nuevo.",
    captchaExpired:
      "El código de seguridad venció. Se cargó uno nuevo.",
    captchaVerifyError:
      "No se pudo verificar el código de seguridad. Inténtalo de nuevo.",
    captchaSuccess:
      "Código verificado. Ya puedes enviar tu mensaje.",
    sendMessage: "Enviar mensaje",
    sending: "Enviando...",
    submitError: "No se pudo enviar tu mensaje. Inténtalo de nuevo.",
    successEyebrow: "Mensaje recibido",
    successTitle: "¡Gracias por escribirnos!",
    successMessage:
      "Tu mensaje se envió correctamente. Nuestro equipo te responderá lo antes posible.",
    successStatus: "Gracias por escribirnos. Tu mensaje fue enviado.",
  },
};

const viVN = {
  path: "/vn",
  language: "vi-VN",
  openGraphLocale: "vi_VN",
  schemaAlternateName: "Ứng dụng nhận diện đá bằng AI",
  metadata: {
    title: "Nhận diện đá và khoáng vật bằng AI | Rock Identifier",
    description:
      "Nhận diện đá, khoáng vật, tinh thể và đá quý qua ảnh. Khám phá thông tin hữu ích về mỗi mẫu vật với Rock Identifier.",
  },
  hero: {
    titleLead: "Nhận diện đá bằng AI:",
    titleRest: "Khám phá viên đá bạn tìm thấy",
    intro:
      "Rock Identifier giúp bạn nhận diện đá, khoáng vật, tinh thể và đá quý qua ảnh, đồng thời tìm hiểu thêm về mỗi mẫu vật.",
    featuresCta: "Khám phá tính năng AI",
    appCta: "Dùng thử Rock Identifier",
    appCtaAria: "Tải Rock Identifier trên App Store",
    imageAlt: "Ứng dụng Rock Identifier đang phân tích một viên đá từ ảnh",
  },
  simple: {
    titleLead: "Ứng dụng",
    titleHighlight: "nhận diện đá bằng AI là gì?",
    subtitle:
      "Tìm hiểu nhanh và dễ dàng về mẫu vật bạn tìm thấy mà không cần tra cứu sách hướng dẫn.",
    imageAlt:
      "Ứng dụng nhận diện đá với đá quý, kính lúp và ghi chú thực địa",
    description:
      "Ứng dụng nhận diện đá bằng AI phân tích ảnh và các đặc điểm có thể quan sát như màu sắc, kết cấu, hình dạng và hoa văn tinh thể để đề xuất kết quả phù hợp. Ứng dụng kết hợp công cụ quét đá bằng AI, thông tin về khoáng vật và đá quý, kiểm tra tính xác thực cùng các câu trả lời hữu ích.",
  },
  featuresSection: {
    titleLead: "Tính năng và lợi ích của",
    titleHighlight: "Rock Identifier",
    titleTail: "",
    subtitle:
      "Không chỉ nhận diện, bạn còn có thể tìm hiểu, so sánh và lưu lại những viên đá mình khám phá.",
  },
  features: [
    {
      title: "Nhận diện đá tức thì",
      text: "Chụp ảnh viên đá hoặc tải lên ảnh rõ nét. Nhận kết quả nhận diện có khả năng phù hợp cùng thông tin hữu ích chỉ trong vài giây.",
      image: homeFeatures[0].image,
    },
    {
      title: "Trò chuyện với AI",
      text: "Hỏi về đặc điểm, cách bảo quản, ý nghĩa hoặc giá trị tham khảo của viên đá và nhận câu trả lời rõ ràng tại một nơi.",
      image: homeFeatures[1].image,
    },
    {
      title: "Kiểm tra tính xác thực của đá",
      text: "Tìm hiểu các dấu hiệu giúp phân biệt đá tự nhiên với hàng giả bằng kim loại trước khi mua hoặc sưu tầm.",
      image: homeFeatures[2].image,
    },
    {
      title: "Đá quý theo cung hoàng đạo",
      text: "Khám phá các loại đá quý gắn với cung hoàng đạo của bạn và tìm hiểu ý nghĩa truyền thống của chúng.",
      image: homeFeatures[3].image,
    },
  ],
  stepsSection: {
    titleLead: "Cách",
    titleHighlight: "Rock Identifier",
    titleTail: "hoạt động",
    subtitle: "Nhận diện đá qua ảnh chỉ với ba bước đơn giản.",
  },
  steps: [
    {
      title: "Chụp ảnh rõ nét",
      text: "Mở ứng dụng và chụp viên đá ở nơi đủ sáng hoặc tải ảnh rõ nét từ thư viện.",
    },
    {
      title: "AI phân tích viên đá",
      text: "Công cụ quét AI phân tích màu sắc, kết cấu, hình dạng và hoa văn tinh thể để tìm các mẫu vật tương tự.",
    },
    {
      title: "Xem kết quả",
      text: "Xem chi tiết nhận diện, đặt câu hỏi, kiểm tra dấu hiệu xác thực và lưu lại mẫu vật bạn tìm thấy.",
    },
  ],
  audienceSection: {
    titleLead: "Ứng dụng nhận diện đá dành cho mọi",
    titleHighlight: "người khám phá",
    subtitle:
      "Nhận diện khoáng vật bằng AI dành cho người tò mò, người đi bộ đường dài, nhà sưu tầm và người mua trang sức.",
    openAppAria: "Mở mục {audience} trên App Store",
  },
  audiences: [
    {
      title: "Nhà sưu tầm",
      text: "Lập danh mục khoáng vật, theo dõi mẫu vật quý hiếm và dễ dàng sắp xếp bộ sưu tập đá của bạn.",
      image: "/home-images/Collectors.png",
    },
    {
      title: "Người mua trang sức",
      text: "Kiểm tra đá trước khi mua, nhận biết hàng giả và lựa chọn tự tin hơn.",
      image: "/home-images/Jewelry-Buyers.png",
    },
    {
      title: "Người đi bộ đường dài và du lịch",
      text: "Quét những viên đá thú vị trên đường đi để tìm hiểu ngay bạn đã khám phá được gì.",
      image: "/home-images/Hikers-Travelers.png",
    },
    {
      title: "Người ham tìm hiểu",
      text: "Biến sự tò mò hằng ngày thành những bài học địa chất ngắn, kiến thức về tinh thể và câu trả lời dễ hiểu.",
      image: "/home-images/Curious-Minds.png",
    },
  ],
  stonesSection: {
    titleLead: "Khám phá",
    titleTail: "các loại đá quý hiếm và phổ biến",
    subtitle:
      "Khám phá cơ sở dữ liệu phong phú, từ khoáng vật thô đến đá quý.",
  },
  stones: [
    { name: "Đá ruby", image: "/home-images/Ruby-Stone.jpg" },
    { name: "Đá quý", image: "/home-images/Gemstone.jpg" },
    { name: "Bảo Bình", image: "/home-images/Aquarius.jpg" },
    { name: "Song Tử", image: "/home-images/Gemini.jpg" },
    { name: "Thiên Bình", image: "/home-images/Libra.jpg" },
    { name: "Xử Nữ", image: "/home-images/Virgo.jpg" },
  ],
  faqSection: {
    title: "Câu hỏi thường gặp về Rock Identifier",
    subtitle:
      "Giải đáp về cách nhận diện đá, khoáng vật, tinh thể và đá quý qua ảnh.",
  },
  faqs: [
    {
      question: "Nhận diện đá bằng AI là gì?",
      answer:
        "Tính năng nhận diện đá bằng AI so sánh các đặc điểm nhìn thấy trong ảnh như màu sắc, kết cấu, hình dạng và hoa văn tinh thể để đề xuất loại đá, khoáng vật, tinh thể hoặc đá quý có khả năng phù hợp.",
    },
    {
      question: "Ứng dụng có thể nhận diện đá qua ảnh không?",
      answer:
        "Có. Hãy chụp ảnh rõ nét ở nơi đủ sáng hoặc tải ảnh từ thư viện. Để có kết quả tốt hơn, hãy đặt viên đá ở giữa ảnh, tránh bóng đổ mạnh và chụp các chi tiết quan trọng từ một góc khác.",
    },
    {
      question: "Nhận diện đá bằng AI chính xác đến mức nào?",
      answer:
        "Kết quả phụ thuộc vào chất lượng ảnh và mức độ dễ phân biệt của viên đá qua hình dáng. Ứng dụng đưa ra nhận diện có khả năng phù hợp, không thay thế xét nghiệm trong phòng thí nghiệm. Ảnh rõ nét từ nhiều góc độ có thể hữu ích.",
    },
    {
      question: "Ứng dụng có nhận diện khoáng vật, tinh thể và đá quý không?",
      answer:
        "Có. Tính năng nhận diện khoáng vật và đá quý được thiết kế để nhận biết nhiều loại đá, khoáng vật, tinh thể và đá quý phổ biến, đồng thời cung cấp thông tin hữu ích về kết quả có khả năng phù hợp.",
    },
    {
      question: "Tôi có thể lưu những viên đá đã quét không?",
      answer:
        "Có. Lưu mỗi kết quả quét vào bộ sưu tập cá nhân, xem lại sau và sắp xếp các mẫu vật bất cứ lúc nào.",
    },
  ],
  contact: {
    title: "Liên hệ với chúng tôi",
    intro:
      "Chúng tôi sử dụng thông tin của bạn để liên hệ và trao đổi về dự án.",
    fullName: "Họ và tên",
    fullNamePlaceholder: "Họ và tên của bạn",
    email: "Email",
    emailPlaceholder: "you@example.com",
    phone: "Số điện thoại",
    phonePlaceholder: "Số điện thoại của bạn",
    message: "Tin nhắn",
    messagePlaceholder: "Chúng tôi có thể giúp gì cho bạn?",
    securityCheck: "Xác minh bảo mật",
    securityInstruction: "Nhập 6 chữ cái và chữ số được hiển thị.",
    newCode: "Lấy mã bảo mật mới",
    captchaAlt: "Mã bảo mật trực quan",
    securityCode: "Mã bảo mật",
    codePlaceholder: "Nhập mã",
    verifyCode: "Xác minh mã",
    verified: "Đã xác minh",
    loadingCode: "Đang tải mã...",
    unavailableCode: "Mã hiện không khả dụng",
    captchaLoadError: "Không thể tải phần xác minh bảo mật. Vui lòng thử lại.",
    captchaIncorrect: "Mã không khớp. Hãy kiểm tra và thử lại.",
    captchaExpired: "Mã bảo mật đã hết hạn. Mã mới đã được tải.",
    captchaVerifyError: "Không thể xác minh mã bảo mật. Vui lòng thử lại.",
    captchaSuccess: "Mã đã được xác minh. Bạn có thể gửi tin nhắn.",
    sendMessage: "Gửi tin nhắn",
    sending: "Đang gửi...",
    submitError: "Không thể gửi tin nhắn. Vui lòng thử lại.",
    successEyebrow: "Đã nhận tin nhắn",
    successTitle: "Cảm ơn bạn đã liên hệ!",
    successMessage:
      "Tin nhắn của bạn đã được gửi thành công. Nhóm của chúng tôi sẽ phản hồi sớm nhất có thể.",
    successStatus: "Cảm ơn bạn đã liên hệ. Tin nhắn đã được gửi.",
  },
};

const itIT = {
  path: "/it",
  language: "it-IT",
  openGraphLocale: "it_IT",
  schemaAlternateName: "Identificatore di rocce con IA",
  metadata: {
    title: "Identifica rocce e minerali con l’IA | Rock Identifier",
    description:
      "Identifica rocce, minerali, cristalli e pietre preziose da una foto. Scopri informazioni utili su ogni ritrovamento con Rock Identifier.",
  },
  hero: {
    titleLead: "Identificatore di rocce con IA:",
    titleRest: "Scopri cos’è davvero la tua pietra",
    intro:
      "Rock Identifier ti aiuta a identificare rocce, minerali, cristalli e pietre preziose da una foto e a scoprire di più su ogni ritrovamento.",
    featuresCta: "Scopri le funzioni IA",
    appCta: "Prova Rock Identifier",
    appCtaAria: "Scarica Rock Identifier sull’App Store",
    imageAlt: "L’app Rock Identifier analizza una roccia a partire da una foto",
  },
  simple: {
    titleLead: "Cos’è un",
    titleHighlight: "identificatore di rocce con IA?",
    subtitle:
      "Scopri in modo semplice e veloce cosa hai trovato, senza consultare guide sul campo.",
    imageAlt:
      "App per identificare rocce con pietre preziose, una lente d’ingrandimento e appunti sul campo",
    description:
      "Un identificatore di rocce con IA analizza una foto e ne esamina caratteristiche visibili come colore, consistenza, forma e motivi dei cristalli per suggerire una possibile corrispondenza. Questa app riunisce uno scanner di pietre con IA, informazioni su minerali e pietre preziose, controlli di autenticità e risposte utili per facilitare l’identificazione.",
  },
  featuresSection: {
    titleLead: "Funzioni e vantaggi di",
    titleHighlight: "Rock Identifier",
    titleTail: "",
    subtitle:
      "Vai oltre una semplice identificazione con strumenti pratici per imparare, confrontare e tenere traccia delle tue scoperte.",
  },
  features: [
    {
      title: "Identifica le rocce all’istante",
      text: "Fotografa una roccia o carica un’immagine nitida. In pochi secondi riceverai una possibile identificazione con informazioni utili.",
      image: homeFeatures[0].image,
    },
    {
      title: "Chat IA utile",
      text: "Fai domande sulle caratteristiche, la cura, il significato o il possibile valore di una pietra e ricevi risposte chiare in un unico posto.",
      image: homeFeatures[1].image,
    },
    {
      title: "Verifica l’autenticità delle pietre",
      text: "Scopri gli indizi che possono distinguere le pietre naturali dalle imitazioni metalliche prima di acquistarle o collezionarle.",
      image: homeFeatures[2].image,
    },
    {
      title: "Pietre preziose per il tuo segno zodiacale",
      text: "Scopri le pietre associate al tuo segno zodiacale e i loro significati tradizionali.",
      image: homeFeatures[3].image,
    },
  ],
  stepsSection: {
    titleLead: "Come funziona",
    titleHighlight: "Rock Identifier",
    titleTail: "",
    subtitle: "Identifica una roccia da una foto in tre semplici passaggi.",
  },
  steps: [
    {
      title: "Scatta una foto nitida",
      text: "Apri l’app e fotografa la roccia in un luogo ben illuminato oppure carica un’immagine nitida dalla galleria.",
    },
    {
      title: "L’IA analizza la roccia",
      text: "Lo scanner con IA esamina colori, consistenza, forme e motivi dei cristalli visibili per trovare campioni simili.",
    },
    {
      title: "Scopri il risultato",
      text: "Consulta i dettagli dell’identificazione, fai domande, verifica gli indizi di autenticità e salva la tua scoperta.",
    },
  ],
  audienceSection: {
    titleLead: "Un’app per identificare le rocce per ogni",
    titleHighlight: "esploratore",
    subtitle:
      "Identificazione pratica dei minerali con IA per curiosi, escursionisti, collezionisti e acquirenti di gioielli.",
    openAppAria: "Apri {audience} sull’App Store",
  },
  audiences: [
    {
      title: "Collezionisti",
      text: "Cataloga i tuoi minerali, tieni d’occhio i pezzi rari e organizza facilmente la tua collezione di pietre.",
      image: "/home-images/Collectors.png",
    },
    {
      title: "Acquirenti di gioielli",
      text: "Controlla le pietre prima di acquistare, individua le imitazioni e scegli con maggiore sicurezza.",
      image: "/home-images/Jewelry-Buyers.png",
    },
    {
      title: "Escursionisti e viaggiatori",
      text: "Scansiona le rocce interessanti durante le escursioni e i viaggi per scoprire subito cosa hai trovato.",
      image: "/home-images/Hikers-Travelers.png",
    },
    {
      title: "Curiosi",
      text: "Trasforma la curiosità quotidiana in brevi lezioni di geologia, curiosità sui cristalli e risposte chiare.",
      image: "/home-images/Curious-Minds.png",
    },
  ],
  stonesSection: {
    titleLead: "Esplora",
    titleTail: "pietre rare e popolari",
    subtitle:
      "Esplora il nostro ampio database, dai minerali grezzi alle pietre preziose.",
  },
  stones: [
    { name: "Rubino", image: "/home-images/Ruby-Stone.jpg" },
    { name: "Pietra preziosa", image: "/home-images/Gemstone.jpg" },
    { name: "Acquario", image: "/home-images/Aquarius.jpg" },
    { name: "Gemelli", image: "/home-images/Gemini.jpg" },
    { name: "Bilancia", image: "/home-images/Libra.jpg" },
    { name: "Vergine", image: "/home-images/Virgo.jpg" },
  ],
  faqSection: {
    title: "Domande frequenti su Rock Identifier",
    subtitle:
      "Risposte sull’identificazione di rocce, minerali, cristalli e pietre preziose dalle foto.",
  },
  faqs: [
    {
      question: "Cos’è l’identificazione delle rocce con IA?",
      answer:
        "L’identificazione delle rocce con IA confronta le caratteristiche visibili in una foto, come colore, consistenza, forma e motivi dei cristalli, per suggerire una possibile roccia, un minerale, un cristallo o una pietra preziosa.",
    },
    {
      question: "L’app può identificare una roccia da una foto?",
      answer:
        "Sì. Scatta una foto nitida in un luogo ben illuminato o caricane una dalla galleria. Per risultati migliori, metti la roccia al centro, evita ombre marcate e fotografa i dettagli importanti da un’altra angolazione.",
    },
    {
      question: "Quanto è precisa l’identificazione con IA?",
      answer:
        "Il risultato dipende dalla qualità dell’immagine e da quanto sia facile distinguere la roccia dal suo aspetto. L’app fornisce un’identificazione probabile, non un’analisi di laboratorio. Foto nitide da più angolazioni possono essere utili.",
    },
    {
      question: "L’app riconosce anche minerali, cristalli e pietre preziose?",
      answer:
        "Sì. La funzione di identificazione di minerali e pietre preziose è progettata per riconoscere molti tipi comuni di rocce, minerali, cristalli e pietre preziose e fornire informazioni utili sulle possibili corrispondenze.",
    },
    {
      question: "Posso salvare le pietre che ho scansionato?",
      answer:
        "Sì. Salva ogni scansione nella tua collezione personale, consultala in seguito e organizza le tue scoperte quando vuoi.",
    },
  ],
  contact: {
    title: "Contattaci",
    intro:
      "Utilizziamo le tue informazioni per contattarti e parlare del tuo progetto.",
    fullName: "Nome completo",
    fullNamePlaceholder: "Il tuo nome completo",
    email: "E-mail",
    emailPlaceholder: "tu@esempio.it",
    phone: "Numero di telefono",
    phonePlaceholder: "Il tuo numero di telefono",
    message: "Messaggio",
    messagePlaceholder: "Come possiamo aiutarti?",
    securityCheck: "Verifica di sicurezza",
    securityInstruction: "Inserisci le 6 lettere e cifre visualizzate.",
    newCode: "Richiedi un nuovo codice di sicurezza",
    captchaAlt: "Codice di sicurezza visivo",
    securityCode: "Codice di sicurezza",
    codePlaceholder: "Inserisci il codice",
    verifyCode: "Verifica il codice",
    verified: "Verificato",
    loadingCode: "Caricamento del codice...",
    unavailableCode: "Codice non disponibile",
    captchaLoadError:
      "Impossibile caricare la verifica di sicurezza. Riprova.",
    captchaIncorrect: "Il codice non corrisponde. Controllalo e riprova.",
    captchaExpired:
      "Il codice di sicurezza è scaduto. È stato caricato un nuovo codice.",
    captchaVerifyError:
      "Impossibile verificare il codice di sicurezza. Riprova.",
    captchaSuccess:
      "Codice verificato. Ora puoi inviare il tuo messaggio.",
    sendMessage: "Invia messaggio",
    sending: "Invio in corso...",
    submitError: "Impossibile inviare il messaggio. Riprova.",
    successEyebrow: "Messaggio ricevuto",
    successTitle: "Grazie per averci contattato!",
    successMessage:
      "Il tuo messaggio è stato inviato correttamente. Il nostro team ti risponderà il prima possibile.",
    successStatus: "Grazie per averci contattato. Il messaggio è stato inviato.",
  },
};

const arSA = {
  path: "/sa",
  language: "ar-SA",
  openGraphLocale: "ar_SA",
  direction: "rtl",
  schemaAlternateName: "محدد الصخور بالذكاء الاصطناعي",
  metadata: {
    title: "تعرّف على الصخور والمعادن بالذكاء الاصطناعي | Rock Identifier",
    description:
      "تعرّف على الصخور والمعادن والبلورات والأحجار الكريمة من الصور. اكتشف معلومات مفيدة عن كل عينة مع Rock Identifier.",
  },
  hero: {
    titleLead: "التعرّف على الصخور بالذكاء الاصطناعي:",
    titleRest: "اكتشف حقيقة الحجر الذي وجدته",
    intro:
      "يساعدك Rock Identifier على التعرّف على الصخور والمعادن والبلورات والأحجار الكريمة من الصور واكتشاف المزيد عن كل عينة.",
    featuresCta: "اكتشف ميزات الذكاء الاصطناعي",
    appCta: "جرّب Rock Identifier",
    appCtaAria: "نزّل Rock Identifier من App Store",
    imageAlt: "تطبيق Rock Identifier يحلل صخرة من خلال صورة",
  },
  simple: {
    titleLead: "ما هو",
    titleHighlight: "تطبيق التعرّف على الصخور بالذكاء الاصطناعي؟",
    subtitle:
      "تعرّف بسرعة وسهولة على ما وجدته دون البحث في الأدلة الميدانية.",
    imageAlt: "تطبيق للتعرّف على الصخور يعرض أحجارًا كريمة وعدسة مكبرة وملاحظات ميدانية",
    description:
      "يحلل تطبيق التعرّف على الصخور بالذكاء الاصطناعي الصورة ويدرس السمات الظاهرة مثل اللون والملمس والشكل وأنماط البلورات لاقتراح نتيجة محتملة. يجمع التطبيق بين ماسح الصخور بالذكاء الاصطناعي ومعلومات المعادن والأحجار الكريمة والتحقق من الأصالة والإجابات المفيدة لتسهيل التعرّف على العينات.",
  },
  featuresSection: {
    titleLead: "ميزات وفوائد",
    titleHighlight: "Rock Identifier",
    titleTail: "",
    subtitle:
      "اكتشف أكثر من مجرد نتيجة؛ تعلّم وقارن وتابع أحجارك باستخدام أدوات عملية.",
  },
  features: [
    {
      title: "تعرّف على الصخور فورًا",
      text: "صوّر الصخرة أو ارفع صورة واضحة لتحصل خلال ثوانٍ على نتيجة محتملة ومعلومات مفيدة.",
      image: homeFeatures[0].image,
    },
    {
      title: "محادثة مفيدة بالذكاء الاصطناعي",
      text: "اسأل عن خصائص الحجر أو العناية به أو معناه أو قيمته التقديرية واحصل على إجابات واضحة في مكان واحد.",
      image: homeFeatures[1].image,
    },
    {
      title: "تحقق من أصالة الحجر",
      text: "تعرّف على مؤشرات قد تساعدك في التمييز بين الأحجار الطبيعية والقطع المعدنية المقلدة قبل الشراء أو الجمع.",
      image: homeFeatures[2].image,
    },
    {
      title: "أحجار كريمة تناسب برجك",
      text: "اكتشف الأحجار الكريمة المرتبطة ببرجك وتعرّف على دلالاتها التقليدية.",
      image: homeFeatures[3].image,
    },
  ],
  stepsSection: {
    titleLead: "كيف يعمل",
    titleHighlight: "Rock Identifier",
    titleTail: "",
    subtitle: "تعرّف على صخرة من صورة عبر ثلاث خطوات بسيطة.",
  },
  steps: [
    {
      title: "التقط صورة واضحة",
      text: "افتح التطبيق وصوّر الصخرة في إضاءة جيدة أو ارفع صورة واضحة من معرض الصور.",
    },
    {
      title: "يحلل الذكاء الاصطناعي الصخرة",
      text: "يفحص الماسح الألوان والملمس والأشكال وأنماط البلورات الظاهرة للعثور على عينات مشابهة.",
    },
    {
      title: "اكتشف النتيجة",
      text: "اطّلع على تفاصيل التعرّف، واطرح أسئلة إضافية، وتحقق من مؤشرات الأصالة، واحفظ العينة.",
    },
  ],
  audienceSection: {
    titleLead: "تطبيق للتعرّف على الصخور لكل",
    titleHighlight: "مستكشف",
    subtitle:
      "تعرّف عملي على المعادن بالذكاء الاصطناعي للفضوليين والمتنزهين وهواة الجمع ومشتري المجوهرات.",
    openAppAria: "افتح قسم {audience} في App Store",
  },
  audiences: [
    {
      title: "هواة الجمع",
      text: "صنّف عيناتك المعدنية، وتابع القطع النادرة، ونظّم مجموعتك الشخصية من الأحجار بسهولة.",
      image: "/home-images/Collectors.png",
    },
    {
      title: "مشترو المجوهرات",
      text: "افحص الأحجار قبل الشراء، وانتبه إلى التقليد، واختر بثقة أكبر.",
      image: "/home-images/Jewelry-Buyers.png",
    },
    {
      title: "المتنزهون والمسافرون",
      text: "افحص الصخور اللافتة في أثناء التنزه والسفر لتعرف فورًا ما عثرت عليه.",
      image: "/home-images/Hikers-Travelers.png",
    },
    {
      title: "محبو الاستكشاف",
      text: "حوّل فضولك اليومي إلى دروس جيولوجيا سريعة ومعلومات عن البلورات وإجابات واضحة.",
      image: "/home-images/Curious-Minds.png",
    },
  ],
  stonesSection: {
    titleLead: "استكشف",
    titleTail: "الأحجار النادرة والشائعة",
    subtitle:
      "تصفّح قاعدة بياناتنا الواسعة، من المعادن الخام إلى الأحجار الكريمة.",
  },
  stones: [
    { name: "الياقوت الأحمر", image: "/home-images/Ruby-Stone.jpg" },
    { name: "حجر كريم", image: "/home-images/Gemstone.jpg" },
    { name: "برج الدلو", image: "/home-images/Aquarius.jpg" },
    { name: "برج الجوزاء", image: "/home-images/Gemini.jpg" },
    { name: "برج الميزان", image: "/home-images/Libra.jpg" },
    { name: "برج العذراء", image: "/home-images/Virgo.jpg" },
  ],
  faqSection: {
    title: "الأسئلة الشائعة حول Rock Identifier",
    subtitle:
      "إجابات حول التعرّف على الصخور والمعادن والبلورات والأحجار الكريمة من الصور.",
  },
  faqs: [
    {
      question: "ما المقصود بالتعرّف على الصخور بالذكاء الاصطناعي؟",
      answer:
        "تقارن ميزة التعرّف على الصخور بالذكاء الاصطناعي السمات الظاهرة في الصورة، مثل اللون والملمس والشكل وأنماط البلورات، لتقترح صخرة أو معدنًا أو بلورة أو حجرًا كريمًا محتملًا.",
    },
    {
      question: "هل يستطيع التطبيق التعرّف على صخرة من صورة؟",
      answer:
        "نعم. التقط صورة واضحة في إضاءة جيدة أو ارفع صورة من معرضك. للحصول على نتائج أفضل، ضع الصخرة في منتصف الصورة، وتجنب الظلال القوية، وصوّر التفاصيل المهمة من زاوية أخرى.",
    },
    {
      question: "ما مدى دقة التعرّف على الصخور بالذكاء الاصطناعي؟",
      answer:
        "تعتمد النتيجة على جودة الصورة ومدى سهولة تمييز الصخرة من مظهرها. يقدم التطبيق نتيجة محتملة وليس تحليلًا مخبريًا. وقد تساعد الصور الواضحة من زوايا متعددة.",
    },
    {
      question: "هل يتعرّف التطبيق أيضًا على المعادن والبلورات والأحجار الكريمة؟",
      answer:
        "نعم. صُممت ميزة التعرّف على المعادن والأحجار الكريمة لاكتشاف أنواع شائعة كثيرة وتقديم معلومات مفيدة عن النتائج المحتملة.",
    },
    {
      question: "هل يمكنني حفظ الأحجار التي فحصتها؟",
      answer:
        "نعم. احفظ كل نتيجة فحص في مجموعتك الشخصية، وارجع إليها لاحقًا، ونظّم عيناتك في أي وقت.",
    },
  ],
  contact: {
    title: "تواصل معنا",
    intro: "نستخدم معلوماتك للتواصل معك ومناقشة مشروعك.",
    fullName: "الاسم الكامل",
    fullNamePlaceholder: "اسمك الكامل",
    email: "البريد الإلكتروني",
    emailPlaceholder: "you@example.com",
    phone: "رقم الهاتف",
    phonePlaceholder: "رقم هاتفك",
    message: "الرسالة",
    messagePlaceholder: "كيف يمكننا مساعدتك؟",
    securityCheck: "التحقق الأمني",
    securityInstruction: "أدخل الأحرف والأرقام الستة الظاهرة.",
    newCode: "الحصول على رمز أمان جديد",
    captchaAlt: "رمز أمان مرئي",
    securityCode: "رمز الأمان",
    codePlaceholder: "أدخل الرمز",
    verifyCode: "تحقق من الرمز",
    verified: "تم التحقق",
    loadingCode: "جارٍ تحميل الرمز...",
    unavailableCode: "الرمز غير متاح",
    captchaLoadError: "تعذر تحميل التحقق الأمني. يُرجى المحاولة مرة أخرى.",
    captchaIncorrect: "الرمز غير مطابق. تحقّق منه ثم حاول مرة أخرى.",
    captchaExpired: "انتهت صلاحية رمز الأمان. تم تحميل رمز جديد.",
    captchaVerifyError: "تعذر التحقق من رمز الأمان. يُرجى المحاولة مرة أخرى.",
    captchaSuccess: "تم التحقق من الرمز. يمكنك الآن إرسال رسالتك.",
    sendMessage: "إرسال الرسالة",
    sending: "جارٍ الإرسال...",
    submitError: "تعذر إرسال رسالتك. يُرجى المحاولة مرة أخرى.",
    successEyebrow: "تم استلام الرسالة",
    successTitle: "شكرًا لتواصلك معنا!",
    successMessage:
      "تم إرسال رسالتك بنجاح. سيرد عليك فريقنا في أقرب وقت ممكن.",
    successStatus: "شكرًا لتواصلك معنا. تم إرسال رسالتك.",
  },
};

export const homeLocales = {
  us: enUS,
  uk: enGB,
  de: deDE,
  fr: frFR,
  ru: ruRU,
  cn: zhCN,
  br: ptBR,
  jp: jaJP,
  mx: esMX,
  vn: viVN,
  it: itIT,
  sa: arSA,
};

export const localeAlternates = [
  { path: enUS.path, language: enUS.language },
  { path: enGB.path, language: enGB.language },
  { path: deDE.path, language: deDE.language },
  { path: frFR.path, language: frFR.language },
  { path: ruRU.path, language: ruRU.language },
  { path: zhCN.path, language: zhCN.language },
  { path: ptBR.path, language: ptBR.language },
  { path: jaJP.path, language: jaJP.language },
  { path: esMX.path, language: esMX.language },
  { path: viVN.path, language: viVN.language },
  { path: itIT.path, language: itIT.language },
  { path: arSA.path, language: arSA.language },
];

export function getHomeLocale(locale) {
  return homeLocales[locale] ?? null;
}

