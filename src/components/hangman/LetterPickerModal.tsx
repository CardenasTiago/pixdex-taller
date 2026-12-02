import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { TextPressStart2P } from "@/src/components/Font";
import { ModalFrame } from "@/src/components/ModalFrame";
import { Colors } from "@/src/constants/constants";
import { ABECEDARIO } from "@/src/utils/ahorcado";

type Props = {
    visible: boolean;
    /** Letras ya elegidas: se muestran desactivadas. */
    letras: string[];
    onPick: (letra: string) => void;
    onClose: () => void;
};

/** Modal con el abecedario: al elegir una letra se cierra. */
export const LetterPickerModal = ({ visible, letras, onPick, onClose }: Props) => (
    <ModalFrame visible={visible} title="ADIVINAR LETRA" onClose={onClose}>
        <View style={styles.grid}>
            {ABECEDARIO.map((letra) => {
                const usada = letras.includes(letra);
                return (
                    <TouchableOpacity
                        key={letra}
                        style={[styles.letter, usada && styles.letterUsed]}
                        disabled={usada}
                        onPress={() => {
                            onPick(letra);
                            onClose();
                        }}
                        accessibilityRole="button"
                        accessibilityLabel={`Letra ${letra}`}
                        accessibilityState={{ disabled: usada }}
                    >
                        <TextPressStart2P style={[styles.letterText, usada && styles.letterTextUsed]}>
                            {letra}
                        </TextPressStart2P>
                    </TouchableOpacity>
                );
            })}
        </View>
    </ModalFrame>
);

const styles = StyleSheet.create({
    grid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: 8,
    },
    letter: {
        backgroundColor: Colors.purpura,
        borderWidth: 2,
        borderTopColor: Colors.purpuraClaro,
        borderLeftColor: Colors.purpuraClaro,
        borderRightColor: Colors.purpuraOscuro,
        borderBottomColor: Colors.purpuraOscuro,
        width: 40,
        height: 40,
        justifyContent: "center",
        alignItems: "center",
    },
    letterUsed: {
        backgroundColor: "#333",
        borderColor: "#555",
    },
    letterText: {
        color: "white",
        fontSize: 12,
    },
    letterTextUsed: {
        color: "#777",
    },
});
