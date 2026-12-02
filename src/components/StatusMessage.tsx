import React from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { Colors } from "@/src/constants/constants";
import { TextPressStart2P } from "./Font";
import { ActionButton } from "./ActionButton";

type Props = {
    /** Muestra un indicador de carga en lugar del mensaje. */
    loading?: boolean;
    message?: string;
    actionText?: string;
    onAction?: () => void;
    /** Sin ocupar todo el alto disponible (para usar dentro de otra sección). */
    compact?: boolean;
};

/** Estado de carga, error o vacío, centrado en el espacio disponible. */
export const StatusMessage = ({ loading, message, actionText, onAction, compact }: Props) => (
    <View style={[styles.container, compact && styles.compact]}>
        {loading ? (
            <ActivityIndicator size="large" color={Colors.purpuraClaro} />
        ) : (
            <>
                {message && <TextPressStart2P style={styles.message}>{message}</TextPressStart2P>}
                {actionText && onAction && (
                    <ActionButton text={actionText} onPress={onAction} style={styles.action} />
                )}
            </>
        )}
    </View>
);

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 24,
        gap: 16,
    },
    compact: {
        flexGrow: 0,
        paddingVertical: 32,
    },
    message: {
        color: "white",
        fontSize: 12,
        lineHeight: 20,
        textAlign: "center",
    },
    action: {
        alignSelf: "center",
    },
});
