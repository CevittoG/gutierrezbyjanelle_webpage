import type { Bilingual } from "../lib/i18n";

const b = (en: string, es: string): Bilingual => ({ en, es });

/** `liveOnly`: the page exists only on the live site, so the hidden /v1–/v3 archives leave it out of their nav. */
export type NavItem = { title: string; href: string; i18nKey?: string; liveOnly?: boolean };

export type Hero = {
  headline: Bilingual;
  subheadline: Bilingual;
  cta?: { label: Bilingual; href: string };
};

export type FounderSection = { heading?: Bilingual; paragraphs: Bilingual[] };
export type About = { sections: FounderSection[] };

/**
 * Founder headshot, shared by the home story scroll and the About page.
 * `photo` is optional on purpose: while it is unset, `FounderPortrait`
 * renders nothing at all rather than a placeholder frame.
 */
export type Founder = { name: string; photo?: string; alt: Bilingual };

/** Where the studio works from. Feeds the footer, /faq, JSON-LD and llms.txt. */
export type StudioLocation = { city: string; region: string; regionCode: string; country: "US" };

export type InvestmentTier = {
  id: string;
  name: Bilingual;
  description: Bilingual;
  features: Bilingual[];
  /**
   * Optional showcase photo of the finished suite. Absent ⇒ the card renders
   * with no image area (never an empty "coming soon" block). Each tier below
   * carries its intended entry commented out — drop the file in
   * `public/suites/` and uncomment the line to turn it on.
   */
  image?: { src: string; alt: Bilingual };
  /** Savings badge: ✦ / ✦✦ / ✦✦✦. Relative, never a percentage. */
  savingsLabel?: string;
};

export type Review = {
  id: string;
  text: Bilingual;
  author: string;
  role: Bilingual;
  /** Native language of the original quote (for the `lang` attribute on blockquote). */
  originalLang?: "en" | "es";
};

export type GalleryTag =
  | "ceremony-programs"
  | "welcome-signs"
  | "drink-toppers"
  | "bar-signs"
  | "note-cards"
  | "shower-games"
  | "invitations"
  | "menus"
  | "place-cards";

export type GalleryTagDef = {
  id: GalleryTag;
  title: Bilingual;
  description: Bilingual;
};

export type GalleryOrientation = "portrait" | "landscape" | "square";

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  /** Curatorial one-line caption (bilingual). */
  caption?: Bilingual;
  /** Item-type tags; one image can carry multiple. */
  tags?: GalleryTag[];
  /** Native aspect of the photo. Drives tile shape. Defaults to "square". */
  orientation?: GalleryOrientation;
};

export type Weddings = { paragraphs: Bilingual[] };
export type EventsInfo = { paragraphs: Bilingual[] };

export type EtsyStore = {
  url: string;
  name: string;
  tagline: Bilingual;
};

export type ZolaProfile = { vendorUrl: string };

export type InstagramPost = {
  id: string;
  url: string;
  caption: string;
  src?: string;
};

export type InstagramConfig = {
  handle: string;
  profileUrl: string;
  posts: InstagramPost[];
};

/** One subscription tier of the Mail Club (prices mirror MailClubly). */
export type MailClubTier = {
  id: string;
  name: string;
  /** Regular monthly price, e.g. "$30". The founders discount is described, not priced. */
  price: string;
  summary: Bilingual;
  includes: Bilingual[];
  featured?: boolean;
};

/**
 * The monthly stationery subscription, sold and billed on MailClubly.
 * `schedule` changes every month: update `shipDate` / `joinBy` from the club page.
 */
export type MailClub = {
  name: string;
  badge: { src: string; width: number; height: number; alt: Bilingual };
  launch: Bilingual;
  headline: Bilingual;
  tagline: Bilingual;
  tiers: MailClubTier[];
  extras: Bilingual;
  founders: Bilingual;
  steps: { title: Bilingual; body: Bilingual }[];
  schedule: { shipDate: Bilingual; joinBy: Bilingual };
  policy: Bilingual[];
  gift: Bilingual;
  links: { join: string; joinEs: string; gift: string; manage: string; cancellation: string };
};

