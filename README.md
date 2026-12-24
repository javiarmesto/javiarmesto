**English** · [Español](README.es.md)

<p><img src="assets/header.en.svg" width="100%" alt="Javier Armesto González. I put AI to work inside real business processes. A flow drawn on graph paper: request, spec, a human decision, agents build in parallel, review, another human decision, extension."></p>

I'm Head of R&D & AI at VS Sistemas, a Microsoft MVP in Business Central and a lecturer at Universidad Pablo de Olavide. I've spent over fifteen years in the Business Central world, long enough to know that code which compiles can still be the wrong code. Most of what I publish here starts from that.

[Project notebook](https://javier-armesto-bc-ai-hub.vercel.app) · [TechSphere Dynamics](https://techspheredynamics.com) · [Substack](https://javiarmesto.substack.com) · [YouTube](https://www.youtube.com/@techspheredynamics9753) · [X](https://x.com/javiarmesto) · [Sessionize](https://sessionize.com/javiarmesto)

### On my desk

**Building** the ALDC factory: the same way of working in Claude Code, GitHub Copilot CLI and Codex CLI.

**Contributing** cited Business Central knowledge to [microsoft/BCQuality](https://github.com/microsoft/BCQuality).

**Ask me about** writing specs an agent can't misread, reviewing AL you didn't write, and connecting Business Central through MCP.

### The projects

<p><img src="assets/map.en.svg" width="100%" alt="Four projects around Business Central. ALDC: did we build what they asked for? Ático: can I just ask the ERP? CIRCE: who maintains this agent? DELFOS: is this number right?"></p>

#### [ALDC · AL Development Collection](https://github.com/javiarmesto/ALDC-AL-Development-Collection)

Takes an AL extension from the original request to a reviewed delivery. You approve the scope, agents build it and you decide whether it gets merged. This is the kind of thing it's there to catch:

```gherkin
Given Ana and Leo each have an open ticket
When  Ana asks "show me my open tickets"
Then  she sees hers, and nobody else's
```

An extension that shows everyone's tickets compiles perfectly. [Play the demo](https://javiarmesto.github.io/ALDC-AL-Development-Collection/factory-demo/) and find the missing rule, or go to the [quick start](https://github.com/javiarmesto/ALDC-AL-Development-Collection#quick-start).

<!-- release:start -->
Latest stable: [ALDC 6.3.1](https://github.com/javiarmesto/ALDC-AL-Development-Collection/releases/tag/aldc-v6.3.1) · 23 Dec 2026
<!-- release:end -->

#### Also in the notebook

| Project | What it's for |
|---|---|
| [aldc-verify](https://github.com/javiarmesto/aldc-verify-plugin) | Stops an agent from finishing its turn with AL compile errors it introduced. |
| [Ático](https://github.com/javiarmesto/Atico-a-Business-Central-M365-Cowork-plugin-guide) | Brings Business Central into Microsoft 365 Copilot Cowork through MCP. |
| [CIRCE](https://github.com/javiarmesto/CIRCE-Agent-Squad-for-Microsoft-Copilot-Studio) | Copilot Studio agents written as code, with review conventions. |
| [DELFOS](https://github.com/javiarmesto/DELFOS-An-Agent-Squad-PowerBI-GitHub-Copilot) | Expert modes and skills for Power BI development. |
| [BC-Bench Guide](https://github.com/javiarmesto/BC-Bench-Guide) | How to run and read experiments with [Microsoft's BC-Bench](https://github.com/microsoft/BC-Bench). |

### The book

[**Copilots and Agents for Dynamics 365 Business Central**](https://demiliani.com/2026/10/23/copilots-and-agents-for-dynamics-365-business-central-our-new-book-is-out/) (Packt, October 2026), with Stefano Demiliani, Dmitry Katson and Roberto Corella. I wrote chapters 1 and 7. The [code is on GitHub](https://github.com/PacktPublishing/Copilots-and-Agents-for-Dynamics-365-Business-Central).

### Learn by doing

| Workshop | You finish with |
|---|---|
| [BCQuality in Action](https://github.com/javiarmesto/bcquality-in-action) | Four AL labs where you check an assistant's advice against its sources. Runs in the browser, no account needed. |
| [Spec-driven AL](https://github.com/javiarmesto/aldc-workshop-lab) | One feature taken from request to review in an hour. |
| [Your first MCP server](https://github.com/javiarmesto/Workshop-MCP-Server-Directions-Lab) | A Python server that answers with sample data, or with your own sandbox. |
| [Business Central + Copilot Studio](https://github.com/javiarmesto/Workshop-Build-BC-mcp-CS-Agent) | An agent that reads live data from your ERP. In Spanish. |

### On stage

| 2026 | Where | What |
|---|---|---|
| 27–29 Oct | Directions EMEA, Paris | [Spec-driven AL development](https://github.com/javiarmesto/aldc-workshop-lab), with Roberto Corella. Stop reinventing AL, with Fernando Artigas. |
| 14 Oct | [Huelva Summit](https://huelvasummit.es/) | My team of agents. |
| 3 Oct | [Bizz Summit ES](https://github.com/javiarmesto/BizzSummit2026) | Copilot Studio from VS Code. [Purchasing demo](https://github.com/javiarmesto/circe-compras-copilot-studio). |
| 1 Oct | [Companial](https://github.com/javiarmesto/companial-workshop-2026) | A full day of ALDC, with Roberto Corella. |
| 22 Sep | SevillaERP Innovate | AI applied to the ERP. |
| 19 Sep | Paris workshop | Agentic AL development. |

### Logbook

<p><img src="assets/logbook.en.svg" width="100%" alt="Public logbook: pull requests merged into Microsoft repositories, stars on my own repositories, public pull requests merged, and a bar chart of merged pull requests per month over the last twelve months."></p>

**Accepted in other people's repos**

<!-- upstream:start -->
- [Clarify company selection after Reset and test intentional remote reads](https://github.com/microsoft/BCQuality/pull/325) · `microsoft/BCQuality` · 18 Dec 2026
- [Check the original row version when saving a detached AL edit](https://github.com/microsoft/BCQuality/pull/324) · `microsoft/BCQuality` · 18 Dec 2026
- [knowledge(ui): define per-record page outputs on every control-flow path](https://github.com/microsoft/BCQuality/pull/234) · `microsoft/BCQuality` · 6 Nov 2026
- [knowledge(web-services): describe API objects intended for MCP tools](https://github.com/microsoft/BCQuality/pull/233) · `microsoft/BCQuality` · 4 Nov 2026
- [Add cited knowledge consultation skill for Business Central](https://github.com/microsoft/BCQuality/pull/222) · `microsoft/BCQuality` · 30 Oct 2026
<!-- upstream:end -->

**Latest on [TechSphere Dynamics](https://techspheredynamics.com)**

<!-- posts:start -->
- [BCQuality in Action – Four hands-on labs for Business Central developers](https://techspheredynamics.com/2026/12/22/bcquality-in-action-business-central-al-labs/) · 22 Dec 2026
- [Copilots & Agents for BC #7: Where’s My Next Session?](https://techspheredynamics.com/2026/12/21/copilots-agents-bc-7-wheres-my-next-session/) · 21 Dec 2026
- [Gardening Harness: our job is no longer writing code, it is tending the garden](https://techspheredynamics.com/2026/12/17/aldc-gardening-harness/) · 17 Dec 2026
- [ALDC 6.0 brings a local development factory to Business Central](https://techspheredynamics.com/2026/12/14/aldc-6-local-al-development-factory-business-central/) · 14 Dec 2026
<!-- posts:end -->

**Latest on [YouTube](https://www.youtube.com/@techspheredynamics9753)**

<!-- videos:start -->
- [ALDC: Gardening Harness, cuidar el jardín (3/3)](https://www.youtube.com/watch?v=pO2C7zcjnAY)
- [Your AI can write AL. Who decides what it builds? ALDC 6.0 for Business Central](https://www.youtube.com/watch?v=rlxtEIPDD4Q)
- [Tu IA ya escribe AL. ¿Quién decide qué construye? ALDC 6.0 para Business Central](https://www.youtube.com/watch?v=nDKPD066X7c)
- [Business Skills en Business Central: procesos de tu empresa para Copilot, probado sin y con skill](https://www.youtube.com/watch?v=4iykDRQJXnk)
<!-- videos:end -->
