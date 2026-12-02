import React from "react";
import { StyleSheet, View } from "react-native";
import { TextPressStart2P } from "@/src/components/Font";
import { Colors } from "@/src/constants/constants";
import { estaRevelado } from "@/src/utils/ahorcado";

type Props = {
    titulo: string;
    letras: string[];
    /** Mostrar el título completo (al acertarlo). */
    revelado?: boolean;
};

/** Título oculto: un casillero por letra, agrupado por palabra para que no se corten al saltar de línea. */
export const TitleDisplay = ({ titulo, letras, revelado = false }: Props) => (
    <View style={styles.container} accessibilityLabel="Título a adivinar">
        {titulo.split(" ").map((palabra, i) => (
            <View key={i} style={styles.word}>
                {palabra.split("").map((caracter, j) => {
                    const visible = revelado || estaRevelado(caracter, letras);
                    return (
                        <View key={j} style={styles.slot}>
                            <TextPressStart2P style={styles.char}>{visible ? caracter.toUpperCase() : " "}</TextPressStart2P>
                            <View style={[styles.underline, !visible && styles.underlineHidden]} />
                        </View>
                    );
                })}
            </View>
        ))}
    </View>
);

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "center",
        rowGap: 12,
        columnGap: 18,
    },
    word: {
        flexDirection: "row",
        gap: 4,
    },
    slot: {
        width: 18,
        alignItems: "center",
    },
    char: {
        color: "white",
        fontSize: 14,
        lineHeight: 20,
    },
    underline: {
        height: 2,
        width: "100%",
        backgroundColor: Colors.grisOscuro,
    },
    underlineHidden: {
        backgroundColor: Colors.purpuraClaro,
    },
});
