import { t, type DiagramSpec } from './types';

// Canvas units are CSS pixels at full width. Lay nodes out on a 10-unit grid and keep
// 40 units or more between columns, so an edge label has room to sit on its line.

const toolchain: DiagramSpec = {
  width: 1040, height: 330,
  description: t(
    'Una persona les da una tarea a sus agentes. Los agentes siguen el método de REIN y usan otros servicios a través de AEGIS, que nunca les muestra las claves. FORJEN ordena las pruebas y revisa cada cambio. PRISM UI es la interfaz de las apps de FORJEN y AEGIS. Así se construye PROXIMA.',
    'A person gives their agents a task. The agents follow REIN’s method and use other services through AEGIS, which never shows them the keys. FORJEN queues the tests and checks each change. PRISM UI is the interface of the FORJEN and AEGIS apps. PROXIMA is built this way.',
  ),
  nodes: [
    { id: 'you', x: 20, y: 30, w: 170, h: 64, kind: 'actor', title: t('Tú', 'You'), sub: t('decides y apruebas', 'decide and approve') },
    { id: 'agents', x: 20, y: 226, w: 170, h: 64, kind: 'actor', title: t('Agentes', 'Agents'), sub: t('Claude Code · Codex', 'Claude Code · Codex') },
    { id: 'rein', x: 280, y: 20, w: 210, h: 84, title: t('REIN', 'REIN'), sub: t('cómo trabajan: mirar,\nplanificar, comprobar', 'how they work: look,\nplan, check') },
    { id: 'forjen', x: 580, y: 20, w: 210, h: 84, title: t('FORJEN', 'FORJEN'), sub: t('ordena las pruebas y\nrevisa cada cambio', 'queues the tests and\nchecks each change') },
    { id: 'aegis', x: 280, y: 216, w: 210, h: 84, title: t('AEGIS', 'AEGIS'), sub: t('usa tus claves sin\nmostrárselas al agente', 'uses your keys without\nshowing the agent') },
    { id: 'prism', x: 580, y: 216, w: 210, h: 84, title: t('PRISM UI', 'PRISM UI'), sub: t('la interfaz de las apps\nde FORJEN y AEGIS', 'the interface of the\nFORJEN and AEGIS apps') },
    { id: 'proxima', x: 870, y: 110, w: 150, h: 100, kind: 'core', title: t('PROXIMA', 'PROXIMA'), sub: t('el producto que\nconstruyo así', 'the product I\nbuild this way') },
  ],
  edges: [
    { from: 'you', to: 'agents', label: t('una tarea', 'a task') },
    { from: 'agents', to: 'rein', fromSide: 'right', toSide: 'left', fromShift: -14, toShift: 14 },
    { from: 'agents', to: 'aegis', fromSide: 'right', toSide: 'left', fromShift: 14, toShift: 14, label: t('usa', 'uses') },
    { from: 'rein', to: 'forjen', label: t('el cambio', 'the change') },
    { from: 'prism', to: 'forjen', dashed: true, fromSide: 'top', toSide: 'bottom' },
    { from: 'prism', to: 'aegis', dashed: true },
    { from: 'forjen', to: 'proxima', fromSide: 'right', toSide: 'top' },
  ],
};

