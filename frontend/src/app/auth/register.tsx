


// import { Link, router } from "expo-router";
// import { useState } from "react";
// import {
//     ActivityIndicator,
//     Alert,
//     KeyboardAvoidingView,
//     Platform,
//     ScrollView,
//     StyleSheet,
//     Text,
//     TextInput,
//     TouchableOpacity,
//     View,
// } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import API_URL from "../../constants/api";

// export default function Register() {
//     const [name, setName] = useState("");
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const [confirmPassword, setConfirmPassword] = useState("");
//     const [loading, setLoading] = useState(false);

//     // const handleRegister = async () => {
//     //     const normalizedName = name.trim();
//     //     const normalizedEmail = email.trim();

//     //     if (
//     //         !normalizedName ||
//     //         !normalizedEmail ||
//     //         !password ||
//     //         !confirmPassword
//     //     ) {
//     //         Alert.alert("Error", "Please fill in all fields.");
//     //         return;
//     //     }

//     //     if (password !== confirmPassword) {
//     //         Alert.alert("Error", "Passwords do not match.");
//     //         return;
//     //     }

//     //     if (loading) return;

//     //     try {
//     //         setLoading(true);

//     //         const response = await fetch(
//     //             `${API_URL.trim()}/api/auth/register`,
//     //             {
//     //                 method: "POST",
//     //                 headers: {
//     //                     "Content-Type": "application/json",
//     //                 },
//     //                 body: JSON.stringify({
//     //                     name: normalizedName,
//     //                     email: normalizedEmail,
//     //                     password,
//     //                 }),
//     //             }
//     //         );

//     //         const data = await response.json();

//     //         if (!response.ok) {
//     //             Alert.alert(
//     //                 "Registration Failed",
//     //                 data.message || "Unable to create your account."
//     //             );
//     //             return;
//     //         }

//     //         Alert.alert(
//     //             "Registration Successful",
//     //             "Your account has been created.",
//     //             [
//     //                 {
//     //                     text: "Continue to Login",
//     //                     onPress: () => router.replace("/auth/login"),
//     //                 },
//     //             ]
//     //         );
//     //     } catch (error) {
//     //         console.error("Register error:", error);

//     //         Alert.alert(
//     //             "Connection Error",
//     //             "Unable to connect to the backend server. Please check your connection and try again."
//     //         );
//     //     } finally {
//     //         setLoading(false);
//     //     }
//     // };

//     const handleRegister = async () => {
//         const normalizedName = name.trim();
//         const normalizedEmail = email.trim().toLowerCase();

//         if (
//             !normalizedName ||
//             !normalizedEmail ||
//             !password ||
//             !confirmPassword
//         ) {
//             Alert.alert("Error", "Please fill in all fields.");
//             return;
//         }

//         if (password !== confirmPassword) {
//             Alert.alert("Error", "Passwords do not match.");
//             return;
//         }

//         if (loading) return;

//         try {
//             setLoading(true);

//             const response = await fetch(
//                 `${API_URL.trim().replace(/\/+$/, "")}/api/auth/register`,
//                 {
//                     method: "POST",
//                     headers: {
//                         "Content-Type": "application/json",
//                     },
//                     body: JSON.stringify({
//                         name: normalizedName,
//                         email: normalizedEmail,
//                         password,
//                     }),
//                 }
//             );

//             const responseText = await response.text();

//             let data: any = {};

//             try {
//                 data = responseText ? JSON.parse(responseText) : {};
//             } catch {
//                 data = { message: responseText };
//             }

//             if (!response.ok) {
//                 Alert.alert(
//                     "Registration Failed",
//                     data.message || `Registration failed (${response.status}).`
//                 );
//                 return;
//             }

//             Alert.alert(
//                 "Registration Successful",
//                 data.message || "Your account has been created successfully.",
//                 [
//                     {
//                         text: "Continue to Login",
//                         onPress: () => router.replace("/auth/login"),
//                     },
//                 ],
//                 { cancelable: false }
//             );
//         } catch (error) {
//             console.error("Register error:", error);

//             Alert.alert(
//                 "Connection Error",
//                 "Unable to connect to the server. Please try again."
//             );
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <SafeAreaView
//             style={styles.safeArea}
//             edges={["top", "bottom"]}
//         >
//             <KeyboardAvoidingView
//                 style={styles.keyboardView}
//                 behavior={Platform.OS === "ios" ? "padding" : undefined}
//             >
//                 <ScrollView
//                     contentContainerStyle={styles.scrollContent}
//                     keyboardShouldPersistTaps="handled"
//                     showsVerticalScrollIndicator={false}
//                 >
//                     <View style={styles.form}>
//                         <Text style={styles.title}>Create Account</Text>

//                         <Text style={styles.subtitle}>
//                             Register to start shopping
//                         </Text>

