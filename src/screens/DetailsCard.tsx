import React from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { TextPressStart2P } from "@/src/components/Font";
import { StatusMessage } from "@/src/components/StatusMessage";
import { useContent } from "@/src/context/contentContext";
import { ROUTES } from "@/src/navigation/routes";
import { ActionButton } from "@/src/components/ActionButton";
import { Label } from "@/src/components/Label";
import { Image } from "expo-image";
import { Colors } from "@/src/constants/constants";

type Props = { cardId: number };

export const DetailsCard = ({ cardId }: Props) => {
  const router = useRouter();
  const { loading, error, refreshAll, getContenido, getTipo, getNombresGeneros } = useContent();

  const volver = () => (router.canGoBack() ? router.back() : router.replace(ROUTES.HOME));

  const contenido = getContenido(cardId);
  if (loading || error || !contenido) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusMessage
          loading={loading}
          message={error ?? "Contenido no encontrado"}
          actionText={error ? "REINTENTAR" : "VOLVER"}
          onAction={error ? refreshAll : volver}
        />
      </SafeAreaView>
    );
  }

  const tipo = getTipo(contenido.tipoId);
  const generos = getNombresGeneros(contenido.generos);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <ActionButton
          icon="arrow-back"
          text="VOLVER"
          onPress={volver}
        />
        <View style={styles.border}>
          <View style={styles.card}>
            <Image source={contenido.imageUrl} style={styles.image} contentFit="cover" />

            <View style={styles.info}>
              <TextPressStart2P style={styles.title}>{contenido.nombre}</TextPressStart2P>

              {tipo && <Label>{tipo.singular}</Label>}

              <TextPressStart2P style={styles.section}>DESCRIPCIÓN</TextPressStart2P>
              <TextPressStart2P style={styles.description}>{contenido.descripcion}</TextPressStart2P>

              {!!generos.length && (
                <>
                  <TextPressStart2P style={styles.section}>GÉNEROS</TextPressStart2P>
                  <View style={styles.tagsRow}>
                    {generos.map((g) => (
                      <Label key={g}>{g}</Label>
                    ))}
                  </View>
                </>
              )}
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.fondo },
  border: {
    flex: 1,
    borderWidth: 4,
    borderColor: Colors.grisOscuro,
    padding: 15,
    margin: 10,
    borderRadius: 10,
  },
  scroll: { flexGrow: 1, padding: 16, paddingBottom: 24 },
  card: {
    overflow: "hidden",
    backgroundColor: Colors.grisOscuro + "30",
  },
  image: {
    width: "100%",
    aspectRatio: 2 / 3,
    backgroundColor: Colors.grisOscuro,
  },
  info: { padding: 16, gap: 12 },
  title: { color: Colors.purpuraClaro, fontSize: 18 },
  section: { color: Colors.verde, fontSize: 14 },
  description: { color: "#E2E8F0", fontSize: 14, lineHeight: 20 },
  tagsRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
});

export default DetailsCard;