const proximaPlatform: DiagramSpec = {
  width: 960, height: 470,
  description: t(
    'La tienda web, la caja del local y WhatsApp entran a una sola operación con catálogo, inventario, pedidos y clientes compartidos, separada por comercio. De cada venta salen la boleta o factura electrónica, el resumen del día y los datos que leen los buscadores. El dueño la maneja desde su panel o desde su propio WhatsApp.',
    'The online store, the in-store register and WhatsApp feed one operation with a shared catalog, inventory, orders and customers, kept separate per business. Every sale produces the electronic receipt, the daily summary and the data search engines read. The owner runs it from the dashboard or from their own WhatsApp.',
  ),
  groups: [
    { id: 'channels', x: 20, y: 30, w: 230, h: 310, label: t('Por dónde se vende', 'Where the sale happens') },
    { id: 'core', x: 330, y: 30, w: 300, h: 310, label: t('Una sola operación', 'One operation') },
    { id: 'out', x: 710, y: 30, w: 230, h: 310, label: t('Lo que sale de cada venta', 'What every sale produces') },
  ],
  nodes: [
    { id: 'web', x: 44, y: 74, w: 182, h: 64, title: t('Tienda web', 'Online store'), sub: t('catálogo y carrito', 'catalog and cart') },
    { id: 'pos', x: 44, y: 158, w: 182, h: 64, title: t('Caja del local', 'In-store register'), sub: t('cobra aunque caiga internet', 'sells through an outage') },
    { id: 'wa', x: 44, y: 242, w: 182, h: 64, title: t('WhatsApp', 'WhatsApp'), sub: t('pedidos y consultas', 'orders and questions') },
    { id: 'catalog', x: 354, y: 74, w: 120, h: 64, kind: 'core', title: t('Catálogo', 'Catalog') },
    { id: 'stock', x: 486, y: 74, w: 120, h: 64, kind: 'core', title: t('Inventario', 'Inventory') },
    { id: 'orders', x: 354, y: 158, w: 120, h: 64, kind: 'core', title: t('Pedidos', 'Orders') },
    { id: 'customers', x: 486, y: 158, w: 120, h: 64, kind: 'core', title: t('Clientes', 'Customers') },
    { id: 'tenant', x: 354, y: 242, w: 252, h: 64, kind: 'store', title: t('Cada comercio, aparte', 'Each business, apart'), sub: t('sus datos y sus permisos', 'its own data and permissions') },
    { id: 'sunat', x: 734, y: 74, w: 182, h: 64, title: t('Boleta o factura', 'Receipt or invoice'), sub: t('electrónica, con SUNAT', 'electronic, filed with SUNAT') },
    { id: 'today', x: 734, y: 158, w: 182, h: 64, title: t('Hoy y reportes', 'Today and reports'), sub: t('ventas, stock, pendientes', 'sales, stock, to-dos') },
    { id: 'search', x: 734, y: 242, w: 182, h: 64, title: t('Buscadores e IA', 'Search and AI'), sub: t('precio, stock y foto', 'price, stock and photo') },
    { id: 'owner', x: 354, y: 386, w: 252, h: 60, kind: 'actor', title: t('El dueño', 'The owner'), sub: t('su panel · su propio WhatsApp', 'the dashboard · their own WhatsApp') },
  ],
  edges: [
    { from: 'web', to: 'core', toShift: -79 },
    { from: 'pos', to: 'core', toShift: 5 },
    { from: 'wa', to: 'core', toShift: 89 },
    { from: 'core', to: 'sunat', fromShift: -79 },
    { from: 'core', to: 'today', fromShift: 5 },
    { from: 'core', to: 'search', fromShift: 89 },
    { from: 'owner', to: 'core', fromSide: 'top', toSide: 'bottom' },
  ],
};

const proximaOffline: DiagramSpec = {
  width: 1040, height: 290,
  description: t(
    'La caja cobra sin conexión y guarda la venta en el dispositivo. Puede imprimir una constancia, que no es un comprobante de pago. Cuando vuelve internet la venta se envía sola: PROXIMA la registra, descuenta el stock y emite la boleta o factura.',
    'The register takes payment offline and keeps the sale on the device. It can print a slip, which is not a tax receipt. When the connection returns the sale is sent on its own: PROXIMA records it, updates stock and issues the receipt or invoice.',
  ),
  nodes: [
    { id: 'sale', x: 20, y: 70, w: 170, h: 72, kind: 'actor', title: t('Cobro en caja', 'In-store payment'), sub: t('sin conexión', 'offline') },
    { id: 'queue', x: 230, y: 70, w: 170, h: 72, kind: 'store', title: t('Venta en cola', 'Sale in the queue'), sub: t('guardada en el dispositivo', 'kept on the device') },
    { id: 'slip', x: 230, y: 200, w: 170, h: 64, kind: 'ghost', title: t('Constancia impresa', 'Printed slip'), sub: t('no reemplaza la boleta', 'not a tax receipt') },
    { id: 'back', x: 440, y: 70, w: 170, h: 72, title: t('Vuelve internet', 'Connection returns'), sub: t('la venta se envía sola', 'the sale is sent on its own') },
    { id: 'server', x: 650, y: 70, w: 160, h: 72, kind: 'core', title: t('PROXIMA', 'PROXIMA'), sub: t('registra la venta', 'records the sale') },
    { id: 'stock', x: 850, y: 20, w: 170, h: 64, kind: 'good', title: t('Stock al día', 'Stock up to date') },
    { id: 'receipt', x: 850, y: 128, w: 170, h: 64, kind: 'good', title: t('Boleta o factura', 'Receipt or invoice'), sub: t('se emite en ese momento', 'issued at that point') },
  ],
  edges: [
    { from: 'sale', to: 'queue' },
    { from: 'queue', to: 'slip', dashed: true },
    { from: 'queue', to: 'back' },
    { from: 'back', to: 'server' },
    { from: 'server', to: 'stock' },
    { from: 'server', to: 'receipt' },
  ],
};

