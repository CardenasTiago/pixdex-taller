import React, { useMemo, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Navbar } from "@/src/components/Navbar";
import { GameCard } from "@/src/components/Games";
import { CardScroll } from "@/src/components/CardsScroll";
import { FilterModal } from "@/src/components/Filter";
import { StatusMessage } from "@/src/components/StatusMessage";
import { Colors } from "@/src/constants/constants";
import { useContent } from "@/src/context/contentContext";
import { ROUTES } from "@/src/navigation/routes";
import { aplicarFiltros, cantidadFiltros, Filtros, FILTROS_VACIOS } from "@/src/utils/filtros";

export function HomeScreen() {
  const router = useRouter();
  const { contenidos, tipos, loading, error, refreshAll } = useContent();
  const [filterVisible, setFilterVisible] = useState(false);
  const [filtros, setFiltros] = useState<Filtros>(FILTROS_VACIOS);

  const secciones = useMemo(() => {
    const filtrados = aplicarFiltros(contenidos, filtros);
    return tipos
      .map((tipo) => ({ tipo, items: filtrados.filter((c) => c.tipoId === tipo.id) }))
      .filter((seccion) => seccion.items.length > 0);
  }, [contenidos, tipos, filtros]);

  const renderContenidos = () => {
    if (loading) return <StatusMessage loading />;
    if (error) return <StatusMessage message={error} actionText="REINTENTAR" onAction={refreshAll} />;
    if (secciones.length === 0) {
      return (
        <StatusMessage
          message="No hay contenidos que coincidan con los filtros elegidos"
          actionText="QUITAR FILTROS"
          onAction={() => setFiltros(FILTROS_VACIOS)}
        />
      );
    }
    return secciones.map(({ tipo, items }) => (
      <CardScroll key={tipo.id} titulo={tipo.plural} contenidos={items} />
    ));
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Navbar onFilterPress={() => setFilterVisible(true)} filtrosActivos={cantidadFiltros(filtros)} />

        <View style={styles.gamesRow}>
          <GameCard
            title="Desafío del Ahorcado"
            description="Adivina los títulos letra por letra. ¿Cuántos puedes identificar?"
            color="purple"
            onPress={() => router.push(ROUTES.HANGMAN)}
          />
          <GameCard
            title="Pixel Reveal"
            description="Identifica títulos desde imágenes pixeladas. ¡Pon a prueba tu memoria visual!"
            color="green"
          />
        </View>

        {renderContenidos()}
      </ScrollView>

      <FilterModal
        visible={filterVisible}
        filtrosAplicados={filtros}
        onApply={setFiltros}
        onClose={() => setFilterVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.fondo,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 12,
    paddingBottom: 20,
  },
  gamesRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
});
