import type { Language } from "@/lib/language";

// The text of the privacy policy page, in every language.
// "text" is a paragraph. ["a", "b"] is a bullet list.
// **text** becomes bold, and [text](address) becomes a link.
type Block = string | string[];

type Policy = {
  title: string;
  updated: string;
  intro: Block[];
  sections: { title: string; blocks: Block[] }[];
};

const en: Policy = {
  title: "Privacy policy",
  updated: "Last updated: December 22, 2026",
  intro: [
    `Wellsleep-Sensowell operates this store and website, including all related information, content, features, tools, products and services, in order to provide you, the customer, with a curated shopping experience (the "Services"). Wellsleep-Sensowell is powered by Shopify, which enables us to provide the Services to you. This Privacy Policy describes how we collect, use, and disclose your personal information when you visit, use, or make a purchase or other transaction using the Services or otherwise communicate with us. If there is a conflict between our Terms of Service and this Privacy Policy, this Privacy Policy controls with respect to the collection, processing, and disclosure of your personal information.`,
    `Please read this Privacy Policy carefully. By using and accessing any of the Services, you acknowledge that you have read this Privacy Policy and understand the collection, use, and disclosure of your information as described in this Privacy Policy.`,
  ],
  sections: [
    {
      title: "Personal Information We Collect or Process",
      blocks: [
        `When we use the term "personal information," we are referring to information that identifies or can reasonably be linked to you or another person. Personal information does not include information that is collected anonymously or that has been de-identified, so that it cannot identify or be reasonably linked to you. We may collect or process the following categories of personal information, including inferences drawn from this personal information, depending on how you interact with the Services, where you live, and as permitted or required by applicable law:`,
        [
          `**Contact details** including your name, address, billing address, shipping address, phone number, and email address.`,
          `**Financial information** including credit card, debit card, and financial account numbers, payment card information, financial account information, transaction details, form of payment, payment confirmation and other payment details.`,
          `**Account information** including your username, password, security questions, preferences and settings.`,
          `**Transaction information** including the items you view, put in your cart, add to your wishlist, or purchase, return, exchange or cancel and your past transactions.`,
          `**Communications with us** including the information you include in communications with us, for example, when sending a customer support inquiry.`,
          `**Device information** including information about your device, browser, or network connection, your IP address, and other unique identifiers.`,
          `**Usage information** including information regarding your interaction with the Services, including how and when you interact with or navigate the Services.`,
        ],
      ],
    },
    {
      title: "Personal Information Sources",
      blocks: [
        `We may collect personal information from the following sources:`,
        [
          `**Directly from you** including when you create an account, visit or use the Services, communicate with us, or otherwise provide us with your personal information;`,
          `**Automatically through the Services** including from your device when you use our products or services or visit our websites, and through the use of cookies and similar technologies;`,
          `**From our service providers** including when we engage them to enable certain technology and when they collect or process your personal information on our behalf;`,
          `**From our partners or other third parties.**`,
        ],
      ],
    },
    {
      title: "How We Use Your Personal Information",
      blocks: [
        `Depending on how you interact with us or which of the Services you use, we may use personal information for the following purposes:`,
        [
          `**Provide, Tailor, and Improve the Services.** We use your personal information to provide you with the Services, including to perform our contract with you, to process your payments, to fulfill your orders, to remember your preferences and items you are interested in, to send notifications to you related to your account, to process purchases, returns, exchanges or other transactions, to create, maintain and otherwise manage your account, to arrange for shipping, to facilitate any returns and exchanges, to enable you to post reviews, and to create a customized shopping experience for you, such as recommending products related to your purchases. This may include using your personal information to better tailor and improve the Services.`,
          `**Marketing and Advertising.** We use your personal information for marketing and promotional purposes, such as to send marketing, advertising and promotional communications by email, text message or postal mail, and to show you online advertisements for products or services on the Services or other websites, including based on items you previously have purchased or added to your cart and other activity on the Services.`,
          `**Security and Fraud Prevention.** We use your personal information to authenticate your account, to provide a secure payment and shopping experience, detect, investigate or take action regarding possible fraudulent, illegal, unsafe, or malicious activity, protect public safety, and to secure our services. If you choose to use the Services and register an account, you are responsible for keeping your account credentials safe. We highly recommend that you do not share your username, password or other access details with anyone else.`,
          `**Communicating with You.** We use your personal information to provide you with customer support, to be responsive to you, to provide effective services to you and to maintain our business relationship with you.`,
          `**Legal Reasons.** We use your personal information to comply with applicable law or respond to valid legal process, including requests from law enforcement or government agencies, to investigate or participate in civil discovery, potential or actual litigation, or other adversarial legal proceedings, and to enforce or investigate potential violations of our terms or policies.`,
          `**Text Messaging.** If you sign up to receive text messages from us, we will use your mobile phone number to send you text messages in accordance with the consent you provided. Unless otherwise set forth in the applicable consent disclosure, all consents obtained by Wellsleep-Sensowell for sending text messages (e.g., SMS, MMS, RCS) shall be specific to text messages sent by or on behalf of Wellsleep-Sensowell and the relevant services. We do not sell, rent, or share your SMS opt-in consent with third parties, except with providers that help us operate our text messaging program. Those providers may use your consent records to administer the program on behalf of the businesses covered by your consent, not as consent for their own SMS marketing.`,
        ],
      ],
    },
    {
      title: "How We Disclose Personal Information",
      blocks: [
        `In certain circumstances, we may disclose your personal information to third parties for legitimate purposes subject to this Privacy Policy. Such circumstances may include:`,
        [
          `With Shopify, vendors and other third parties who perform services on our behalf (e.g. IT management, payment processing, data analytics, customer support, cloud storage, fulfillment and shipping).`,
          `With business and marketing partners to provide marketing services and advertise to you. For example, we use Shopify to support personalized advertising with third-party services based on your online activity with different merchants and websites. Our business and marketing partners will use your information in accordance with their own privacy notices. Depending on where you reside, you may have a right to direct us not to share information about you to show you targeted advertisements and marketing based on your online activity with different merchants and websites.`,
          `When you direct, request us or otherwise consent to our disclosure of certain information to third parties, such as to ship you products or through your use of social media widgets or login integrations.`,
          `With our affiliates or otherwise within our corporate group.`,
          `In connection with a business transaction such as a merger or bankruptcy, to comply with any applicable legal obligations (including to respond to subpoenas, search warrants and similar requests), to enforce any applicable terms of service or policies, and to protect or defend the Services, our rights, and the rights of our users or others.`,
        ],
      ],
    },
    {
      title: "Relationship with Shopify",
      blocks: [
        `The Services are hosted by Shopify, which collects and processes personal information about your access to and use of the Services in order to provide and improve the Services for you. Information you submit to the Services will be transmitted to and shared with Shopify as well as third parties that may be located in countries other than where you reside, in order to provide and improve the Services for you. In addition, to help protect, grow, and improve our business, we use certain Shopify enhanced features that incorporate data and information obtained from your interactions with our Store, along with other merchants and with Shopify. To provide these enhanced features, Shopify may make use of personal information collected about your interactions with our store, along with other merchants, and with Shopify. In these circumstances, Shopify is responsible for the processing of your personal information, including for responding to your requests to exercise your rights over use of your personal information for these purposes. To learn more about how Shopify uses your personal information and any rights you may have, you can visit the [Shopify Consumer Privacy Policy](https://www.shopify.com/legal/privacy/app-users). Depending on where you live, you may exercise certain rights with respect to your personal information here [Shopify Privacy Portal Link](https://privacy.shopify.com/en).`,
      ],
    },
    {
      title: "Third Party Websites and Links",
      blocks: [
        `The Services may provide links to websites or other online platforms operated by third parties. If you follow links to sites not affiliated or controlled by us, you should review their privacy and security policies and other terms and conditions. We do not guarantee and are not responsible for the privacy or security of such sites, including the accuracy, completeness, or reliability of information found on these sites. Information you provide on public or semi-public venues, including information you share on third-party social networking platforms may also be viewable by other users of the Services and/or users of those third-party platforms without limitation as to its use by us or by a third party. Our inclusion of such links does not, by itself, imply any endorsement of the content on such platforms or of their owners or operators, except as disclosed on the Services.`,
      ],
    },
    {
      title: "Children's Data",
      blocks: [
        `The Services are not intended to be used by children, and we do not knowingly collect any personal information about children under the age of majority in your jurisdiction. If you are the parent or guardian of a child who has provided us with their personal information, you may contact us using the contact details set out below to request that it be deleted. As of the Effective Date of this Privacy Policy, we do not have actual knowledge that we "share" or "sell" (as those terms are defined in applicable law) personal information of individuals under 16 years of age.`,
      ],
    },
    {
      title: "Security and Retention of Your Information",
      blocks: [
        `Please be aware that no security measures are perfect or impenetrable, and we cannot guarantee "perfect security." In addition, any information you send to us may not be secure while in transit. We recommend that you do not use unsecure channels to communicate sensitive or confidential information to us.`,
        `How long we retain your personal information depends on different factors, such as whether we need the information to maintain your account, to provide you with Services, comply with legal obligations, resolve disputes or enforce other applicable contracts and policies.`,
      ],
    },
    {
      title: "Your Rights and Choices",
      blocks: [
        `Depending on where you live, you may have some or all of the rights listed below in relation to your personal information. However, these rights are not absolute, may apply only in certain circumstances and, in certain cases, we may decline your request as permitted by law.`,
        [
          `**Right to Access / Know.** You may have a right to request access to personal information that we hold about you.`,
          `**Right to Delete.** You may have a right to request that we delete personal information we maintain about you.`,
          `**Right to Correct.** You may have a right to request that we correct inaccurate personal information we maintain about you.`,
          `**Right of Portability.** You may have a right to receive a copy of the personal information we hold about you and to request that we transfer it to a third party, in certain circumstances and with certain exceptions.`,
          `**Managing Communication Preferences.** We may send you promotional emails, and you may opt out of receiving these at any time by using the unsubscribe option displayed in our emails to you. If you opt out, we may still send you non-promotional emails, such as those about your account or orders that you have made.`,
        ],
        `If you reside in the UK or European Economic Area, and subject to exceptions and limitations provided by local law, you may exercise the following rights in addition to the rights outlined above:`,
        [
          `**Objection to Processing and Restriction of Processing:** You may have the right to ask us to stop or restrict our processing of personal information for certain purposes.`,
          `**Withdrawal of Consent:** Where we rely on consent to process your personal information, you have the right to withdraw this consent. If you withdraw your consent, this will not affect the lawfulness of any processing based on your consent before its withdrawal.`,
        ],
        `You may exercise any of these rights where indicated on the Services or by contacting us using the contact details provided below. To learn more about how Shopify uses your personal information and any rights you may have, including rights related to data processed by Shopify, you can visit [https://privacy.shopify.com/en](https://privacy.shopify.com/en).`,
        `We will not discriminate against you for exercising any of these rights. We may need to verify your identity before we can process your requests, as permitted or required under applicable law. In accordance with applicable laws, you may designate an authorized agent to make requests on your behalf to exercise your rights. Before accepting such a request from an agent, we will require that the agent provide proof you have authorized them to act on your behalf, and we may need you to verify your identity directly with us. We will respond to your request in a timely manner as required under applicable law.`,
      ],
    },
    {
      title: "Complaints",
      blocks: [
        `If you have complaints about how we process your personal information, please contact us using the contact details provided below. Depending on where you live, you may have the right to appeal our decision by contacting us using the contact details set out below, or lodge your complaint with your local data protection authority. For the EEA, you can find the list of data protection supervisory authorities clicking [here](https://www.edpb.europa.eu/about-edpb/about-edpb/members_en).`,
      ],
    },
    {
      title: "International Transfers",
      blocks: [
        `Please note that we may transfer, store and process your personal information outside the country you live in.`,
        `If we transfer your personal information out of the European Economic Area or the United Kingdom, we will rely on recognized transfer mechanisms like the European Commission's Standard Contractual Clauses, or any equivalent contracts issued by the relevant competent authority of the UK, as relevant, unless the data transfer is to a country that has been determined to provide an adequate level of protection.`,
      ],
    },
    {
      title: "Changes to This Privacy Policy",
      blocks: [
        `We may update this Privacy Policy from time to time, including to reflect changes to our practices or for other operational, legal, or regulatory reasons. We will post the revised Privacy Policy on this website, update the "Last updated" date and provide notice as required by applicable law.`,
      ],
    },
    {
      title: "Contact",
      blocks: [
        `Should you have any questions about our privacy practices or this Privacy Policy, or if you would like to exercise any of the rights available to you, please email us at [info@abiholding.nl](mailto:info@abiholding.nl). You can find our other contact details on our [contact information policy](/contact). For the purpose of applicable data protection laws, we are the data controller of your personal information.`,
      ],
    },
  ],
};