export const siteConfig = {
  // Single source of truth for the brand name in prose. Accented, spaced.
  // URLs, the Instagram handle, the contact email and the Etsy shop name below
  // are the real-world identifiers and stay unaccented.
  name: "Gutiérrez by Janelle",
  description:
    "Custom wedding and event stationery, signs and digital invitations, designed from scratch in English, Spanish or both. Based in Austin, TX and Long Island, NY, shipping across the US.",
  url: "https://www.gutierrezbyjanelle.com",
  locations: [
    { city: "Austin", region: "Texas", regionCode: "TX", country: "US" },
    { city: "Long Island", region: "New York", regionCode: "NY", country: "US" },
  ] satisfies StudioLocation[],
  /** Printed pieces ship anywhere in this country; digital files go anywhere. */
  serviceArea: "United States",
  languages: ["en", "es"],
  shipping: b("Shipping across the US", "Envíos a todo EE. UU."),
  locale: "en_US",
  alternateLocales: ["es_ES"],
  ogImages: [
    { url: "/opengraph-image", width: 1200, height: 630, alt: "Gutiérrez by Janelle", type: "image/png" },
  ],
  twitterImages: ["/opengraph-image"],
  hero: {
    headline: b(
      "Your dream day, beautifully designed.",
      "Tu día soñado, bellamente diseñado."
    ),
    subheadline: b(
      "Custom invitations, decor, signs, and enhancements, crafted with love for the moments that matter most.",
      "Invitaciones personalizadas, decoración, carteles y complementos, creados con amor para los momentos que más importan."
    ),
  } satisfies Hero,
  about: {
    sections: [
      {
        paragraphs: [
          b(
            "Hi! My name is Janelle Gutiérrez, wife, mom, traveler, lifelong learner, founder of this small business!",
            "¡Hola! Mi nombre es Janelle Gutiérrez: esposa, mamá, viajera, eterna aprendiz y fundadora de este pequeño negocio."
          ),
          b(
            "I'm a new mom and (former) teacher. I decided my little deserves the best version of me, which meant leaving the classroom to stay at home with my baby. Although it's been a hard adjustment not going back to school with my kindergartener kiddies, nothing beats being with my new bestie from sun up to sundown. During my transition to mom life I wanted to still contribute to my family and do something for myself, so here you have it… Gutiérrez by Janelle! I hope you visit my instagram, give a follow and share my business with friends. Each new client allows me to stay home with my baby and support my newest, full-time motherhood and entrepreneur adventures.",
            "Soy mamá primeriza y maestra (ex maestra, por ahora). Decidí que mi pequeño merece la mejor versión de mí, lo que significó dejar el salón de clases para quedarme en casa con mi bebé. Aunque ha sido una transición difícil no volver a la escuela con mis niños de kínder, nada se compara con estar con mi nuevo mejor amigo de sol a sol. Durante mi transición a la vida de mamá, quería seguir contribuyendo a mi familia y hacer algo para mí misma, así que aquí lo tienen… ¡Gutiérrez by Janelle! Espero que visites mi Instagram, me sigas y compartas mi negocio con tus amigos. Cada nuevo cliente me permite quedarme en casa con mi bebé y apoyar mis nuevas aventuras de maternidad de tiempo completo y emprendimiento."
          ),
        ],
      },
      {
        heading: b("Why Stationery?", "¿Por qué papelería?"),
        paragraphs: [
          b(
            "I absolutely loved planning my wedding with my husband and designing all the little details, and wanted to open a channel for others to do the same, without the overwhelming side of DIY. I create your vision, I create from the heart, I create so we can turn your ideas into everything you've dreamed of.",
            "Me encantó absolutamente planear mi boda con mi esposo y diseñar cada pequeño detalle, y quise abrir un espacio para que otros pudieran hacer lo mismo, sin el lado abrumador de hacerlo tú mismo. Yo creo tu visión, creo desde el corazón, creo para que podamos convertir tus ideas en todo lo que has soñado."
          ),
        ],
      },
      {
        heading: b("Just weddings? Just events?", "¿Solo bodas? ¿Solo eventos?"),
        paragraphs: [
          b(
            "I design for all events, businesses and personal stationery - weddings, showers, holidays, dinner parties, birthdays, etc. I've created: invitation suites, save the dates, signs, place setting notes, holiday cards, stickers, but my absolute favorites are place setting menus, coasters and wine and drink charms! If you don't see what you're looking for on my page, just ask… I'll do my very best to make it happen!",
            "Diseño para todo tipo de eventos, negocios y papelería personal: bodas, showers, días festivos, cenas, cumpleaños, etc. He creado colecciones de invitaciones, save the dates, carteles, tarjetas para cada lugar en la mesa, tarjetas navideñas, stickers, ¡pero mis favoritos absolutos son los menús individuales, los posavasos y los charms para copas y bebidas! Si no ves lo que buscas en mi página, solo pregunta… ¡haré todo lo posible para lograrlo!"
          ),
        ],
      },
      {
        paragraphs: [
          b(
            "I truly can't wait to meet you, hear your story and jump into our work together. Besitos! Janelle",
            "De verdad no puedo esperar a conocerte, escuchar tu historia y comenzar a trabajar juntos. ¡Besitos! Janelle"
          ),
        ],
      },
    ],
  } satisfies About,
  founder: {
    name: "Janelle Gutiérrez",
    // Drop the headshot at public/founder/janelle.jpg, then uncomment the line
    // below. Until then FounderPortrait renders nothing — no placeholder frame.
    // photo: "/founder/janelle.jpg",
    alt: b("Janelle Gutiérrez, founder", "Janelle Gutiérrez, fundadora"),
  } satisfies Founder,
  weddings: {
    paragraphs: [
      b(
        "Welcome, brides & grooms! Firstly, I'd like to congratulate you on your engagement ♡ You have someone who loves you unconditionally, and you both choose to spend your life together, it's such a beautiful milestone! I'm delighted to dedicate time into illuminating your love to your family and friends.",
        "¡Bienvenidos, novios! Antes que nada, quiero felicitarte por tu compromiso ♡ Tienes a alguien que te ama incondicionalmente, y ambos eligen pasar la vida juntos, ¡es un hito tan hermoso! Me encanta dedicarle tiempo a iluminar tu amor para tu familia y amigos."
      ),
      b(
        "Being a fiancée was one of the best and most favorite moments in my life! On the day my husband proposed, a couple we met congratulated us and gave just one piece of advice that made an impact in our relationship and how we felt throughout our engagement. The same advice that was passed on to them… \"never stop celebrating being engaged.\" Simple, yet can get shadowed in the midst of all of the wedding chaos. Never stopping the celebration of our engagement eventually turned into never stop celebrating our love.",
        "¡Ser prometida fue uno de los mejores y más favoritos momentos de mi vida! El día que mi esposo me propuso matrimonio, una pareja que conocimos nos felicitó y nos dio solo un consejo que impactó nuestra relación y cómo nos sentimos durante todo el compromiso. El mismo consejo que les habían dado a ellos… \"nunca dejen de celebrar estar comprometidos.\" Simple, pero se puede opacar en medio de todo el caos de la boda. Nunca dejar de celebrar nuestro compromiso eventualmente se convirtió en nunca dejar de celebrar nuestro amor."
      ),
      b(
        "We used that advice during our entire wedding planning period, from the mardi gras parade to the night before we said \"I do.\" That advice became a beautiful excuse for endless dates to discuss each wedding decision, big or small. We used that time to connect in a low-stress conversation about our vision, what we wanted our guests to experience and of course, the infamous wedding budget. One date to discuss, another date to compromise, a date when we finally made up our minds… or changed them! We had so much fun in the midst of the wedding planning craze.",
        "Usamos ese consejo durante todo nuestro período de planificación de boda, desde el desfile de mardi gras hasta la noche antes de decir \"acepto.\" Ese consejo se convirtió en una hermosa excusa para infinitas citas para discutir cada decisión de boda, grande o pequeña. Usamos ese tiempo para conectar en una conversación de bajo estrés sobre nuestra visión, lo que queríamos que nuestros invitados experimentaran y por supuesto, el infame presupuesto de boda. Una cita para discutir, otra cita para llegar a un acuerdo, una cita cuando finalmente decidimos… ¡o cambiamos de opinión! Nos divertimos muchísimo en medio de la locura de la planificación de boda."
      ),
      b(
        "I would love to be a part of your wedding planning craze and give you one less worry. I fell in love with designing my dream day and I'm excited to help you do the same. I'll help you take the stress out of your wedding stationery and signs so you can put the effort into the truly stressful situation… figuring out your seating chart!",
        "Me encantaría ser parte de la locura de la planificación de tu boda y darte una preocupación menos. Me enamoré de diseñar el día de mis sueños y estoy emocionada de ayudarte a hacer lo mismo. Te ayudaré a quitarle el estrés a tu papelería y carteles de boda para que puedas poner el esfuerzo en la situación verdaderamente estresante… ¡decidir el mapa de mesas!"
      ),
    ],
  } satisfies Weddings,
  events: {
    paragraphs: [
      b(
        "Not just weddings — celebrations of every kind. Dinner parties, graduations, baby showers, birthdays, anniversaries, quinceañeras, retirement parties, and corporate gatherings all deserve stationery and signage that feels custom, not copy-pasted.",
        "No solo bodas: celebraciones de todo tipo. Cenas, graduaciones, baby showers, cumpleaños, aniversarios, quinceañeras, fiestas de jubilación y eventos corporativos merecen papelería y señalización que se sienta hecha a la medida, no copiada y pegada."
      ),
      b(
        "Whatever you're celebrating, I bring the same care, custom design, and honest communication to your event as I do to every wedding — pieces you'll actually want to keep.",
        "Sea lo que sea que estés celebrando, le dedico a tu evento el mismo cuidado, diseño personalizado y comunicación honesta que le dedico a cada boda: piezas que de verdad querrás conservar."
      ),
    ],
  } satisfies EventsInfo,
  mainNav: [
    { title: "Home", href: "/", i18nKey: "nav.home" },
    { title: "About", href: "/about", i18nKey: "nav.about" },
    { title: "Weddings", href: "/weddings", i18nKey: "nav.weddings" },
    { title: "Events", href: "/events", i18nKey: "nav.events" },
    { title: "Gallery", href: "/gallery", i18nKey: "nav.gallery" },
    { title: "Reviews", href: "/reviews", i18nKey: "nav.reviews" },
    { title: "Mail Club", href: "/mail-club", i18nKey: "nav.mailClub", liveOnly: true },
  ] satisfies NavItem[],
  investments: [
    {
      id: "diy-digital",
      name: b("Short and Suite", "Corto y Dulce"),
      description: b(
        "Dedicated to those who resonate with “keep it simple.” Perfect for mini or micro wedding preferences.",
        "Dedicado a quienes prefieren \"mantenerlo simple.\" Perfecto para bodas mini o micro."
      ),
      features: [
        b("Detail card", "Tarjeta de detalles"),
        b("Invite", "Invitación"),
      ],
      // image: { src: "/suites/short-and-suite.jpeg", alt: b("Short and Suite", "Corto y Dulce") },
      savingsLabel: "✦",
    },
    {
      id: "sweet-suite",
      name: b("Sweet Spot Suite", "Colección Punto Dulce"),
      description: b(
        "Begin your wedding brand with this complete invitation suite.",
        "Comienza la identidad de tu boda con esta colección completa de invitaciones."
      ),
      features: [
        b("Detail card", "Tarjeta de detalles"),
        b("Invite", "Invitación"),
        b("RSVP", "RSVP"),
        b("Envelope printing", "Impresión de sobres"),
      ],
      // image: { src: "/suites/sweet-spot-suite.jpeg", alt: b("Sweet Spot Suite", "Colección Punto Dulce") },
      savingsLabel: "✦✦",
    },
    {
      id: "signature-suite",
      name: b("Signature Suite", "Colección Firma"),
      description: b(
        "The full wedding stationery experience, every detail beautifully coordinated.",
        "La experiencia completa de papelería de boda, con cada detalle hermosamente coordinado."
      ),
      features: [
        b("RSVP", "RSVP"),
        b("Detail card", "Tarjeta de detalles"),
        b("Invite", "Invitación"),
        b("Envelope printing", "Impresión de sobres"),
        b("Band, Clip or pocket", "Cinta, Clip o bolsillo"),
        b("Ceremony cards", "Tarjetas de ceremonia"),
        b("Table top sign (memory table, dance floor, or drink sign)", "Cartel de mesa (mesa de recuerdos, pista de baile o cartel de bebidas)"),
        b("AI-generated render to envision your event", "Render con IA para visualizar tu evento"),
      ],
      // image: { src: "/suites/signature-suite.jpeg", alt: b("Signature Suite", "Colección Firma") },
      savingsLabel: "✦✦✦",
    },
    {
      // Single à-la-carte menu: the standalone pieces and the suite enhancements
      // are one list, de-duplicated (one "Menu"; "Thank you note" folded into
      // "Thank you cards"). Rendered as the MarqueeTicker, not a PriceCard.
      id: "add-ons",
      name: b("Individual Items and Enhancements", "Piezas Individuales y Complementos"),
      description: b(
        "Every piece can be ordered on its own or added to any suite — mix and match to suit your event.",
        "Cada pieza se puede pedir por separado o sumarse a cualquier colección: combínalas como mejor le quede a tu evento."
      ),
      features: [
        b("Invite", "Invitación"),
        b("RSVP card", "Tarjeta RSVP"),
        b("Menu", "Menú"),
        b("Thank you cards", "Tarjetas de agradecimiento"),
        b("Drink toppers", "Toppers para bebidas"),
        b("Table top signs (signature drink sign)", "Carteles de mesa (cartel de bebida especial)"),
        b("Place cards", "Tarjetas de lugar"),
        b("Party favor tags", "Etiquetas para recuerdos"),
        b("Coasters", "Posavasos"),
        b("Wine charms", "Charms para copas de vino"),
        b("Drink charms", "Charms para bebidas"),
        b("Wine charm bundles", "Paquetes de charms para copas de vino"),
        b("Drink charm bundles", "Paquetes de charms para bebidas"),
        b("Suite pocket, clip, band", "Bolsillo, clip y cinta para la colección"),
        b("Standard wax seal adhesive", "Sello de cera estándar adhesivo"),
        b("Envelope liners", "Forros para sobres"),
        b("Extra card or shape design", "Diseño de tarjeta o forma adicional"),
        b("Full color designs", "Diseños a todo color"),
        b("Textured paper", "Papel texturizado"),
        b("And more (inquire for the full list)", "Y más (consulta por la lista completa)"),
      ],
    },
  ] satisfies InvestmentTier[],
  eventInvestments: [
    {
      id: "event-basics",
      name: b("The Basics", "Lo Esencial"),
      description: b(
        "A clean, cohesive foundation for any event: everything you need to set the tone.",
        "Una base limpia y cohesiva para cualquier evento: todo lo que necesitas para marcar el tono."
      ),
      features: [
        b("Invite", "Invitación"),
        b("Thank you cards", "Tarjetas de agradecimiento"),
      ],
      // image: { src: "/suites/event-basics.jpeg", alt: b("The Basics", "Lo Esencial") },
      savingsLabel: "✦",
    },
    {
      id: "event-fun",
      name: b("Add Some Fun", "Agrega Diversión"),
      description: b(
        "Take it up a notch with extra pieces that keep the party going from start to sweet finish.",
        "Sube el nivel con piezas extra que mantienen la fiesta desde el inicio hasta el dulce final."
      ),
      features: [
        b("Invite", "Invitación"),
        b("Thank you cards", "Tarjetas de agradecimiento"),
        b("Menus", "Menús"),
        b("Event sign", "Cartel del evento"),
        b("Dessert sign", "Cartel de postres"),
      ],
      // image: { src: "/suites/event-fun.jpeg", alt: b("Add Some Fun", "Agrega Diversión") },
      savingsLabel: "✦✦",
    },
    {
      id: "event-works",
      name: b("Give Me the Works", "Dame Todo"),
      description: b(
        "The full event stationery experience: every detail covered so your guests feel every bit of the celebration.",
        "La experiencia completa de papelería para eventos: cada detalle cubierto para que tus invitados sientan toda la celebración."
      ),
      features: [
        b("Invite", "Invitación"),
        b("Thank you cards", "Tarjetas de agradecimiento"),
        b("Food menu", "Menú de comida"),
        b("Dessert menu", "Menú de postres"),
        b("Bar menu", "Menú de bar"),
        b("Welcome sign", "Cartel de bienvenida"),
        b("Table top event sign", "Cartel de mesa del evento"),
        b("Dessert sign", "Cartel de postres"),
        b("Signature drink sign", "Cartel de bebida especial"),
      ],
      // image: { src: "/suites/event-works.jpeg", alt: b("Give Me the Works", "Dame Todo") },
      savingsLabel: "✦✦✦",
    },
  ] satisfies InvestmentTier[],
  reviews: [
    {
      id: "r4",
      text: b(
        "Working with Gutierrez by Janelle was an absolute pleasure from start to finish. Janelle is incredibly responsive and always available when you need her, bringing thoughtful ideas to the table that truly elevated our vision. She handled all of our wedding stationery (welcome sign, games, invitations, etc.) with meticulous attention to detail, and everything was customizable to match our aesthetic perfectly. The quality of her work exceeded our expectations, and she delivered exactly what we envisioned without compromising on craftsmanship. I loved working with her so much that I'm already collaborating with her again on another special event. If you're looking for someone who genuinely cares about making your celebration special, Janelle is your person.",
        "Trabajar con Gutierrez by Janelle fue un placer absoluto de principio a fin. Janelle es increíblemente atenta y siempre está disponible cuando la necesitas, aportando ideas cuidadas que de verdad elevaron nuestra visión. Se encargó de toda nuestra papelería de boda (letrero de bienvenida, juegos, invitaciones, etc.) con una atención meticulosa al detalle, y todo se pudo personalizar para que combinara con nuestra estética a la perfección. La calidad de su trabajo superó nuestras expectativas, y entregó exactamente lo que imaginábamos sin ceder en la artesanía. Me encantó tanto trabajar con ella que ya estoy colaborando de nuevo con ella en otro evento especial. Si buscas a alguien a quien de verdad le importe hacer tu celebración especial, Janelle es la persona indicada."
      ),
      author: "LeChae K.",
      role: b("Bride, 2026", "Novia, 2026"),
      originalLang: "en",
    },
    {
      id: "r1",
      text: b(
        "From our first conversation with Janelle at Gutierrez, we knew we had found someone special. She responded to every email and question right away, and her professionalism made the whole planning process smooth and stress-free. What really set her apart was how she listened to what we wanted and created designs that felt completely unique to us—nothing felt generic or cookie-cutter. The personal touches she added throughout our wedding day showed that she genuinely cared about making it special, going above and beyond what we expected. The quality of her work is stunning, and we couldn't be happier with how everything turned out. We will absolutely use Gutierrez by Janelle again for future events and are already recommending her to friends.",
        "Desde nuestra primera conversación con Janelle de Gutierrez, supimos que habíamos encontrado a alguien especial. Respondía cada correo y pregunta de inmediato, y su profesionalismo hizo que todo el proceso de planificación fuera fluido y sin estrés. Lo que realmente la distinguió fue cómo escuchó lo que queríamos y creó diseños que se sintieron completamente únicos para nosotros, nada se sintió genérico ni copiado. Los toques personales que agregó durante todo el día de nuestra boda demostraron que de verdad le importaba hacerlo especial, yendo más allá de lo que esperábamos. La calidad de su trabajo es impresionante y no podríamos estar más felices con cómo quedó todo. Definitivamente usaremos a Gutierrez by Janelle de nuevo para futuros eventos y ya se la estamos recomendando a nuestros amigos."
      ),
      author: "Julie N.",
      role: b("Bride, 2026", "Novia, 2026"),
      originalLang: "en",
    },
    {
      id: "r2",
      text: b(
        "I appreciate your willingness and kindness in the work; you truly made the wedding wonderful with so many beautiful pieces. I loved that the designs were in both languages to guide the guests.",
        "Agradezco tu disposición y amabilidad en el trabajo, realmente lograste que la Boda sea maravillosa con tantas reseñas. Me encantó que los diseños estén en los dos idiomas para guiar a los invitados."
      ),
      author: "Liliana M.",
      role: b("Mother of the groom, 2025", "Madre del novio, 2025"),
      originalLang: "es",
    },
    {
      id: "r3",
      text: b(
        "When we started planning, we had no idea where to begin with stationery. Janelle answered all of our questions and even created a detailed timeline guide that made the whole process so much easier. She was invested in getting our designs just right, sending proofs and using AI renderings to insert the proofs and show us how everything would actually look in a real life scenario. Her communication was quick and honest the entire time, and she kept tweaking things until we were completely happy. The quality of her work is truly professional and we're so grateful for how much care she put into making our invites and stationary special!!!",
        "Cuando empezamos a planear, no teníamos idea por dónde comenzar con la papelería. Janelle respondió todas nuestras preguntas e incluso creó una guía detallada de tiempos que hizo todo el proceso mucho más fácil. Se dedicó por completo a que nuestros diseños quedaran perfectos, enviando pruebas y usando renders con IA para mostrarnos cómo se vería todo en un escenario real. Su comunicación fue rápida y honesta todo el tiempo, y siguió ajustando cosas hasta que quedamos completamente felices. La calidad de su trabajo es verdaderamente profesional y estamos muy agradecidas por todo el cuidado que puso en hacer nuestras invitaciones y papelería especiales!!!"
      ),
      author: "Michelle M.",
      role: b("Bride, 2026", "Novia, 2026"),
      originalLang: "en",
    },
    {
      id: "r5",
      text: b(
        "Janelle was wonderful to work with. She replied back quickly to any questions that I had, and altered the items a couple of times due to me being unsure at first of exactly the way I wanted my daughter’s baby shower gifts printed. Was very happy with the experience and I highly recommend.",
        "Fue maravilloso trabajar con Janelle. Respondió rápidamente a todas mis preguntas y modificó los artículos un par de veces porque al principio no estaba segura de cómo quería exactamente que se imprimieran los regalos del baby shower de mi hija. Quedé muy feliz con la experiencia y la recomiendo ampliamente."
      ),
      author: "Christine T.",
      role: b("Baby shower", "Baby shower"),
      originalLang: "en",
    },
    {
      id: "r6",
      text: b(
        "Perfect design, and great communication.",
        "Diseño perfecto y excelente comunicación."
      ),
      author: "Megan S.",
      role: b("Client", "Clienta"),
      originalLang: "en",
    },
    {
      id: "r7",
      text: b(
        "She did amazing work for my event!",
        "¡Hizo un trabajo increíble para mi evento!"
      ),
      author: "Andrea S.",
      role: b("Event", "Evento"),
      originalLang: "en",
    },
  ] satisfies Review[],
  galleryTags: [
    {
      id: "ceremony-programs",
      title: b("Ceremony Programs", "Programas de ceremonia"),
      description: b(
        "Printed programs your guests hold from the first row to the last dance.",
        "Programas impresos que tus invitados sostienen desde la primera fila hasta el último baile."
      ),
    },
    {
      id: "welcome-signs",
      title: b("Welcome Signs", "Carteles de bienvenida"),
      description: b(
        "The first thing your guests see — a large-format sign that sets the whole tone.",
        "Lo primero que ven tus invitados: un cartel de gran formato que marca el tono de todo."
      ),
    },
    {
      id: "drink-toppers",
      title: b("Drink Toppers", "Toppers de bebidas"),
      description: b(
        "Custom circular toppers that turn every glass into a personalized detail.",
        "Toppers circulares personalizados que convierten cada copa en un detalle único."
      ),
    },
    {
      id: "bar-signs",
      title: b("Bar Signs", "Carteles de barra"),
      description: b(
        "Signature drink signs and bar menus that make the bar feel designed, not just stocked.",
        "Carteles de coctel especial y menús de barra que hacen que la barra se vea diseñada, no solo surtida."
      ),
    },
    {
      id: "note-cards",
      title: b("Note Cards", "Tarjetas personales"),
      description: b(
        "Personal messages for each guest — the detail that makes them feel truly seen.",
        "Mensajes personales para cada invitado: el detalle que los hace sentir verdaderamente vistos."
      ),
    },
    {
      id: "shower-games",
      title: b("Shower Games", "Juegos de Shower"),
      description: b(
        "Game cards and activity sheets designed to match your shower's style — not a generic template.",
        "Tarjetas de juegos y hojas de actividades diseñadas a juego con el estilo de tu shower, no una plantilla genérica."
      ),
    },
    {
      id: "invitations",
      title: b("Invitations", "Invitaciones"),
      description: b(
        "The first impression of your event — designed from scratch for your date and style.",
        "La primera impresión de tu evento: diseñada desde cero para tu fecha y tu estilo."
      ),
    },
    {
      id: "menus",
      title: b("Menus", "Menús"),
      description: b(
        "Dinner and bar menus that look as good as what's on them.",
        "Menús de cena y barra que lucen tan bien como lo que ofrecen."
      ),
    },
    {
      id: "place-cards",
      title: b("Place Cards", "Tarjetas de lugar"),
      description: b(
        "Every seat, named. Small cards that make guests feel expected and welcome.",
        "Cada asiento, nombrado. Pequeñas tarjetas que hacen que los invitados se sientan esperados y bienvenidos."
      ),
    },
  ] satisfies GalleryTagDef[],
  gallery: [
    {
      id: "g1",
      src: "/gallery/ceremony-card.jpeg",
      alt: "Ceremony program card on a paper background",
      caption: b("Ceremony program, hand to hand.", "Programa de ceremonia, en mano."),
      tags: ["ceremony-programs"],
      orientation: "square",
    },
    {
      id: "g2",
      src: "/gallery/ceremony-card-2.jpeg",
      alt: "Ceremony card, close detail",
      caption: b("Same suite, the close-up.", "La misma colección, en detalle."),
      tags: ["ceremony-programs"],
      orientation: "square",
    },
    {
      id: "g3",
      src: "/gallery/welcome-sign.jpeg",
      alt: "Tall welcome sign at a wedding entrance",
      caption: b(
        "Welcome sign, made to be the first thing your guests see.",
        "Cartel de bienvenida, lo primero que ven tus invitados."
      ),
      tags: ["welcome-signs"],
      orientation: "portrait",
    },
    {
      id: "g6",
      src: "/gallery/welcome-sign-2.jpeg",
      alt: "Welcome sign, second look",
      caption: b("A second welcome, another couple.", "Otra bienvenida, otra pareja."),
      tags: ["welcome-signs"],
      orientation: "portrait",
    },
    {
      id: "g13",
      src: "/gallery/welcome-sign-3.jpeg",
      alt: "Freestanding welcome sign for a baby shower, framed on a garden pathway",
      caption: b(
        "Welcome sign, planted right where the path begins.",
        "Cartel de bienvenida, plantado justo donde comienza el camino."
      ),
      tags: ["welcome-signs"],
      orientation: "portrait",
    },
    {
      id: "g4",
      src: "/gallery/signature-drink-sign.jpeg",
      alt: "Signature drink sign on a bar table",
      caption: b(
        "Signature drink sign, sitting on the bar.",
        "Cartel de coctel especial, sobre la barra."
      ),
      tags: ["bar-signs"],
      orientation: "landscape",
    },
    {
      id: "g5",
      src: "/gallery/signature-drink-topper.jpeg",
      alt: "Signature drink topper on a glass",
      caption: b(
        "The same drink, finished with a topper.",
        "El mismo coctel, terminado con un topper."
      ),
      tags: ["drink-toppers"],
      orientation: "landscape",
    },
    {
      id: "g7",
      src: "/gallery/drink-topper-riecherts.jpeg",
      alt: "Dark rocks glass with a custom monogrammed circular drink topper",
      caption: b(
        "A wedding date, custom on the glass.",
        "Una fecha de boda, personalizada en la copa."
      ),
      tags: ["drink-toppers"],
      orientation: "portrait",
    },
    {
      id: "g8",
      src: "/gallery/drink-topper-le.jpeg",
      alt: "Hand holding a stemless glass with a custom monogram circular topper",
      caption: b("A monogram, on every sip.", "Un monograma, en cada sorbo."),
      tags: ["drink-toppers"],
      orientation: "portrait",
    },
    {
      id: "g9",
      src: "/gallery/drink-topper-portrait.jpeg",
      alt: "Champagne flute with couple photo topper against string lights",
      caption: b("Their photo, perched on a flute.", "Su foto, encima de una copa."),
      tags: ["drink-toppers"],
      orientation: "portrait",
    },
    {
      id: "g10",
      src: "/gallery/wedding-note-card.jpeg",
      alt: "Personal thank-you note card next to a champagne flute",
      caption: b("A personal note, for every guest.", "Una nota personal, para cada invitado."),
      tags: ["note-cards"],
      orientation: "portrait",
    },
    {
      id: "g11",
      src: "/gallery/drink-topper-good-drinks.jpeg",
      alt: "Hand holding ribbed glass with good drinks great company topper outdoors",
      caption: b("Good drinks. Great company.", "Buenas bebidas. Buena compañía."),
      tags: ["drink-toppers"],
      orientation: "portrait",
    },
    {
      id: "g14",
      src: "/gallery/shower-game-would-mommy-rather.jpeg",
      alt: 'Stack of "Would Mommy Rather" baby shower game cards beside an instant camera',
      caption: b(
        "Would mommy rather? A guessing game for the guests.",
        "¿Qué preferiría mamá? Un juego de adivinanzas para los invitados."
      ),
      tags: ["shower-games"],
      orientation: "portrait",
    },
    {
      id: "g15",
      src: "/gallery/shower-game-guess-who.jpeg",
      alt: 'Stack of "Guess Who" baby shower game cards with a rocking horse illustration',
      caption: b(
        "Guess who — a shower game with a prize on the line.",
        "Adivina quién — un juego de shower con premio en juego."
      ),
      tags: ["shower-games"],
      orientation: "portrait",
    },
    {
      id: "g16",
      src: "/gallery/shower-game-pet-age-guess.jpeg",
      alt: "Framed sign inviting guests to guess a pet's age, next to the entry sheet",
      caption: b(
        "A guessing game with a furry guest of honor.",
        "Un juego de adivinanzas con una invitada peluda de honor."
      ),
      tags: ["shower-games"],
      orientation: "portrait",
    },
    {
      id: "g17",
      src: "/gallery/shower-game-candy-guess.jpeg",
      alt: "Framed sign inviting guests to guess how many candies fit in a baby bottle, beside decorated cookies",
      caption: b(
        "Take your best guess — another game for the favors table.",
        "Adivina y gana — otro juego para la mesa de favores."
      ),
      tags: ["shower-games"],
      orientation: "portrait",
    },
    {
      id: "g18",
      src: "/gallery/birthday-invitation.jpeg",
      alt: "Blush pink birthday invitation with a wine glass and bow illustration, paired with a matching textured envelope",
      caption: b(
        "Aging like fine wine — an invitation with a bow on top.",
        "Como el buen vino — una invitación con un moño de regalo."
      ),
      tags: ["invitations"],
      orientation: "portrait",
    },
  ] satisfies GalleryItem[],
  mailClub: {
    name: "The Gutiérrez by Janelle Mail Club",
    badge: {
      src: "/mail-club/launching-soon.png",
      width: 796,
      height: 800,
      alt: b(
        "Stationery Mail Club badge: launching soon, February 2027",
        "Insignia del Stationery Mail Club: muy pronto, febrero de 2027"
      ),
    },
    launch: b("Our monthly mail club launches February 1st", "Nuestro club de correo mensual comienza el 1 de febrero"),
    headline: b("Let the Happy Mail Begin!", "¡Que empiece el correo feliz!"),
    tagline: b(
      "Stationery and hosting fun, tucked right into your mailbox every month.",
      "Papelería y detalles para anfitriones, directo a tu buzón cada mes."
    ),
    tiers: [
      {
        id: "gifting-and-goodies",
        name: "Gifting & Goodies",
        price: "$30",
        featured: true,
        summary: b(
          "Always stocked for birthdays, thank-yous and thoughtful little gifts, plus a rotating hosting or personal upgrade every month.",
          "Siempre lista para cumpleaños, agradecimientos y pequeños regalos, más un detalle para anfitriones o personal que cambia cada mes."
        ),
        includes: [
          b("2 folded cards with envelopes", "2 tarjetas dobladas con sobres"),
          b("Gift stickers or tags", "Stickers o etiquetas para regalo"),
          b("A rotating monthly hosting & personal upgrade", "Un detalle mensual para anfitriones o personal"),
        ],
      },
      {
        id: "gifting-girly",
        name: "Gifting Girly",
        price: "$18",
        summary: b(
          "The cards-only club: everything you need to send a little love each month.",
          "El club solo de tarjetas: todo lo que necesitas para mandar un poco de cariño cada mes."
        ),
        includes: [
          b("2 folded cards with envelopes", "2 tarjetas dobladas con sobres"),
          b("Gift stickers or tags", "Stickers o etiquetas para regalo"),
        ],
      },
    ] satisfies MailClubTier[],
    extras: b(
      "Think: notepads, coasters, wine tags, magnets, bookmarks and more!",
      "Piensa en: libretas, posavasos, etiquetas para vino, imanes, separadores ¡y más!"
    ),
    founders: b(
      "The first 15 subscribers get a founders discount!",
      "¡Las primeras 15 suscripciones reciben un descuento de fundadora!"
    ),
    steps: [
      {
        title: b("Choose your tier", "Elige tu nivel"),
        body: b(
          "Gifting & Goodies or Gifting Girly, billed monthly or on a 3-month plan.",
          "Gifting & Goodies o Gifting Girly, con pago mensual o un plan de 3 meses."
        ),
      },
      {
        title: b("Join before the cutoff", "Únete antes del cierre"),
        body: b(
          "Each month ships in one batch. Join before the cutoff date to catch the next mailing.",
          "Cada mes se envía en un solo lote. Únete antes de la fecha de cierre para recibir el siguiente envío."
        ),
      },
      {
        title: b("Happy mail arrives", "Llega el correo feliz"),
        body: b(
          "Your handcrafted mail ships from the United States, straight to your mailbox.",
          "Tu correo hecho a mano se envía desde Estados Unidos, directo a tu buzón."
        ),
      },
      {
        title: b("Stay as long as you like", "Quédate el tiempo que quieras"),
        body: b(
          "No minimum commitment. Cancel anytime from your Manage subscription link.",
          "Sin compromiso mínimo. Cancela cuando quieras desde el enlace para administrar tu suscripción."
        ),
      },
    ],
    schedule: {
      shipDate: b("January 28, 2027", "28 de enero de 2027"),
      joinBy: b("January 14, 2027", "14 de enero de 2027"),
    },
    policy: [
      b(
        "Cancel anytime. There's no minimum commitment.",
        "Cancela cuando quieras. No hay compromiso mínimo."
      ),
      b(
        "You'll still receive any mailing you've already paid for, even if it hasn't shipped yet.",
        "Recibirás cualquier envío que ya hayas pagado, aunque todavía no haya salido."
      ),
      b(
        "After you cancel you won't be charged again. Past mailings aren't refundable.",
        "Después de cancelar no se te volverá a cobrar. Los envíos pasados no son reembolsables."
      ),
      b(
        "Something arrived damaged or never came? Reach out and I'll make it right.",
        "¿Algo llegó dañado o nunca llegó? Escríbeme y lo resolvemos."
      ),
      b(
        "You're welcome to re-subscribe anytime and join the next available mailing.",
        "Puedes volver a suscribirte cuando quieras y unirte al siguiente envío disponible."
      ),
    ],
    gift: b(
      "Pay once for a few mailings, sent to someone you love. A gift never renews, and every email about it comes to you, so the surprise stays a surprise.",
      "Paga una sola vez por algunos envíos para alguien que quieres. Un regalo nunca se renueva y todos los correos sobre él te llegan a ti, para que la sorpresa siga siendo sorpresa."
    ),
    links: {
      join: "https://mailclubly.com/@gutierrez-by-janelle",
      joinEs: "https://mailclubly.com/es/@gutierrez-by-janelle",
      gift: "https://mailclubly.com/@gutierrez-by-janelle/gift",
      manage: "https://mailclubly.com/@gutierrez-by-janelle/manage",
      cancellation: "https://mailclubly.com/@gutierrez-by-janelle/policies/cancellation",
    },
  } satisfies MailClub,
  etsyStore: {
    url: "https://xgutierrezbyjanelle.etsy.com",
    name: "GutierrezByJanelle",
    tagline: b(
      "Ready-to-customize designs and digital stationery packs, available now in my Etsy shop.",
      "Diseños listos para personalizar y paquetes digitales de papelería, disponibles ahora en mi tienda de Etsy."
    ),
  } satisfies EtsyStore,
  zola: {
    vendorUrl: "https://www.zola.com/wedding-vendors/wedding-extras/gutierrez-by-janelle",
  } satisfies ZolaProfile,
  instagram: {
    handle: "gutierrez.byjanelle",
    profileUrl: "https://www.instagram.com/gutierrez.byjanelle",
    posts: [] as InstagramPost[],
  } satisfies InstagramConfig,
  /** Contact email displayed on the Investment inquiry section. */
  contactEmail: "gutierrezbyjanelle@gmail.com",
};
