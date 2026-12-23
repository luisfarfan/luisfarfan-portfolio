---
lang: es
title: AEGIS
order: 20
area: agents
status: open-source
group: project
category: "Ingeniería con agentes"
tagline: "Reúne tus claves y deja que tus agentes de IA las usen sin verlas."
description: "AEGIS encuentra las claves que tienes repartidas en tus proyectos, las guarda cifradas en tu computadora y deja que tus agentes de IA las usen sin mostrárselas."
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
- "Tenía muchísimos <code>.env</code>, claves y contraseñas dispersos entre mis proyectos, sin un lugar donde verlos juntos."
- "Y mis agentes no podían acceder a ellos. Podían escribir el código para conectarse a un servicio, pero no usarlo. Necesitaba darles acceso sin entregarles las claves, y por eso hice AEGIS."
problem:
- "Un agente sin la clave se queda a mitad del trabajo. La salida fácil es pegársela en el chat o dejar que abra el <code>.env</code>. Pero entonces queda escrita en la conversación y ya no controlas dónde termina."
- "Un gestor de contraseñas tampoco lo resuelve: protege la clave hasta que alguien la pide, y entonces la entrega."
solution:
- "Primero, AEGIS busca en las carpetas que le indiques y te muestra qué claves tienes, dónde están y cuáles aparecen repetidas o sin proteger."
- "Después, el agente ya no pide la clave, pide la acción: «consulta los pagos de hoy en este servicio». AEGIS revisa si tiene permiso, agrega la clave, hace la llamada y le devuelve solo la respuesta. Si la clave aparece ahí, la borra."
capabilities:
- name: "Encuentra tus claves"
  text: "Revisa archivos <code>.env</code>, Docker Compose, GitHub Actions, Terraform y otros. Anota nombres y ubicaciones, no valores."
- name: "Señala los problemas"
  text: "Claves repetidas con distinto nombre, referencias que no llevan a nada y contraseñas a la vista."
- name: "Las guarda cifradas"
  text: "En tu computadora. Importarlas no modifica tus archivos originales."
- name: "Pide tu permiso"
  text: "Todo está bloqueado hasta que lo autorizas. Puedes aprobar una sola acción y quitar el acceso cuando quieras."
- name: "Deja registro de todo"
  text: "Cada llamada queda anotada en un historial que delata si alguien lo altera."
- name: "Tiene app de escritorio"
  text: "AEGIS Studio muestra tus claves, quién las usa y qué pidió cada agente."
diagrams:
- id: aegis-gateway
  title: "Cómo se usa una clave sin verla"
  text: "El agente habla con AEGIS y no con el servicio. Entre las herramientas que recibe no existe ninguna para leer una clave."
architecture:
- name: "Todo queda en tu máquina"
  text: "No hay una cuenta ni un servidor de AEGIS. También lee configuraciones de AWS, GitHub y Cloudflare, sin escribir claves en ellas."
- name: "No depende de que el agente se porte bien"
  text: "El agente no puede darse permisos, aprobar su propia solicitud ni elegir a qué dirección se envía la clave."
- name: "Dos niveles de protección"
  text: "En el modo simple, un agente con acceso a la terminal podría llegar a los archivos de AEGIS. En el modo estricto corre con otro usuario y el sistema operativo se lo impide."
verified:
- name: "Buscando fugas"
  text: "Para la versión 2.3.0 planté 626 claves falsas y las busqué en los registros, los respaldos y las conversaciones. No apareció ninguna."
- name: "Casi no se nota"
  text: "En las mediciones de la versión 1.1.0 agregaba cerca de un milisegundo a cada llamada."
limits:
- "<strong>Ninguna empresa externa ha auditado su seguridad.</strong> Hasta que eso pase, no debería ser la única protección de claves críticas."
- "Si un servicio devuelve la clave transformada, AEGIS podría no reconocerla y no la borraría."
- "El modo estricto está comprobado en Linux. En Mac sigue pendiente."
- "Las conexiones con AWS, GitHub y similares se probaron con simuladores, no con cuentas reales."
---