const forjenQueue: DiagramSpec = {
  width: 1000, height: 400,
  description: t(
    'Cinco agentes trabajan en la misma máquina y le piden turno a FORJEN. Lo que cabe corre ahora, lo demás espera en la fila, y lo que ya se probó con el mismo código no se repite.',
    'Five agents work on the same machine and ask FORJEN for a turn. What fits runs now, the rest waits in the queue, and what was already tested on the same code isn’t run again.',
  ),
  nodes: [
    ...[1, 2, 3, 4, 5].map((n) => ({
      id: `agent${n}`, x: 20, y: 20 + (n - 1) * 74, w: 170, h: 60, kind: 'actor' as const,
      title: t(`Agente ${n}`, `Agent ${n}`),
    })),
    { id: 'queue', x: 370, y: 146, w: 210, h: 104, kind: 'core', title: t('FORJEN', 'FORJEN'), sub: t('mira cuánta capacidad\nle queda a la máquina', 'looks at the capacity\nthe machine has left') },
    { id: 'now', x: 760, y: 40, w: 220, h: 76, kind: 'good', title: t('Corre ahora', 'Runs now'), sub: t('lo que la máquina aguanta', 'what the machine can handle') },
    { id: 'wait', x: 760, y: 160, w: 220, h: 76, kind: 'warn', title: t('Espera su turno', 'Waits its turn'), sub: t('entra cuando hay lugar', 'goes in when there is room') },
    { id: 'reused', x: 760, y: 280, w: 220, h: 76, kind: 'store', title: t('No se repite', 'Isn’t repeated'), sub: t('ya pasó con el mismo código', 'already passed on the same code') },
  ],
  edges: [
    ...[1, 2, 3, 4, 5].map((n) => ({
      from: `agent${n}`, to: 'queue', fromSide: 'right' as const, toSide: 'left' as const, toShift: (n - 3) * 16,
    })),
    { from: 'queue', to: 'now', fromSide: 'right', toSide: 'left', fromShift: -18 },
    { from: 'queue', to: 'wait' , fromSide: 'right', toSide: 'left' },
    { from: 'queue', to: 'reused', fromSide: 'right', toSide: 'left', fromShift: 18 },
  ],
};

const forjenVerify: DiagramSpec = {
  width: 1000, height: 380,
  description: t(
    'FORJEN compara cada función con su versión anterior y revisa que las pruebas de verdad detecten errores. El resultado puede ser: está bien, empeoró, o no se pudo revisar.',
    'FORJEN compares each function with its previous version and checks that the tests really catch errors. The result can be: it’s fine, it got worse, or it couldn’t be checked.',
  ),
  nodes: [
    { id: 'change', x: 20, y: 150, w: 160, h: 80, kind: 'actor', title: t('Un cambio', 'A change'), sub: t('de una persona\no de un agente', 'by a person\nor an agent') },
    { id: 'ratchet', x: 250, y: 50, w: 230, h: 88, title: t('El código', 'The code'), sub: t('compara cada función\ncon su versión anterior', 'compares each function\nwith its previous version') },
    { id: 'checks', x: 250, y: 242, w: 230, h: 88, title: t('Las pruebas', 'The tests'), sub: t('cuentan si demostraron\nque detectan errores', 'they count once they have\nproven they catch errors') },
    { id: 'verify', x: 560, y: 150, w: 170, h: 80, kind: 'core', title: t('forjen verify', 'forjen verify') },
    { id: 'pass', x: 800, y: 30, w: 180, h: 76, kind: 'good', title: t('Está bien', 'It’s fine'), sub: t('queda registrado', 'and it is recorded') },
    { id: 'worse', x: 800, y: 152, w: 180, h: 76, kind: 'bad', title: t('Empeoró', 'It got worse'), sub: t('dice qué y cómo arreglarlo', 'says what and how to fix it') },
    { id: 'unknown', x: 800, y: 274, w: 180, h: 76, kind: 'warn', title: t('No se pudo revisar', 'Couldn’t be checked'), sub: t('no cuenta como aprobado', 'doesn’t count as a pass') },
  ],
  edges: [
    { from: 'change', to: 'ratchet', fromSide: 'right', toSide: 'left', fromShift: -14 },
    { from: 'change', to: 'checks', fromSide: 'right', toSide: 'left', fromShift: 14 },
    { from: 'ratchet', to: 'verify', fromSide: 'right', toSide: 'left', toShift: -14 },
    { from: 'checks', to: 'verify', fromSide: 'right', toSide: 'left', toShift: 14 },
    { from: 'verify', to: 'pass', fromSide: 'right', toSide: 'left', fromShift: -18 },
    { from: 'verify', to: 'worse' },
    { from: 'verify', to: 'unknown', fromSide: 'right', toSide: 'left', fromShift: 18 },
  ],
};

