import React from "react";
import { StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "@/src/constants/constants";
import { VIDAS_INICIALES } from "@/src/utils/ahorcado";

/** Vidas como corazones: llenos los que quedan, bordeados los perdidos. */
export const Hearts = ({ vidas }: { vidas: number }) => (
    <View style={styles.row} accessibilityLabel={`${vidas} vidas`}>
        {Array.from({ length: VIDAS_INICIALES }, (_, i) => (
            <Ionicons
                key={i}
                name={i < vidas ? "heart" : "heart-outline"}
                size={22}
                color={i < vidas ? Colors.purpuraClaro : "#666"}
            />
        ))}
    </View>
);

const styles = StyleSheet.create({
    row: {
        flexDirection: "row",
        gap: 4,
    },
});
