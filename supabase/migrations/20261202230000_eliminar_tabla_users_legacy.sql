-- Tabla de una versión anterior: guardaba contraseñas en texto plano y la app no la usa
-- (los usuarios viven en auth.users y el alias en public.profiles).
drop table if exists public.users;
