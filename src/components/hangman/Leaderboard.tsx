import React from "react";
import { StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { TextPressStart2P } from "@/src/components/Font";
import { StatusMessage } from "@/src/components/StatusMessage";
import { Colors } from "@/src/constants/constants";
import { IPuntaje } from "@/src/services/puntajes";

type Props = {
    puntajes: IPuntaje[];
    loading: boolean;
    error: string | null;
    onRetry: () => void;
    /** Alias del usuario actual, para resaltar sus puntajes. */
    usuarioActual?: string | null;
};

const COLORES_PODIO = ["#FFD700", "#C0C0C0", "#CD7F32"];

/** Tabla de mejores puntajes. */
export const Leaderboard = ({ puntajes, loading, error, onRetry, usuarioActual }: Props) => {
    if (loading) return <StatusMessage loading compact />;
    if (error) return <StatusMessage message={error} actionText="REINTENTAR" onAction={onRetry} compact />;
    if (puntajes.length === 0) {
        return <StatusMessage message="Todavía no hay puntajes. ¡Sé el primero en jugar!" compact />;
    }

    return (
        <View style={styles.table}>
            <View style={[styles.row, styles.headerRow]}>
                <TextPressStart2P style={[styles.headerText, styles.rank]}>#</TextPressStart2P>
                <TextPressStart2P style={[styles.headerText, styles.name]}>JUGADOR</TextPressStart2P>
                <TextPressStart2P style={[styles.headerText, styles.score]}>PUNTOS</TextPressStart2P>
            </View>
            {puntajes.map((p, i) => {
                const propio = !!usuarioActual && p.username === usuarioActual;
                return (
                    <View key={p.id} style={[styles.row, propio && styles.ownRow]}>
                        <View style={styles.rank}>
                            {i < 3 ? (
                                <Ionicons name="trophy" size={14} color={COLORES_PODIO[i]} />
                            ) : (
                                <TextPressStart2P style={styles.cell}>{i + 1}</TextPressStart2P>
                            )}
                        </View>
                        <TextPressStart2P style={[styles.cell, styles.name]} numberOfLines={1}>
                            {p.username}
                        </TextPressStart2P>
                        <TextPressStart2P style={[styles.cell, styles.score, styles.scoreValue]}>{p.score}</TextPressStart2P>
                    </View>
                );
            })}
        </View>
    );
};

const styles = StyleSheet.create({
    table: {
        backgroundColor: Colors.grisOscuro + "60",
        borderWidth: 2,
        borderColor: Colors.purpuraOscuro,
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 12,
        paddingHorizontal: 12,
        borderBottomWidth: 1,
        borderBottomColor: Colors.purpuraOscuro,
    },
    headerRow: {
        backgroundColor: Colors.purpuraOscuro,
    },
    ownRow: {
        backgroundColor: Colors.purpura + "55",
    },
    headerText: {
        color: Colors.verde,
        fontSize: 10,
    },
    cell: {
        color: "white",
        fontSize: 11,
    },
    rank: {
        width: 36,
    },
    name: {
        flex: 1,
    },
    score: {
        width: 70,
        textAlign: "right",
    },
    scoreValue: {
        color: Colors.verde,
    },
});
