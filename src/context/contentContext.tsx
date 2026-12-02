import React, { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { IContenidoAudiovisual } from "@/src/data/contenidoAudiovisual";
import { ITipoContenidoAudiovisual } from "@/src/data/tiposContenidoAudiovisual";
import { IGeneroContenidoAudiovisual } from "@/src/data/generosContenidoAudiovisual";
import { getContenidos, getGeneros, getTipos } from "@/src/services/servicios";

interface ContentContextType {
  contenidos: IContenidoAudiovisual[];
  tipos: ITipoContenidoAudiovisual[];
  generos: IGeneroContenidoAudiovisual[];
  loading: boolean;
  error: string | null;
  refreshAll: () => Promise<void>;
  getContenido: (id: number) => IContenidoAudiovisual | undefined;
  getTipo: (id: number) => ITipoContenidoAudiovisual | undefined;
  getNombresGeneros: (ids: number[]) => string[];
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export const ContentProvider = ({ children }: { children: ReactNode }) => {
  const [contenidos, setContenidos] = useState<IContenidoAudiovisual[]>([]);
  const [tipos, setTipos] = useState<ITipoContenidoAudiovisual[]>([]);
  const [generos, setGeneros] = useState<IGeneroContenidoAudiovisual[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [nuevosContenidos, nuevosTipos, nuevosGeneros] = await Promise.all([
        getContenidos(),
        getTipos(),
        getGeneros(),
      ]);
      setContenidos(nuevosContenidos);
      setTipos(nuevosTipos);
      setGeneros(nuevosGeneros);
    } catch (e) {
      console.error(e);
      setError("No se pudieron cargar los contenidos");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshAll();
  }, [refreshAll]);

  const value = useMemo<ContentContextType>(() => {
    const contenidosPorId = new Map(contenidos.map((c) => [c.id, c]));
    const tiposPorId = new Map(tipos.map((t) => [t.id, t]));
    const generosPorId = new Map(generos.map((g) => [g.id, g.nombre]));

    return {
      contenidos,
      tipos,
      generos,
      loading,
      error,
      refreshAll,
      getContenido: (id) => contenidosPorId.get(id),
      getTipo: (id) => tiposPorId.get(id),
      getNombresGeneros: (ids) =>
        ids.map((id) => generosPorId.get(id)).filter((nombre): nombre is string => !!nombre),
    };
  }, [contenidos, tipos, generos, loading, error, refreshAll]);

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
};

export const useContent = (): ContentContextType => {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error("useContent debe ser usado dentro de un ContentProvider");
  }
  return context;
};
