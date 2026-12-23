[English](README.md) · **Español**

<p><img src="assets/header.es.svg" width="100%" alt="Javier Armesto González. Llevo la IA a procesos de empresa reales. Flujo dibujado en papel cuadriculado: petición, spec, una decisión humana, los agentes construyen en paralelo, revisión, otra decisión humana, extensión."></p>

Soy Head of R&D & AI en VS Sistemas, Microsoft MVP en Business Central y profesor en la Universidad Pablo de Olavide. Llevo más de quince años en el mundo de Business Central, los suficientes para saber que un código que compila puede seguir siendo el código equivocado. De ahí sale casi todo lo que publico aquí.

[Cuaderno de proyectos](https://javier-armesto-bc-ai-hub.vercel.app) · [TechSphere Dynamics](https://techspheredynamics.com) · [Substack](https://javiarmesto.substack.com) · [YouTube](https://www.youtube.com/@techspheredynamics9753) · [X](https://x.com/javiarmesto) · [Sessionize](https://sessionize.com/javiarmesto)

### Sobre la mesa

**Construyendo** la factoría de ALDC: la misma forma de trabajar en Claude Code, GitHub Copilot CLI y Codex CLI.

**Aportando** conocimiento de Business Central con citas a [microsoft/BCQuality](https://github.com/microsoft/BCQuality).

**Pregúntame por** cómo escribir specs que un agente no pueda malinterpretar, cómo revisar AL que no has escrito tú y cómo conectar Business Central por MCP.

### Los proyectos

<p><img src="assets/map.es.svg" width="100%" alt="Cuatro proyectos alrededor de Business Central. ALDC: ¿hemos hecho lo que pidieron? Ático: ¿y si se lo pregunto al ERP? CIRCE: ¿quién mantiene este agente? DELFOS: ¿este número está bien?"></p>

#### [ALDC · AL Development Collection](https://github.com/javiarmesto/ALDC-AL-Development-Collection)

Lleva una extensión AL desde la petición original hasta una entrega revisada. Tú apruebas el alcance, los agentes construyen y tú decides si se fusiona. Está para cazar cosas como esta:

```gherkin
Dado   que Ana y Leo tienen un ticket abierto cada uno
Cuando Ana pide "enséñame mis tickets abiertos"
Entonces ve el suyo y el de nadie más
```

Una extensión que enseña los tickets de todos compila sin problema. [Juega la demo](https://javiarmesto.github.io/ALDC-AL-Development-Collection/factory-demo-es/) y encuentra la regla que falta, o ve a la [instalación](https://javiarmesto.github.io/ALDC-AL-Development-Collection/start-es/).

<!-- release:start -->
Última estable: [ALDC 6.2.2](https://github.com/javiarmesto/ALDC-AL-Development-Collection/releases/tag/aldc-v6.2.2) · 22 dic 2026
<!-- release:end -->

#### También en el cuaderno

| Proyecto | Para qué sirve |
|---|---|
| [aldc-verify](https://github.com/javiarmesto/aldc-verify-plugin) | Impide que un agente cierre su turno con errores de compilación AL que ha metido él. |
| [Ático](https://github.com/javiarmesto/Atico-a-Business-Central-M365-Cowork-plugin-guide) | Lleva Business Central a Microsoft 365 Copilot Cowork por MCP. |
| [CIRCE](https://github.com/javiarmesto/CIRCE-Agent-Squad-for-Microsoft-Copilot-Studio) | Agentes de Copilot Studio escritos como código, con criterios de revisión. |
| [DELFOS](https://github.com/javiarmesto/DELFOS-An-Agent-Squad-PowerBI-GitHub-Copilot) | Modos expertos y skills para desarrollar en Power BI. |
| [BC-Bench Guide](https://github.com/javiarmesto/BC-Bench-Guide) | Cómo lanzar e interpretar experimentos con [BC-Bench de Microsoft](https://github.com/microsoft/BC-Bench). |

### El libro

[**Copilots and Agents for Dynamics 365 Business Central**](https://demiliani.com/2026/10/23/copilots-and-agents-for-dynamics-365-business-central-our-new-book-is-out/) (Packt, octubre de 2026), con Stefano Demiliani, Dmitry Katson y Roberto Corella. Los capítulos 1 y 7 son míos. El [código está en GitHub](https://github.com/PacktPublishing/Copilots-and-Agents-for-Dynamics-365-Business-Central).

### Aprender haciendo

| Taller | Con qué terminas |
|---|---|
| [BCQuality in Action](https://github.com/javiarmesto/bcquality-in-action/blob/main/README.es.md) | Cuatro laboratorios AL para contrastar con las fuentes lo que recomienda un asistente. En el navegador y sin cuenta. |
| [AL desde la spec](https://github.com/javiarmesto/aldc-workshop-lab) | Una funcionalidad llevada de la petición a la revisión en una hora. |
| [Tu primer servidor MCP](https://github.com/javiarmesto/Workshop-MCP-Server-Directions-Lab) | Un servidor en Python que responde con datos de ejemplo o con tu propio sandbox. En inglés. |
| [Business Central + Copilot Studio](https://github.com/javiarmesto/Workshop-Build-BC-mcp-CS-Agent) | Un agente que lee datos reales de tu ERP. |

### En el escenario

| 2026 | Dónde | Qué |
|---|---|---|
| 27–29 oct | Directions EMEA, París | [Desarrollo AL desde la spec](https://github.com/javiarmesto/aldc-workshop-lab), con Roberto Corella. Deja de reinventar AL, con Fernando Artigas. |
| 14 oct | [Huelva Summit](https://huelvasummit.es/) | Mi equipo de agentes. |
| 3 oct | [Bizz Summit ES](https://github.com/javiarmesto/BizzSummit2026) | Copilot Studio desde VS Code. [Demo de compras](https://github.com/javiarmesto/circe-compras-copilot-studio). |
| 1 oct | [Companial](https://github.com/javiarmesto/companial-workshop-2026) | Un día entero de ALDC, con Roberto Corella. |
| 22 sep | SevillaERP Innovate | IA aplicada al ERP. |
| 19 sep | Workshop en París | Desarrollo AL con agentes. |

### Bitácora

<p><img src="assets/logbook.es.svg" width="100%" alt="Bitácora pública: pull requests aceptadas en repositorios de Microsoft, estrellas en mis repositorios, pull requests públicas fusionadas y un gráfico de barras con las fusionadas por mes en los últimos doce meses."></p>

**Aceptado en repos de otros**

<!-- upstream:start -->
- [Clarify company selection after Reset and test intentional remote reads](https://github.com/microsoft/BCQuality/pull/325) · `microsoft/BCQuality` · 18 dic 2026
- [Check the original row version when saving a detached AL edit](https://github.com/microsoft/BCQuality/pull/324) · `microsoft/BCQuality` · 18 dic 2026
- [knowledge(ui): define per-record page outputs on every control-flow path](https://github.com/microsoft/BCQuality/pull/234) · `microsoft/BCQuality` · 6 nov 2026
- [knowledge(web-services): describe API objects intended for MCP tools](https://github.com/microsoft/BCQuality/pull/233) · `microsoft/BCQuality` · 4 nov 2026
- [Add cited knowledge consultation skill for Business Central](https://github.com/microsoft/BCQuality/pull/222) · `microsoft/BCQuality` · 30 oct 2026
<!-- upstream:end -->

**Lo último en [Substack](https://javiarmesto.substack.com)**

<!-- posts:start -->
- [Cómo revisar un plan de desarrollo en AL con BCQuality](https://javiarmesto.substack.com/p/como-revisar-un-plan-de-desarrollo) · 22 dic 2026
- [ALDC 6.0 da el paso a la factoría de desarrollo AL](https://javiarmesto.substack.com/p/aldc-60-da-el-paso-a-la-factoria) · 14 dic 2026
- [Business Skills en Business Central: enseñar a Copilot cómo trabaja nuestra empresa](https://javiarmesto.substack.com/p/business-skills-en-business-central) · 11 dic 2026
- [El presupuesto: la pieza que falta cuando trabajamos con agentes](https://javiarmesto.substack.com/p/el-presupuesto-la-pieza-que-falta) · 11 dic 2026
<!-- posts:end -->

**Lo último en [YouTube](https://www.youtube.com/@techspheredynamics9753)**

<!-- videos:start -->
- [ALDC: Gardening Harness, cuidar el jardín (3/3)](https://www.youtube.com/watch?v=pO2C7zcjnAY)
- [Your AI can write AL. Who decides what it builds? ALDC 6.0 for Business Central](https://www.youtube.com/watch?v=rlxtEIPDD4Q)
- [Tu IA ya escribe AL. ¿Quién decide qué construye? ALDC 6.0 para Business Central](https://www.youtube.com/watch?v=nDKPD066X7c)
- [Business Skills en Business Central: procesos de tu empresa para Copilot, probado sin y con skill](https://www.youtube.com/watch?v=4iykDRQJXnk)
<!-- videos:end -->
