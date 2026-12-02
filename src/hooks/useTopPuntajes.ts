import { useCallback, useEffect, useState } from "react";
import { getTopPuntajes, IPuntaje, suscribirseAPuntajes } from "@/src/services/puntajes";

/** Top 10 del ahorcado, actualizado en tiempo real cuando cualquier jugador guarda un puntaje. */
export function useTopPuntajes() {
    const [puntajes, setPuntajes] = useState<IPuntaje[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const cargar = useCallback(async () => {
        try {
            setPuntajes(await getTopPuntajes());
            setError(null);
        } catch (e) {
            setError(e instanceof Error ? e.message : "No se pudieron obtener los puntajes");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        cargar();
        // Ante cada INSERT recibido por Realtime se vuelve a pedir el top 10 (con los alias de los jugadores).
        return suscribirseAPuntajes(cargar);
    }, [cargar]);

    const reintentar = useCallback(() => {
        setLoading(true);
        cargar();
    }, [cargar]);

    return { puntajes, loading, error, reintentar };
}
