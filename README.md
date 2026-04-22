# Caseritos Angular

Aplicacion Angular standalone que replica la landing y flujo basico de pedidos del proyecto original de restaurante casero `Caseritos`.

## Requisitos

- Node.js 24 o superior
- npm 11 o superior
- Angular CLI disponible desde las dependencias del proyecto

## Instalacion

```bash
npm install
```

Si estas en PowerShell y `npm` o `npx` estan bloqueados por policy, usa:

```bash
npm.cmd install
```

## Ejecutar en desarrollo

Servidor local:

```bash
npm start
```

Abrir automaticamente el navegador:

```bash
npx ng serve -o
```

En Windows con PowerShell restringido:

```bash
npx.cmd ng serve -o
```

La app queda disponible en `http://localhost:4200/`.

## Scripts utiles

```bash
npm start
npm run build
npm run watch
npm test
```

## Estructura del proyecto

```text
src/
  app/
    core/
      models/
      services/
    features/
      home/
    layout/
      main-layout/
    shared/
      components/
    app.config.ts
    app.routes.ts
```

## Arquitectura actual

- `core/models`: interfaces de dominio como usuario, item del menu y carrito.
- `core/services/store.service.ts`: estado global de autenticacion, carrito y acciones principales.
- `layout/main-layout`: shell principal con header, footer, modal y `router-outlet`.
- `features/home`: pagina principal del restaurante.
- `shared/components`: piezas reutilizables como `auth-modal` y `cart-sidebar`.

## Build de produccion

```bash
npm run build
```

El resultado queda en `dist/`.

## Validacion rapida

Chequeo de TypeScript sin emitir archivos:

```bash
node ./node_modules/typescript/bin/tsc -p tsconfig.app.json --noEmit
```

## Generacion de codigo

Ejemplos con Angular CLI:

```bash
npx ng generate component shared/components/example-card --standalone
npx ng generate service core/services/example --skip-tests
npx ng generate component features/dashboard/dashboard --standalone
```

En PowerShell restringido:

```bash
npx.cmd ng generate component shared/components/example-card --standalone
```

## Preparado para GitHub

El proyecto ya incluye `.gitignore` para Angular y Node. Flujo recomendado:

```bash
git init -b main
git add .
git commit -m "Initial Angular version of Caseritos"
git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
git push -u origin main
```

Si el repositorio remoto ya existe y quieres reemplazar el historial local, revisa primero el estado del remoto antes de hacer push.
