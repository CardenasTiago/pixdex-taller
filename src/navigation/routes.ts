import { Href } from "expo-router";

export const ROUTES = {
    HOME: "/",
    DETAIL: "/detail/",
    /** Mejores puntajes del ahorcado (desde ahí se inicia el juego). */
    HANGMAN: "/hangman",
    HANGMANGAME: "/hangmangame",
    LOGIN: "/login",
    REGISTER: "/register",
} as const satisfies Record<string, Href | string>;