//                         <TextInput
//                             style={styles.input}
//                             placeholder="Name"
//                             placeholderTextColor="#888888"
//                             autoCapitalize="words"
//                             autoCorrect={false}
//                             autoComplete="name"
//                             editable={!loading}
//                             value={name}
//                             onChangeText={setName}
//                             returnKeyType="next"
//                         />

//                         <TextInput
//                             style={styles.input}
//                             placeholder="Email"
//                             placeholderTextColor="#888888"
//                             keyboardType="email-address"
//                             autoCapitalize="none"
//                             autoCorrect={false}
//                             autoComplete="email"
//                             editable={!loading}
//                             value={email}
//                             onChangeText={setEmail}
//                             returnKeyType="next"
//                         />

//                         <TextInput
//                             style={styles.input}
//                             placeholder="Password"
//                             placeholderTextColor="#888888"
//                             secureTextEntry
//                             autoCapitalize="none"
//                             autoComplete="new-password"
//                             editable={!loading}
//                             value={password}
//                             onChangeText={setPassword}
//                             returnKeyType="next"
//                         />

//                         <TextInput
//                             style={styles.input}
//                             placeholder="Confirm Password"
//                             placeholderTextColor="#888888"
//                             secureTextEntry
//                             autoCapitalize="none"
//                             autoComplete="new-password"
//                             editable={!loading}
//                             value={confirmPassword}
//                             onChangeText={setConfirmPassword}
//                             returnKeyType="done"
//                             onSubmitEditing={handleRegister}
//                         />

//                         <TouchableOpacity
//                             style={[
//                                 styles.button,
//                                 loading && styles.disabledButton,
//                             ]}
//                             onPress={handleRegister}
//                             disabled={loading}
//                             activeOpacity={0.8}
//                         >
//                             {loading ? (
//                                 <View style={styles.loadingRow}>
//                                     <ActivityIndicator
//                                         size="small"
//                                         color="#FFFFFF"
//                                     />
//                                     <Text style={styles.buttonText}>
//                                         Registering...
//                                     </Text>
//                                 </View>
//                             ) : (
//                                 <Text style={styles.buttonText}>
//                                     Register
//                                 </Text>
//                             )}
//                         </TouchableOpacity>

//                         <View style={styles.loginRow}>
//                             <Text style={styles.accountText}>
//                                 Already have an account?
//                             </Text>

//                             <Link
//                                 href="/auth/login"
//                                 style={styles.loginLink}
//                             >
//                                 Login
//                             </Link>
//                         </View>
//                     </View>
//                 </ScrollView>
//             </KeyboardAvoidingView>
//         </SafeAreaView>
//     );
// }

// const styles = StyleSheet.create({
//     safeArea: {
//         flex: 1,
//         backgroundColor: "#FFFFFF",
//     },
//     keyboardView: {
//         flex: 1,
//     },
//     scrollContent: {
//         flexGrow: 1,
//         justifyContent: "center",
//         alignItems: "center",
//         paddingHorizontal: 24,
//         paddingVertical: 32,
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
//         color: "#111111",
//     },
//     subtitle: {
//         fontSize: 16,
//         color: "#666666",
//         textAlign: "center",
//         marginBottom: 30,
//     },
//     input: {
//         width: "100%",
//         minHeight: 52,
//         borderWidth: 1,
//         borderColor: "#DDDDDD",
//         borderRadius: 10,
//         paddingHorizontal: 16,
//         marginBottom: 16,
//         color: "#111111",
//         backgroundColor: "#FFFFFF",
//         fontSize: 15,
//     },
//     button: {
//         width: "100%",
//         minHeight: 52,
//         borderRadius: 10,
//         backgroundColor: "#111111",
//         justifyContent: "center",
//         alignItems: "center",
//         marginTop: 8,
//         paddingHorizontal: 16,
//     },
//     disabledButton: {
//         opacity: 0.7,
//     },
//     loadingRow: {
//         flexDirection: "row",
//         alignItems: "center",
//         justifyContent: "center",
//         gap: 10,
//     },
//     buttonText: {
//         color: "#FFFFFF",
//         fontSize: 16,
//         fontWeight: "600",
//     },
//     loginRow: {
//         flexDirection: "row",
//         justifyContent: "center",
//         alignItems: "center",
//         flexWrap: "wrap",
//         marginTop: 24,
//     },
//     accountText: {
//         fontSize: 14,
//         color: "#333333",
//     },
//     loginLink: {
//         fontSize: 14,
//         fontWeight: "600",
//         marginLeft: 5,
//         color: "#111111",
//     },
// });



import { Link, router } from "expo-router";
import { useState } from "react";
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import API_URL from "../../constants/api";

type Feedback = {
    type: "success" | "error";
    message: string;
};

