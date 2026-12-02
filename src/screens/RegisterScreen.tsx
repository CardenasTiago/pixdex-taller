import React, { useState } from "react";
import { ActivityIndicator, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { TextPressStart2P } from "@/src/components/Font";
import { ActionButton } from "@/src/components/ActionButton";
import { FormField, FormMessage } from "@/src/components/FormField";
import { Colors } from "@/src/constants/constants";
import { ROUTES } from "@/src/navigation/routes";
import { isUsernameTaken, signUp } from "@/src/services/auth";
import { authStyles as styles } from "@/src/styles/authStyles";

const USERNAME_VALIDO = /^[A-Za-z0-9_.-]{3,20}$/;

function validar(username: string, email: string, password: string): string | null {
    if (!username.trim() || !email.trim() || !password) return "Completá todos los campos";
    if (!USERNAME_VALIDO.test(username.trim())) {
        return "El usuario debe tener entre 3 y 20 letras, números, punto, guion o guion bajo";
    }
    if (password.length < 6) return "La contraseña debe tener al menos 6 caracteres";
    return null;
}

export function RegisterScreen() {
    const router = useRouter();
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [info, setInfo] = useState<string | null>(null);

    const handleRegister = async () => {
        const errorValidacion = validar(username, email, password);
        if (errorValidacion) {
            setError(errorValidacion);
            return;
        }

        setLoading(true);
        setError(null);
        try {
            if (await isUsernameTaken(username)) {
                setError("Ese nombre de usuario ya está en uso");
                return;
            }
            const result = await signUp(email, password, username);
            if (result.error) {
                setError(result.error);
            } else if (result.needsConfirmation) {
                setInfo("¡Cuenta creada! Revisá tu email para confirmarla y después iniciá sesión.");
            } else {
                // Registro con sesión iniciada: volver al inicio.
                router.dismissTo(ROUTES.HOME);
            }
        } catch (e) {
            setError(e instanceof Error ? e.message : "No se pudo completar el registro");
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <ActionButton icon="arrow-back" text="VOLVER" onPress={() => router.back()} />
            </View>
            <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
                <TextPressStart2P style={styles.title}>CREAR CUENTA</TextPressStart2P>

                <View style={styles.form}>
                    <FormField
                        label="USUARIO"
                        placeholder="pixel_master"
                        value={username}
                        onChangeText={setUsername}
                        maxLength={20}
                        textContentType="username"
                        editable={!loading}
                    />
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
                        placeholder="mínimo 6 caracteres"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                        textContentType="newPassword"
                        editable={!loading}
                        onSubmitEditing={handleRegister}
                    />

                    <FormMessage text={error} />
                    <FormMessage text={info} type="info" />

                    <View style={styles.buttonWrapper}>
                        {loading ? (
                            <ActivityIndicator size="large" color={Colors.purpura} />
                        ) : (
                            <ActionButton icon="person-add" text="REGISTRARSE" onPress={handleRegister} style={styles.centered} />
                        )}
                    </View>

                    <View style={styles.footer}>
                        <TextPressStart2P style={styles.footerText}>¿Ya tenés cuenta?</TextPressStart2P>
                        <ActionButton
                            icon="log-in-outline"
                            text="IR AL LOGIN"
                            onPress={() => router.back()}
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
