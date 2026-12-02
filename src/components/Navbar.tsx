import React from "react";
import { Alert, StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import { TextPressStart2P } from "@/src/components/Font";
import { ActionButton } from "@/src/components/ActionButton";
import { Colors } from "@/src/constants/constants";
import { ROUTES } from "@/src/navigation/routes";
import { useAuth } from "@/src/context/authContext";

type Props = {
    onFilterPress: () => void;
    /** Cantidad de filtros aplicados, para mostrarla en el botón. */
    filtrosActivos?: number;
};

export function Navbar({ onFilterPress, filtrosActivos = 0 }: Props) {
    const router = useRouter();
    const { session, loading, signOut } = useAuth();

    const handleAuthAction = async () => {
        if (!session) {
            router.push(ROUTES.LOGIN);
            return;
        }
        const error = await signOut();
        if (error) Alert.alert("Error al cerrar sesión", error);
    };

    return (
        <View style={styles.navbar}>
            <TextPressStart2P style={styles.title}>Pixdex</TextPressStart2P>
            <View style={styles.buttonsContainer}>
                <ActionButton
                    icon="filter"
                    text={filtrosActivos > 0 ? `FILTRAR (${filtrosActivos})` : "FILTRAR"}
                    onPress={onFilterPress}
                    size={14}
                    textSize={10}
                />
                {!loading && (
                    <ActionButton
                        icon={session ? "log-out" : "person"}
                        text={session ? "CERRAR SESIÓN" : "INICIAR SESIÓN"}
                        onPress={handleAuthAction}
                        size={14}
                        textSize={10}
                    />
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    navbar: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 10,
        paddingHorizontal: 6,
        paddingVertical: 12,
    },
    buttonsContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8,
    },
    title: {
        fontSize: 22,
        color: Colors.purpura,
    },
});
