export const VIDAS_INICIALES = 5;

export const ABECEDARIO = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

/** Mayúsculas y sin tildes: "é" -> "E". */
export const normalizarLetra = (caracter: string) =>
    caracter.normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase();

/** Sólo las letras se ocultan; espacios, números y signos se muestran siempre. */
export const esLetraOculta = (caracter: string) => /^[A-Z]$/.test(normalizarLetra(caracter));

export const estaRevelado = (caracter: string, letras: string[]) =>
    !esLetraOculta(caracter) || letras.includes(normalizarLetra(caracter));

export const tituloCompleto = (titulo: string, letras: string[]) =>
    titulo.split("").every((caracter) => estaRevelado(caracter, letras));

export const contieneLetra = (titulo: string, letra: string) =>
    titulo.split("").some((caracter) => normalizarLetra(caracter) === letra);

/** Compara ignorando mayúsculas, tildes, espacios y signos de puntuación. */
export function coincideTitulo(intento: string, titulo: string): boolean {
    const limpiar = (texto: string) =>
        normalizarLetra(texto).replace(/[^A-Z0-9]/g, "");
    const limpio = limpiar(intento);
    return limpio.length > 0 && limpio === limpiar(titulo);
}

/** Mezcla Fisher-Yates (sin sesgo, a diferencia de sort con Math.random). */
export function mezclar<T>(items: T[]): T[] {
    const copia = [...items];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}
