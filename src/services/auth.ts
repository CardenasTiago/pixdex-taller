import { supabase } from "@/src/lib/supabase";

export type AuthResult = { error: string | null; needsConfirmation?: boolean };

const MENSAJES: Record<string, string> = {
    "Invalid login credentials": "Email o contraseña incorrectos",
    "Email not confirmed": "Tenés que confirmar tu email antes de ingresar",
    "User already registered": "Ya existe una cuenta con ese email",
};

const traducir = (mensaje: string) => MENSAJES[mensaje] ?? mensaje;

export async function signIn(email: string, password: string): Promise<AuthResult> {
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    return { error: error ? traducir(error.message) : null };
}

export async function signUp(email: string, password: string, username: string): Promise<AuthResult> {
    const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        // El trigger `on_auth_user_created` copia este alias a la tabla public.profiles.
        options: { data: { username: username.trim() } },
    });
    if (error) return { error: traducir(error.message) };
    // Si el proyecto pide confirmar el email, signUp no devuelve sesión.
    return { error: null, needsConfirmation: !data.session };
}

export async function signOut(): Promise<AuthResult> {
    const { error } = await supabase.auth.signOut();
    return { error: error ? traducir(error.message) : null };
}

export async function getUsername(userId: string): Promise<string | null> {
    const { data, error } = await supabase
        .from("profiles")
        .select("username")
        .eq("id", userId)
        .maybeSingle();
    if (error) {
        console.error("Error al obtener el perfil", error);
        return null;
    }
    return data?.username ?? null;
}

export async function isUsernameTaken(username: string): Promise<boolean> {
    const trimmed = username.trim();
    if (!trimmed) return false;

    // ilike sin comodines compara sin distinguir mayúsculas; se escapan % y _.
    const pattern = trimmed.replace(/[\\%_]/g, (c) => `\\${c}`);
    const { error, count } = await supabase
        .from("profiles")
        .select("id", { count: "exact", head: true })
        .ilike("username", pattern);

    if (error) throw new Error("No se pudo verificar el nombre de usuario");
    return (count ?? 0) > 0;
}
