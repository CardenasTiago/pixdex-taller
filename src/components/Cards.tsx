import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Href, useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { TextPressStart2P } from "@/src/components/Font";
import { GenreTags } from "@/src/components/GenreTags";
import { Colors } from "@/src/constants/constants";
import { ROUTES } from '@/src/navigation/routes';
import { useContent } from '@/src/context/contentContext';
import { IContenidoAudiovisual } from '@/src/data/contenidoAudiovisual';

type CardProps = {
    contenido: IContenidoAudiovisual;
};

export const Card = ({ contenido }: CardProps) => {
    const router = useRouter();
    const { getNombresGeneros } = useContent();

    return (
        <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`${ROUTES.DETAIL}${contenido.id}` as Href)}
            accessibilityRole="button"
            accessibilityLabel={contenido.nombre}
        >
            <View style={styles.imageContainer}>
                <Image source={contenido.imageUrl} style={styles.image} contentFit="cover" />
            </View>
            <View style={styles.content}>
                <TextPressStart2P style={styles.title} numberOfLines={2}>{contenido.nombre}</TextPressStart2P>
                <GenreTags genres={getNombresGeneros(contenido.generos)} compact />
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        width: 170,
        height: '100%',
        marginRight: 15,
        backgroundColor: Colors.fondo,
        borderWidth: 2,
        borderLeftColor: Colors.purpuraOscuro,
        borderRightColor: Colors.purpuraClaro,
        borderTopColor: Colors.purpuraOscuro,
        borderBottomColor: Colors.purpuraClaro,
        overflow: 'hidden',
    },
    imageContainer: {
        width: '100%',
        height: '70%',
        backgroundColor: Colors.grisOscuro,
    },
    content: {
        height: '30%',
        padding: 8,
        justifyContent: 'space-between',
    },
    title: {
        color: 'white',
        fontSize: 11,
        lineHeight: 16,
        marginBottom: 6,
    },
    image: {
        width: '100%',
        height: '100%',
    },
});

export default Card;