const nl: Policy = {
  title: "Privacybeleid",
  updated: "Laatst bijgewerkt: 22 december 2026",
  intro: [
    `Wellsleep-Sensowell beheert deze winkel en website, inclusief alle bijbehorende informatie, inhoud, functies, tools, producten en diensten, om jou als klant een zorgvuldig samengestelde winkelervaring te bieden (de "Diensten"). Wellsleep-Sensowell werkt op Shopify, waarmee wij de Diensten aan jou kunnen leveren. Dit Privacybeleid beschrijft hoe wij je persoonsgegevens verzamelen, gebruiken en delen wanneer je de Diensten bezoekt of gebruikt, er een aankoop of andere transactie mee doet, of op een andere manier met ons communiceert. Als onze Servicevoorwaarden en dit Privacybeleid elkaar tegenspreken, is dit Privacybeleid leidend voor het verzamelen, verwerken en delen van je persoonsgegevens.`,
    `Lees dit Privacybeleid zorgvuldig door. Door de Diensten te gebruiken en te openen, erken je dat je dit Privacybeleid hebt gelezen en dat je begrijpt hoe je gegevens worden verzameld, gebruikt en gedeeld zoals beschreven in dit Privacybeleid.`,
  ],
  sections: [
    {
      title: "Persoonsgegevens die wij verzamelen of verwerken",
      blocks: [
        `Met "persoonsgegevens" bedoelen we informatie die jou of een andere persoon identificeert of daar redelijkerwijs aan gekoppeld kan worden. Informatie die anoniem is verzameld of zo is geanonimiseerd dat deze jou niet kan identificeren of redelijkerwijs niet aan jou gekoppeld kan worden, valt hier niet onder. Afhankelijk van hoe je de Diensten gebruikt, waar je woont en wat de toepasselijke wetgeving toestaat of vereist, kunnen we de volgende categorieën persoonsgegevens verzamelen of verwerken, inclusief conclusies die we uit deze persoonsgegevens trekken:`,
        [
          `**Contactgegevens**, waaronder je naam, adres, factuuradres, verzendadres, telefoonnummer en e-mailadres.`,
          `**Financiële gegevens**, waaronder creditcard-, betaalpas- en rekeningnummers, betaalkaartgegevens, gegevens van financiële rekeningen, transactiegegevens, betaalwijze, betalingsbevestiging en andere betaalgegevens.`,
          `**Accountgegevens**, waaronder je gebruikersnaam, wachtwoord, beveiligingsvragen, voorkeuren en instellingen.`,
          `**Transactiegegevens**, waaronder de artikelen die je bekijkt, in je winkelwagen legt, aan je verlanglijst toevoegt, koopt, retourneert, ruilt of annuleert, en je eerdere transacties.`,
          `**Communicatie met ons**, waaronder de informatie die je in je berichten aan ons opneemt, bijvoorbeeld wanneer je een vraag stelt aan de klantenservice.`,
          `**Apparaatgegevens**, waaronder informatie over je apparaat, browser of netwerkverbinding, je IP-adres en andere unieke identificatiegegevens.`,
          `**Gebruiksgegevens**, waaronder informatie over je interactie met de Diensten, zoals hoe en wanneer je de Diensten gebruikt of erin navigeert.`,
        ],
      ],
    },
    {
      title: "Bronnen van persoonsgegevens",
      blocks: [
        `We kunnen persoonsgegevens verzamelen uit de volgende bronnen:`,
        [
          `**Rechtstreeks van jou**, onder andere wanneer je een account aanmaakt, de Diensten bezoekt of gebruikt, met ons communiceert of ons op een andere manier je persoonsgegevens geeft;`,
          `**Automatisch via de Diensten**, onder andere van je apparaat wanneer je onze producten of diensten gebruikt of onze websites bezoekt, en door het gebruik van cookies en vergelijkbare technologieën;`,
          `**Van onze dienstverleners**, onder andere wanneer we hen inschakelen om bepaalde technologie mogelijk te maken en wanneer zij namens ons je persoonsgegevens verzamelen of verwerken;`,
          `**Van onze partners of andere derden.**`,
        ],
      ],
    },
    {
      title: "Hoe wij je persoonsgegevens gebruiken",
      blocks: [
        `Afhankelijk van hoe je met ons omgaat of welke Diensten je gebruikt, kunnen we persoonsgegevens voor de volgende doeleinden gebruiken:`,
        [
          `**De Diensten leveren, afstemmen en verbeteren.** We gebruiken je persoonsgegevens om je de Diensten te leveren, onder andere om onze overeenkomst met jou uit te voeren, je betalingen te verwerken, je bestellingen af te handelen, je voorkeuren en de artikelen waarin je geïnteresseerd bent te onthouden, je meldingen over je account te sturen, aankopen, retouren, ruilingen of andere transacties te verwerken, je account aan te maken, te onderhouden en te beheren, verzending te regelen, retouren en ruilingen mogelijk te maken, je beoordelingen te laten plaatsen en een persoonlijke winkelervaring voor je te creëren, zoals het aanbevelen van producten die bij je aankopen passen. Dit kan ook inhouden dat we je persoonsgegevens gebruiken om de Diensten beter af te stemmen en te verbeteren.`,
          `**Marketing en advertenties.** We gebruiken je persoonsgegevens voor marketing- en promotiedoeleinden, zoals het versturen van marketing-, reclame- en promotieberichten per e-mail, sms of post, en om je online advertenties te tonen voor producten of diensten in de Diensten of op andere websites, onder andere op basis van artikelen die je eerder hebt gekocht of in je winkelwagen hebt gelegd en andere activiteiten in de Diensten.`,
          `**Beveiliging en fraudepreventie.** We gebruiken je persoonsgegevens om je account te verifiëren, een veilige betaal- en winkelervaring te bieden, mogelijke frauduleuze, illegale, onveilige of kwaadwillige activiteiten op te sporen, te onderzoeken of ertegen op te treden, de openbare veiligheid te beschermen en onze diensten te beveiligen. Als je ervoor kiest de Diensten te gebruiken en een account te registreren, ben je zelf verantwoordelijk voor het veilig bewaren van je inloggegevens. We raden je sterk aan je gebruikersnaam, wachtwoord of andere toegangsgegevens met niemand te delen.`,
          `**Communicatie met jou.** We gebruiken je persoonsgegevens om je klantenservice te bieden, op je te reageren, je effectief van dienst te zijn en onze zakelijke relatie met jou te onderhouden.`,
          `**Juridische redenen.** We gebruiken je persoonsgegevens om te voldoen aan de toepasselijke wetgeving of te reageren op geldige juridische procedures, waaronder verzoeken van wetshandhavings- of overheidsinstanties, om onderzoek te doen naar of deel te nemen aan civiele bewijsverzameling, mogelijke of lopende rechtszaken of andere juridische procedures op tegenspraak, en om mogelijke schendingen van onze voorwaarden of ons beleid te onderzoeken of deze te handhaven.`,
          `**Sms-berichten.** Als je je aanmeldt om sms-berichten van ons te ontvangen, gebruiken we je mobiele nummer om je sms-berichten te sturen in overeenstemming met de toestemming die je hebt gegeven. Tenzij anders vermeld in de betreffende toestemmingsverklaring, geldt elke toestemming die Wellsleep-Sensowell krijgt voor het versturen van tekstberichten (bijv. sms, mms, RCS) specifiek voor tekstberichten die door of namens Wellsleep-Sensowell en de betreffende diensten worden verstuurd. We verkopen, verhuren of delen je sms-toestemming niet met derden, behalve met aanbieders die ons helpen ons sms-programma uit te voeren. Deze aanbieders mogen je toestemmingsgegevens gebruiken om het programma te beheren namens de bedrijven waarvoor je toestemming geldt, maar niet als toestemming voor hun eigen sms-marketing.`,
        ],
      ],
    },
    {
      title: "Hoe wij persoonsgegevens delen",
      blocks: [
        `In bepaalde omstandigheden kunnen we je persoonsgegevens voor legitieme doeleinden met derden delen, met inachtneming van dit Privacybeleid. Dit kan onder andere gebeuren:`,
        [
          `Met Shopify, leveranciers en andere derden die namens ons diensten uitvoeren (bijv. IT-beheer, betalingsverwerking, data-analyse, klantenservice, cloudopslag, orderafhandeling en verzending).`,
          `Met zakelijke en marketingpartners om marketingdiensten te leveren en aan jou te adverteren. We gebruiken bijvoorbeeld Shopify om gepersonaliseerde advertenties met diensten van derden te ondersteunen, op basis van je online activiteit bij verschillende verkopers en websites. Onze zakelijke en marketingpartners gebruiken je gegevens in overeenstemming met hun eigen privacyverklaringen. Afhankelijk van waar je woont, kun je het recht hebben om ons op te dragen geen informatie over jou te delen om je gerichte advertenties en marketing te tonen op basis van je online activiteit bij verschillende verkopers en websites.`,
          `Wanneer je ons opdraagt of vraagt om bepaalde informatie met derden te delen, of daar op een andere manier toestemming voor geeft, bijvoorbeeld om producten naar je te verzenden of door je gebruik van socialmediawidgets of inlogintegraties.`,
          `Met onze gelieerde ondernemingen of op een andere manier binnen onze bedrijfsgroep.`,
          `In verband met een zakelijke transactie zoals een fusie of faillissement, om te voldoen aan toepasselijke wettelijke verplichtingen (waaronder het reageren op dagvaardingen, huiszoekingsbevelen en vergelijkbare verzoeken), om toepasselijke servicevoorwaarden of beleidsregels te handhaven, en om de Diensten, onze rechten en de rechten van onze gebruikers of anderen te beschermen of te verdedigen.`,
        ],
      ],
    },
    {
      title: "Relatie met Shopify",
      blocks: [
        `De Diensten worden gehost door Shopify, dat persoonsgegevens over je toegang tot en gebruik van de Diensten verzamelt en verwerkt om de Diensten voor jou te leveren en te verbeteren. Informatie die je via de Diensten verstrekt, wordt doorgegeven aan en gedeeld met Shopify en met derden die zich in andere landen kunnen bevinden dan waar jij woont, om de Diensten voor jou te leveren en te verbeteren. Daarnaast gebruiken we, om ons bedrijf te helpen beschermen, laten groeien en verbeteren, bepaalde uitgebreide functies van Shopify die gegevens en informatie bevatten uit je interacties met onze Winkel, met andere verkopers en met Shopify. Om deze uitgebreide functies te bieden, kan Shopify gebruikmaken van persoonsgegevens die zijn verzameld over je interacties met onze winkel, met andere verkopers en met Shopify. In deze gevallen is Shopify verantwoordelijk voor de verwerking van je persoonsgegevens, waaronder het reageren op je verzoeken om je rechten uit te oefenen met betrekking tot het gebruik van je persoonsgegevens voor deze doeleinden. Voor meer informatie over hoe Shopify je persoonsgegevens gebruikt en welke rechten je hebt, kun je het [privacybeleid voor consumenten van Shopify](https://www.shopify.com/legal/privacy/app-users) bekijken. Afhankelijk van waar je woont, kun je bepaalde rechten met betrekking tot je persoonsgegevens hier uitoefenen: [Shopify-privacyportaal](https://privacy.shopify.com/en).`,
      ],
    },
    {
      title: "Websites en links van derden",
      blocks: [
        `De Diensten kunnen links bevatten naar websites of andere online platforms die door derden worden beheerd. Als je links volgt naar sites die niet aan ons gelieerd zijn of niet door ons worden beheerd, moet je hun privacy- en beveiligingsbeleid en andere voorwaarden doornemen. We geven geen garantie voor en zijn niet verantwoordelijk voor de privacy of beveiliging van zulke sites, waaronder de juistheid, volledigheid of betrouwbaarheid van informatie op deze sites. Informatie die je op openbare of semi-openbare plekken verstrekt, waaronder informatie die je deelt op sociale netwerken van derden, kan ook zichtbaar zijn voor andere gebruikers van de Diensten en/of gebruikers van die platforms van derden, zonder beperking op het gebruik ervan door ons of door een derde. Dat wij zulke links opnemen, betekent op zichzelf niet dat wij de inhoud van zulke platforms of hun eigenaren of beheerders onderschrijven, behalve zoals vermeld in de Diensten.`,
      ],
    },
    {
      title: "Gegevens van kinderen",
      blocks: [
        `De Diensten zijn niet bedoeld voor gebruik door kinderen, en we verzamelen niet bewust persoonsgegevens over kinderen die in jouw rechtsgebied minderjarig zijn. Als je de ouder of voogd bent van een kind dat ons persoonsgegevens heeft verstrekt, kun je via de onderstaande contactgegevens contact met ons opnemen om te vragen deze te verwijderen. Op de Ingangsdatum van dit Privacybeleid is ons niet daadwerkelijk bekend dat wij persoonsgegevens van personen jonger dan 16 jaar "delen" of "verkopen" (zoals deze termen in de toepasselijke wetgeving zijn gedefinieerd).`,
      ],
    },
    {
      title: "Beveiliging en bewaring van je gegevens",
      blocks: [
        `Houd er rekening mee dat geen enkele beveiligingsmaatregel perfect of ondoordringbaar is, en dat we geen "perfecte beveiliging" kunnen garanderen. Daarnaast is informatie die je naar ons stuurt mogelijk niet veilig tijdens de verzending. We raden je aan geen onveilige kanalen te gebruiken om gevoelige of vertrouwelijke informatie met ons te delen.`,
        `Hoe lang we je persoonsgegevens bewaren, hangt af van verschillende factoren, zoals of we de gegevens nodig hebben om je account te onderhouden, je Diensten te leveren, aan wettelijke verplichtingen te voldoen, geschillen op te lossen of andere toepasselijke overeenkomsten en beleidsregels te handhaven.`,
      ],
    },
    {
      title: "Je rechten en keuzes",
      blocks: [
        `Afhankelijk van waar je woont, kun je enkele of alle onderstaande rechten hebben met betrekking tot je persoonsgegevens. Deze rechten zijn echter niet absoluut, gelden mogelijk alleen in bepaalde omstandigheden en in sommige gevallen kunnen we je verzoek afwijzen voor zover de wet dat toestaat.`,
        [
          `**Recht op inzage / informatie.** Je kunt het recht hebben om inzage te vragen in de persoonsgegevens die wij over jou hebben.`,
          `**Recht op verwijdering.** Je kunt het recht hebben om ons te vragen de persoonsgegevens die wij over jou bewaren te verwijderen.`,
          `**Recht op correctie.** Je kunt het recht hebben om ons te vragen onjuiste persoonsgegevens die wij over jou bewaren te corrigeren.`,
          `**Recht op overdraagbaarheid.** Je kunt het recht hebben om een kopie te ontvangen van de persoonsgegevens die wij over jou hebben en om ons te vragen deze aan een derde over te dragen, in bepaalde omstandigheden en met bepaalde uitzonderingen.`,
          `**Communicatievoorkeuren beheren.** We kunnen je promotionele e-mails sturen. Je kunt je hiervoor op elk moment afmelden via de afmeldoptie in onze e-mails aan jou. Als je je afmeldt, kunnen we je nog steeds niet-promotionele e-mails sturen, bijvoorbeeld over je account of bestellingen die je hebt geplaatst.`,
        ],
        `Als je in het VK of de Europese Economische Ruimte woont, kun je naast de bovenstaande rechten ook de volgende rechten uitoefenen, met inachtneming van de uitzonderingen en beperkingen in de lokale wetgeving:`,
        [
          `**Bezwaar tegen verwerking en beperking van verwerking:** Je kunt het recht hebben om ons te vragen de verwerking van persoonsgegevens voor bepaalde doeleinden te stoppen of te beperken.`,
          `**Intrekking van toestemming:** Wanneer we je persoonsgegevens verwerken op basis van toestemming, heb je het recht om deze toestemming in te trekken. Als je je toestemming intrekt, heeft dit geen invloed op de rechtmatigheid van de verwerking op basis van je toestemming vóór de intrekking.`,
        ],
        `Je kunt deze rechten uitoefenen waar dit in de Diensten is aangegeven of door contact met ons op te nemen via de onderstaande contactgegevens. Voor meer informatie over hoe Shopify je persoonsgegevens gebruikt en welke rechten je hebt, waaronder rechten met betrekking tot gegevens die door Shopify worden verwerkt, kun je terecht op [https://privacy.shopify.com/en](https://privacy.shopify.com/en).`,
        `We zullen je niet benadelen omdat je een van deze rechten uitoefent. Mogelijk moeten we je identiteit verifiëren voordat we je verzoeken kunnen verwerken, zoals toegestaan of vereist door de toepasselijke wetgeving. In overeenstemming met de toepasselijke wetgeving kun je een gemachtigde aanwijzen om namens jou verzoeken in te dienen om je rechten uit te oefenen. Voordat we zo'n verzoek van een gemachtigde accepteren, vragen we de gemachtigde om bewijs dat je hem of haar hebt gemachtigd om namens jou te handelen, en mogelijk moet je je identiteit rechtstreeks bij ons verifiëren. We reageren tijdig op je verzoek, zoals vereist door de toepasselijke wetgeving.`,
      ],
    },
    {
      title: "Klachten",
      blocks: [
        `Als je klachten hebt over hoe wij je persoonsgegevens verwerken, neem dan contact met ons op via de onderstaande contactgegevens. Afhankelijk van waar je woont, kun je het recht hebben om bezwaar te maken tegen onze beslissing door contact met ons op te nemen via de onderstaande contactgegevens, of om je klacht in te dienen bij je lokale gegevensbeschermingsautoriteit. Voor de EER vind je de lijst met toezichthoudende autoriteiten voor gegevensbescherming [hier](https://www.edpb.europa.eu/about-edpb/about-edpb/members_en).`,
      ],
    },
    {
      title: "Internationale doorgifte",
      blocks: [
        `Houd er rekening mee dat we je persoonsgegevens kunnen doorgeven, opslaan en verwerken buiten het land waar je woont.`,
        `Als we je persoonsgegevens doorgeven buiten de Europese Economische Ruimte of het Verenigd Koninkrijk, maken we gebruik van erkende doorgiftemechanismen zoals de standaardcontractbepalingen van de Europese Commissie, of gelijkwaardige overeenkomsten van de bevoegde autoriteit van het VK, voor zover relevant, tenzij de gegevens worden doorgegeven aan een land waarvan is vastgesteld dat het een passend beschermingsniveau biedt.`,
      ],
    },
    {
      title: "Wijzigingen in dit privacybeleid",
      blocks: [
        `We kunnen dit Privacybeleid van tijd tot tijd bijwerken, onder andere om wijzigingen in onze werkwijze te verwerken of om andere operationele, juridische of regelgevende redenen. We plaatsen het herziene Privacybeleid op deze website, passen de datum bij "Laatst bijgewerkt" aan en informeren je zoals vereist door de toepasselijke wetgeving.`,
      ],
    },
    {
      title: "Contact",
      blocks: [
        `Heb je vragen over onze privacypraktijken of dit Privacybeleid, of wil je een van je rechten uitoefenen? Stuur ons dan een e-mail via [info@abiholding.nl](mailto:info@abiholding.nl). Onze andere contactgegevens vind je in ons [beleid voor contactgegevens](/contact). Voor de toepasselijke wetgeving inzake gegevensbescherming zijn wij de verwerkingsverantwoordelijke voor je persoonsgegevens.`,
      ],
    },
  ],
};