export default function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [feedback, setFeedback] = useState<Feedback | null>(null);

    const handleRegister = async () => {
        const normalizedName = name.trim();
        const normalizedEmail = email.trim().toLowerCase();

        setFeedback(null);

        if (
            !normalizedName ||
            !normalizedEmail ||
            !password ||
            !confirmPassword
        ) {
            setFeedback({
                type: "error",
                message: "Please fill in all fields.",
            });
            return;
        }

        if (password !== confirmPassword) {
            setFeedback({
                type: "error",
                message: "Passwords do not match.",
            });
            return;
        }

        if (loading) return;

        try {
            setLoading(true);

            const baseUrl = API_URL.trim().replace(/\/+$/, "");

            const response = await fetch(
                `${baseUrl}/api/auth/register`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        name: normalizedName,
                        email: normalizedEmail,
                        password,
                    }),
                }
            );

            const responseText = await response.text();

            let data: { message?: string } = {};

            try {
                data = responseText
                    ? JSON.parse(responseText)
                    : {};
            } catch {
                data = {
                    message: responseText,
                };
            }

            if (!response.ok) {
                setFeedback({
                    type: "error",
                    message:
                        data.message ||
                        `Registration failed (${response.status}).`,
                });
                return;
            }

            setFeedback({
                type: "success",
                message:
                    data.message ||
                    "Registration successful! Redirecting to login...",
            });

            // Give the user time to see the success message.
            setTimeout(() => {
                router.replace("/auth/login");
            }, 1500);
        } catch (error) {
            console.error("Register error:", error);

            setFeedback({
                type: "error",
                message:
                    "Unable to connect to the server. Please check your connection and try again.",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView
            style={styles.safeArea}
            edges={["top", "bottom"]}
        >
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
                        <Text style={styles.title}>
                            Create Account
                        </Text>

                        <Text style={styles.subtitle}>
                            Register to start shopping
                        </Text>

                        {feedback && (
                            <View
                                style={[
                                    styles.feedbackBox,
                                    feedback.type === "success"
                                        ? styles.successBox
                                        : styles.errorBox,
                                ]}
                            >
                                <Text
                                    style={[
                                        styles.feedbackText,
                                        feedback.type === "success"
                                            ? styles.successText
                                            : styles.errorText,
                                    ]}
                                >
                                    {feedback.message}
                                </Text>
                            </View>
                        )}

                        <TextInput
                            style={styles.input}
                            placeholder="Name"
                            placeholderTextColor="#888888"
                            autoCapitalize="words"
                            autoCorrect={false}
                            autoComplete="name"
                            editable={!loading}
                            value={name}
                            onChangeText={setName}
                            returnKeyType="next"
                        />

                        <TextInput
                            style={styles.input}
                            placeholder="Email"
                            placeholderTextColor="#888888"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoCorrect={false}
                            autoComplete="email"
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
                            autoComplete="new-password"
                            editable={!loading}
                            value={password}
                            onChangeText={setPassword}
                            returnKeyType="next"
                        />

                        <TextInput
                            style={styles.input}
                            placeholder="Confirm Password"
                            placeholderTextColor="#888888"
                            secureTextEntry
                            autoCapitalize="none"
                            autoComplete="new-password"
                            editable={!loading}
                            value={confirmPassword}
                            onChangeText={setConfirmPassword}
                            returnKeyType="done"
                            onSubmitEditing={handleRegister}
                        />

                        <TouchableOpacity
                            style={[
                                styles.button,
                                loading && styles.disabledButton,
                            ]}
                            onPress={handleRegister}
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
                                        Registering...
                                    </Text>
                                </View>
                            ) : (
                                <Text style={styles.buttonText}>
                                    Register
                                </Text>
                            )}
                        </TouchableOpacity>

                        <View style={styles.loginRow}>
                            <Text style={styles.accountText}>
                                Already have an account?
                            </Text>

                            <Link
                                href="/auth/login"
                                style={styles.loginLink}
                            >
                                Login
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
    feedbackBox: {
        width: "100%",
        padding: 12,
        borderRadius: 8,
        marginBottom: 16,
    },
    successBox: {
        backgroundColor: "#E8F7EE",
        borderWidth: 1,
        borderColor: "#A7DFBA",
    },
    errorBox: {
        backgroundColor: "#FFF0F0",
        borderWidth: 1,
        borderColor: "#F0B5B5",
    },
    feedbackText: {
        fontSize: 14,
        lineHeight: 20,
        textAlign: "center",
    },
    successText: {
        color: "#176B39",
    },
    errorText: {
        color: "#B42318",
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
    loginRow: {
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
    loginLink: {
        fontSize: 14,
        fontWeight: "600",
        marginLeft: 5,
        color: "#111111",
    },
});