const aegisGateway: DiagramSpec = {
  width: 960, height: 400,
  description: t(
    'El agente le pide una acción a AEGIS. AEGIS comprueba el permiso, que tú apruebas, agrega la clave guardada en tu computadora, llama al servicio y anota la llamada en el historial. El agente nunca ve la clave.',
    'The agent asks AEGIS for an action. AEGIS checks the permission, which you approve, adds the key stored on your computer, calls the service and writes the call to the history. The agent never sees the key.',
  ),
  nodes: [
    { id: 'person', x: 460, y: 20, w: 230, h: 60, kind: 'actor', title: t('Tú', 'You'), sub: t('apruebas cada acción', 'approve each action') },
    { id: 'agent', x: 20, y: 150, w: 150, h: 84, kind: 'actor', title: t('Agente', 'Agent'), sub: t('Claude Code,\nCodex', 'Claude Code,\nCodex') },
    { id: 'mcp', x: 230, y: 150, w: 170, h: 84, title: t('aegis mcp', 'aegis mcp'), sub: t('no tiene forma de\nleer una clave', 'has no way to\nread a key') },
    { id: 'gateway', x: 460, y: 140, w: 230, h: 104, kind: 'core', title: t('AEGIS', 'AEGIS gateway'), sub: t('comprueba el permiso', 'checks the permission') },
    { id: 'vault', x: 460, y: 310, w: 230, h: 64, kind: 'store', title: t('Tus claves, cifradas', 'Your keys, encrypted'), sub: t('en tu computadora', 'on your computer') },
    { id: 'api', x: 780, y: 150, w: 160, h: 84, title: t('El servicio', 'The service'), sub: t('siempre en la\nmisma dirección', 'always at the\nsame address') },
    { id: 'audit', x: 780, y: 310, w: 160, h: 64, kind: 'store', title: t('Historial', 'History'), sub: t('cada llamada', 'every call') },
  ],
  edges: [
    { from: 'agent', to: 'mcp', label: t('MCP', 'MCP') },
    { from: 'mcp', to: 'gateway' },
    { from: 'person', to: 'gateway' },
    { from: 'vault', to: 'gateway', label: t('agrega la clave', 'adds the key') },
    { from: 'gateway', to: 'api', label: t('llama', 'calls') },
    { from: 'gateway', to: 'audit', dashed: true, fromSide: 'right', toSide: 'top', fromShift: 28 },
  ],
};

