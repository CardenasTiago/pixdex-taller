import React, { ReactNode } from "react";
import { Modal, Pressable, StyleSheet, TouchableOpacity, View, StyleProp, ViewStyle } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "@/src/constants/constants";
import { TextPressStart2P } from "./Font";

type Props = {
    visible: boolean;
    title: string;
    /** Cruz, tocar afuera o botón "atrás" de Android. Si no se pasa, el modal no se puede descartar. */
    onClose?: () => void;
    children: ReactNode;
    contentStyle?: StyleProp<ViewStyle>;
};

/** Marco común de los modales: fondo oscuro, borde retro, título y cruz para cerrar. */
export const ModalFrame = ({ visible, title, onClose, children, contentStyle }: Props) => (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose ?? (() => {})}>
        <View style={styles.overlay}>
            {onClose && (
                <Pressable
                    style={StyleSheet.absoluteFill}
                    onPress={onClose}
                    accessibilityLabel="Cerrar"
                />
            )}
            <View style={[styles.content, contentStyle]}>
                <View style={styles.header}>
                    <TextPressStart2P style={styles.title}>{title}</TextPressStart2P>
                    {onClose && (
                        <TouchableOpacity onPress={onClose} style={styles.closeButton} accessibilityLabel="Cerrar">
                            <Ionicons name="close" size={22} color="white" />
                        </TouchableOpacity>
                    )}
                </View>
                {children}
            </View>
        </View>
    </Modal>
);

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.8)",
        justifyContent: "center",
        alignItems: "center",
    },
    content: {
        backgroundColor: Colors.fondo,
        borderWidth: 3,
        borderColor: Colors.purpura,
        borderRadius: 8,
        padding: 20,
        width: "88%",
        maxWidth: 420,
        maxHeight: "85%",
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottomWidth: 1,
        borderBottomColor: Colors.purpura,
        paddingBottom: 10,
        marginBottom: 16,
        gap: 8,
    },
    title: {
        color: "white",
        fontSize: 14,
        flexShrink: 1,
    },
    closeButton: {
        padding: 4,
    },
});
