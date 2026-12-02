import React from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { ActionButton } from "@/src/components/ActionButton";
import { TextPressStart2P } from "@/src/components/Font";
import { ModalFrame } from "@/src/components/ModalFrame";
import { Colors } from "@/src/constants/constants";

export type EstadoGuardado = "guardando" | "guardado" | "error";

type Props = {
    visible: boolean;
    jugador: string;
    puntaje: number;
    guardado: EstadoGuardado;
    onContinue: () => void;
};

/** Cartel de fin de juego: se muestra al perder todas las vidas. */
export const GameOverModal = ({ visible, jugador, puntaje, guardado, onContinue }: Props) => (
    <ModalFrame visible={visible} title="FIN DEL JUEGO">
        <View style={styles.body}>
            <TextPressStart2P style={styles.player}>{jugador}</TextPressStart2P>
            <TextPressStart2P style={styles.score}>{puntaje} {puntaje === 1 ? "PUNTO" : "PUNTOS"}</TextPressStart2P>

            {guardado === "guardando" && <ActivityIndicator color={Colors.purpuraClaro} />}
            {guardado === "guardado" && <TextPressStart2P style={styles.ok}>Puntaje guardado</TextPressStart2P>}
            {guardado === "error" && (
                <TextPressStart2P style={styles.error}>No se pudo guardar el puntaje</TextPressStart2P>
            )}

            <ActionButton
                text="VER MEJORES PUNTAJES"
                icon="trophy"
                textSize={10}
                onPress={onContinue}
                disabled={guardado === "guardando"}
                backgroundColor={Colors.verde}
                borderTopLeftColor="#8FE89A"
                borderBottomRightColor={Colors.verdeOscuro}
                style={styles.button}
            />
        </View>
    </ModalFrame>
);

const styles = StyleSheet.create({
    body: {
        alignItems: "center",
        gap: 16,
    },
    player: {
        color: "white",
        fontSize: 12,
    },
    score: {
        color: Colors.verde,
        fontSize: 20,
    },
    ok: {
        color: Colors.purpuraClaro,
        fontSize: 9,
    },
    error: {
        color: "#FF6B6B",
        fontSize: 9,
        textAlign: "center",
    },
    button: {
        alignSelf: "center",
        marginTop: 8,
    },
});
