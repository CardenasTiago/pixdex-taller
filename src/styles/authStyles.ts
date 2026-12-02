import { StyleSheet } from "react-native";
import { Colors } from "@/src/constants/constants";

/** Estilos compartidos por las pantallas de login y registro. */
export const authStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.fondo,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 22,
    color: Colors.purpura,
    marginBottom: 40,
    textAlign: "center",
  },
  form: {
    width: "100%",
    maxWidth: 400,
  },
  buttonWrapper: {
    marginTop: 10,
    alignItems: "center",
  },
  footer: {
    marginTop: 40,
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: Colors.grisOscuro,
    paddingTop: 20,
  },
  footerText: {
    fontSize: 10,
    color: Colors.purpuraClaro,
    marginBottom: 15,
    textAlign: "center",
  },
  centered: {
    alignSelf: "center",
  },
});
