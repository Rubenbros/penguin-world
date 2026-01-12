# Instrucciones de Despliegue - Penguin World

## Opcion 1: Vercel (Recomendado)

1. Inicia sesion en Vercel:
   ```
   npx vercel login
   ```

2. Despliega:
   ```
   cd penguin-world
   npx vercel --prod
   ```

## Opcion 2: Netlify

1. Inicia sesion:
   ```
   npx netlify login
   ```

2. Despliega:
   ```
   cd penguin-world
   npm run build
   npx netlify deploy --dir=dist --prod
   ```

## Opcion 3: GitHub Pages

1. Crea un repositorio en GitHub

2. Configura vite.config.js:
   ```js
   export default defineConfig({
     base: '/nombre-repo/',
     plugins: [react()],
   })
   ```

3. Instala gh-pages:
   ```
   npm install -D gh-pages
   ```

4. Agrega a package.json en scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```

5. Despliega:
   ```
   npm run deploy
   ```

## Opcion 4: Surge.sh

1. Despliega directamente:
   ```
   cd penguin-world
   npm run build
   npx surge dist tu-nombre.surge.sh
   ```

---
Tu aplicacion esta lista! Solo necesitas autenticarte en uno de estos servicios.