const reinMethod: DiagramSpec = {
  width: 1060, height: 380,
  description: t(
    'El agente primero mira el código. Después trabaja él mismo o reparte el trabajo entre otros agentes. El resultado se comprueba y, si hay riesgo, pasa por un revisor distinto antes de quedar listo.',
    'The agent looks at the code first. Then it does the work itself or shares it with other agents. The result is checked and, if there is risk, goes through a different reviewer before it is ready.',
  ),
  nodes: [
    { id: 'task', x: 20, y: 152, w: 140, h: 76, kind: 'actor', title: t('Tu tarea', 'Your task') },
    { id: 'inspect', x: 210, y: 152, w: 180, h: 76, title: t('Mirar primero', 'Look first'), sub: t('código, pruebas y qué\ndepende de él', 'code, tests and what\ndepends on it') },
    { id: 'native', x: 450, y: 50, w: 200, h: 76, kind: 'core', title: t('El mismo agente', 'The same agent'), sub: t('lo más común', 'most of the time') },
    { id: 'workers', x: 450, y: 254, w: 200, h: 76, title: t('Otros agentes', 'Other agents'), sub: t('en paralelo, con Orca', 'in parallel, with Orca') },
    { id: 'gate', x: 710, y: 152, w: 150, h: 76, title: t('Comprobar', 'Check'), sub: t('pasó, falló o\nno se pudo', 'passed, failed or\ncouldn’t run') },
    { id: 'audit', x: 900, y: 50, w: 150, h: 76, title: t('Un revisor\ndistinto', 'A different\nreviewer') },
    { id: 'evidence', x: 900, y: 254, w: 150, h: 76, kind: 'good', title: t('Cambio listo', 'Change ready'), sub: t('con la prueba\nde que funciona', 'with proof\nthat it works') },
  ],
  edges: [
    { from: 'task', to: 'inspect' },
    { from: 'inspect', to: 'native', fromSide: 'right', toSide: 'left', fromShift: -14 },
    { from: 'inspect', to: 'workers', fromSide: 'right', toSide: 'left', fromShift: 14, dashed: true, label: t('si ayuda', 'if it helps') },
    { from: 'native', to: 'gate', fromSide: 'right', toSide: 'left', toShift: -14 },
    { from: 'workers', to: 'gate', fromSide: 'right', toSide: 'left', toShift: 14 },
    { from: 'gate', to: 'audit', fromSide: 'right', toSide: 'left', fromShift: -14, label: t('riesgo', 'risk') },
    { from: 'gate', to: 'evidence', fromSide: 'right', toSide: 'left', fromShift: 14 },
    { from: 'audit', to: 'evidence' },
  ],
};

const prismMaterials: DiagramSpec = {
  width: 1000, height: 380,
  description: t(
    'Pides un material. PRISM UI toma en cuenta el sistema, la accesibilidad, la ubicación y la prioridad, y elige entre Liquid Glass, vibrancy, translúcido o sólido.',
    'You ask for a material. PRISM UI considers the system, accessibility, placement and priority, and chooses between Liquid Glass, vibrancy, translucent or solid.',
  ),
  groups: [{ id: 'inputs', x: 240, y: 30, w: 220, h: 320, label: t('Lo que toma en cuenta', 'What it considers') }],
  nodes: [
    { id: 'request', x: 20, y: 150, w: 170, h: 80, kind: 'actor', title: t('Pides un material', 'You ask for a material'), sub: t('barra, panel, menú', 'bar, panel, menu') },
    { id: 'system', x: 260, y: 74, w: 180, h: 54, title: t('Sistema', 'System'), sub: t('versión de macOS', 'macOS version') },
    { id: 'a11y', x: 260, y: 140, w: 180, h: 54, title: t('Accesibilidad', 'Accessibility'), sub: t('contraste, transparencia', 'contrast, transparency') },
    { id: 'place', x: 260, y: 206, w: 180, h: 54, title: t('Ubicación', 'Placement'), sub: t('sobre el escritorio o la app', 'over the desktop or the app') },
    { id: 'policy', x: 260, y: 272, w: 180, h: 54, title: t('Prioridad', 'Priority'), sub: t('velocidad o detalle', 'speed or detail') },
    { id: 'engine', x: 530, y: 140, w: 190, h: 100, kind: 'core', title: t('PRISM UI\nelige', 'PRISM UI\nchooses') },
    { id: 'glass', x: 800, y: 30, w: 180, h: 60, kind: 'good', title: t('Liquid Glass', 'Liquid Glass'), sub: t('nativo', 'native') },
    { id: 'vibrancy', x: 800, y: 116, w: 180, h: 60, kind: 'good', title: t('Vibrancy', 'Vibrancy'), sub: t('nativo', 'native') },
    { id: 'translucent', x: 800, y: 202, w: 180, h: 60, title: t('Translúcido', 'Translucent'), sub: t('imitado, y te avisa', 'imitated, and it says so') },
    { id: 'solid', x: 800, y: 288, w: 180, h: 60, title: t('Sólido', 'Solid') },
  ],
  edges: [
    { from: 'request', to: 'inputs' },
    { from: 'inputs', to: 'engine' },
    { from: 'engine', to: 'glass', fromSide: 'right', toSide: 'left', fromShift: -30 },
    { from: 'engine', to: 'vibrancy', fromSide: 'right', toSide: 'left', fromShift: -10 },
    { from: 'engine', to: 'translucent', fromSide: 'right', toSide: 'left', fromShift: 10 },
    { from: 'engine', to: 'solid', fromSide: 'right', toSide: 'left', fromShift: 30 },
  ],
};

