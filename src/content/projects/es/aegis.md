---
lang: es
title: AEGIS
order: 20
area: agents
status: open-source
group: project
category: "Ingeniería con agentes"
tagline: "Para que tus agentes de IA usen tus claves sin llegar a verlas."
description: "Tenía un montón de contraseñas y claves regadas entre mis proyectos, y mis agentes no podían usarlas. AEGIS las junta, las guarda cifradas en tu computadora y hace la llamada por el agente."
stack: [Rust, GPUI, PRISM UI, MCP, age]
cover: aegis-overview
media: [aegis-secrets, aegis-graph, aegis-agents, aegis-audit]
links:
- { name: GitHub, url: "https://github.com/luisfarfan/aegis" }
- { name: "Modelo de amenazas", url: "https://github.com/luisfarfan/aegis/blob/main/THREAT_MODEL.md" }
facts:
- { label: Versión, value: "2.3.0" }
- { label: Licencia, value: "Apache-2.0" }
- { label: Plataformas, value: "macOS · Linux" }
- { label: Auditoría externa, value: "Todavía no" }
origin:
- "Tenía muchísimos <code>.env</code>, claves y contraseñas por todos lados, y ningún sitio donde verlos juntos."
- "Encima, mis agentes no podían usarlos. Me escribían el código para conectarse a un servicio y ahí se quedaban, porque les faltaba la clave. Y si la pegas en el chat, queda escrita en la conversación y ya no sabes a dónde va a parar. Por eso hice AEGIS."
solution:
- "Primero le dices en qué carpetas buscar y te muestra qué claves tienes, dónde están y cuáles se repiten."
- "Después, cuando un agente necesita algo, se lo pide a AEGIS. Por ejemplo: «consulta los pagos de hoy». AEGIS ve si le diste permiso, pone la clave, hace la llamada y le pasa la respuesta. Si la clave viene en la respuesta, la borra antes."
capabilities:
- "Busca en archivos <code>.env</code>, Docker Compose, GitHub Actions, Terraform y otros."
- "Te dice qué proyecto usa cada clave, cuáles son la misma con otro nombre y cuáles ya no llevan a ningún lado."
- "Puedes arrancar tu proyecto con <code>aegis run</code> y recibe sus claves sin tener un <code>.env</code> en el disco. Tus archivos originales no los toca."
- "Todo empieza bloqueado. Tú decides qué puede hacer cada agente y por cuánto tiempo. Si necesita algo más, te lo pide y apruebas solo esa operación."
- "Cada llamada queda anotada, y si alguien cambia ese historial, se nota."
- "Hace respaldos cifrados y puede pasar las claves que elijas a otra de tus computadoras."
- "Tiene una app de escritorio para ver tus claves y qué pidió cada agente."
diagrams:
- id: aegis-gateway
  title: "Cómo usa una clave el agente"
  text: "El agente habla solo con AEGIS, y AEGIS no tiene ninguna función para mostrarle una clave."
architecture:
- "Todo se queda en tu computadora. No hay que crear una cuenta ni existe un servidor de AEGIS."
- "Puede leer configuraciones de AWS, GitHub y Cloudflare, pero no escribe claves ahí."
- "Hay dos modos. En el simple, un agente que tenga acceso a la terminal podría llegar a los archivos de AEGIS. En el estricto, AEGIS corre con otro usuario y el sistema operativo no lo deja entrar."
verified:
- "Para la versión 2.3.0 puse 626 claves falsas y las busqué después en los registros, los respaldos y las conversaciones. No se filtró ninguna."
- "Cuando medí la versión 1.1.0, le sumaba más o menos un milisegundo a cada llamada."
limits:
- "<strong>Ninguna empresa externa ha auditado su seguridad.</strong> Si tienes claves muy delicadas, no lo uses como única protección."
- "Si un servicio devuelve la clave cambiada de alguna forma, puede que AEGIS no la reconozca y no la borre."
- "El modo estricto está comprobado en Linux. En Mac todavía falta."
- "AWS, GitHub y los demás los probé con simuladores, todavía no con cuentas reales."
---
