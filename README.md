# Sistema de Conciliación — Care of Touch

Sistema web para gestión de conciliaciones y facturas de Care of Touch. Construido con React 18 y Ant Design, sin build step.

## Módulos

- **Conciliación** (`Workspace Conciliacion.dc.html`) — workspace principal de conciliación
- **Facturas** (`Workspace Facturas.dc.html`) — gestión de facturas

## Tecnologías

- React 18 (vía CDN)
- Ant Design 5 (vía CDN)
- Babel Standalone (compilación JSX en el navegador)
- Sin dependencias de Node.js

## Estructura del proyecto

```
├── index.html                        # Entrada principal (Conciliación)
├── Workspace Conciliacion.dc.html    # Módulo de conciliación
├── Workspace Facturas.dc.html        # Módulo de facturas
├── workspace-app.jsx                 # Lógica del workspace de conciliación
├── facturas-app.jsx                  # Lógica del módulo de facturas
├── support.js                        # Utilidades y clase base DCLogic
├── uploads/                          # Logos e imágenes del cliente
└── screenshots/                      # Capturas de pantalla
```

## Cómo usar

Abre `index.html` en un servidor local:

```bash
# Con Python
python -m http.server 8080

# Con Node.js
npx serve .
```

Luego abre `http://localhost:8080`
