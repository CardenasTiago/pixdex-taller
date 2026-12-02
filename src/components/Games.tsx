import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { TextPressStart2P } from "@/src/components/Font";
import { Colors } from "@/src/constants/constants";

interface Props {
    title: string;
    description: string;
    color: 'purple' | 'green';
    onPress?: () => void;
}

const padding = Platform.OS === 'ios' ? 14 : 12;

/** Banner de un juego en el home. */
export const GameCard = ({ title, description, color, onPress }: Props) => (
    <TouchableOpacity
        style={styles.gameBox}
        onPress={onPress}
        disabled={!onPress}
        accessibilityRole="button"
        accessibilityLabel={title}
    >
        <View style={[styles.box, color === 'purple' ? styles.purpleBox : styles.greenBox]}>
            <View style={styles.contentContainer}>
                <TextPressStart2P style={styles.gameTitle}>{title}</TextPressStart2P>
                <Text style={styles.gameDescription}>{description}</Text>
            </View>
            <View style={styles.buttonContainer}>
                <TextPressStart2P style={styles.playText}>{onPress ? 'Jugar' : 'Próximamente'}</TextPressStart2P>
            </View>
        </View>
    </TouchableOpacity>
);

const styles = StyleSheet.create({
    gameBox: {
        width: "48.5%",
        marginBottom: 10,
    },
    box: {
        borderWidth: 3,
        padding,
        minHeight: 160,
    },
    purpleBox: {
        backgroundColor: Colors.purpura,
        borderColor: Colors.purpuraOscuro,
    },
    greenBox: {
        backgroundColor: Colors.verde,
        borderColor: Colors.purpura,
    },
    contentContainer: {
        flex: 1,
        marginBottom: 24,
    },
    buttonContainer: {
        position: "absolute",
        bottom: 10,
        right: 12,
    },
    gameTitle: {
        color: "white",
        fontSize: 14,
        lineHeight: 20,
        marginBottom: 8,
    },
    gameDescription: {
        color: "white",
        fontSize: 12,
    },
    playText: {
        color: "white",
        fontSize: 10,
    },
});
