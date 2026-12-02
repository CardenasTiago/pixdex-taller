import { TouchableOpacity, View, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TextPressStart2P } from "./Font";
import { Colors } from "@/src/constants/constants";

type Props = {
  text: string;
  onPress: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
  size?: number;
  textSize?: number;
  backgroundColor?: string;
  borderTopLeftColor?: string;
  borderBottomRightColor?: string;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

export const ActionButton = ({
  text,
  onPress,
  icon,
  size = 16,
  textSize = 12,
  backgroundColor = Colors.purpura,
  borderTopLeftColor = Colors.purpuraClaro,
  borderBottomRightColor = Colors.purpuraOscuro,
  disabled = false,
  style,
}: Props) => (
  <TouchableOpacity
    style={[
      styles.button,
      {
        backgroundColor,
        borderTopColor: borderTopLeftColor,
        borderLeftColor: borderTopLeftColor,
        borderRightColor: borderBottomRightColor,
        borderBottomColor: borderBottomRightColor,
      },
      disabled && styles.disabled,
      style,
    ]}
    onPress={onPress}
    disabled={disabled}
    activeOpacity={0.8}
    accessibilityRole="button"
    accessibilityLabel={text}
  >
    <View style={styles.content}>
      {icon && <Ionicons name={icon} size={size} color="white" />}
      <TextPressStart2P style={[styles.text, { fontSize: textSize }]}>{text}</TextPressStart2P>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    borderWidth: 2,
    alignSelf: 'flex-start',
  },
  disabled: {
    opacity: 0.5,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  text: {
    color: '#fff',
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
});
