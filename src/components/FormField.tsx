import React from "react";
import { StyleSheet, TextInput, TextInputProps, View } from "react-native";
import { Colors } from "@/src/constants/constants";
import { TextPressStart2P } from "./Font";

type Props = TextInputProps & { label: string };

/** Campo de formulario con etiqueta, usado en login y registro. */
export const FormField = ({ label, style, ...inputProps }: Props) => (
    <View style={styles.field}>
        <TextPressStart2P style={styles.label}>{label}</TextPressStart2P>
        <TextInput
            style={[styles.input, style]}
            placeholderTextColor={Colors.purpuraClaro + "80"}
            autoCapitalize="none"
            autoCorrect={false}
            {...inputProps}
        />
    </View>
);

/** Mensaje de error o de información debajo de un formulario. */
export const FormMessage = ({ text, type = "error" }: { text: string | null; type?: "error" | "info" }) =>
    text ? (
        <TextPressStart2P style={[styles.message, type === "info" && styles.info]}>{text}</TextPressStart2P>
    ) : null;

const styles = StyleSheet.create({
    field: {
        marginBottom: 20,
    },
    label: {
        fontSize: 11,
        color: Colors.purpuraClaro,
        marginBottom: 8,
    },
    input: {
        borderWidth: 2,
        borderColor: Colors.purpuraClaro,
        borderRadius: 4,
        paddingHorizontal: 12,
        paddingVertical: 12,
        fontSize: 14,
        color: "#FFF",
        backgroundColor: "rgba(110, 89, 165, 0.1)",
    },
    message: {
        color: "#FF6B6B",
        fontSize: 10,
        lineHeight: 16,
        textAlign: "center",
        marginBottom: 12,
    },
    info: {
        color: Colors.verde,
    },
});
