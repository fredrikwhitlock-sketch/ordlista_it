// ─────────────────────────────────────────────────────────────────────────────
// IT-ordlista — över 120 begrepp förklarade för naturvetare
// Kategorier: Miljö · Versionshantering · DevOps · Moln · Webb & API ·
//             AI/ML · Databaser · Säkerhet · Nätverk · Verktyg · Process · Allmänt
// ─────────────────────────────────────────────────────────────────────────────

const TERMS = [

  // ── MILJÖ ──────────────────────────────────────────────────────────────────
  {
    term: "Dev",
    abbrev: "Development",
    category: "Miljö",
    body: "Utvecklingsmiljön – det är här programmerare skriver och testar kod. Ingen riktig data, inga riktiga användare. Saker får gå sönder här.",
    analogy: "Labbets skissblock. Här gör du försöksuppställningar som du inte vill visa upp än."
  },
  {
    term: "Stage / Staging",
    abbrev: null,
    category: "Miljö",
    body: "En testmiljö som är nästan identisk med produktionen, men inte riktigt live. Används för att kontrollera att allt fungerar korrekt innan man driftsätter till riktiga användare.",
    analogy: "Generalrepetitionen inför premiären – samma scen, same manus, men utan publik."
  },
  {
    term: "Prod / Production",
    abbrev: "Production",
    category: "Miljö",
    body: "Den skarpa miljön som riktiga användare använder. Om något går sönder här märker folk av det omedelbart.",
    analogy: "Det publicerade laboratorieresultatet i en peer-reviewed tidskrift. Inget utrymme för slarvfel."
  },
  {
    term: "QA",
    abbrev: "Quality Assurance",
    category: "Miljö",
    body: "Kvalitetssäkringsmiljö eller -process. Dedikerade testare kontrollerar att koden uppfyller kraven och inte innehåller buggar.",
    analogy: "Peer review-steget innan en artikel godkänns för publicering."
  },
  {
    term: "UAT",
    abbrev: "User Acceptance Testing",
    category: "Miljö",
    body: "Acceptanstestning – verkliga slutanvändare provar systemet och bekräftar att det möter deras behov, innan det sätts i produktion.",
    analogy: "När du låter en forskarkollega reproducera ditt experiment för att se om metodiken håller."
  },
  {
    term: "Local",
    abbrev: null,
    category: "Miljö",
    body: "Din egna dators miljö. Koden körs bara på din maskin och är inte tillgänglig för någon annan.",
    analogy: "Din egna bänk i labbet – bara du ser vad som händer."
  },
  {
    term: "Sandbox",
    abbrev: null,
    category: "Miljö",
    body: "En isolerad testmiljö där man kan experimentera fritt utan att påverka andra system. Ofta används för att testa integration med externa tjänster.",
    analogy: "En karantän-kuvös – vad som sker inuti påverkar inte resten av labbet."
  },

  // ── VERSIONSHANTERING ──────────────────────────────────────────────────────
  {
    term: "Git",
    abbrev: null,
    category: "Versionshantering",
    body: "Det vanligaste verktyget för versionshantering av kod. Spårar alla ändringar, vem som gjort dem och när – och låter flera personer arbeta på samma kodbas utan att skriva över varandras arbete.",
    analogy: "Som en labbok med obegränsad ångra-knapp och automatisk logg över alla ändringar, som dessutom kan mergas med kollegors labbböcker."
  },
  {
    term: "GitLab",
    abbrev: null,
    category: "Versionshantering",
    body: "En plattform som huserar Git-repon och dessutom erbjuder CI/CD, ärendehantering och kodgranskning – allt på en och samma ställe. Kan installeras på egna servrar.",
    analogy: "Som ett komplett forskningslaboratorium-hanteringssystem: versionshanterar data, kör analyser automatiskt och hanterar kollegornas kommentarer."
  },
  {
    term: "GitHub",
    abbrev: null,
    category: "Versionshantering",
    body: "Microsofts molntjänst för Git-repon. Världens största plats för öppen källkod. Liknar GitLab men är mer populär för open source-projekt.",
    analogy: "ArXiv för kod – en publik plats där vem som helst kan läsa, kopiera och bidra till projekt."
  },
  {
    term: "Repository (repo)",
    abbrev: null,
    category: "Versionshantering",
    body: "En mapp som Git håller koll på – innehåller hela projektets kod och historik.",
    analogy: "En projektmapp med fullständig revisionshistorik för varje ändrad fil."
  },
  {
    term: "Commit",
    abbrev: null,
    category: "Versionshantering",
    body: "En sparad ögonblicksbild av koden. Varje commit har ett unikt ID, en beskrivning och tidsstämpel.",
    analogy: "En signerad laboratoriedagbokpost: 'Kl. 14:35 – justerade pH till 7,4, se bifogade mätvärden.'"
  },
  {
    term: "Branch",
    abbrev: null,
    category: "Versionshantering",
    body: "En parallell kopia av koden där man kan jobba på en ny funktion eller buggfix utan att störa huvudkoden.",
    analogy: "En parallell hypotes-gren i ett experiment – du testar den utan att riva upp ursprungsuppställningen."
  },
  {
    term: "Merge",
    abbrev: null,
    category: "Versionshantering",
    body: "Att sammanfoga två branches – typiskt slår man samman en feature-branch med huvudgrenen när funktionen är klar.",
    analogy: "Att sammanföra resultat från två parallella experimentserier till en gemensam slutrapport."
  },
  {
    term: "Pull Request (PR)",
    abbrev: "PR / Merge Request (MR)",
    category: "Versionshantering",
    body: "En begäran om att en branches kod ska granskas och slås samman. Kollegor kan kommentera och godkänna. GitLab kallar det Merge Request (MR).",
    analogy: "Peer review-processen för kod – du skickar in ditt manus, kollegorna kommenterar, sedan publiceras det."
  },
  {
    term: "Fork",
    abbrev: null,
    category: "Versionshantering",
    body: "En personlig kopia av någon annans repo. Vanligt i öppen källkod – du forkar, gör dina ändringar, och föreslår dem tillbaka med en PR.",
    analogy: "Att ta en befintlig protokollmanual och anpassa den för ditt eget labb, med möjlighet att skicka tillbaka förbättringar till originalet."
  },
  {
    term: "Clone",
    abbrev: null,
    category: "Versionshantering",
    body: "Att ladda ner en fullständig kopia av ett Git-repo till din dator, inklusive hela historiken.",
    analogy: "Att spara ner hela en databas lokalt för offline-analys."
  },
  {
    term: "Rebase",
    abbrev: null,
    category: "Versionshantering",
    body: "Att omskriva en branches historik så att den verkar ha utgått från en nyare punkt i huvudgrenen. Skapar en renare commit-historik.",
    analogy: "Att retroaktivt datera om dina labbotsanteckningar till det senaste protokollet – kontroversiallt men ibland praktiskt."
  },
  {
    term: "Diff",
    abbrev: null,
    category: "Versionshantering",
    body: "En vy av exakt vad som ändrats mellan två versioner av en fil. Röda rader är borttagna, gröna är tillagda.",
    analogy: "Track Changes i Word, fast för kod."
  },
  {
    term: "Tag",
    abbrev: null,
    category: "Versionshantering",
    body: "En namnmärkning på en specifik commit, vanligtvis för att markera en release som 'v1.0.0'.",
    analogy: "Att etikettera ett provrör med datum och batchnummer för arkivering."
  },
  {
    term: "Stash",
    abbrev: null,
    category: "Versionshantering",
    body: "Tillfällig lagring av opublicerade ändringar så att du kan byta branch och sedan plocka fram dem igen.",
    analogy: "Att lägga undan ett halvfärdigt experiment i kylskåpet medan du hanterar en akut uppgift."
  },

  // ── DEVOPS ─────────────────────────────────────────────────────────────────
  {
    term: "DevOps",
    abbrev: null,
    category: "DevOps",
    body: "Filosofi och praxis för att få utvecklare (Dev) och driftsteam (Ops) att jobba tätt ihop. Automatisering, snabba releaser och kontinuerlig förbättring är nyckelord.",
    analogy: "Att laboratoriet och produktionsanläggningen jobbar i samma rum, delar protokoll och automatiserar allt de kan."
  },
  {
    term: "CI/CD",
    abbrev: "Continuous Integration / Continuous Delivery",
    category: "DevOps",
    body: "Automatiserade pipelines som bygger, testar och driftsätter kod varje gång en ändring pushas. CI = tester körs automatiskt. CD = koden deployar automatiskt om testerna går igenom.",
    analogy: "En automatiserad analyspipeline: varje gång ny rådata läggs in körs QC-kontroller och rapporten genereras utan manuella steg."
  },
  {
    term: "Pipeline",
    abbrev: null,
    category: "DevOps",
    body: "En serie automatiserade steg som kör i sekvens: bygg → testa → paketera → driftsätta. Definieras som kod, ofta i en YAML-fil.",
    analogy: "Ett flödesschema för en analytisk metod – varje steg utlöser nästa, med kontrollpunkter emellan."
  },
  {
    term: "Docker",
    abbrev: null,
    category: "DevOps",
    body: "Ett verktyg för att paketera en applikation med allt den behöver (kod, bibliotek, inställningar) i en container som körs likadant överallt.",
    analogy: "En hermetiskt försluten kuvös med exakt kontrollerat klimat – applikationen beter sig likadant oavsett vilken server den körs på."
  },
  {
    term: "Container",
    abbrev: null,
    category: "DevOps",
    body: "En lättviktig, isolerad runtime-miljö för en applikation. Som en virtuell maskin men mycket lättare och snabbare att starta.",
    analogy: "Ett standardiserat 20-fots fraktcontainrar – innehållet är isolerat och kan skeppas var som helst utan att packas om."
  },
  {
    term: "Image (Docker image)",
    abbrev: null,
    category: "DevOps",
    body: "En skrivskyddad mall som beskriver hur en container ska se ut – ett slags recept. Av en image kan man skapa hur många containers som helst.",
    analogy: "En stamsolution – du gör en batch och pipetterar ut allt du behöver därifrån."
  },
  {
    term: "Kubernetes",
    abbrev: "k8s",
    category: "DevOps",
    body: "Ett system för att hantera och orkestrera ett stort antal containers automatiskt – startar om krashade containers, skalar upp vid hög last och lastbalanserar.",
    analogy: "En autonom labbassistent som ser till att rätt antal reaktioner körs, startar om misslyckade och beställer hem material när det börjar ta slut."
  },
  {
    term: "Pod",
    abbrev: null,
    category: "DevOps",
    body: "Den minsta deployerbara enheten i Kubernetes – en grupp containers som delar nätverk och lagring och alltid körs tillsammans.",
    analogy: "En arbetsstation i labbet där alla instrument sitter ihop och delar strömförsörjning."
  },
  {
    term: "Helm",
    abbrev: null,
    category: "DevOps",
    body: "En pakethanterare för Kubernetes. 'Helm Charts' är paket med alla Kubernetes-resurser som behövs för en applikation.",
    analogy: "Ett komplett analyskit med allt förpackat – installera paketet, konfigurera några parametrar, kör."
  },
  {
    term: "Deployment",
    abbrev: null,
    category: "DevOps",
    body: "Processen att driftsätta (lansera) ny kod i en miljö. Också en Kubernetes-resurs som beskriver hur många instanser av en container som ska köra.",
    analogy: "Att lägga ut ett nytt protokoll i hela organisationens lab-handbok och se till att rätt antal stationer kör det."
  },
  {
    term: "Ingress",
    abbrev: null,
    category: "DevOps",
    body: "I Kubernetes: en komponent som hanterar inkommande webbtrafik utifrån och dirigerar den till rätt intern tjänst baserat på URL-sökväg.",
    analogy: "Receptionen som tar emot besökare och dirigerar dem till rätt avdelning."
  },
  {
    term: "Namespace",
    abbrev: null,
    category: "DevOps",
    body: "En virtuell partition i ett Kubernetes-kluster – används för att hålla isär miljöer (dev, stage, prod) eller team inom samma kluster.",
    analogy: "Separata bänkutrymmen i ett gemensamt labb – samma utrustning men skilda arbetsytor."
  },
  {
    term: "Infrastructure as Code (IaC)",
    abbrev: "IaC",
    category: "DevOps",
    body: "Att beskriva och hantera serverinfrastruktur via kodfiler istället för att konfigurera saker manuellt. Möjliggör versionskontroll, granskning och reproducerbarhet av infrastruktur.",
    analogy: "Att skriva ett Snakemake-workflow istället för att köra kommandon manuellt – reproducerbart och versionerat."
  },
  {
    term: "Terraform",
    abbrev: null,
    category: "DevOps",
    body: "Det vanligaste IaC-verktyget. Beskriver molnresurser (servrar, nätverk, databaser) i kod-filer och kan skapa, uppdatera och ta bort dem automatiskt.",
    analogy: "Ett protokoll som specificerar exakt vilken utrustning som ska köpas in, hur den ska kopplas ihop och hur den ska konfigureras."
  },
  {
    term: "Ansible",
    abbrev: null,
    category: "DevOps",
    body: "Ett automatiseringsverktyg för att konfigurera servrar och köra kommandon på många maskiner parallellt, via YAML-filer kallade 'playbooks'.",
    analogy: "En protokollbok för hur man förbereder och kalibrerar alla instrument i ett labb på en gång."
  },

  // ── MOLN ───────────────────────────────────────────────────────────────────
  {
    term: "Cloud / Molnet",
    abbrev: null,
    category: "Moln",
    body: "Servrar, lagring och tjänster som hyrs via internet istället för att ägas och drivas lokalt. Betala för det du använder.",
    analogy: "Att anlita ett CRO (Contract Research Organization) istället för att bygga eget labb – du köper kapacitet vid behov."
  },
  {
    term: "AWS",
    abbrev: "Amazon Web Services",
    category: "Moln",
    body: "Amazons molnplattform – världens största. Erbjuder hundratals tjänster: beräkning (EC2), lagring (S3), databaser, AI med mera.",
    analogy: "Den största beställningstjänsten för laboratorietjänster – hittar du inte vad du söker där, finns det troligtvis inte."
  },
  {
    term: "Azure",
    abbrev: null,
    category: "Moln",
    body: "Microsofts molnplattform. Populär i organisationer som redan kör Microsoft-produkter (Office 365, Active Directory).",
    analogy: "En forskningspark knuten till ett stort industribolag – bra integration med deras egna verktyg."
  },
  {
    term: "GCP",
    abbrev: "Google Cloud Platform",
    category: "Moln",
    body: "Googles molnplattform. Känt för sin styrka inom data, AI/ML och Kubernetes (de skapade Kubernetes).",
    analogy: "Specialiserad på storskalig dataanalys – använder samma infrastruktur som Google Search."
  },
  {
    term: "S3 / Bucket",
    abbrev: "Simple Storage Service",
    category: "Moln",
    body: "AWS S3 är en molnbaserad objektlagring. En 'bucket' är en behållare för filer. Används för allt från statiska webbsidor till petabyte-stora datamängder.",
    analogy: "En oändligt stor freezer i molnet – lägg i vad du vill, betala per GB."
  },
  {
    term: "Serverless",
    abbrev: null,
    category: "Moln",
    body: "Du skriver en funktion, molnleverantören kör den automatiskt vid behov utan att du behöver tänka på servrar. Du betalar per anrop, inte per server.",
    analogy: "Att beställa en engångsanalys hos ett CRO – du skickar provet, de kör analysen, du får svaret. Ingen egen utrustning krävs."
  },
  {
    term: "Lambda",
    abbrev: null,
    category: "Moln",
    body: "AWS serverless-tjänst för att köra funktioner (kodsnuttar) utan att behöva hantera servrar.",
    analogy: "En automatisk reaktionsstation – aktiveras av en trigger, utför en uppgift, stängs ner."
  },
  {
    term: "Region / Availability Zone",
    abbrev: "AZ",
    category: "Moln",
    body: "Molnleverantörer delar upp sin infrastruktur geografiskt. En 'region' är ett geografiskt område (t.ex. eu-west-1 = Irland). Availability Zones är separata datacenter inom samma region.",
    analogy: "Geografiskt spridda biobanker – lagrar kopior av data i separata platser för redundans."
  },

  // ── WEBB & API ─────────────────────────────────────────────────────────────
  {
    term: "API",
    abbrev: "Application Programming Interface",
    category: "Webb & API",
    body: "Ett definierat gränssnitt som låter två program prata med varandra. Du skickar en förfrågan, tjänsten svarar med data.",
    analogy: "En väldefinierad metodbeskrivning – du vet exakt vilka parametrar du ska ange och vilket format svaret kommer i."
  },
  {
    term: "REST",
    abbrev: "Representational State Transfer",
    category: "Webb & API",
    body: "Den vanligaste stilen för web-API:er. Använder HTTP-verb (GET, POST, PUT, DELETE) och URL:er för att manipulera resurser.",
    analogy: "Ett standardiserat formulär – vill du hämta data: GET, vill du skicka in ny data: POST."
  },
  {
    term: "GraphQL",
    abbrev: null,
    category: "Webb & API",
    body: "Ett alternativ till REST där klienten preciserar exakt vilka fält den vill ha – svar alltid i JSON. Undviker 'over-fetching' av data.",
    analogy: "Att göra en skräddarsydd databasförfrågan istället för att hämta hela tabellen och filtrera lokalt."
  },
  {
    term: "Endpoint",
    abbrev: null,
    category: "Webb & API",
    body: "En specifik URL i ett API dit man skickar förfrågningar, t.ex. /api/v1/users. Varje endpoint representerar en resurs eller åtgärd.",
    analogy: "En unik port på en kromatografiuppställning – varje port ger tillgång till en specifik fraktion."
  },
  {
    term: "HTTP / HTTPS",
    abbrev: "HyperText Transfer Protocol (Secure)",
    category: "Webb & API",
    body: "Protokollet som webbläsare och servrar pratar. HTTPS är den krypterade varianten som är standard idag.",
    analogy: "Protokollet för hur data ska paketeras och adresseras när det färdas på internet – som en standardiserad fraktdeklaration."
  },
  {
    term: "JSON",
    abbrev: "JavaScript Object Notation",
    category: "Webb & API",
    body: "Det vanligaste dataformatet för API-kommunikation. Läsbart för både människor och maskiner. Struktureras som nyckel-värde-par i klammerparenteser.",
    analogy: "CSV-filer fast mer flexibla – kan hantera nästlade strukturer och listor."
  },
  {
    term: "YAML",
    abbrev: "YAML Ain't Markup Language",
    category: "Webb & API",
    body: "Ett format för konfigurationsfiler. Används i Kubernetes, CI/CD-pipelines och Docker Compose. Känsligt för indragningar.",
    analogy: "Ett strukturerat protokoll-format som TOML eller INI – men mer utbrett och ibland frustrerande beroende av whitespace."
  },
  {
    term: "Webhook",
    abbrev: null,
    category: "Webb & API",
    body: "En URL man registrerar så att en annan tjänst kan skicka data till dig automatiskt när något händer – du behöver inte fråga upprepade gånger.",
    analogy: "En alarm-notis när mätinstrumentet når ett tröskelvärde – istället för att du manuellt kontrollerar instrumentet varje timme."
  },
  {
    term: "Frontend",
    abbrev: null,
    category: "Webb & API",
    body: "Den del av en applikation som användaren ser och interagerar med – webbsida, mobil-app, knappar och formulär.",
    analogy: "Användargränssnittet på ett instrument – knapparna och displayen, inte elektroniken inuti."
  },
  {
    term: "Backend",
    abbrev: null,
    category: "Webb & API",
    body: "Serverlogiken bakom kulisserna – hanterar datalagring, affärslogik och kommunikation med externa system.",
    analogy: "Instrumentets inre elektronik och mjukvara – det som faktiskt utför mätningen men som användaren aldrig ser direkt."
  },
  {
    term: "Fullstack",
    abbrev: null,
    category: "Webb & API",
    body: "En utvecklare (eller ett system) som hanterar både frontend och backend.",
    analogy: "En generalist som kan bygga hela uppställningen, köra experimentet och analysera datan."
  },
  {
    term: "App",
    abbrev: "Application",
    category: "Webb & API",
    body: "En programvara med ett specifikt syfte – kan vara en webbapplikation, mobilapp eller skrivbordsapplikation.",
    analogy: "En specialiserad apparat – precis som ett PCR-instrument har ett specifikt ändamål."
  },
  {
    term: "Microservice",
    abbrev: null,
    category: "Webb & API",
    body: "Arkitektur där en stor applikation delas upp i många små, oberoende tjänster som kommunicerar via API:er.",
    analogy: "Modulariserade labbmoduler – varje instrument/process är fristående och kan bytas ut individuellt."
  },

  // ── AI / ML ────────────────────────────────────────────────────────────────
  {
    term: "AI",
    abbrev: "Artificiell Intelligens",
    category: "AI/ML",
    body: "Samlingsbegrepp för datorprogram som utför uppgifter som normalt kräver mänsklig intelligens: igenkänning, beslutsfattning, språkförståelse.",
    analogy: "Statistiska modeller tagna till sin yttersta – istället för att mäta ett fenomen försöker de modellera kognitiva processer."
  },
  {
    term: "ML",
    abbrev: "Machine Learning",
    category: "AI/ML",
    body: "En del av AI – algoritmer som lär sig mönster från data utan att explicit programmeras med regler.",
    analogy: "Icke-parametrisk statistik på steroider – modellen anpassar sig till data utan en fördefinierad funktionsform."
  },
  {
    term: "LLM",
    abbrev: "Large Language Model",
    category: "AI/ML",
    body: "En stor språkmodell tränad på enorma mängder text som kan generera, sammanfatta och resonera om text. Bakom GPT-4, Claude, Gemini m.fl.",
    analogy: "En extremt avancerad text-interpolations-motor tränad på i stort sett hela internet – mer statistik än förståelse, men imponerande kapabel."
  },
  {
    term: "Prompt",
    abbrev: null,
    category: "AI/ML",
    body: "Den text (instruktion eller fråga) du skickar till ett LLM. Hur du formulerar prompten påverkar kraftigt kvaliteten på svaret.",
    analogy: "Frågeformuleringen i ett enkätinstrument – ändrar du orden ändrar du svaret."
  },
  {
    term: "Token",
    abbrev: null,
    category: "AI/ML",
    body: "Den minsta enhet ett LLM arbetar med – ungefär ett ord eller ordstam. Kostnaden för att använda ett LLM mäts i tokens.",
    analogy: "Nukleotider för text – sekvensen av tokens är vad modellen 'läser' och 'skriver'."
  },
  {
    term: "Embedding",
    abbrev: null,
    category: "AI/ML",
    body: "En matematisk representation (en vektor) av text eller data i ett högt-dimensionellt rum. Semantiskt lika texter har liknande vektorer.",
    analogy: "PCA-koordinater för text – du komprimerar hög-dimensionell information till en punkt i ett koordinatsystem."
  },
  {
    term: "RAG",
    abbrev: "Retrieval-Augmented Generation",
    category: "AI/ML",
    body: "Teknik där ett LLM kombineras med en sökmotor – relevanta dokument hämtas och ges till modellen som kontext innan den svarar.",
    analogy: "Att låta en student titta i sina anteckningar (retrieval) och sedan formulera sitt svar (generation) – istället för att lita enbart på minnet."
  },
  {
    term: "Fine-tuning",
    abbrev: null,
    category: "AI/ML",
    body: "Att vidaretträna en befintlig modell på en specifik dataset för att specialisera den på ett domänspecifikt område.",
    analogy: "Att fortsätta träna en generell stam-cellslinje i selektiva odlingsförhållanden tills den differentierar sig mot en specifik celltyp."
  },
  {
    term: "Inference",
    abbrev: null,
    category: "AI/ML",
    body: "Att köra en redan tränad modell för att generera ett resultat – i kontrast till training. Driftsättning av AI innebär mestadels inference.",
    analogy: "Att använda en kalibrerad standardkurva för att beräkna okänd koncentration – modellen är klar, du bara läser av."
  },
  {
    term: "MCP",
    abbrev: "Model Context Protocol",
    category: "AI/ML",
    body: "Ett öppet protokoll (av Anthropic) som standardiserar hur AI-modeller kommunicerar med externa verktyg och datakällor. Låter en LLM t.ex. söka i en databas eller köra kod.",
    analogy: "Ett standardiserat kontrollprotokoll för laboratorieautomation – modellen kan styra externa instrument via ett gemensamt gränssnitt."
  },
  {
    term: "Agent",
    abbrev: "AI Agent",
    category: "AI/ML",
    body: "Ett LLM som kan agera autonomt i flera steg: planera, använda verktyg, tolka resultatet och ta nästa åtgärd tills uppgiften är löst.",
    analogy: "En autonom labbassistent som ges en uppgift och tar de nödvändiga stegen – väljer instrument, kör protokoll, tolkar resultat – utan att behöva handledas vid varje steg."
  },
  {
    term: "Neural Network",
    abbrev: null,
    category: "AI/ML",
    body: "En beräkningsmodell löst inspirerad av biologiska neuroner. Uppbyggd av lager av matemtiska funktioner ('neuroner') som transformerar indata till utdata.",
    analogy: "Biologiska neuronnät fast i matematik – lager av noder som aktiveras och skickar signaler vidare."
  },
  {
    term: "GPU",
    abbrev: "Graphics Processing Unit",
    category: "AI/ML",
    body: "En processor specialiserad på parallella beräkningar. Ursprungligen för grafik, nu grundläggande för träning av AI-modeller.",
    analogy: "En massivt parallell centrifug – tusentals kärnor som processar data samtidigt istället för en processor som kör uppgifter i kö."
  },
  {
    term: "Hallucination",
    abbrev: null,
    category: "AI/ML",
    body: "När ett LLM med hög säkerhet genererar faktafel – hittar på citat, personer eller händelser som inte existerar.",
    analogy: "Systematiska fel i en mätmetod som ger plausibla men felaktiga värden – måste valideras mot externa källor."
  },

  // ── DATABASER ──────────────────────────────────────────────────────────────
  {
    term: "Databas (DB)",
    abbrev: null,
    category: "Databaser",
    body: "Strukturerad lagring av data med möjlighet till snabb sökning, filtrering och uppdatering. Antingen relationella (SQL) eller dokumentbaserade (NoSQL).",
    analogy: "En strukturerad biobank med katalogiserade prover och metadata – snabb åtkomlighet och sökbarhet."
  },
  {
    term: "SQL",
    abbrev: "Structured Query Language",
    category: "Databaser",
    body: "Frågespråk för relationsdatabaser. Används för att hämta, infoga, uppdatera och ta bort data i tabeller.",
    analogy: "Frågeprotokoll för att söka i databaser med relationer – SELECT, WHERE, JOIN är standardkommandon."
  },
  {
    term: "NoSQL",
    abbrev: null,
    category: "Databaser",
    body: "Databaser som inte använder tabellstrukturen i SQL. Ofta mer flexibla – data lagras som dokument, nyckel-värde-par, grafer eller tidsserie.",
    analogy: "En mer flexibel biobank där varje prov kan ha sina egna unika metadata-fält utan att kräva en fast schema."
  },
  {
    term: "Query",
    abbrev: null,
    category: "Databaser",
    body: "En förfrågan till en databas – t.ex. 'hämta alla användare som registrerat sig de senaste 30 dagarna'.",
    analogy: "En databasförfrågan: 'Visa alla prover med pH > 7 och volym > 1 ml'."
  },
  {
    term: "Migration",
    abbrev: null,
    category: "Databaser",
    body: "En versionshanterad skriptfil som ändrar databasschemat (strukturen) på ett kontrollerat och reversibelt sätt.",
    analogy: "En reviderad SOPs som ändrar hur data ska registreras – med dokumentation av vad som ändrades och möjlighet att återgå."
  },
  {
    term: "ORM",
    abbrev: "Object-Relational Mapper",
    category: "Databaser",
    body: "En kodbibliotek som låter dig arbeta med databasen via programmeringsspråkets objekt istället för att skriva SQL-queries direkt.",
    analogy: "En abstraktion som låter dig behandla databasen som ett Python-objekt – ingen skillnad mot att hantera en DataFrame."
  },
  {
    term: "Redis",
    abbrev: null,
    category: "Databaser",
    body: "En extremt snabb in-memory-databas för lagring av tillfällig data: sessions, cache, meddelandeköer.",
    analogy: "En temporär anteckningsbok på labbänken – ultrasnabb åtkomst men inte för långtidsförvaring."
  },
  {
    term: "Cache",
    abbrev: null,
    category: "Databaser",
    body: "Lagring av beräknade resultat så att de kan återanvändas snabbt nästa gång utan att räkna om. 'Cache miss' = inte i cachen, måste beräknas om.",
    analogy: "Memoisering av tunga beräkningar – lagra mellantabeller du beräknat, slipp göra om dem varje gång."
  },
  {
    term: "Schema",
    abbrev: null,
    category: "Databaser",
    body: "Definitionen av hur data är strukturerat i en databas: vilka tabeller finns, vilka kolumner de har och vilken typ av data de får innehålla.",
    analogy: "Metadata-strukturen i en biobank – vilka fält är obligatoriska, vilka värden är tillåtna och hur hänger proverna ihop."
  },

  // ── SÄKERHET ───────────────────────────────────────────────────────────────
  {
    term: "Autentisering",
    abbrev: "Authentication (AuthN)",
    category: "Säkerhet",
    body: "Att verifiera vem du är – t.ex. via lösenord, certifikat eller biometrik.",
    analogy: "Att visa ditt lab-ID-kort vid entrén – systemet kontrollerar att du är den du utger dig för att vara."
  },
  {
    term: "Auktorisering",
    abbrev: "Authorization (AuthZ)",
    category: "Säkerhet",
    body: "Att kontrollera vad du har lov att göra när du väl är inloggad – behörighet, roller och rättigheter.",
    analogy: "Ditt lab-ID anger vilka rum du har tillträde till och vilken utrustning du får använda."
  },
  {
    term: "OAuth",
    abbrev: null,
    category: "Säkerhet",
    body: "En öppen standard för delegerad auktorisering. 'Logga in med Google' använder OAuth – du ger Google lov att berätta för en tjänst att du är du.",
    analogy: "Att visa upp ett rekommendationsbrev från en pålitlig institution – tjänsten litar på rekommendören."
  },
  {
    term: "SSO",
    abbrev: "Single Sign-On",
    category: "Säkerhet",
    body: "Ett system där du loggar in en gång och sedan automatiskt är inloggad i alla kopplade tjänster.",
    analogy: "Ditt universitets-ID som ger dig tillgång till biblioteket, labbet, mailen och lärplattformen med ett och samma inlogg."
  },
  {
    term: "Token (auth-token)",
    abbrev: null,
    category: "Säkerhet",
    body: "En teckensträng som fungerar som temporärt 'bevis' på att du är autentiserad – skickas med varje API-anrop istället för att skicka lösenord varje gång.",
    analogy: "En tidsbegränsad passerbricka – istället för att visa ID-kortet varje gång du öppnar en dörr visar du brickan."
  },
  {
    term: "SSL/TLS",
    abbrev: "Secure Sockets Layer / Transport Layer Security",
    category: "Säkerhet",
    body: "Kryptografiska protokoll som krypterar datatrafik på internet. HTTPS = HTTP + TLS. Hänglåset i webbläsaren visar att TLS används.",
    analogy: "En krypterad kuvertpost – innehållet är oläsbart för alla utom avsändare och mottagare."
  },
  {
    term: "Secret / Vault",
    abbrev: null,
    category: "Säkerhet",
    body: "Secrets är känsliga värden (lösenord, API-nycklar) som inte ska ligga i koden. Vault (t.ex. HashiCorp Vault) är en tjänst för att lagra och hantera dessa säkert.",
    analogy: "Laboratorienycklarna – de ska inte ligga öppet framme utan i ett låst skåp med begränsad åtkomst och logg."
  },
  {
    term: "Firewall",
    abbrev: null,
    category: "Säkerhet",
    body: "En nätverkskomponent som filtrerar inkommande och utgående trafik baserat på regler – tillåter viss trafik, blockerar annan.",
    analogy: "Biosäkerhetskabinettets luftflöde – kontrollerar vad som får passera in och ut från en skyddad zon."
  },
  {
    term: "CVE",
    abbrev: "Common Vulnerabilities and Exposures",
    category: "Säkerhet",
    body: "En offentlig databas av kända säkerhetssårbarheter i programvara, varje med ett unikt ID (t.ex. CVE-2024-1234).",
    analogy: "Databas över kända reagentkontaminationer – alla vet vilka lots som är påverkade och kan vidta åtgärder."
  },

  // ── NÄTVERK ────────────────────────────────────────────────────────────────
  {
    term: "IP-adress",
    abbrev: "Internet Protocol",
    category: "Nätverk",
    body: "En unik numerisk adress för en dator i ett nätverk. IPv4 ser ut som 192.168.1.1, IPv6 som 2001:db8::1.",
    analogy: "GPS-koordinaterna för en dator – ett exakt, unikt läge i det globala nätverket."
  },
  {
    term: "DNS",
    abbrev: "Domain Name System",
    category: "Nätverk",
    body: "Internets 'telefonbok' – översätter domännamn (google.com) till IP-adresser (142.250.74.14) som nätverket förstår.",
    analogy: "En kemikalieregistret-sökning: du söker på trivialnamnet 'acetylsalicylsyra', systemet ger dig CAS-numret 50-78-2."
  },
  {
    term: "URL",
    abbrev: "Uniform Resource Locator",
    category: "Nätverk",
    body: "En komplett webbadress: protokoll (https://), domän (example.com), sökväg (/artikel/123) och eventuella parametrar (?lang=sv).",
    analogy: "En fullständig adress till en specifik labbnota: protokoll://institution/avdelning/notatnr."
  },
  {
    term: "Port",
    abbrev: null,
    category: "Nätverk",
    body: "En logisk 'dörr' i en dators nätverk. Webbtrafik (HTTP) använder port 80, HTTPS port 443, SSH port 22.",
    analogy: "Olika ingångar i en byggnad – post via en ingång, besökare via en annan, personal via en tredje."
  },
  {
    term: "VPN",
    abbrev: "Virtual Private Network",
    category: "Nätverk",
    body: "Skapar en krypterad tunnel från din dator till ett annat nätverk. Gör att du verkar befinna dig på ett annat ställe – t.ex. på kontorets interna nätverk.",
    analogy: "En skyddad och krypterad transport av prover mellan två laboratorier – ingen utomstående kan komma åt innehållet."
  },
  {
    term: "Load Balancer",
    abbrev: null,
    category: "Nätverk",
    body: "En komponent som fördelar inkommande trafik jämnt över flera servrar så att ingen enskild server överbelastas.",
    analogy: "En prövledare som fördelar proverna jämnt mellan flera analytiker – ingen analytiker köar och kapaciteten utnyttjas maximalt."
  },
  {
    term: "Proxy",
    abbrev: null,
    category: "Nätverk",
    body: "En mellanhand som tar emot förfrågningar å andras vägnar. Används för caching, filtrering eller att dölja ursprungets IP-adress.",
    analogy: "En provleverantör som samlar in prover från många kunder och skickar dem i batchar – källan exponeras inte direkt."
  },
  {
    term: "Latens",
    abbrev: null,
    category: "Nätverk",
    body: "Fördröjningen från att en förfrågan skickas tills svaret börjar anlända, mätt i millisekunder. Hög latens = segt system.",
    analogy: "Instrumentets responstid – tid från stimulering till mätbar signal. Kritiskt i tidskänsliga protokoll."
  },

  // ── VERKTYG ────────────────────────────────────────────────────────────────
  {
    term: "IDE",
    abbrev: "Integrated Development Environment",
    category: "Verktyg",
    body: "En kodredigerare med kraftfulla hjälpfunktioner: syntaxmarkering, autokomplettering, debugger, integrerad terminal och versionshantering.",
    analogy: "Ett avancerat labb-informationssystem jämfört med att skriva i anteckningsblocket – allt integrerat och sammankopplat."
  },
  {
    term: "VS Code",
    abbrev: null,
    category: "Verktyg",
    body: "Microsofts gratis IDE som blivit den mest populära kodredigeraren. Extensibel med tusentals tillägg.",
    analogy: "Labbets standardinstrument som alla använder – brett eko-system av tillägg för alla tänkbara ändamål."
  },
  {
    term: "Terminal / CLI",
    abbrev: "Command Line Interface",
    category: "Verktyg",
    body: "Ett textbaserat gränssnitt där du skriver kommandon direkt. Kraftfullt för automation och scripting.",
    analogy: "Att skriva ett pipetteringsprotokoll manuellt istället för att klicka i ett GUI – mer kontroll, brantare inlärningskurva."
  },
  {
    term: "SSH",
    abbrev: "Secure Shell",
    category: "Verktyg",
    body: "Protokoll för att fjärrstyra en server via krypterad terminalanslutning.",
    analogy: "Att fjärrstyra ett instrument via ett säkert nätverksprotokoll – du ser terminalen, inte instrumentet."
  },
  {
    term: "Bash",
    abbrev: "Bourne Again Shell",
    category: "Verktyg",
    body: "Det vanligaste skriptspråket för terminalen på Linux/Mac. Används för att automatisera uppgifter och skriva driftsskript.",
    analogy: "Macro-språket för labbet – automatiserar repetitiva protokoll-steg."
  },
  {
    term: "kubectl",
    abbrev: null,
    category: "Verktyg",
    body: "Kommandoradsverktyget för att interagera med Kubernetes-kluster. Med kubectl kan du deploya appar, kolla loggar och hantera pods.",
    analogy: "Kontrollpanelen för ett automatiserat laboratoriesystem – du skickar instruktioner till systemet och övervakar statusen."
  },
  {
    term: "Curl",
    abbrev: null,
    category: "Verktyg",
    body: "Ett kommandoradsverktyg för att skicka HTTP-anrop. Används för att testa API:er snabbt.",
    analogy: "En engångspipett för API-testning – skicka en förfrågan, se råsvaret direkt i terminalen."
  },
  {
    term: "Linter",
    abbrev: null,
    category: "Verktyg",
    body: "Ett verktyg som analyserar kod och varnar för stilistiska avvikelser, potentiella buggar och formatproblem – utan att köra koden.",
    analogy: "En grammatikgranskare för kod – kontrollerar att koden följer konventioner innan den körs."
  },
  {
    term: "Debugger",
    abbrev: null,
    category: "Verktyg",
    body: "Ett verktyg som låter dig stoppa kod mitt i exekveringen och inspektera variabelvärden steg för steg för att hitta fel.",
    analogy: "Att sätta upp mätpunkter längs ett protokoll och pausa processen för att kontrollera mellantillståndet."
  },
  {
    term: "Package Manager",
    abbrev: null,
    category: "Verktyg",
    body: "Verktyg för att installera, uppdatera och hantera beroenden (bibliotek). Exempel: pip (Python), npm (JavaScript), apt (Linux).",
    analogy: "En kemikalieleverantör med automatisk lagerhantering – installera 'requests-biblioteket' utan att leta upp och ladda ner manuellt."
  },
  {
    term: "Makefile",
    abbrev: null,
    category: "Verktyg",
    body: "En fil med definierade kommandon (targets) som kan köras med 'make'. Används för att standardisera vanliga uppgifter i ett projekt.",
    analogy: "En protokollbok för labbet – 'make test', 'make deploy' kör standardiserade steg utan att alla behöver komma ihåg varje argument."
  },

  // ── PROCESS ────────────────────────────────────────────────────────────────
  {
    term: "Agile",
    abbrev: null,
    category: "Process",
    body: "En projektledningsfilosofi för mjukvaruutveckling som betonar iterativa leveranser, nära samarbete med kunden och förmåga att anpassa sig till förändring.",
    analogy: "Iterativ forskning – hypotes → experiment → analys → ny hypotes, hellre än att planera ett stort projekt i förväg och hoppas det stämmer."
  },
  {
    term: "Scrum",
    abbrev: null,
    category: "Process",
    body: "En populär agil metodik med tidsbegränsade arbetsperioder (sprints), dagliga stand-ups, planering och retrospektiv.",
    analogy: "Kursarbetsblock – planera vad som ska göras denna vecka, stäm av dagligen, utvärdera i slutet."
  },
  {
    term: "Sprint",
    abbrev: null,
    category: "Process",
    body: "En tidsbegränsad arbetsperiod i Scrum, vanligtvis 1–4 veckor, med ett definierat mål och en leverans.",
    analogy: "En experimentcykel – ett avgränsat arbetsblock med tydliga leverabler och utvärdering i slutet."
  },
  {
    term: "Backlog",
    abbrev: null,
    category: "Process",
    body: "En prioriterad lista av uppgifter, funktioner och buggar som ska hanteras. Produktägaren bestämmer prioritet.",
    analogy: "Projektets att-göra-lista – sorterad efter prioritet och stöttad med tillräcklig beskrivning för att kunna genomföras."
  },
  {
    term: "Ticket / Issue",
    abbrev: null,
    category: "Process",
    body: "En enskild uppgift, bugg eller förbättring som spåras i ett ärendehanteringssystem (Jira, GitLab Issues m.fl.).",
    analogy: "En laboratorieorder eller en avvikelserapport – en spårbar enhet med ansvarig person och status."
  },
  {
    term: "Feature Flag",
    abbrev: null,
    category: "Process",
    body: "En switc i koden som kan aktivera eller avaktivera en funktion utan att deploya ny kod – användbart för A/B-testning och gradvisa lanseringar.",
    analogy: "En reversibel ändring av ett protokoll – du kan slå på den för en testgrupp och snabbt stänga av den om det uppstår problem."
  },
  {
    term: "Code Review",
    abbrev: null,
    category: "Process",
    body: "Att en kollega granskar din kod innan den slås samman. Hittar buggar, förbättrar kodkvalitet och sprider kunskap i teamet.",
    analogy: "Intern peer review – en kollega kontrollerar dina beräkningar och metodval innan resultaten rapporteras."
  },
  {
    term: "Hotfix",
    abbrev: null,
    category: "Process",
    body: "En akut buggfix som deployar direkt till produktion utan att gå igenom hela releaseprocessen.",
    analogy: "En akut korrigering av en pågående process – ett snabbt ingrepp för att förhindra att ett fel sprids."
  },
  {
    term: "Release",
    abbrev: null,
    category: "Process",
    body: "En namngiven version av programvaran som publiceras officiellt – t.ex. v2.0.0. Ofta markeras med en Git-tagg.",
    analogy: "En publicering av ett protokoll eller en rapport – en officiell, versionerad leverabel."
  },
  {
    term: "Technical Debt",
    abbrev: null,
    category: "Process",
    body: "Ackumulerade genvägar och kompromisser i koden som gör framtida ändringar svårare och dyrare. Måste 'betalas tillbaka' genom refaktorering.",
    analogy: "Att använda en snabb men osäker metod för att leverera snabbt – fungerar nu men måste ersättas med en robust metod senare."
  },
  {
    term: "Refaktorering",
    abbrev: "Refactoring",
    category: "Process",
    body: "Att omstrukturera befintlig kod för att göra den lättare att förstå och underhålla, utan att ändra vad koden gör.",
    analogy: "Att skriva om ett befintligt protokoll tydligare utan att ändra metodiken – samma resultat, bättre kommunikation."
  },

  // ── ALLMÄNT ────────────────────────────────────────────────────────────────
  {
    term: "Bug",
    abbrev: null,
    category: "Allmänt",
    body: "Ett fel i koden som gör att programmet beter sig oväntat eller felaktigt.",
    analogy: "En systematisk mätartefakt – ett fel i metodiken som ger oväntade resultat."
  },
  {
    term: "Log",
    abbrev: null,
    category: "Allmänt",
    body: "Löpande textutskrifter från ett program som dokumenterar vad som händer i realtid. Kritiskt för felsökning.",
    analogy: "Instrumentets händelselogg – tidsstämplade anteckningar om varje åtgärd och mätning."
  },
  {
    term: "Monitoring",
    abbrev: null,
    category: "Allmänt",
    body: "Kontinuerlig övervakning av ett systems prestanda, tillgänglighet och felrate. Larmar när något avviker från det normala.",
    analogy: "Kontinuerlig on-line mätning med larmgränser – systemet varnar automatiskt om ett värde avviker."
  },
  {
    term: "Uptime",
    abbrev: null,
    category: "Allmänt",
    body: "Andelen tid ett system är tillgängligt och fungerar korrekt. '99.9% uptime' = max 8.7 timmars nertid per år.",
    analogy: "Instrumenttillgänglighet – hur stor andel av schemalagd tid är instrumentet igång och kalibrerat."
  },
  {
    term: "Skalning (Scaling)",
    abbrev: null,
    category: "Allmänt",
    body: "Horisontell skalning = fler servers. Vertikal skalning = kraftfullare server. Görs för att klara ökad belastning.",
    analogy: "Skala upp en syntes – antingen fler parallella reaktionskärl (horisontell) eller ett större kärl (vertikal)."
  },
  {
    term: "Dependency",
    abbrev: null,
    category: "Allmänt",
    body: "Ett externt bibliotek eller program som din kod är beroende av för att fungera.",
    analogy: "Reagenser och kit som ditt protokoll förutsätter – om leverantören ändrar sammansättningen kan dina resultat påverkas."
  },
  {
    term: "Environment Variable",
    abbrev: "ENV",
    category: "Allmänt",
    body: "En konfigurationsparameter som sätts utanför koden, t.ex. API-nycklar, databaslösenord eller URL:er till externa tjänster.",
    analogy: "En parameter i ett instrument som sätts av operatören, inte av protokollet självt – t.ex. temperaturinställning."
  },
  {
    term: "Open Source",
    abbrev: null,
    category: "Allmänt",
    body: "Programvara vars källkod är öppet tillgänglig för alla att läsa, använda och bidra till.",
    analogy: "Open access-forskning – metoderna är transparenta och reproducerbara av vem som helst."
  },
  {
    term: "Version (Semantic Versioning)",
    abbrev: "SemVer",
    category: "Allmänt",
    body: "Versionsnumrering i formatet MAJOR.MINOR.PATCH (t.ex. 2.4.1). MAJOR = brytande ändringar, MINOR = ny funktion, PATCH = buggfix.",
    analogy: "Protokollversioner – en ny MAJOR-version kräver revalidering, en PATCH-version korrigerar ett stavfel."
  },
  {
    term: "Dokumentation (Docs)",
    abbrev: null,
    category: "Allmänt",
    body: "Skriftlig beskrivning av hur ett system eller API fungerar – hur man använder det, vad det gör och varför.",
    analogy: "Instrumentets bruksanvisning och kalibreringsinstruktion – avgörande för korrekt användning men ofta eftersatt."
  },
  {
    term: "Virtuell maskin (VM)",
    abbrev: "VM",
    category: "Allmänt",
    body: "En mjukvarubaserad emulering av en fysisk dator. Kör ett eget operativsystem ovanpå värdmaskinens OS.",
    analogy: "En isolerad labbenhet i en gemensam byggnad – eget ventilationssystem, egna protokoll, men delar el och vatten med huset."
  },
  {
    term: "Operativsystem (OS)",
    abbrev: "OS",
    category: "Allmänt",
    body: "Grundmjukvaran som hanterar datorns hårdvara och tillhandahåller tjänster till applikationer. Linux dominerar servrar, macOS och Windows används på arbetsstationer.",
    analogy: "Instrumentets inbyggda firmware – styr hårdvaran och exponerar funktioner till programmen ovanpå."
  },
  {
    term: "Linux",
    abbrev: null,
    category: "Allmänt",
    body: "Ett öppet källkod-operativsystem som driver merparten av världens servrar, moln och superdatorer. Används ofta via terminalen.",
    analogy: "Standardoperativsystemet för vetenskaplig beräkning – stabilt, flexibelt och open source."
  },
  {
    term: "Cron / Cron Job",
    abbrev: null,
    category: "Allmänt",
    body: "En schemaläggare i Linux som kör kommandon/skript automatiskt vid bestämda tidpunkter, t.ex. varje natt kl. 03:00.",
    analogy: "En automatisk tidsstyrd provtagare – kör ett protokoll vid bestämd tid utan manuell inblandning."
  }
];
