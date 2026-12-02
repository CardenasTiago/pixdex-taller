import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthProvider } from "@/src/context/authContext";
import { ContentProvider } from "@/src/context/contentContext";
import { Colors } from "@/src/constants/constants";

export default function RootLayout() {
    return (
        <SafeAreaProvider>
            <AuthProvider>
                <ContentProvider>
                    <StatusBar style="light" />
                    <Stack
                        screenOptions={{
                            headerShown: false,
                            contentStyle: { backgroundColor: Colors.fondo },
                        }}
                    />
                </ContentProvider>
            </AuthProvider>
        </SafeAreaProvider>
    );
}