const motiveLive: DiagramSpec = {
  width: 1000, height: 360,
  description: t(
    'Los mensajes de TikTok llegan a MOTIVE, donde los lees, activan alertas y los ve tu agente. Twitch falta probarlo en un canal real y YouTube falta conectarlo.',
    'TikTok messages reach MOTIVE, where you read them, they trigger alerts and your agent sees them. Twitch still has to be tried on a real channel and YouTube still has to be connected.',
  ),
  nodes: [
    { id: 'tiktok', x: 20, y: 30, w: 210, h: 76, kind: 'actor', title: t('TikTok', 'TikTok'), sub: t('chat, likes y regalos', 'chat, likes and gifts') },
    { id: 'twitch', x: 20, y: 142, w: 210, h: 76, kind: 'ghost', title: t('Twitch', 'Twitch'), sub: t('falta probarlo en vivo', 'not tried live yet') },
    { id: 'youtube', x: 20, y: 254, w: 210, h: 76, kind: 'ghost', title: t('YouTube', 'YouTube'), sub: t('falta conectarlo', 'not connected yet') },
    { id: 'core', x: 370, y: 115, w: 230, h: 130, kind: 'core', title: t('MOTIVE', 'MOTIVE'), sub: t('todo llega\nal mismo lugar', 'everything arrives\nin one place') },
    { id: 'read', x: 750, y: 30, w: 230, h: 76, kind: 'good', title: t('Tú lo lees', 'You read it'), sub: t('sin salir del estudio', 'without leaving the studio') },
    { id: 'alert', x: 750, y: 142, w: 230, h: 76, kind: 'good', title: t('Sale una alerta', 'An alert appears'), sub: t('con las reglas que pusiste', 'by the rules you set') },
    { id: 'agent', x: 750, y: 254, w: 230, h: 76, kind: 'good', title: t('Tu agente lo ve', 'Your agent sees it'), sub: t('y puede ayudarte', 'and can help you') },
  ],
  edges: [
    { from: 'tiktok', to: 'core', fromSide: 'right', toSide: 'left', toShift: -34 },
    { from: 'twitch', to: 'core' },
    { from: 'youtube', to: 'core', fromSide: 'right', toSide: 'left', toShift: 34 },
    { from: 'core', to: 'read', fromSide: 'right', toSide: 'left', fromShift: -34 },
    { from: 'core', to: 'alert' },
    { from: 'core', to: 'agent', fromSide: 'right', toSide: 'left', fromShift: 34 },
  ],
};

const motiveEngine: DiagramSpec = {
  width: 1000, height: 360,
  description: t(
    'La app, la terminal y el agente controlan la misma producción en MOTIVE. El motor de OBS captura y mezcla, y de ahí salen la grabación y la transmisión.',
    'The app, the terminal and the agent control the same production in MOTIVE. The OBS engine captures and mixes, and the recording and the stream come out of it.',
  ),
  nodes: [
    { id: 'app', x: 20, y: 30, w: 170, h: 68, kind: 'actor', title: t('App nativa', 'Native app'), sub: t('en tu Mac', 'on your Mac') },
    { id: 'cli', x: 20, y: 146, w: 170, h: 68, kind: 'actor', title: t('Terminal', 'Terminal'), sub: t('motive ctl', 'motive ctl') },
    { id: 'agent', x: 20, y: 262, w: 170, h: 68, kind: 'actor', title: t('Agente', 'Agent'), sub: t('por MCP', 'over MCP') },
    { id: 'core', x: 280, y: 110, w: 230, h: 140, kind: 'core', title: t('MOTIVE', 'MOTIVE'), sub: t('una sola producción\npara los tres', 'one production\nfor all three') },
    { id: 'obs', x: 590, y: 120, w: 170, h: 120, title: t('Motor de OBS', 'OBS engine'), sub: t('captura\ny mezcla', 'captures\nand mixes') },
    { id: 'mkv', x: 830, y: 60, w: 150, h: 68, kind: 'good', title: t('Grabación', 'Recording'), sub: t('MKV', 'MKV') },
    { id: 'rtmp', x: 830, y: 232, w: 150, h: 68, kind: 'good', title: t('Transmisión', 'Stream'), sub: t('RTMP', 'RTMP') },
  ],
  edges: [
    { from: 'app', to: 'core', fromSide: 'right', toSide: 'left', toShift: -34 },
    { from: 'cli', to: 'core',  },
    { from: 'agent', to: 'core', fromSide: 'right', toSide: 'left', toShift: 34 },
    { from: 'core', to: 'obs' },
    { from: 'obs', to: 'mkv', fromSide: 'right', toSide: 'left', fromShift: -20 },
    { from: 'obs', to: 'rtmp', fromSide: 'right', toSide: 'left', fromShift: 20 },
  ],
};

