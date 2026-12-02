# Pixdex

App de Expo (React Native + Expo Router) para explorar series, películas y animes y jugar al **Desafío del Ahorcado**, con inicio de sesión y un ranking de mejores puntajes en tiempo real usando **Supabase**.

## Funcionalidades

- **Home**: tres listas de contenidos agrupados por tipo, banners de juegos, botón de filtro y botón de iniciar/cerrar sesión.
- **Filtro**: sin nada tildado se muestra todo; dentro de cada sección los filtros se combinan con OR y entre secciones con AND. Los cambios sólo se aplican con "Aplicar filtros" y el modal conserva los filtros aplicados.
- **Detalle** de cada contenido.
- **Autenticación** (Supabase Auth, email y contraseña): registro con alias único, sesión persistente hasta cerrarla manualmente.
- **Mejores puntajes**: top 10 del ahorcado que se actualiza en tiempo real (Supabase Realtime).
- **Ahorcado**: 5 vidas, adivinar el título completo o letra por letra, un punto por título adivinado, y el puntaje se guarda al terminar o al salir.

## Requisitos

- Node.js 20 o superior y npm
- Una cuenta gratuita en [Supabase](https://supabase.com)
- Para probar en el celular: la app Expo Go, o un emulador de Android o iOS

## Puesta en marcha

### 1. Instalar dependencias

```bash
npm install
```

### 2. Crear y configurar el proyecto de Supabase

1. Crear un proyecto nuevo en el [dashboard de Supabase](https://supabase.com/dashboard).
2. **Base de datos**: abrir *SQL Editor*, pegar el contenido de
   [`supabase/migrations/20261202220000_perfiles_y_puntajes.sql`](supabase/migrations/20261202220000_perfiles_y_puntajes.sql) y ejecutarlo.
   Esto crea:
   - `profiles`: el alias público de cada usuario. Se completa automáticamente al registrarse, mediante un trigger sobre `auth.users`.
   - `hangman_scores`: el puntaje de cada partida.
   - Las políticas de Row Level Security: cualquiera puede leer el ranking, y cada usuario sólo puede guardar sus propios puntajes.
   - La publicación de `hangman_scores` en Realtime.

   Con la [CLI de Supabase](https://supabase.com/docs/guides/local-development/cli/getting-started) también se puede hacer con `supabase link` y después `supabase db push`.
3. **Auth**: en *Authentication > Sign In / Providers*, dejar habilitado *Email*. Si *Confirm email* está activado, cada usuario tiene que confirmar su email antes de poder ingresar.
4. **Claves**: en *Project Settings > API Keys*, copiar la **Project URL** y la **publishable key** (`sb_publishable_...`). La legacy `anon` también sirve.
   Nunca usar la `secret` / `service_role` key en la app.

### 3. Variables de entorno

Copiar el ejemplo y completarlo con los datos del paso anterior:

```bash
cp .env.example .env
```

| Variable | Descripción |
| --- | --- |
| `EXPO_PUBLIC_SUPABASE_URL` | Project URL de Supabase |
| `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Publishable key (o la anon key) |
| `EXPO_PUBLIC_API_URL` | URL del servidor de Expo que sirve las rutas `+api`. En web: `http://localhost:8081`. En un celular o emulador: la IP de la PC en la red, por ejemplo `http://192.168.0.10:8081` |

El archivo `.env` está en `.gitignore`: **no se sube al repositorio**.

### 4. Ejecutar

```bash
npx expo start          # escanear el QR con Expo Go, o presionar a (Android) / i (iOS)
npx expo start --web    # versión web en http://localhost:8081
```

## Cómo se obtienen los datos

- **Contenidos, tipos y géneros**: rutas API de Expo Router (`app/contenidos+api.ts`, `app/tipos+api.ts`, `app/generos+api.ts`), consumidas desde `src/services/servicios.ts` y compartidas con `ContentProvider`.
- **Auth**: `src/services/auth.ts` y `AuthProvider` (`src/context/authContext.tsx`), que escucha `onAuthStateChange`.
- **Puntajes**: `src/services/puntajes.ts`, para consultar el top 10, guardar un puntaje y suscribirse a Realtime. Lo usa el hook `useTopPuntajes`.

## Estructura

```
app/                    rutas (Expo Router) y rutas +api
src/components/         componentes reutilizables (hangman/ = componentes del juego)
src/context/            AuthProvider y ContentProvider
src/hooks/              useHangmanGame (lógica del juego), useTopPuntajes (ranking en tiempo real)
src/screens/            pantallas
src/services/           acceso a la API y a Supabase
src/utils/              lógica pura: filtros y reglas del ahorcado
supabase/migrations/    esquema de la base de datos
```
