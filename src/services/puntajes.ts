import { supabase } from "@/src/lib/supabase";

export interface IPuntaje {
    id: number;
    score: number;
    createdAt: string;
    username: string;
}

type FilaPuntaje = {
    id: number;
    score: number;
    created_at: string;
    profiles: { username: string } | null;
};

export const TOP_PUNTAJES = 10;

export async function getTopPuntajes(limite = TOP_PUNTAJES): Promise<IPuntaje[]> {
    const { data, error } = await supabase
        .from("hangman_scores")
        .select("id, score, created_at, profiles(username)")
        .order("score", { ascending: false })
        .order("created_at", { ascending: true })
        .limit(limite)
        .returns<FilaPuntaje[]>();

    if (error) throw new Error("No se pudieron obtener los puntajes");

    return data.map((fila) => ({
        id: fila.id,
        score: fila.score,
        createdAt: fila.created_at,
        username: fila.profiles?.username ?? "Anónimo",
    }));
}

/** Guarda el puntaje final de una partida del usuario con sesión iniciada. */
export async function guardarPuntaje(score: number): Promise<void> {
    // user_id lo completa la base con auth.uid().
    const { error } = await supabase.from("hangman_scores").insert({ score });
    if (error) throw new Error("No se pudo guardar el puntaje");
}

/**
 * Escucha en tiempo real (Supabase Realtime) los puntajes nuevos.
 * Devuelve una función para cancelar la suscripción.
 */
export function suscribirseAPuntajes(onNuevoPuntaje: () => void): () => void {
    const canal = supabase
        .channel(`hangman-scores-${Date.now()}`)
        .on(
            "postgres_changes",
            { event: "INSERT", schema: "public", table: "hangman_scores" },
            onNuevoPuntaje
        )
        .subscribe();

    return () => {
        supabase.removeChannel(canal);
    };
}