const formaImage: DiagramSpec = {
  width: 1000, height: 300,
  description: t(
    'FORMA parte de la imagen de un alfabeto, traza las letras y completa lo que falta. Tú revisas cada letra. Las aprobadas forman la tipografía y las rechazadas se corrigen.',
    'FORMA starts from a picture of an alphabet, traces the letters and fills in what is missing. You review each letter. Approved ones make up the typeface and rejected ones get fixed.',
  ),
  nodes: [
    { id: 'image', x: 20, y: 40, w: 180, h: 84, kind: 'actor', title: t('Una imagen', 'A picture'), sub: t('con el alfabeto', 'of the alphabet') },
    { id: 'forma', x: 280, y: 30, w: 220, h: 104, kind: 'core', title: t('FORMA', 'FORMA'), sub: t('traza las letras y\ncompleta tildes y signos', 'traces the letters, adds\naccents and symbols') },
    { id: 'you', x: 580, y: 40, w: 170, h: 84, kind: 'actor', title: t('Tú revisas', 'You review'), sub: t('letra por letra', 'letter by letter') },
    { id: 'font', x: 820, y: 40, w: 160, h: 84, kind: 'good', title: t('Tipografía', 'Typeface'), sub: t('TTF y WOFF2', 'TTF and WOFF2') },
    { id: 'fix', x: 565, y: 200, w: 200, h: 76, kind: 'warn', title: t('Se corrige', 'It gets fixed'), sub: t('a mano o con un agente', 'by hand or by an agent') },
  ],
  edges: [
    { from: 'image', to: 'forma' },
    { from: 'forma', to: 'you' },
    { from: 'you', to: 'font' },
    { from: 'you', to: 'fix' },
    { from: 'fix', to: 'forma', fromSide: 'left', toSide: 'bottom' },
  ],
};

