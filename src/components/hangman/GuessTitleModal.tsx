import React, { useEffect, useState } from "react";
import { StyleSheet, TextInput } from "react-native";
import { ActionButton } from "@/src/components/ActionButton";
import { ModalFrame } from "@/src/components/ModalFrame";
import { Colors } from "@/src/constants/constants";

type Props = {
    visible: boolean;
    onGuess: (intento: string) => void;
    onClose: () => void;
};

/** Modal para adivinar el título completo. */
export const GuessTitleModal = ({ visible, onGuess, onClose }: Props) => {
    const [intento, setIntento] = useState("");

    useEffect(() => {
        if (visible) setIntento("");
    }, [visible]);

    const enviar = () => {
        if (!intento.trim()) return;
        onGuess(intento);
        onClose();
    };

    return (
        <ModalFrame visible={visible} title="ADIVINAR TÍTULO" onClose={onClose}>
            <TextInput
                style={styles.input}
                placeholder="Escribí el título completo"
                placeholderTextColor="#999"
                value={intento}
                onChangeText={setIntento}
                onSubmitEditing={enviar}
                autoFocus
                autoCorrect={false}
                returnKeyType="done"
            />
            <ActionButton text="ADIVINAR" icon="checkmark" onPress={enviar} disabled={!intento.trim()} style={styles.button} />
        </ModalFrame>
    );
};

const styles = StyleSheet.create({
    input: {
        borderWidth: 2,
        borderColor: Colors.purpura,
        color: "white",
        fontSize: 16,
        padding: 14,
        marginBottom: 20,
        borderRadius: 5,
    },
    button: {
        alignSelf: "center",
    },
});
