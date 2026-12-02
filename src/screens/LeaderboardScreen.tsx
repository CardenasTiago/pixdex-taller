import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { ActionButton } from "@/src/components/ActionButton";
import { TextPressStart2P } from "@/src/components/Font";
import { Leaderboard } from "@/src/components/hangman/Leaderboard";
import { Colors } from "@/src/constants/constants";
import { useAuth } from "@/src/context/authContext";
import { useTopPuntajes } from "@/src/hooks/useTopPuntajes";
import { ROUTES } from "@/src/navigation/routes";

/** Mejores puntajes del ahorcado (top 10 en tiempo real) y acceso al juego. */
export function LeaderboardScreen() {
    const router = useRouter();
    const { session, username } = useAuth();
    const { puntajes, loading, error, reintentar } = useTopPuntajes();

    const iniciarJuego = () => router.push(session ? ROUTES.HANGMANGAME : ROUTES.LOGIN);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <ActionButton icon="arrow-back" text="VOLVER" onPress={() => router.dismissTo(ROUTES.HOME)} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <TextPressStart2P style={styles.title}>Desafío del{"\n"}Ahorcado</TextPressStart2P>
                <Text style={styles.description}>
                    Adiviná títulos de series, películas y animes letra por letra. Tenés 5 vidas: ¿hasta dónde llegás?
                </Text>

                <ActionButton
                    text={session ? "INICIAR JUEGO" : "INICIAR SESIÓN PARA JUGAR"}
                    icon="game-controller"
                    textSize={session ? 12 : 10}
                    onPress={iniciarJuego}
                    backgroundColor={Colors.verde}
                    borderTopLeftColor="#8FE89A"
                    borderBottomRightColor={Colors.verdeOscuro}
                    style={styles.startButton}
                />

                <View style={styles.leaderboardHeader}>
                    <TextPressStart2P style={styles.leaderboardTitle}>MEJORES PUNTAJES</TextPressStart2P>
                    <View style={styles.liveBadge}>
                        <View style={styles.liveDot} />
                        <TextPressStart2P style={styles.liveText}>EN VIVO</TextPressStart2P>
                    </View>
                </View>

                <Leaderboard
                    puntajes={puntajes}
                    loading={loading}
                    error={error}
                    onRetry={reintentar}
                    usuarioActual={username}
                />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.fondo,
    },
    header: {
        paddingHorizontal: 16,
        paddingTop: 12,
    },
    content: {
        flexGrow: 1,
        padding: 16,
        maxWidth: 600,
        width: "100%",
        alignSelf: "center",
    },
    title: {
        color: Colors.purpuraClaro,
        fontSize: 22,
        lineHeight: 32,
        textAlign: "center",
        marginBottom: 16,
    },
    description: {
        color: "white",
        fontSize: 15,
        lineHeight: 22,
        textAlign: "center",
        marginBottom: 24,
    },
    startButton: {
        alignSelf: "center",
        marginBottom: 32,
    },
    leaderboardHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12,
    },
    leaderboardTitle: {
        color: Colors.verde,
        fontSize: 13,
    },
    liveBadge: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
    },
    liveDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: "#FF4D4D",
    },
    liveText: {
        color: "#FF4D4D",
        fontSize: 8,
    },
});
