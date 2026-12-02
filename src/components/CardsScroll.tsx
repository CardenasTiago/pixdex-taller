import React from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { Card } from "@/src/components/Cards";
import { TextPressStart2P } from "@/src/components/Font";
import { Colors } from "@/src/constants/constants";
import { IContenidoAudiovisual } from "@/src/data/contenidoAudiovisual";

type CardScrollProps = {
    titulo: string;
    contenidos: IContenidoAudiovisual[];
};

/** Lista horizontal de contenidos de un tipo (series, películas o animes). */
export const CardScroll = ({ titulo, contenidos }: CardScrollProps) => (
    <View style={styles.container}>
        <View style={styles.labelContainer}>
            <View style={styles.label}>
                <TextPressStart2P style={styles.labelText}>{titulo.toUpperCase()}</TextPressStart2P>
            </View>
        </View>
        <View style={styles.border}>
            <FlatList
                horizontal
                data={contenidos}
                renderItem={({ item }) => <Card contenido={item} />}
                keyExtractor={(item) => String(item.id)}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.listContent}
            />
        </View>
    </View>
);

const styles = StyleSheet.create({
    container: {
        width: '100%',
        marginBottom: 20,
    },
    labelContainer: {
        paddingHorizontal: 20,
        marginBottom: -15,
        zIndex: 1,
    },
    label: {
        backgroundColor: Colors.purpura,
        borderWidth: 2,
        borderColor: Colors.purpuraClaro,
        height: 32,
        justifyContent: "center",
        alignSelf: 'flex-start',
        padding: 5,
    },
    labelText: {
        color: "white",
        fontSize: 11,
        textAlign: "center",
    },
    border: {
        borderColor: Colors.grisOscuro,
        borderWidth: 4,
        height: 400,
        paddingTop: 20,
    },
    listContent: {
        paddingHorizontal: 10,
        paddingBottom: 15,
    },
});
