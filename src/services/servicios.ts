import { API_URL } from "@/src/constants/constants";
import { IContenidoAudiovisual } from "@/src/data/contenidoAudiovisual";
import { ITipoContenidoAudiovisual } from "@/src/data/tiposContenidoAudiovisual";
import { IGeneroContenidoAudiovisual } from "@/src/data/generosContenidoAudiovisual";

async function getJson<T>(ruta: string): Promise<T> {
  const res = await fetch(`${API_URL}${ruta}`);
  if (!res.ok) {
    throw new Error(`Error ${res.status} al obtener ${ruta}`);
  }
  return res.json() as Promise<T>;
}

export const getContenidos = () => getJson<IContenidoAudiovisual[]>("/contenidos");
export const getTipos = () => getJson<ITipoContenidoAudiovisual[]>("/tipos");
export const getGeneros = () => getJson<IGeneroContenidoAudiovisual[]>("/generos");