const formaEngine: DiagramSpec = {
  width: 1000, height: 400,
  description: t(
    'Los agentes y tú usan el mismo motor de FORMA, con las mismas funciones y reglas, para editar, revisar, exportar y trazar letras. La app de escritorio todavía no existe.',
    'Agents and you use the same FORMA engine, with the same functions and rules, to edit, check, export and trace letters. The desktop app isn’t built yet.',
  ),
  nodes: [
    { id: 'agents', x: 20, y: 40, w: 180, h: 68, kind: 'actor', title: t('Claude Code · Codex', 'Claude Code · Codex'), sub: t('u otro agente', 'or another agent') },
    { id: 'you', x: 20, y: 166, w: 180, h: 68, kind: 'actor', title: t('Tú', 'You'), sub: t('en la terminal', 'in the terminal') },
    { id: 'app', x: 20, y: 292, w: 180, h: 68, kind: 'ghost', title: t('App de escritorio', 'Desktop app'), sub: t('todavía no existe', 'not built yet') },
    { id: 'mcp', x: 260, y: 40, w: 150, h: 68, title: t('forma mcp', 'forma mcp') },
    { id: 'cli', x: 260, y: 166, w: 150, h: 68, title: t('forma', 'forma'), sub: t('CLI', 'CLI') },
    { id: 'engine', x: 470, y: 120, w: 230, h: 160, kind: 'core', title: t('Motor de FORMA', 'FORMA engine'), sub: t('las mismas funciones\ny las mismas reglas\npara todos', 'the same functions\nand the same rules\nfor everyone') },
    { id: 'edit', x: 770, y: 24, w: 210, h: 68, title: t('Editar', 'Edit'), sub: t('con autor y deshacer', 'with author and undo') },
    { id: 'validate', x: 770, y: 118, w: 210, h: 68, title: t('Revisar', 'Check'), sub: t('los trazos y la fuente', 'the outlines and the font') },
    { id: 'compile', x: 770, y: 212, w: 210, h: 68, title: t('Exportar', 'Export'), sub: t('TTF y WOFF2', 'TTF and WOFF2') },
    { id: 'trace', x: 770, y: 306, w: 210, h: 68, title: t('Trazar', 'Trace'), sub: t('de una imagen a letras', 'from an image to letters') },
  ],
  edges: [
    { from: 'agents', to: 'mcp' },
    { from: 'you', to: 'cli' },
    { from: 'mcp', to: 'engine', fromSide: 'right', toSide: 'left', toShift: -30 },
    { from: 'cli', to: 'engine' },
    { from: 'app', to: 'engine', dashed: true, fromSide: 'right', toSide: 'left', toShift: 40 },
    { from: 'engine', to: 'edit', fromSide: 'right', toSide: 'left', fromShift: -45 },
    { from: 'engine', to: 'validate', fromSide: 'right', toSide: 'left', fromShift: -15 },
    { from: 'engine', to: 'compile', fromSide: 'right', toSide: 'left', fromShift: 15 },
    { from: 'engine', to: 'trace', fromSide: 'right', toSide: 'left', fromShift: 45 },
  ],
};

const nivukiLoop: DiagramSpec = {
  width: 960, height: 260,
  description: t(
    'Los pedidos llegan de un simulador o, de forma experimental, de TikTok. El puesto los recibe y los muestra en la escena 3D. Los clientes, la cola y la cocina avanzan aunque nadie escriba.',
    'Orders come from a simulator or, experimentally, from TikTok. The stand takes them and shows them in the 3D scene. The customers, line and kitchen keep going even if nobody writes.',
  ),
  nodes: [
    { id: 'sim', x: 20, y: 30, w: 190, h: 68, kind: 'actor', title: t('Simulador', 'Simulator'), sub: t('secuencias repetibles', 'repeatable sequences') },
    { id: 'tiktok', x: 20, y: 162, w: 190, h: 68, kind: 'ghost', title: t('TikTok', 'TikTok'), sub: t('experimental', 'experimental') },
    { id: 'model', x: 280, y: 96, w: 180, h: 68, title: t('Lo que pide el chat', 'What the chat asks'), sub: t('un solo formato', 'one format') },
    { id: 'world', x: 530, y: 76, w: 200, h: 108, kind: 'core', title: t('El puesto', 'The stand'), sub: t('clientes, cola y cocina\navanzan solos', 'customers, line and kitchen\nrun on their own') },
    { id: 'scene', x: 800, y: 96, w: 140, h: 68, title: t('Escena 3D', '3D scene'), sub: t('vertical', 'vertical') },
  ],
  edges: [
    { from: 'sim', to: 'model', fromSide: 'right', toSide: 'left', toShift: -14 },
    { from: 'tiktok', to: 'model', fromSide: 'right', toSide: 'left', toShift: 14, dashed: true },
    { from: 'model', to: 'world' },
    { from: 'world', to: 'scene' },
  ],
};

export const diagrams = {
  toolchain,
  'proxima-platform': proximaPlatform,
  'proxima-offline': proximaOffline,
  'forjen-queue': forjenQueue,
  'forjen-verify': forjenVerify,
  'aegis-gateway': aegisGateway,
  'rein-method': reinMethod,
  'prism-materials': prismMaterials,
  'motive-live': motiveLive,
  'motive-engine': motiveEngine,
  'forma-image': formaImage,
  'forma-engine': formaEngine,
  'nivuki-loop': nivukiLoop,
} satisfies Record<string, DiagramSpec>;

export type DiagramId = keyof typeof diagrams;
export const diagramIds = Object.keys(diagrams) as [DiagramId, ...DiagramId[]];
