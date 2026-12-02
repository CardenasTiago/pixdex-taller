# Pixdex — Trabajo final

**Materia:** Taller de Nuevas Tecnologías
**Año de cursada:** 2026
**Alumno:** Tiago Cárdenas

---

## Introducción

Pixdex es una aplicación móvil y web, hecha con Expo (React Native + Expo Router), para explorar un catálogo de series, películas y animes. Desde el inicio se pueden recorrer los contenidos agrupados por tipo, filtrarlos por tipo y género, y ver la ficha de cada uno.

También incluye el **Desafío del Ahorcado**, un juego en el que hay que adivinar títulos del catálogo a partir de su imagen. Se puede adivinar el título completo o letra por letra, con 5 vidas. Los jugadores se registran e inician sesión, y sus puntajes forman un **ranking de los 10 mejores** que se actualiza en tiempo real en todos los dispositivos que lo estén mirando.

## Solución elegida para la autenticación

Se usó **Supabase Auth** con email y contraseña.

- **Registro** (`RegisterScreen`): se pide alias, email y contraseña. Antes de crear la cuenta se verifica que el alias no exista, consultando la tabla `profiles` sin distinguir mayúsculas. El alias se envía en los metadatos de `supabase.auth.signUp()`, y un **trigger** de la base (`on_auth_user_created`) crea automáticamente la fila correspondiente en `public.profiles`. Además, un índice único sobre `lower(username)` garantiza que no haya alias repetidos, incluso si dos personas se registran a la vez.
- **Inicio de sesión** (`LoginScreen`): `supabase.auth.signInWithPassword()`. La pantalla de login tiene un acceso a la de registro.
- **Sesión persistente**: el cliente de Supabase se crea con `persistSession: true` y guarda la sesión en `AsyncStorage` (en web, `localStorage`). Al reabrir la app, la sesión se recupera con `getSession()` y el token se renueva solo (`autoRefreshToken`, pausado cuando la app pasa a segundo plano). La sesión dura hasta que el usuario toca **Cerrar sesión**.
- **Estado global**: `AuthProvider` expone la sesión y el alias a toda la app y se mantiene sincronizado con `onAuthStateChange`. Por eso el botón del header cambia entre "Iniciar sesión" y "Cerrar sesión" apenas cambia el estado.
- **Seguridad**: la app sólo usa la clave pública (publishable/anon). Todas las tablas tienen **Row Level Security**: cualquiera puede leer los perfiles y el ranking, pero sólo un usuario autenticado puede insertar puntajes, y siempre a su nombre (`user_id` toma por defecto `auth.uid()` y la política lo verifica).

## Solución elegida para el tiempo real

Se usó **Supabase Realtime** (*Postgres Changes*).

- Los puntajes se guardan en la tabla `public.hangman_scores` (`user_id`, `score`, `created_at`), que se agregó a la publicación `supabase_realtime`.
- La pantalla de **Mejores puntajes** usa el hook `useTopPuntajes`, que:
  1. Pide el top 10 con la consulta `hangman_scores` + `profiles(username)`, ordenada por puntaje descendente y, en caso de empate, por quién lo logró primero.
  2. Se suscribe a un canal de Realtime que escucha los `INSERT` sobre `hangman_scores`.
  3. Ante cada inserción vuelve a pedir el top 10. Así, si otro jugador hace un puntaje que entra en el ranking, aparece automáticamente sin que el usuario haga nada.
  4. Al salir de la pantalla cancela la suscripción (`removeChannel`).
- El puntaje se guarda una sola vez por partida: al perder las 5 vidas (cartel de fin de juego) o al salir de la partida con el botón **Salir**.

## Repositorio

https://github.com/CardenasTiago/pixdex-taller

Las instrucciones para configurar Supabase y ejecutar la app están en el `README.md`. Las claves no se publican: se configuran en un archivo `.env` local a partir de `.env.example`.
