import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "@/src/constants/constants";
import { useContent } from "@/src/context/contentContext";
import { alternar, Filtros, FILTROS_VACIOS } from "@/src/utils/filtros";
import { TextPressStart2P } from "./Font";
import { ActionButton } from "./ActionButton";
import { ModalFrame } from "./ModalFrame";

type FilterModalProps = {
    visible: boolean;
    /** Filtros aplicados actualmente: el modal arranca mostrando este estado. */
    filtrosAplicados: Filtros;
    onApply: (filtros: Filtros) => void;
    /** Cerrar con la cruz o tocando afuera descarta los cambios. */
    onClose: () => void;
};

type CheckboxProps = { label: string; checked: boolean; onPress: () => void; compact?: boolean };

const Checkbox = ({ label, checked, onPress, compact }: CheckboxProps) => (
    <TouchableOpacity
        style={[styles.checkboxRow, compact && styles.checkboxRowCompact]}
        onPress={onPress}
        accessibilityRole="checkbox"
        accessibilityState={{ checked }}
    >
        <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
            {checked && <Ionicons name="checkmark" size={14} color="white" />}
        </View>
        <Text style={styles.checkboxLabel}>{label}</Text>
    </TouchableOpacity>
);

export const FilterModal = ({ visible, filtrosAplicados, onApply, onClose }: FilterModalProps) => {
    const { tipos, generos } = useContent();
    const [borrador, setBorrador] = useState<Filtros>(filtrosAplicados);

    // Cada vez que se abre, partir de los filtros aplicados (los cambios sin aplicar se descartan).
    useEffect(() => {
        if (visible) setBorrador(filtrosAplicados);
    }, [visible, filtrosAplicados]);

    const handleApply = () => {
        onApply(borrador);
        onClose();
    };

    return (
        <ModalFrame visible={visible} title="FILTRAR CONTENIDO" onClose={onClose}>
            <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
                <TextPressStart2P style={styles.sectionTitle}>TIPOS DE CONTENIDO</TextPressStart2P>
                {tipos.map((tipo) => (
                    <Checkbox
                        key={tipo.id}
                        label={tipo.plural}
                        checked={borrador.tipos.includes(tipo.id)}
                        onPress={() => setBorrador((prev) => ({ ...prev, tipos: alternar(prev.tipos, tipo.id) }))}
                    />
                ))}

                <TextPressStart2P style={[styles.sectionTitle, styles.sectionSpacing]}>GÉNEROS</TextPressStart2P>
                <View style={styles.genresContainer}>
                    {generos.map((genero) => (
                        <Checkbox
                            key={genero.id}
                            compact
                            label={genero.nombre}
                            checked={borrador.generos.includes(genero.id)}
                            onPress={() =>
                                setBorrador((prev) => ({ ...prev, generos: alternar(prev.generos, genero.id) }))
                            }
                        />
                    ))}
                </View>
            </ScrollView>

            <View style={styles.footer}>
                <ActionButton
                    text="RESETEAR"
                    icon="refresh"
                    size={14}
                    textSize={10}
                    backgroundColor={Colors.grisOscuro}
                    borderTopLeftColor="#666"
                    borderBottomRightColor="#222"
                    onPress={() => setBorrador(FILTROS_VACIOS)}
                />
                <ActionButton text="APLICAR FILTROS" icon="filter" size={14} textSize={10} onPress={handleApply} />
            </View>
        </ModalFrame>
    );
};

const styles = StyleSheet.create({
    scroll: {
        flexGrow: 0,
    },
    scrollContent: {
        paddingBottom: 16,
    },
    sectionTitle: {
        color: Colors.verde,
        fontSize: 11,
        marginBottom: 12,
    },
    sectionSpacing: {
        marginTop: 16,
    },
    checkboxRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 10,
    },
    checkboxRowCompact: {
        width: "50%",
        paddingRight: 4,
    },
    checkbox: {
        width: 20,
        height: 20,
        borderRadius: 3,
        borderWidth: 2,
        borderColor: Colors.purpura,
        marginRight: 8,
        justifyContent: "center",
        alignItems: "center",
    },
    checkboxChecked: {
        backgroundColor: Colors.purpura,
    },
    checkboxLabel: {
        color: "white",
        fontSize: 13,
        flexShrink: 1,
        textTransform: "capitalize",
    },
    genresContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
    },
    footer: {
        flexDirection: "row",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 10,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: Colors.grisOscuro,
    },
});
