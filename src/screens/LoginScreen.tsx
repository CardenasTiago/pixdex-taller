import React, { useState } from "react";
import { ActivityIndicator, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { TextPressStart2P } from "@/src/components/Font";
import { ActionButton } from "@/src/components/ActionButton";
import { FormField, FormMessage } from "@/src/components/FormField";
import { Colors } from "@/src/constants/constants";
import { ROUTES } from "@/src/navigation/routes";
import { signIn } from "@/src/services/auth";
import { authStyles as styles } from "@/src/styles/authStyles";

export function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const volver = () => (router.canGoBack() ? router.back() : router.replace(ROUTES.HOME));

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      setError("Completá email y contraseña");
      return;
    }
    setLoading(true);
    setError(null);
    const result = await signIn(email, password);
    setLoading(false);

    if (result.error) {
      setError(result.error);
      return;
    }
    // La sesión queda guardada; se vuelve a la pantalla desde donde se pidió iniciar sesión.
    volver();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <ActionButton icon="arrow-back" text="VOLVER" onPress={volver} />
      </View>
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <TextPressStart2P style={styles.title}>INICIAR SESIÓN</TextPressStart2P>

        <View style={styles.form}>
          <FormField
            label="EMAIL"
            placeholder="tu@email.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            textContentType="emailAddress"
            editable={!loading}
          />
          <FormField
            label="CONTRASEÑA"
            placeholder="********"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            textContentType="password"
            editable={!loading}
            onSubmitEditing={handleLogin}
          />

          <FormMessage text={error} />

          <View style={styles.buttonWrapper}>
            {loading ? (
              <ActivityIndicator size="large" color={Colors.purpura} />
            ) : (
              <ActionButton icon="log-in" text="INGRESAR" onPress={handleLogin} style={styles.centered} />
            )}
          </View>

          <View style={styles.footer}>
            <TextPressStart2P style={styles.footerText}>¿No tenés cuenta?</TextPressStart2P>
            <ActionButton
              icon="person-add-outline"
              text="REGISTRARSE"
              onPress={() => router.push(ROUTES.REGISTER)}
              backgroundColor={Colors.grisOscuro}
              borderTopLeftColor="#666"
              borderBottomRightColor="#222"
              style={styles.centered}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
