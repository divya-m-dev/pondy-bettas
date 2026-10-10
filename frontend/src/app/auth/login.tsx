

// import { Link, router } from "expo-router";
// import { useState } from "react";
// import {
//     Alert,
//     StyleSheet,
//     Text,
//     TextInput,
//     TouchableOpacity,
//     View,
// } from "react-native";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import API_URL from "../../constants/api";

// export default function Login() {
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const [loading, setLoading] = useState(false);

//     const handleLogin = async () => {
//         if (!email || !password) {
//             Alert.alert("Error", "Please enter email and password");
//             return;
//         }

//         try {
//             setLoading(true);

//             const response = await fetch(`${API_URL}/api/auth/login`, {
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify({
//                     email,
//                     password,
//                 }),
//             });

//             const data = await response.json();

//             if (!response.ok) {
//                 Alert.alert(
//                     "Login Failed",
//                     data.message || "Unable to log in."
//                 );
//                 return;
//             }

//             if (!data.token) {
//                 Alert.alert(
//                     "Login Failed",
//                     "Token was not received from the server."
//                 );
//                 return;
//             }

//             // Save the authentication token for future API requests.
//             // await AsyncStorage.setItem("token", data.token);

//             // Alert.alert("Login Successful", "Welcome back!");

//             // router.replace("/home");
//             // Save the authentication token.
//             await AsyncStorage.setItem("token", data.token);

//             // Save the user's role.
//             const role = data.user?.role || "buyer";
//             await AsyncStorage.setItem("role", role);

//             Alert.alert("Login Successful", "Welcome back!");

//             if (role === "seller") {
//                 router.replace("/seller");
//             } else {
//                 router.replace("/home");
//             }
//         } catch (error) {
//             console.error("Login error:", error);

//             Alert.alert(
//                 "Connection Error",
//                 "Unable to connect to the backend server."
//             );
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <View style={styles.container}>
//             <View style={styles.form}>
//                 <Text style={styles.title}>Welcome Back</Text>

//                 <Text style={styles.subtitle}>
//                     Login to continue shopping
//                 </Text>

//                 <TextInput
//                     style={styles.input}
//                     placeholder="Email"
//                     keyboardType="email-address"
//                     autoCapitalize="none"
//                     value={email}
//                     onChangeText={setEmail}
//                 />

//                 <TextInput
//                     style={styles.input}
//                     placeholder="Password"
//                     secureTextEntry
//                     value={password}
//                     onChangeText={setPassword}
//                 />

//                 <TouchableOpacity
//                     style={styles.button}
//                     onPress={handleLogin}
//                     disabled={loading}
//                 >
//                     <Text style={styles.buttonText}>
//                         {loading ? "Logging in..." : "Login"}
//                     </Text>
//                 </TouchableOpacity>

//                 <View style={styles.registerRow}>
//                     <Text style={styles.accountText}>
//                         Don't have an account?
//                     </Text>

//                     <Link href="/auth/register" style={styles.registerLink}>
//                         Register
//                     </Link>
//                 </View>
//             </View>
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         justifyContent: "center",
//         alignItems: "center",
//         padding: 24,
//     },

//     form: {
//         width: "100%",
//         maxWidth: 420,
//         alignItems: "center",
//     },

//     title: {
//         fontSize: 32,
//         fontWeight: "700",
//         textAlign: "center",
//         marginBottom: 8,
//     },

//     subtitle: {
//         fontSize: 16,
//         color: "#666",
//         textAlign: "center",
//         marginBottom: 30,
//     },

//     input: {
//         width: "100%",
//         height: 52,
//         borderWidth: 1,
//         borderColor: "#ddd",
//         borderRadius: 10,
//         paddingHorizontal: 16,
//         marginBottom: 16,
//     },

//     button: {
//         width: "100%",
//         height: 52,
//         borderRadius: 10,
//         backgroundColor: "#111",
//         justifyContent: "center",
//         alignItems: "center",
//         marginTop: 8,
//     },

//     buttonText: {
//         color: "#fff",
//         fontSize: 16,
//         fontWeight: "600",
//     },

//     registerRow: {
//         flexDirection: "row",
//         justifyContent: "center",
//         alignItems: "center",
//         marginTop: 24,
//     },

//     accountText: {
//         fontSize: 14,
//     },

//     registerLink: {
//         fontSize: 14,
//         fontWeight: "600",
//         marginLeft: 5,
//     },
// });


import { Link, router } from "expo-router";
import { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SafeAreaView } from "react-native-safe-area-context";
import API_URL from "../../constants/api";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        const normalizedEmail = email.trim();

        if (!normalizedEmail || !password) {
            Alert.alert("Error", "Please enter email and password.");
            return;
        }

        if (loading) return;

        try {
            setLoading(true);

            const response = await fetch(
                `${API_URL.trim()}/api/auth/login`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        email: normalizedEmail,
                        password,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                Alert.alert(
                    "Login Failed",
                    data.message || "Unable to log in. Please try again."
                );
                return;
            }

            if (!data.token) {
                Alert.alert(
                    "Login Failed",
                    "The server did not return an authentication token."
                );
                return;
            }

            const role = data.user?.role || "buyer";

            // Save the session so it can be restored when the app reopens.
            await AsyncStorage.multiSet([
                ["token", data.token],
                ["role", role],
            ]);

            // Navigate to the correct screen for the logged-in user.
            if (role === "seller") {
                router.replace("/seller");
            } else {
                router.replace("/home");
            }
        } catch (error) {
            console.error("Login error:", error);

            Alert.alert(
                "Connection Error",
                "Unable to connect to the backend server. Please check your connection and try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
            <KeyboardAvoidingView
                style={styles.keyboardView}
                behavior={Platform.OS === "ios" ? "padding" : undefined}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.form}>
                        <Text style={styles.title}>Welcome Back</Text>

                        <Text style={styles.subtitle}>
                            Login to continue shopping
                        </Text>

                        <TextInput
                            style={styles.input}
                            placeholder="Email"
                            placeholderTextColor="#888888"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoCorrect={false}
                            autoComplete="email"
                            textContentType="emailAddress"
                            editable={!loading}
                            value={email}
                            onChangeText={setEmail}
                            returnKeyType="next"
                        />

                        <TextInput
                            style={styles.input}
                            placeholder="Password"
                            placeholderTextColor="#888888"
                            secureTextEntry
                            autoCapitalize="none"
                            autoComplete="current-password"
                            textContentType="password"
                            editable={!loading}
                            value={password}
                            onChangeText={setPassword}
                            returnKeyType="done"
                            onSubmitEditing={handleLogin}
                        />

                        <TouchableOpacity
                            style={[
                                styles.button,
                                loading && styles.disabledButton,
                            ]}
                            onPress={handleLogin}
                            disabled={loading}
                            activeOpacity={0.8}
                        >
                            {loading ? (
                                <View style={styles.loadingRow}>
                                    <ActivityIndicator
                                        size="small"
                                        color="#FFFFFF"
                                    />
                                    <Text style={styles.buttonText}>
                                        Logging in...
                                    </Text>
                                </View>
                            ) : (
                                <Text style={styles.buttonText}>Login</Text>
                            )}
                        </TouchableOpacity>

                        <View style={styles.registerRow}>
                            <Text style={styles.accountText}>
                                Don't have an account?
                            </Text>

                            <Link
                                href="/auth/register"
                                style={styles.registerLink}
                            >
                                Register
                            </Link>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#FFFFFF",
    },
    keyboardView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 24,
        paddingVertical: 32,
    },
    form: {
        width: "100%",
        maxWidth: 420,
        alignItems: "center",
    },
    title: {
        fontSize: 32,
        fontWeight: "700",
        textAlign: "center",
        marginBottom: 8,
        color: "#111111",
    },
    subtitle: {
        fontSize: 16,
        color: "#666666",
        textAlign: "center",
        marginBottom: 30,
    },
    input: {
        width: "100%",
        minHeight: 52,
        borderWidth: 1,
        borderColor: "#DDDDDD",
        borderRadius: 10,
        paddingHorizontal: 16,
        marginBottom: 16,
        color: "#111111",
        backgroundColor: "#FFFFFF",
        fontSize: 15,
    },
    button: {
        width: "100%",
        minHeight: 52,
        borderRadius: 10,
        backgroundColor: "#111111",
        justifyContent: "center",
        alignItems: "center",
        marginTop: 8,
        paddingHorizontal: 16,
    },
    disabledButton: {
        opacity: 0.7,
    },
    loadingRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
    },
    buttonText: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "600",
    },
    registerRow: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        flexWrap: "wrap",
        marginTop: 24,
    },
    accountText: {
        fontSize: 14,
        color: "#333333",
    },
    registerLink: {
        fontSize: 14,
        fontWeight: "600",
        marginLeft: 5,
        color: "#111111",
    },
});