const de: Policy = {
  title: "Datenschutzerklärung",
  updated: "Zuletzt aktualisiert: 22. Dezember 2026",
  intro: [
    `Wellsleep-Sensowell betreibt diesen Shop und diese Website, einschließlich aller zugehörigen Informationen, Inhalte, Funktionen, Tools, Produkte und Dienstleistungen, um dir als Kunde ein sorgfältig gestaltetes Einkaufserlebnis zu bieten (die "Dienste"). Wellsleep-Sensowell wird mit Shopify betrieben, wodurch wir dir die Dienste bereitstellen können. Diese Datenschutzerklärung beschreibt, wie wir deine personenbezogenen Daten erheben, verwenden und offenlegen, wenn du die Dienste besuchst oder nutzt, über sie einen Kauf oder eine andere Transaktion tätigst oder anderweitig mit uns kommunizierst. Bei einem Widerspruch zwischen unseren Nutzungsbedingungen und dieser Datenschutzerklärung ist diese Datenschutzerklärung für die Erhebung, Verarbeitung und Offenlegung deiner personenbezogenen Daten maßgeblich.`,
    `Bitte lies diese Datenschutzerklärung sorgfältig durch. Indem du die Dienste nutzt und auf sie zugreifst, bestätigst du, dass du diese Datenschutzerklärung gelesen hast und die Erhebung, Verwendung und Offenlegung deiner Daten, wie in dieser Datenschutzerklärung beschrieben, verstehst.`,
  ],
  sections: [
    {
      title: "Personenbezogene Daten, die wir erheben oder verarbeiten",
      blocks: [
        `Mit "personenbezogenen Daten" meinen wir Informationen, die dich oder eine andere Person identifizieren oder vernünftigerweise mit dir oder einer anderen Person in Verbindung gebracht werden können. Nicht dazu gehören Informationen, die anonym erhoben oder so anonymisiert wurden, dass sie dich nicht identifizieren oder vernünftigerweise nicht mit dir in Verbindung gebracht werden können. Je nachdem, wie du die Dienste nutzt, wo du lebst und was nach geltendem Recht erlaubt oder vorgeschrieben ist, können wir die folgenden Kategorien personenbezogener Daten erheben oder verarbeiten, einschließlich Schlussfolgerungen, die wir aus diesen Daten ziehen:`,
        [
          `**Kontaktdaten**, einschließlich deines Namens, deiner Adresse, Rechnungsadresse, Lieferadresse, Telefonnummer und E-Mail-Adresse.`,
          `**Finanzdaten**, einschließlich Kreditkarten-, Debitkarten- und Kontonummern, Zahlungskartendaten, Finanzkontodaten, Transaktionsdetails, Zahlungsart, Zahlungsbestätigung und anderer Zahlungsdetails.`,
          `**Kontodaten**, einschließlich deines Benutzernamens, Passworts, deiner Sicherheitsfragen, Präferenzen und Einstellungen.`,
          `**Transaktionsdaten**, einschließlich der Artikel, die du ansiehst, in den Warenkorb legst, auf deine Wunschliste setzt, kaufst, zurückgibst, umtauschst oder stornierst, sowie deiner früheren Transaktionen.`,
          `**Kommunikation mit uns**, einschließlich der Informationen, die du uns in deiner Kommunikation mitteilst, zum Beispiel bei einer Anfrage an den Kundenservice.`,
          `**Gerätedaten**, einschließlich Informationen über dein Gerät, deinen Browser oder deine Netzwerkverbindung, deine IP-Adresse und andere eindeutige Kennungen.`,
          `**Nutzungsdaten**, einschließlich Informationen über deine Interaktion mit den Diensten, zum Beispiel wie und wann du die Dienste nutzt oder in ihnen navigierst.`,
        ],
      ],
    },
    {
      title: "Quellen personenbezogener Daten",
      blocks: [
        `Wir können personenbezogene Daten aus den folgenden Quellen erheben:`,
        [
          `**Direkt von dir**, unter anderem wenn du ein Konto erstellst, die Dienste besuchst oder nutzt, mit uns kommunizierst oder uns deine personenbezogenen Daten anderweitig mitteilst;`,
          `**Automatisch über die Dienste**, unter anderem von deinem Gerät, wenn du unsere Produkte oder Dienstleistungen nutzt oder unsere Websites besuchst, sowie durch den Einsatz von Cookies und ähnlichen Technologien;`,
          `**Von unseren Dienstleistern**, unter anderem wenn wir sie beauftragen, bestimmte Technologien bereitzustellen, und wenn sie deine personenbezogenen Daten in unserem Auftrag erheben oder verarbeiten;`,
          `**Von unseren Partnern oder anderen Dritten.**`,
        ],
      ],
    },
    {
      title: "Wie wir deine personenbezogenen Daten verwenden",
      blocks: [
        `Je nachdem, wie du mit uns interagierst oder welche Dienste du nutzt, können wir personenbezogene Daten für die folgenden Zwecke verwenden:`,
        [
          `**Bereitstellung, Anpassung und Verbesserung der Dienste.** Wir verwenden deine personenbezogenen Daten, um dir die Dienste bereitzustellen, unter anderem um unseren Vertrag mit dir zu erfüllen, deine Zahlungen zu verarbeiten, deine Bestellungen auszuführen, deine Präferenzen und Artikel, die dich interessieren, zu speichern, dir Benachrichtigungen zu deinem Konto zu senden, Käufe, Rückgaben, Umtausch oder andere Transaktionen abzuwickeln, dein Konto zu erstellen, zu pflegen und anderweitig zu verwalten, den Versand zu organisieren, Rückgaben und Umtausch zu ermöglichen, dir das Veröffentlichen von Bewertungen zu ermöglichen und ein individuelles Einkaufserlebnis für dich zu schaffen, etwa durch Produktempfehlungen passend zu deinen Käufen. Dazu kann auch gehören, dass wir deine personenbezogenen Daten verwenden, um die Dienste besser anzupassen und zu verbessern.`,
          `**Marketing und Werbung.** Wir verwenden deine personenbezogenen Daten für Marketing- und Werbezwecke, zum Beispiel um dir Marketing-, Werbe- und Aktionsmitteilungen per E-Mail, Textnachricht oder Post zu senden und dir in den Diensten oder auf anderen Websites Online-Werbung für Produkte oder Dienstleistungen anzuzeigen, unter anderem auf Grundlage von Artikeln, die du zuvor gekauft oder in den Warenkorb gelegt hast, und anderer Aktivitäten in den Diensten.`,
          `**Sicherheit und Betrugsprävention.** Wir verwenden deine personenbezogenen Daten, um dein Konto zu authentifizieren, ein sicheres Zahlungs- und Einkaufserlebnis zu bieten, mögliche betrügerische, illegale, unsichere oder böswillige Aktivitäten zu erkennen, zu untersuchen oder dagegen vorzugehen, die öffentliche Sicherheit zu schützen und unsere Dienste zu sichern. Wenn du die Dienste nutzt und ein Konto registrierst, bist du dafür verantwortlich, deine Zugangsdaten sicher aufzubewahren. Wir empfehlen dir dringend, deinen Benutzernamen, dein Passwort oder andere Zugangsdaten an niemanden weiterzugeben.`,
          `**Kommunikation mit dir.** Wir verwenden deine personenbezogenen Daten, um dir Kundenservice zu bieten, auf deine Anliegen einzugehen, dir wirksame Dienste bereitzustellen und unsere Geschäftsbeziehung mit dir zu pflegen.`,
          `**Rechtliche Gründe.** Wir verwenden deine personenbezogenen Daten, um geltendes Recht einzuhalten oder auf gültige rechtliche Verfahren zu reagieren, einschließlich Anfragen von Strafverfolgungs- oder Regierungsbehörden, um zivilrechtliche Beweiserhebungen, mögliche oder laufende Rechtsstreitigkeiten oder andere streitige Gerichtsverfahren zu untersuchen oder daran teilzunehmen, und um mögliche Verstöße gegen unsere Bedingungen oder Richtlinien zu untersuchen oder diese durchzusetzen.`,
          `**Textnachrichten.** Wenn du dich für den Empfang von Textnachrichten von uns anmeldest, verwenden wir deine Mobilfunknummer, um dir Textnachrichten gemäß deiner erteilten Einwilligung zu senden. Sofern in der jeweiligen Einwilligungserklärung nicht anders angegeben, gelten alle Einwilligungen, die Wellsleep-Sensowell für den Versand von Textnachrichten (z. B. SMS, MMS, RCS) einholt, ausschließlich für Textnachrichten, die von oder im Namen von Wellsleep-Sensowell und den betreffenden Diensten gesendet werden. Wir verkaufen, vermieten oder teilen deine SMS-Einwilligung nicht mit Dritten, außer mit Anbietern, die uns beim Betrieb unseres Textnachrichtenprogramms unterstützen. Diese Anbieter dürfen deine Einwilligungsdaten verwenden, um das Programm im Namen der von deiner Einwilligung erfassten Unternehmen zu verwalten, nicht jedoch als Einwilligung für ihr eigenes SMS-Marketing.`,
        ],
      ],
    },
    {
      title: "Wie wir personenbezogene Daten offenlegen",
      blocks: [
        `Unter bestimmten Umständen können wir deine personenbezogenen Daten für legitime Zwecke gemäß dieser Datenschutzerklärung an Dritte weitergeben. Dazu kann es unter anderem kommen:`,
        [
          `Gegenüber Shopify, Anbietern und anderen Dritten, die in unserem Auftrag Dienstleistungen erbringen (z. B. IT-Verwaltung, Zahlungsabwicklung, Datenanalyse, Kundenservice, Cloud-Speicherung, Auftragsabwicklung und Versand).`,
          `Gegenüber Geschäfts- und Marketingpartnern, um Marketingdienste zu erbringen und dir Werbung anzuzeigen. Wir nutzen zum Beispiel Shopify, um personalisierte Werbung mit Diensten von Drittanbietern auf Grundlage deiner Online-Aktivitäten bei verschiedenen Händlern und Websites zu unterstützen. Unsere Geschäfts- und Marketingpartner verwenden deine Daten gemäß ihren eigenen Datenschutzhinweisen. Je nachdem, wo du wohnst, hast du möglicherweise das Recht, uns anzuweisen, keine Informationen über dich weiterzugeben, um dir gezielte Werbung und Marketing auf Grundlage deiner Online-Aktivitäten bei verschiedenen Händlern und Websites anzuzeigen.`,
          `Wenn du uns anweist oder bittest, bestimmte Informationen an Dritte weiterzugeben, oder anderweitig darin einwilligst, zum Beispiel um dir Produkte zu liefern oder durch deine Nutzung von Social-Media-Widgets oder Login-Integrationen.`,
          `Gegenüber unseren verbundenen Unternehmen oder anderweitig innerhalb unserer Unternehmensgruppe.`,
          `Im Zusammenhang mit einer geschäftlichen Transaktion wie einer Fusion oder Insolvenz, zur Erfüllung geltender rechtlicher Verpflichtungen (einschließlich der Reaktion auf Vorladungen, Durchsuchungsbeschlüsse und ähnliche Anfragen), zur Durchsetzung geltender Nutzungsbedingungen oder Richtlinien sowie zum Schutz oder zur Verteidigung der Dienste, unserer Rechte und der Rechte unserer Nutzer oder anderer.`,
        ],
      ],
    },
    {
      title: "Beziehung zu Shopify",
      blocks: [
        `Die Dienste werden von Shopify gehostet. Shopify erhebt und verarbeitet personenbezogene Daten über deinen Zugriff auf die Dienste und deren Nutzung, um die Dienste für dich bereitzustellen und zu verbessern. Informationen, die du über die Dienste übermittelst, werden an Shopify sowie an Dritte, die sich in anderen Ländern als deinem Wohnsitzland befinden können, übertragen und mit ihnen geteilt, um die Dienste für dich bereitzustellen und zu verbessern. Um unser Unternehmen zu schützen, auszubauen und zu verbessern, nutzen wir außerdem bestimmte erweiterte Funktionen von Shopify, die Daten und Informationen aus deinen Interaktionen mit unserem Shop, mit anderen Händlern und mit Shopify einbeziehen. Um diese erweiterten Funktionen bereitzustellen, kann Shopify personenbezogene Daten verwenden, die über deine Interaktionen mit unserem Shop, mit anderen Händlern und mit Shopify erhoben wurden. In diesen Fällen ist Shopify für die Verarbeitung deiner personenbezogenen Daten verantwortlich, einschließlich der Beantwortung deiner Anfragen zur Ausübung deiner Rechte in Bezug auf die Verwendung deiner personenbezogenen Daten für diese Zwecke. Mehr darüber, wie Shopify deine personenbezogenen Daten verwendet und welche Rechte du möglicherweise hast, erfährst du in der [Datenschutzerklärung von Shopify für Verbraucher](https://www.shopify.com/legal/privacy/app-users). Je nachdem, wo du lebst, kannst du bestimmte Rechte in Bezug auf deine personenbezogenen Daten hier ausüben: [Shopify-Datenschutzportal](https://privacy.shopify.com/en).`,
      ],
    },
    {
      title: "Websites und Links Dritter",
      blocks: [
        `Die Dienste können Links zu Websites oder anderen Online-Plattformen enthalten, die von Dritten betrieben werden. Wenn du Links zu Websites folgst, die nicht mit uns verbunden sind oder nicht von uns kontrolliert werden, solltest du deren Datenschutz- und Sicherheitsrichtlinien sowie andere Geschäftsbedingungen lesen. Wir übernehmen keine Garantie und keine Verantwortung für den Datenschutz oder die Sicherheit solcher Websites, einschließlich der Richtigkeit, Vollständigkeit oder Zuverlässigkeit der dort gefundenen Informationen. Informationen, die du an öffentlichen oder halböffentlichen Orten bereitstellst, einschließlich Informationen, die du auf sozialen Netzwerken Dritter teilst, können auch für andere Nutzer der Dienste und/oder Nutzer dieser Plattformen Dritter sichtbar sein, ohne Einschränkung hinsichtlich ihrer Verwendung durch uns oder durch Dritte. Die Aufnahme solcher Links bedeutet für sich genommen keine Billigung der Inhalte auf diesen Plattformen oder ihrer Eigentümer oder Betreiber, sofern in den Diensten nicht anders angegeben.`,
      ],
    },
    {
      title: "Daten von Kindern",
      blocks: [
        `Die Dienste sind nicht für die Nutzung durch Kinder bestimmt, und wir erheben nicht wissentlich personenbezogene Daten von Kindern, die in deiner Rechtsordnung minderjährig sind. Wenn du Elternteil oder Vormund eines Kindes bist, das uns personenbezogene Daten mitgeteilt hat, kannst du uns über die unten angegebenen Kontaktdaten kontaktieren und die Löschung verlangen. Zum Datum des Inkrafttretens dieser Datenschutzerklärung haben wir keine tatsächliche Kenntnis davon, dass wir personenbezogene Daten von Personen unter 16 Jahren "weitergeben" oder "verkaufen" (wie diese Begriffe im geltenden Recht definiert sind).`,
      ],
    },
    {
      title: "Sicherheit und Aufbewahrung deiner Daten",
      blocks: [
        `Bitte beachte, dass keine Sicherheitsmaßnahme perfekt oder unüberwindbar ist und wir keine "perfekte Sicherheit" garantieren können. Außerdem sind Informationen, die du uns sendest, während der Übertragung möglicherweise nicht sicher. Wir empfehlen dir, keine unsicheren Kanäle zu verwenden, um uns sensible oder vertrauliche Informationen mitzuteilen.`,
        `Wie lange wir deine personenbezogenen Daten aufbewahren, hängt von verschiedenen Faktoren ab, zum Beispiel davon, ob wir die Daten benötigen, um dein Konto zu führen, dir Dienste bereitzustellen, rechtliche Verpflichtungen zu erfüllen, Streitigkeiten beizulegen oder andere geltende Verträge und Richtlinien durchzusetzen.`,
      ],
    },
    {
      title: "Deine Rechte und Wahlmöglichkeiten",
      blocks: [
        `Je nachdem, wo du lebst, stehen dir in Bezug auf deine personenbezogenen Daten möglicherweise einige oder alle der unten aufgeführten Rechte zu. Diese Rechte sind jedoch nicht absolut, gelten möglicherweise nur unter bestimmten Umständen, und in bestimmten Fällen können wir deine Anfrage ablehnen, soweit dies gesetzlich zulässig ist.`,
        [
          `**Recht auf Auskunft / Kenntnis.** Du hast möglicherweise das Recht, Auskunft über die personenbezogenen Daten zu verlangen, die wir über dich gespeichert haben.`,
          `**Recht auf Löschung.** Du hast möglicherweise das Recht, von uns die Löschung der personenbezogenen Daten zu verlangen, die wir über dich führen.`,
          `**Recht auf Berichtigung.** Du hast möglicherweise das Recht, von uns die Berichtigung unrichtiger personenbezogener Daten zu verlangen, die wir über dich führen.`,
          `**Recht auf Datenübertragbarkeit.** Du hast möglicherweise das Recht, eine Kopie der personenbezogenen Daten zu erhalten, die wir über dich gespeichert haben, und unter bestimmten Umständen und mit bestimmten Ausnahmen zu verlangen, dass wir sie an Dritte übertragen.`,
          `**Verwaltung der Kommunikationspräferenzen.** Wir können dir Werbe-E-Mails senden. Du kannst sie jederzeit über die Abmeldeoption in unseren E-Mails abbestellen. Wenn du dich abmeldest, können wir dir weiterhin E-Mails ohne Werbung senden, zum Beispiel zu deinem Konto oder zu Bestellungen, die du aufgegeben hast.`,
        ],
        `Wenn du im Vereinigten Königreich oder im Europäischen Wirtschaftsraum wohnst, kannst du vorbehaltlich der Ausnahmen und Einschränkungen des örtlichen Rechts zusätzlich zu den oben genannten Rechten die folgenden Rechte ausüben:`,
        [
          `**Widerspruch gegen die Verarbeitung und Einschränkung der Verarbeitung:** Du hast möglicherweise das Recht, von uns zu verlangen, dass wir die Verarbeitung personenbezogener Daten für bestimmte Zwecke einstellen oder einschränken.`,
          `**Widerruf der Einwilligung:** Wenn wir deine personenbezogenen Daten auf Grundlage einer Einwilligung verarbeiten, hast du das Recht, diese Einwilligung zu widerrufen. Der Widerruf berührt nicht die Rechtmäßigkeit der Verarbeitung, die auf Grundlage deiner Einwilligung vor dem Widerruf erfolgt ist.`,
        ],
        `Du kannst diese Rechte dort ausüben, wo dies in den Diensten angegeben ist, oder indem du uns über die unten angegebenen Kontaktdaten kontaktierst. Mehr darüber, wie Shopify deine personenbezogenen Daten verwendet und welche Rechte du möglicherweise hast, einschließlich der Rechte in Bezug auf von Shopify verarbeitete Daten, erfährst du unter [https://privacy.shopify.com/en](https://privacy.shopify.com/en).`,
        `Wir werden dich nicht benachteiligen, wenn du eines dieser Rechte ausübst. Möglicherweise müssen wir deine Identität überprüfen, bevor wir deine Anfragen bearbeiten können, soweit dies nach geltendem Recht zulässig oder vorgeschrieben ist. Gemäß geltendem Recht kannst du eine bevollmächtigte Person benennen, die in deinem Namen Anfragen zur Ausübung deiner Rechte stellt. Bevor wir eine solche Anfrage annehmen, verlangen wir von der bevollmächtigten Person einen Nachweis, dass du sie bevollmächtigt hast, in deinem Namen zu handeln, und möglicherweise musst du deine Identität direkt bei uns bestätigen. Wir beantworten deine Anfrage zeitnah, wie es das geltende Recht vorschreibt.`,
      ],
    },
    {
      title: "Beschwerden",
      blocks: [
        `Wenn du Beschwerden darüber hast, wie wir deine personenbezogenen Daten verarbeiten, kontaktiere uns bitte über die unten angegebenen Kontaktdaten. Je nachdem, wo du lebst, hast du möglicherweise das Recht, unsere Entscheidung anzufechten, indem du uns über die unten angegebenen Kontaktdaten kontaktierst, oder deine Beschwerde bei deiner örtlichen Datenschutzbehörde einzureichen. Für den EWR findest du die Liste der Datenschutzaufsichtsbehörden [hier](https://www.edpb.europa.eu/about-edpb/about-edpb/members_en).`,
      ],
    },
    {
      title: "Internationale Datenübermittlungen",
      blocks: [
        `Bitte beachte, dass wir deine personenbezogenen Daten außerhalb des Landes, in dem du lebst, übermitteln, speichern und verarbeiten können.`,
        `Wenn wir deine personenbezogenen Daten aus dem Europäischen Wirtschaftsraum oder dem Vereinigten Königreich übermitteln, stützen wir uns auf anerkannte Übermittlungsmechanismen wie die Standardvertragsklauseln der Europäischen Kommission oder gegebenenfalls gleichwertige Verträge der zuständigen Behörde des Vereinigten Königreichs, es sei denn, die Daten werden in ein Land übermittelt, für das ein angemessenes Schutzniveau festgestellt wurde.`,
      ],
    },
    {
      title: "Änderungen dieser Datenschutzerklärung",
      blocks: [
        `Wir können diese Datenschutzerklärung von Zeit zu Zeit aktualisieren, unter anderem um Änderungen unserer Praktiken zu berücksichtigen oder aus anderen betrieblichen, rechtlichen oder regulatorischen Gründen. Wir veröffentlichen die überarbeitete Datenschutzerklärung auf dieser Website, aktualisieren das Datum bei "Zuletzt aktualisiert" und informieren dich, wie es das geltende Recht vorschreibt.`,
      ],
    },
    {
      title: "Kontakt",
      blocks: [
        `Wenn du Fragen zu unseren Datenschutzpraktiken oder dieser Datenschutzerklärung hast oder eines der dir zustehenden Rechte ausüben möchtest, sende uns bitte eine E-Mail an [info@abiholding.nl](mailto:info@abiholding.nl). Unsere weiteren Kontaktdaten findest du in unserer [Richtlinie zu Kontaktinformationen](/contact). Im Sinne der geltenden Datenschutzgesetze sind wir der Verantwortliche für deine personenbezogenen Daten.`,
      ],
    },
  ],
};

export const privacyPolicy: Record<Language, Policy> = { en, nl, de };
