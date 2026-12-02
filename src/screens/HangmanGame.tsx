import React, { useCallback, useEffect, useRef, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Image } from "expo-image";
import { ActionButton } from "@/src/components/ActionButton";
import { TextPressStart2P } from "@/src/components/Font";
import { StatusMessage } from "@/src/components/StatusMessage";
import { Hearts } from "@/src/components/hangman/Hearts";
import { TitleDisplay } from "@/src/components/hangman/TitleDisplay";
import { GuessTitleModal } from "@/src/components/hangman/GuessTitleModal";
import { LetterPickerModal } from "@/src/components/hangman/LetterPickerModal";
import { EstadoGuardado, GameOverModal } from "@/src/components/hangman/GameOverModal";
import { Colors } from "@/src/constants/constants";
import { useAuth } from "@/src/context/authContext";
import { useContent } from "@/src/context/contentContext";
import { useHangmanGame } from "@/src/hooks/useHangmanGame";
import { ROUTES } from "@/src/navigation/routes";
import { guardarPuntaje } from "@/src/services/puntajes";

export function HangmanGame() {
  const router = useRouter();
  const { session, username, loading: authLoading } = useAuth();
  const { contenidos, loading, error, refreshAll } = useContent();

  if (authLoading || loading || error || !session || contenidos.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusMessage
          loading={authLoading || loading}
          message={error ?? (!session ? "Iniciá sesión para jugar y guardar tu puntaje" : "No hay contenidos para jugar")}
          actionText={error ? "REINTENTAR" : !session ? "INICIAR SESIÓN" : "VOLVER"}
          onAction={error ? refreshAll : () => router.replace(!session ? ROUTES.LOGIN : ROUTES.HANGMAN)}
        />
      </SafeAreaView>
    );
  }

  return <Partida jugador={username ?? "Jugador"} />;
}

/** Una partida: se monta cuando ya hay sesión y contenidos cargados. */
function Partida({ jugador }: { jugador: string }) {
  const router = useRouter();
  const { contenidos } = useContent();
  const juego = useHangmanGame(contenidos);
  const [modal, setModal] = useState<"titulo" | "letra" | null>(null);
  const [guardado, setGuardado] = useState<EstadoGuardado>("guardando");

  // El puntaje se guarda una sola vez: al perder todas las vidas o al salir de la partida.
  const yaGuardado = useRef(false);
  const ultimo = useRef({ puntaje: juego.puntaje, jugo: juego.jugo });
  ultimo.current = { puntaje: juego.puntaje, jugo: juego.jugo };

  const guardar = useCallback(async () => {
    if (yaGuardado.current || !ultimo.current.jugo) return;
    yaGuardado.current = true;
    try {
      await guardarPuntaje(ultimo.current.puntaje);
      setGuardado("guardado");
    } catch {
      setGuardado("error");
    }
  }, []);

  useEffect(() => {
    if (juego.estado === "fin") guardar();
  }, [juego.estado, guardar]);

  // Salir por el gesto o botón "atrás" del sistema también termina la partida y cuenta el puntaje.
  useEffect(() => () => {
    guardar();
  }, [guardar]);

  const irAPuntajes = () => router.dismissTo(ROUTES.HANGMAN);

  const salir = async () => {
    await guardar();
    irAPuntajes();
  };

  const { actual } = juego;
  if (!actual) return null;
  const jugando = juego.estado === "jugando";

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <ActionButton icon="exit-outline" text="SALIR" onPress={salir} textSize={10} />
        <Hearts vidas={juego.vidas} />
        <View style={styles.playerInfo}>
          <TextPressStart2P style={styles.playerName} numberOfLines={1}>{jugador}</TextPressStart2P>
          <TextPressStart2P style={styles.score}>PUNTOS: {juego.puntaje}</TextPressStart2P>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.board}>
        <View style={styles.actions}>
          <ActionButton text="ADIVINAR" icon="create-outline" textSize={10} onPress={() => setModal("titulo")} disabled={!jugando} />
          <ActionButton text="ADIVINAR LETRA" icon="text" textSize={10} onPress={() => setModal("letra")} disabled={!jugando} />
        </View>

        <View style={styles.messageArea}>
          {juego.mensaje && (
            <TextPressStart2P style={[styles.message, juego.mensaje.tipo === "error" ? styles.messageError : styles.messageOk]}>
              {juego.mensaje.texto}
            </TextPressStart2P>
          )}
        </View>

        <View style={styles.imageContainer}>
          <Image source={actual.imageUrl} style={styles.image} contentFit="cover" transition={200} />
        </View>

        <View style={styles.titleArea}>
          <TitleDisplay titulo={actual.nombre} letras={juego.letras} revelado={juego.estado === "acierto"} />
        </View>
      </ScrollView>

      <GuessTitleModal visible={modal === "titulo"} onGuess={juego.adivinarTitulo} onClose={() => setModal(null)} />
      <LetterPickerModal
        visible={modal === "letra"}
        letras={juego.letras}
        onPick={juego.adivinarLetra}
        onClose={() => setModal(null)}
      />
      <GameOverModal
        visible={juego.estado === "fin"}
        jugador={jugador}
        puntaje={juego.puntaje}
        guardado={guardado}
        onContinue={irAPuntajes}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.fondo,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 10,
  },
  playerInfo: {
    alignItems: "flex-end",
    flexShrink: 1,
    gap: 6,
  },
  playerName: {
    color: Colors.purpuraClaro,
    fontSize: 10,
  },
  score: {
    color: Colors.verde,
    fontSize: 10,
  },
  board: {
    flexGrow: 1,
    borderWidth: 4,
    borderColor: Colors.grisOscuro,
    borderRadius: 10,
    margin: 10,
    padding: 12,
    gap: 12,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-around",
    flexWrap: "wrap",
    gap: 10,
  },
  messageArea: {
    minHeight: 32,
    justifyContent: "center",
  },
  message: {
    fontSize: 10,
    lineHeight: 16,
    textAlign: "center",
  },
  messageOk: {
    color: Colors.verde,
  },
  messageError: {
    color: "#FF6B6B",
  },
  imageContainer: {
    alignSelf: "center",
    width: "70%",
    maxWidth: 280,
    aspectRatio: 2 / 3,
    backgroundColor: Colors.grisOscuro,
    borderRadius: 8,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  titleArea: {
    backgroundColor: Colors.grisOscuro,
    padding: 16,
    borderRadius: 8,
  },
});
