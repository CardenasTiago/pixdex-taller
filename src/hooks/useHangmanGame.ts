import { useCallback, useEffect, useRef, useState } from "react";
import { IContenidoAudiovisual } from "@/src/data/contenidoAudiovisual";
import {
    coincideTitulo,
    contieneLetra,
    mezclar,
    tituloCompleto,
    VIDAS_INICIALES,
} from "@/src/utils/ahorcado";

export type EstadoJuego = "jugando" | "acierto" | "fin";

export type Mensaje = { texto: string; tipo: "ok" | "error" };

const DEMORA_SIGUIENTE_MS = 1500;

/** Lógica del juego del ahorcado: vidas, puntaje, letras elegidas y paso al siguiente título. */
export function useHangmanGame(contenidos: IContenidoAudiovisual[]) {
    const [orden, setOrden] = useState(() => mezclar(contenidos));
    const [indice, setIndice] = useState(0);
    const [vidas, setVidas] = useState(VIDAS_INICIALES);
    const [puntaje, setPuntaje] = useState(0);
    const [letras, setLetras] = useState<string[]>([]);
    const [estado, setEstado] = useState<EstadoJuego>("jugando");
    const [mensaje, setMensaje] = useState<Mensaje | null>(null);
    /** Si el jugador ya hizo al menos un intento (para no guardar partidas vacías). */
    const [jugo, setJugo] = useState(false);
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

    // Si los contenidos llegan después de montar, armar el orden con ellos.
    useEffect(() => {
        if (orden.length === 0 && contenidos.length > 0) setOrden(mezclar(contenidos));
    }, [contenidos, orden.length]);

    useEffect(() => () => {
        if (timer.current) clearTimeout(timer.current);
    }, []);

    const actual: IContenidoAudiovisual | undefined = orden[indice];

    const siguiente = useCallback(() => {
        setLetras([]);
        setEstado("jugando");
        setMensaje(null);
        if (indice + 1 < orden.length) {
            setIndice(indice + 1);
        } else {
            // Se terminaron los títulos: volver a mezclar y seguir.
            setOrden(mezclar(contenidos));
            setIndice(0);
        }
    }, [indice, orden.length, contenidos]);

    const acertar = useCallback(() => {
        if (!actual) return;
        setPuntaje((p) => p + 1);
        setEstado("acierto");
        setMensaje({ texto: `¡Correcto! Era "${actual.nombre}". +1 punto`, tipo: "ok" });
        timer.current = setTimeout(siguiente, DEMORA_SIGUIENTE_MS);
    }, [actual, siguiente]);

    const perderVida = useCallback((texto: string) => {
        const restantes = vidas - 1;
        setVidas(restantes);
        if (restantes <= 0) {
            setEstado("fin");
            setMensaje(null);
        } else {
            setMensaje({ texto, tipo: "error" });
        }
    }, [vidas]);

    const adivinarLetra = useCallback((letra: string) => {
        if (!actual || estado !== "jugando" || letras.includes(letra)) return;
        setJugo(true);
        const nuevas = [...letras, letra];
        setLetras(nuevas);

        if (!contieneLetra(actual.nombre, letra)) {
            perderVida(`La letra ${letra} no está. -1 vida`);
        } else if (tituloCompleto(actual.nombre, nuevas)) {
            acertar();
        } else {
            setMensaje({ texto: `¡Bien! La letra ${letra} está`, tipo: "ok" });
        }
    }, [actual, estado, letras, perderVida, acertar]);

    const adivinarTitulo = useCallback((intento: string) => {
        if (!actual || estado !== "jugando" || !intento.trim()) return;
        setJugo(true);
        if (coincideTitulo(intento, actual.nombre)) {
            acertar();
        } else {
            perderVida(`"${intento.trim()}" no es el título. -1 vida`);
        }
    }, [actual, estado, acertar, perderVida]);

    return {
        actual,
        vidas,
        puntaje,
        letras,
        estado,
        mensaje,
        jugo,
        adivinarLetra,
        adivinarTitulo,
    };
}
