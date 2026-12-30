// Service worker mínimo: no guarda nada en caché, solo deja pasar los pedidos a la red.
// v2 (28/11/2026): la pantalla de la app vive en esta página y habla con Apps Script por POST.
// v3 (07/12/2026): pantalla "Ver stock".
// v4 (07/12/2026): botón "Hecho en casa" (tandas de producción del local).
// v5 (07/12/2026): "Hecho en casa" en gramos por defecto (o kg o tandas).
// v6 (09/12/2026): compra rápida con todos los productos y las leches.
// v7 (11/12/2026): detalle de cada carga, foto y días anteriores.
// v8 (29/12/2026): los avisos de "¿No coincide con lo que hay?" aparecen en las cargas del día.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
