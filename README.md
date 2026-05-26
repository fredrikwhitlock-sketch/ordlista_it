# 🔬 IT-ordlista för naturvetare

En sökbar ordlista med **120+ IT-begrepp** förklarade på svenska för naturvetare och andra som möter IT-världen utan teknisk bakgrund.

## Funktioner

- 🔍 **Realtidssökning** på begrepp, förkortning och förklaring
- 🏷️ **Kategorifiltrering** i 12 kategorier
- 🔬 **Naturvetenskapliga liknelser** som gör begreppen konkreta
- 📱 Responsiv design för mobil och desktop

## Kategorier

| Kategori | Exempel |
|----------|---------|
| 🌱 Miljö | Dev, Stage, Prod, QA, Sandbox |
| 📝 Versionshantering | Git, GitHub, GitLab, Branch, PR |
| ⚙️ DevOps | Docker, Kubernetes, CI/CD, Terraform |
| ☁️ Moln | AWS, Azure, GCP, Serverless |
| 🌐 Webb & API | REST, GraphQL, Frontend, Backend |
| 🤖 AI/ML | LLM, MCP, RAG, Prompt, Agent |
| 🗄️ Databaser | SQL, NoSQL, Cache, ORM |
| 🔐 Säkerhet | OAuth, SSO, TLS, Firewall |
| 📡 Nätverk | DNS, IP, VPN, Load Balancer |
| 🛠️ Verktyg | IDE, VS Code, Docker, kubectl |
| 🔄 Process | Agile, Sprint, PR, Backlog |
| 📚 Allmänt | Bug, Log, Skalning, Open Source |

## Köra lokalt

Inga beroenden krävs – öppna bara `index.html` i en webbläsare:

```bash
open index.html  # macOS
xdg-open index.html  # Linux
```

Eller med en lokal server:

```bash
python -m http.server 8000
# Öppna sedan http://localhost:8000
```

## Bidra

Saknar du ett begrepp? Lägg till det i `terms.js` och skicka en PR!

```js
{
  term: "Mitt begrepp",
  abbrev: "MB",          // null om ingen förkortning
  category: "Allmänt",  // välj bland de 12 kategorierna
  body: "Förklaring...",
  analogy: "Liknelse för naturvetare..."
}
```
