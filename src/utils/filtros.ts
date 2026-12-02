import { IContenidoAudiovisual } from "@/src/data/contenidoAudiovisual";

export type Filtros = {
    tipos: number[];
    generos: number[];
};

/** Sin nada tildado se muestra todo. */
export const FILTROS_VACIOS: Filtros = { tipos: [], generos: [] };

export const cantidadFiltros = (filtros: Filtros) => filtros.tipos.length + filtros.generos.length;

/**
 * Dentro de cada sección los filtros se combinan con OR y entre secciones con AND.
 * Una sección sin nada tildado no filtra.
 */
export function aplicarFiltros(contenidos: IContenidoAudiovisual[], filtros: Filtros): IContenidoAudiovisual[] {
    return contenidos.filter((contenido) => {
        const cumpleTipo = filtros.tipos.length === 0 || filtros.tipos.includes(contenido.tipoId);
        const cumpleGenero =
            filtros.generos.length === 0 || contenido.generos.some((id) => filtros.generos.includes(id));
        return cumpleTipo && cumpleGenero;
    });
}

/** Agrega o quita un id de la lista. */
export const alternar = (ids: number[], id: number) =>
    ids.includes(id) ? ids.filter((actual) => actual !== id) : [...ids, id];
