import React, { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { Session } from "@supabase/supabase-js";
import { supabase } from "@/src/lib/supabase";
import { getUsername, signOut as signOutService } from "@/src/services/auth";

interface AuthContextType {
    session: Session | null;
    /** Alias del perfil; si todavía no cargó se usa el email. */
    username: string | null;
    loading: boolean;
    signOut: () => Promise<string | null>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [session, setSession] = useState<Session | null>(null);
    const [username, setUsername] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Recupera la sesión guardada (persistente entre aperturas de la app).
        supabase.auth.getSession().then(({ data }) => {
            setSession(data.session);
            setLoading(false);
        });

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nuevaSesion) => {
            setSession(nuevaSesion);
            setLoading(false);
        });

        return () => subscription.unsubscribe();
    }, []);

    const userId = session?.user.id;
    const email = session?.user.email ?? null;

    useEffect(() => {
        if (!userId) {
            setUsername(null);
            return;
        }
        let activo = true;
        setUsername(email);
        getUsername(userId).then((alias) => {
            if (activo && alias) setUsername(alias);
        });
        return () => {
            activo = false;
        };
    }, [userId, email]);

    const signOut = async () => {
        const { error } = await signOutService();
        return error;
    };

    return (
        <AuthContext.Provider value={{ session, username, loading, signOut }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth debe ser usado dentro de un AuthProvider");
    }
    return context;
};
