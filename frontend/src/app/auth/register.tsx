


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



// import { Link, router } from "expo-router";
// import { useState } from "react";
// import {
//     ActivityIndicator,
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

// type Feedback = {
//     type: "success" | "error";
//     message: string;
// };

// export default function Register() {
//     const [name, setName] = useState("");
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const [confirmPassword, setConfirmPassword] = useState("");
//     const [loading, setLoading] = useState(false);
//     const [feedback, setFeedback] = useState<Feedback | null>(null);
//     const validatePassword = (password: string) => {
//         const minLength = password.length >= 8;
//         const hasUppercase = /[A-Z]/.test(password);
//         const hasNumber = /[0-9]/.test(password);
//         const hasSpecialCharacter = /[^A-Za-z0-9]/.test(password);

//         if (!minLength) {
//             return "Password must contain at least 8 characters.";
//         }

//         if (!hasUppercase) {
//             return "Password must contain at least one uppercase letter.";
//         }

//         if (!hasNumber) {
//             return "Password must contain at least one number.";
//         }

//         if (!hasSpecialCharacter) {
//             return "Password must contain at least one special character.";
//         }

//         return null;
//     };
//     const handleRegister = async () => {
//         const normalizedName = name.trim();
//         const normalizedEmail = email.trim().toLowerCase();

//         setFeedback(null);

//         if (
//             !normalizedName ||
//             !normalizedEmail ||
//             !password ||
//             !confirmPassword
//         ) {
//             setFeedback({
//                 type: "error",
//                 message: "Please fill in all fields.",
//             });
//             return;
//         }

//         const passwordError = validatePassword(password);

//         if (passwordError) {
//             setFeedback({ type: "error", message: passwordError });
//             return;
//         }

//         if (password !== confirmPassword) {
//             setFeedback({ type: "error", message: "Passwords do not match." });
//             return;
//         }

//         if (loading) return;

//         try {
//             setLoading(true);

//             const baseUrl = API_URL.trim().replace(/\/+$/, "");

//             const response = await fetch(
//                 `${baseUrl}/api/auth/register`,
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

//             let data: { message?: string } = {};

//             try {
//                 data = responseText
//                     ? JSON.parse(responseText)
//                     : {};
//             } catch {
//                 data = {
//                     message: responseText,
//                 };
//             }

//             if (!response.ok) {
//                 setFeedback({
//                     type: "error",
//                     message:
//                         data.message ||
//                         `Registration failed (${response.status}).`,
//                 });
//                 return;
//             }

//             setFeedback({
//                 type: "success",
//                 message:
//                     data.message ||
//                     "Registration successful! Redirecting to login...",
//             });

//             // Give the user time to see the success message.
//             setTimeout(() => {
//                 router.replace("/auth/login");
//             }, 1500);
//         } catch (error) {
//             console.error("Register error:", error);

//             setFeedback({
//                 type: "error",
//                 message:
//                     "Unable to connect to the server. Please check your connection and try again.",
//             });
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
//                         <Text style={styles.title}>
//                             Create Account
//                         </Text>

//                         <Text style={styles.subtitle}>
//                             Register to start shopping
//                         </Text>

//                         {feedback && (
//                             <View
//                                 style={[
//                                     styles.feedbackBox,
//                                     feedback.type === "success"
//                                         ? styles.successBox
//                                         : styles.errorBox,
//                                 ]}
//                             >
//                                 <Text
//                                     style={[
//                                         styles.feedbackText,
//                                         feedback.type === "success"
//                                             ? styles.successText
//                                             : styles.errorText,
//                                     ]}
//                                 >
//                                     {feedback.message}
//                                 </Text>
//                             </View>
//                         )}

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
//     feedbackBox: {
//         width: "100%",
//         padding: 12,
//         borderRadius: 8,
//         marginBottom: 16,
//     },
//     successBox: {
//         backgroundColor: "#E8F7EE",
//         borderWidth: 1,
//         borderColor: "#A7DFBA",
//     },
//     errorBox: {
//         backgroundColor: "#FFF0F0",
//         borderWidth: 1,
//         borderColor: "#F0B5B5",
//     },
//     feedbackText: {
//         fontSize: 14,
//         lineHeight: 20,
//         textAlign: "center",
//     },
//     successText: {
//         color: "#176B39",
//     },
//     errorText: {
//         color: "#B42318",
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


// import { Link, router } from "expo-router";
// import { Eye, EyeOff } from "lucide-react-native";
// import { useState } from "react";
// import {
//     ActivityIndicator,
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

// type Feedback = {
//     type: "success" | "error";
//     message: string;
// };

// export default function Register() {
//     const [name, setName] = useState("");
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const [confirmPassword, setConfirmPassword] = useState("");

//     const [showPassword, setShowPassword] = useState(false);
//     const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//     const [showPasswordRules, setShowPasswordRules] = useState(false);

//     const [loading, setLoading] = useState(false);
//     const [feedback, setFeedback] = useState<Feedback | null>(null);

//     const passwordRules = [
//         {
//             label: "8+ characters",
//             valid: password.length >= 8,
//         },
//         {
//             label: "Uppercase letter",
//             valid: /[A-Z]/.test(password),
//         },
//         {
//             label: "Number",
//             valid: /[0-9]/.test(password),
//         },
//         {
//             label: "Special character",
//             valid: /[^A-Za-z0-9]/.test(password),
//         },
//     ];

//     const isPasswordValid = passwordRules.every((rule) => rule.valid);

//     const handleRegister = async () => {
//         if (loading) return;

//         setFeedback(null);

//         const normalizedName = name.trim();
//         const normalizedEmail = email.trim().toLowerCase();

//         if (!normalizedName || !normalizedEmail || !password || !confirmPassword) {
//             setFeedback({
//                 type: "error",
//                 message: "Please fill in all fields.",
//             });
//             return;
//         }

//         if (!isPasswordValid) {
//             setShowPasswordRules(true);
//             setFeedback({
//                 type: "error",
//                 message: "Please meet all password requirements.",
//             });
//             return;
//         }

//         if (password !== confirmPassword) {
//             setFeedback({
//                 type: "error",
//                 message: "Passwords do not match.",
//             });
//             return;
//         }

//         try {
//             setLoading(true);

//             const baseUrl = API_URL.trim().replace(/\/+$/, "");
//             const response = await fetch(`${baseUrl}/api/auth/register`, {
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify({
//                     name: normalizedName,
//                     email: normalizedEmail,
//                     password,
//                 }),
//             });

//             const responseText = await response.text();

//             let data: { message?: string } = {};

//             try {
//                 data = responseText ? JSON.parse(responseText) : {};
//             } catch {
//                 data = { message: responseText };
//             }

//             if (!response.ok) {
//                 setFeedback({
//                     type: "error",
//                     message:
//                         data.message ||
//                         `Registration failed (${response.status}).`,
//                 });
//                 return;
//             }

//             setFeedback({
//                 type: "success",
//                 message: "Registration successful! Redirecting to login...",
//             });

//             setTimeout(() => {
//                 router.replace("/auth/login");
//             }, 1800);
//         } catch (error) {
//             console.error("Register error:", error);

//             setFeedback({
//                 type: "error",
//                 message:
//                     "Unable to connect to the server. Please try again.",
//             });
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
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

//                         {feedback && (
//                             <View
//                                 style={[
//                                     styles.feedbackBox,
//                                     feedback.type === "success"
//                                         ? styles.successBox
//                                         : styles.errorBox,
//                                 ]}
//                             >
//                                 <Text
//                                     style={[
//                                         styles.feedbackText,
//                                         feedback.type === "success"
//                                             ? styles.successText
//                                             : styles.errorText,
//                                     ]}
//                                 >
//                                     {feedback.message}
//                                 </Text>
//                             </View>
//                         )}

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

//                         {/* Password field */}
//                         <View style={styles.passwordContainer}>
//                             <TextInput
//                                 style={styles.passwordInput}
//                                 placeholder="Password"
//                                 placeholderTextColor="#888888"
//                                 secureTextEntry={!showPassword}
//                                 autoCapitalize="none"
//                                 autoCorrect={false}
//                                 autoComplete="new-password"
//                                 editable={!loading}
//                                 value={password}
//                                 onFocus={() => setShowPasswordRules(true)}
//                                 onChangeText={(value) => {
//                                     setPassword(value);
//                                     setFeedback(null);
//                                 }}
//                                 returnKeyType="next"
//                             />

//                             <TouchableOpacity
//                                 style={styles.eyeButton}
//                                 onPress={() =>
//                                     setShowPassword((previous) => !previous)
//                                 }
//                                 disabled={loading}
//                                 accessibilityRole="button"
//                                 accessibilityLabel={
//                                     showPassword ? "Hide password" : "Show password"
//                                 }
//                             >
//                                 {showPassword ? (
//                                     <EyeOff size={20} color="#666666" />
//                                 ) : (
//                                     <Eye size={20} color="#666666" />
//                                 )}
//                             </TouchableOpacity>
//                         </View>

//                         {/* Two-line password validation */}
//                         {showPasswordRules && (
//                             <View style={styles.rulesContainer}>
//                                 <Text style={styles.rulesTitle}>
//                                     Password requirements:
//                                 </Text>

//                                 <View style={styles.rulesRow}>
//                                     {passwordRules.slice(0, 2).map((rule) => (
//                                         <Text
//                                             key={rule.label}
//                                             style={[
//                                                 styles.ruleText,
//                                                 rule.valid
//                                                     ? styles.validRule
//                                                     : styles.invalidRule,
//                                             ]}
//                                         >
//                                             {rule.valid ? "✓" : "○"} {rule.label}
//                                         </Text>
//                                     ))}
//                                 </View>

//                                 <View style={styles.rulesRow}>
//                                     {passwordRules.slice(2, 4).map((rule) => (
//                                         <Text
//                                             key={rule.label}
//                                             style={[
//                                                 styles.ruleText,
//                                                 rule.valid
//                                                     ? styles.validRule
//                                                     : styles.invalidRule,
//                                             ]}
//                                         >
//                                             {rule.valid ? "✓" : "○"} {rule.label}
//                                         </Text>
//                                     ))}
//                                 </View>
//                             </View>
//                         )}

//                         {/* Confirm password field */}
//                         <View style={styles.passwordContainer}>
//                             <TextInput
//                                 style={styles.passwordInput}
//                                 placeholder="Confirm Password"
//                                 placeholderTextColor="#888888"
//                                 secureTextEntry={!showConfirmPassword}
//                                 autoCapitalize="none"
//                                 autoCorrect={false}
//                                 autoComplete="new-password"
//                                 editable={!loading}
//                                 value={confirmPassword}
//                                 onChangeText={(value) => {
//                                     setConfirmPassword(value);
//                                     setFeedback(null);
//                                 }}
//                                 returnKeyType="done"
//                                 onSubmitEditing={handleRegister}
//                             />

//                             <TouchableOpacity
//                                 style={styles.eyeButton}
//                                 onPress={() =>
//                                     setShowConfirmPassword((previous) => !previous)
//                                 }
//                                 disabled={loading}
//                                 accessibilityRole="button"
//                                 accessibilityLabel={
//                                     showConfirmPassword
//                                         ? "Hide confirm password"
//                                         : "Show confirm password"
//                                 }
//                             >
//                                 {showConfirmPassword ? (
//                                     <EyeOff size={20} color="#666666" />
//                                 ) : (
//                                     <Eye size={20} color="#666666" />
//                                 )}
//                             </TouchableOpacity>
//                         </View>

//                         {confirmPassword.length > 0 && (
//                             <Text
//                                 style={[
//                                     styles.matchText,
//                                     password === confirmPassword
//                                         ? styles.validRule
//                                         : styles.invalidRule,
//                                 ]}
//                             >
//                                 {password === confirmPassword
//                                     ? "Passwords match."
//                                     : "Passwords do not match."}
//                             </Text>
//                         )}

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
//                                 <Text style={styles.buttonText}>Register</Text>
//                             )}
//                         </TouchableOpacity>

//                         <View style={styles.loginRow}>
//                             <Text style={styles.accountText}>
//                                 Already have an account?
//                             </Text>
//                             <Link href="/auth/login" style={styles.loginLink}>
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
//     feedbackBox: {
//         width: "100%",
//         padding: 12,
//         borderRadius: 8,
//         marginBottom: 16,
//     },
//     successBox: {
//         backgroundColor: "#E8F7EE",
//         borderWidth: 1,
//         borderColor: "#A7DFBA",
//     },
//     errorBox: {
//         backgroundColor: "#FFF0F0",
//         borderWidth: 1,
//         borderColor: "#F0B5B5",
//     },
//     feedbackText: {
//         fontSize: 14,
//         lineHeight: 20,
//         textAlign: "center",
//     },
//     successText: {
//         color: "#176B39",
//     },
//     errorText: {
//         color: "#B42318",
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
//     passwordContainer: {
//         width: "100%",
//         minHeight: 52,
//         flexDirection: "row",
//         alignItems: "center",
//         borderWidth: 1,
//         borderColor: "#DDDDDD",
//         borderRadius: 10,
//         marginBottom: 10,
//         backgroundColor: "#FFFFFF",
//     },
//     passwordInput: {
//         flex: 1,
//         minWidth: 0,
//         minHeight: 50,
//         paddingHorizontal: 16,
//         color: "#111111",
//         fontSize: 15,
//     },
//     eyeButton: {
//         paddingHorizontal: 14,
//         paddingVertical: 12,
//         justifyContent: "center",
//         alignItems: "center",
//     },
//     rulesContainer: {
//         width: "100%",
//         marginBottom: 16,
//         paddingHorizontal: 4,
//     },
//     rulesTitle: {
//         color: "#333333",
//         fontSize: 13,
//         fontWeight: "600",
//         marginBottom: 8,
//     },
//     rulesRow: {
//         flexDirection: "row",
//         justifyContent: "space-between",
//         marginBottom: 6,
//     },
//     ruleText: {
//         fontSize: 12,
//         flexShrink: 1,
//         marginRight: 8,
//     },
//     validRule: {
//         color: "#188044",
//     },
//     invalidRule: {
//         color: "#B42318",
//     },
//     matchText: {
//         width: "100%",
//         fontSize: 13,
//         marginTop: -2,
//         marginBottom: 12,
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

// import { Link, router } from "expo-router";
// import { Eye, EyeOff } from "lucide-react-native";
// import { useState } from "react";
// import {
//     ActivityIndicator,
//     SafeAreaView,
//     ScrollView,
//     StyleSheet,
//     Text,
//     TextInput,
//     TouchableOpacity,
//     View,
// } from "react-native";
// import { API_URL } from "../../constants/api";

// export default function RegisterScreen() {
//     const [name, setName] = useState("");
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const [confirmPassword, setConfirmPassword] = useState("");

//     const [showPassword, setShowPassword] = useState(false);
//     const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//     const [showPasswordRules, setShowPasswordRules] = useState(false);
//     const [showPasswordMismatch, setShowPasswordMismatch] = useState(false);

//     const [loading, setLoading] = useState(false);
//     const [errorMessage, setErrorMessage] = useState("");
//     const [successMessage, setSuccessMessage] = useState("");

//     const passwordRules = [
//         {
//             label: "At least 8 characters",
//             valid: password.length >= 8,
//         },
//         {
//             label: "One uppercase letter",
//             valid: /[A-Z]/.test(password),
//         },
//         {
//             label: "One number",
//             valid: /[0-9]/.test(password),
//         },
//         {
//             label: "One special character",
//             valid: /[^A-Za-z0-9]/.test(password),
//         },
//     ];

//     const isPasswordValid = passwordRules.every((rule) => rule.valid);

//     const handleRegister = async () => {
//         setErrorMessage("");
//         setSuccessMessage("");
//         setShowPasswordMismatch(false);

//         if (
//             !name.trim() ||
//             !email.trim() ||
//             !password ||
//             !confirmPassword
//         ) {
//             setErrorMessage("Please fill in all fields.");
//             return;
//         }

//         if (!isPasswordValid) {
//             setShowPasswordRules(true);
//             setErrorMessage("Please meet all password requirements.");
//             return;
//         }

//         if (password !== confirmPassword) {
//             setShowPasswordMismatch(true);
//             return;
//         }

//         try {
//             setLoading(true);

//             const baseUrl = API_URL.trim().replace(/\/+$/, "");

//             const response = await fetch(`${baseUrl}/api/auth/register`, {
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify({
//                     name: name.trim(),
//                     email: email.trim(),
//                     password,
//                 }),
//             });

//             const responseText = await response.text();

//             let data: any = {};

//             try {
//                 data = responseText ? JSON.parse(responseText) : {};
//             } catch {
//                 data = {};
//             }

//             if (!response.ok) {
//                 throw new Error(
//                     data.message ||
//                     data.error ||
//                     "Registration failed. Please try again."
//                 );
//             }

//             setSuccessMessage(
//                 "Registration successful! Redirecting to login..."
//             );

//             setTimeout(() => {
//                 router.replace("/auth/login");
//             }, 1800);
//         } catch (error: any) {
//             setErrorMessage(
//                 error.message || "Something went wrong. Please try again."
//             );
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <SafeAreaView style={styles.safeArea}>
//             <ScrollView
//                 contentContainerStyle={styles.scrollContent}
//                 keyboardShouldPersistTaps="handled"
//             >
//                 <View style={styles.container}>
//                     <Text style={styles.title}>Create Account</Text>

//                     <Text style={styles.subtitle}>
//                         Register to start shopping
//                     </Text>

//                     <View style={styles.form}>
//                         <Text style={styles.label}>Full Name</Text>

//                         <TextInput
//                             style={styles.input}
//                             placeholder="Enter your full name"
//                             placeholderTextColor="#9CA3AF"
//                             value={name}
//                             onChangeText={setName}
//                             autoCapitalize="words"
//                             autoComplete="name"
//                         />

//                         <Text style={styles.label}>Email Address</Text>

//                         <TextInput
//                             style={styles.input}
//                             placeholder="Enter your email"
//                             placeholderTextColor="#9CA3AF"
//                             value={email}
//                             onChangeText={setEmail}
//                             keyboardType="email-address"
//                             autoCapitalize="none"
//                             autoComplete="email"
//                         />

//                         <Text style={styles.label}>Password</Text>

//                         <View style={styles.passwordContainer}>
//                             <TextInput
//                                 style={styles.passwordInput}
//                                 placeholder="Enter your password"
//                                 placeholderTextColor="#9CA3AF"
//                                 value={password}
//                                 onChangeText={(value) => {
//                                     setPassword(value);
//                                     setShowPasswordMismatch(false);
//                                     setErrorMessage("");
//                                 }}
//                                 onFocus={() => setShowPasswordRules(true)}
//                                 secureTextEntry={!showPassword}
//                                 autoCapitalize="none"
//                                 autoComplete="new-password"
//                             />

//                             <TouchableOpacity
//                                 style={styles.eyeButton}
//                                 onPress={() => setShowPassword((previous) => !previous)}
//                                 accessibilityLabel={
//                                     showPassword ? "Hide password" : "Show password"
//                                 }
//                             >
//                                 {showPassword ? (
//                                     <EyeOff size={21} color="#6B7280" />
//                                 ) : (
//                                     <Eye size={21} color="#6B7280" />
//                                 )}
//                             </TouchableOpacity>
//                         </View>

//                         {showPasswordRules && (
//                             <View style={styles.rulesContainer}>
//                                 <View style={styles.rulesRow}>
//                                     {passwordRules.slice(0, 2).map((rule) => (
//                                         <Text
//                                             key={rule.label}
//                                             style={[
//                                                 styles.ruleText,
//                                                 rule.valid && styles.validRule,
//                                             ]}
//                                         >
//                                             {rule.valid ? "✓" : "•"} {rule.label}
//                                         </Text>
//                                     ))}
//                                 </View>

//                                 <View style={styles.rulesRow}>
//                                     {passwordRules.slice(2, 4).map((rule) => (
//                                         <Text
//                                             key={rule.label}
//                                             style={[
//                                                 styles.ruleText,
//                                                 rule.valid && styles.validRule,
//                                             ]}
//                                         >
//                                             {rule.valid ? "✓" : "•"} {rule.label}
//                                         </Text>
//                                     ))}
//                                 </View>
//                             </View>
//                         )}

//                         <Text style={styles.label}>Confirm Password</Text>

//                         <View style={styles.passwordContainer}>
//                             <TextInput
//                                 style={styles.passwordInput}
//                                 placeholder="Re-enter your password"
//                                 placeholderTextColor="#9CA3AF"
//                                 value={confirmPassword}
//                                 onChangeText={(value) => {
//                                     setConfirmPassword(value);
//                                     setShowPasswordMismatch(false);
//                                     setErrorMessage("");
//                                 }}
//                                 secureTextEntry={!showConfirmPassword}
//                                 autoCapitalize="none"
//                                 autoComplete="new-password"
//                             />

//                             <TouchableOpacity
//                                 style={styles.eyeButton}
//                                 onPress={() =>
//                                     setShowConfirmPassword((previous) => !previous)
//                                 }
//                                 accessibilityLabel={
//                                     showConfirmPassword
//                                         ? "Hide confirm password"
//                                         : "Show confirm password"
//                                 }
//                             >
//                                 {showConfirmPassword ? (
//                                     <EyeOff size={21} color="#6B7280" />
//                                 ) : (
//                                     <Eye size={21} color="#6B7280" />
//                                 )}
//                             </TouchableOpacity>
//                         </View>

//                         {/* Password mismatch appears only after Register is clicked. */}
//                         {showPasswordMismatch && (
//                             <Text style={styles.errorText}>
//                                 Passwords do not match
//                             </Text>
//                         )}

//                         {/* Other errors are displayed separately. */}
//                         {errorMessage !== "" && (
//                             <Text style={styles.errorText}>{errorMessage}</Text>
//                         )}

//                         {successMessage !== "" && (
//                             <Text style={styles.successText}>
//                                 {successMessage}
//                             </Text>
//                         )}

//                         <TouchableOpacity
//                             style={[
//                                 styles.registerButton,
//                                 loading && styles.disabledButton,
//                             ]}
//                             onPress={handleRegister}
//                             disabled={loading}
//                         >
//                             {loading ? (
//                                 <ActivityIndicator color="#FFFFFF" />
//                             ) : (
//                                 <Text style={styles.registerButtonText}>
//                                     Register
//                                 </Text>
//                             )}
//                         </TouchableOpacity>

//                         <View style={styles.loginContainer}>
//                             <Text style={styles.loginText}>
//                                 Already have an account?{" "}
//                             </Text>

//                             <Link href="/auth/login" style={styles.loginLink}>
//                                 Login
//                             </Link>
//                         </View>
//                     </View>
//                 </View>
//             </ScrollView>
//         </SafeAreaView>
//     );
// }

// const styles = StyleSheet.create({
//     safeArea: {
//         flex: 1,
//         backgroundColor: "#F9FAFB",
//     },
//     scrollContent: {
//         flexGrow: 1,
//         justifyContent: "center",
//         paddingVertical: 30,
//     },
//     container: {
//         width: "100%",
//         maxWidth: 460,
//         alignSelf: "center",
//         paddingHorizontal: 24,
//     },
//     title: {
//         fontSize: 30,
//         fontWeight: "700",
//         color: "#111827",
//         textAlign: "center",
//         marginBottom: 8,
//     },
//     subtitle: {
//         fontSize: 15,
//         color: "#6B7280",
//         textAlign: "center",
//         marginBottom: 30,
//     },
//     form: {
//         width: "100%",
//     },
//     label: {
//         fontSize: 14,
//         fontWeight: "600",
//         color: "#374151",
//         marginBottom: 8,
//         marginTop: 16,
//     },
//     input: {
//         height: 48,
//         borderWidth: 1,
//         borderColor: "#D1D5DB",
//         borderRadius: 8,
//         paddingHorizontal: 14,
//         fontSize: 15,
//         color: "#111827",
//         backgroundColor: "#FFFFFF",
//     },
//     passwordContainer: {
//         height: 48,
//         flexDirection: "row",
//         alignItems: "center",
//         borderWidth: 1,
//         borderColor: "#D1D5DB",
//         borderRadius: 8,
//         backgroundColor: "#FFFFFF",
//     },
//     passwordInput: {
//         flex: 1,
//         height: "100%",
//         paddingHorizontal: 14,
//         fontSize: 15,
//         color: "#111827",
//     },
//     eyeButton: {
//         height: 46,
//         width: 46,
//         alignItems: "center",
//         justifyContent: "center",
//     },
//     rulesContainer: {
//         marginTop: 8,
//         gap: 6,
//     },
//     rulesRow: {
//         flexDirection: "row",
//         justifyContent: "space-between",
//         gap: 8,
//     },
//     ruleText: {
//         flex: 1,
//         fontSize: 11,
//         color: "#6B7280",
//     },
//     validRule: {
//         color: "#15803D",
//     },
//     errorText: {
//         color: "#DC2626",
//         fontSize: 13,
//         marginTop: 8,
//     },
//     successText: {
//         color: "#15803D",
//         fontSize: 13,
//         marginTop: 8,
//     },
//     registerButton: {
//         height: 48,
//         backgroundColor: "#0F766E",
//         borderRadius: 8,
//         alignItems: "center",
//         justifyContent: "center",
//         marginTop: 24,
//     },
//     disabledButton: {
//         opacity: 0.65,
//     },
//     registerButtonText: {
//         color: "#FFFFFF",
//         fontSize: 16,
//         fontWeight: "600",
//     },
//     loginContainer: {
//         flexDirection: "row",
//         justifyContent: "center",
//         alignItems: "center",
//         marginTop: 22,
//     },
//     loginText: {
//         color: "#6B7280",
//         fontSize: 14,
//     },
//     loginLink: {
//         color: "#0F766E",
//         fontSize: 14,
//         fontWeight: "600",
//     },
// });

import { Link, router } from "expo-router";
import { Eye, EyeOff } from "lucide-react-native";
import { useState } from "react";
import {
    ActivityIndicator,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const API_URL =
    process.env.EXPO_PUBLIC_API_URL ||
    "https://pondy-bettas.onrender.com";

export default function RegisterScreen() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [showPasswordRules, setShowPasswordRules] = useState(false);
    const [showPasswordMismatch, setShowPasswordMismatch] = useState(false);

    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    const passwordRules = [
        {
            label: "At least 8 characters",
            valid: password.length >= 8,
        },
        {
            label: "One uppercase letter",
            valid: /[A-Z]/.test(password),
        },
        {
            label: "One number",
            valid: /[0-9]/.test(password),
        },
        {
            label: "One special character",
            valid: /[^A-Za-z0-9]/.test(password),
        },
    ];

    const isPasswordValid = passwordRules.every((rule) => rule.valid);

    const handleRegister = async () => {
        setErrorMessage("");
        setSuccessMessage("");
        setShowPasswordMismatch(false);

        if (
            !name.trim() ||
            !email.trim() ||
            !password ||
            !confirmPassword
        ) {
            setErrorMessage("Please fill in all fields.");
            return;
        }

        if (!isPasswordValid) {
            setShowPasswordRules(true);
            setErrorMessage("Please meet all password requirements.");
            return;
        }

        if (password !== confirmPassword) {
            setShowPasswordMismatch(true);
            return;
        }

        try {
            setLoading(true);

            const baseUrl = String(API_URL)
                .trim()
                .replace(/\/+$/, "");

            const response = await fetch(`${baseUrl}/api/auth/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: name.trim(),
                    email: email.trim(),
                    password,
                }),
            });

            const responseText = await response.text();

            let data: any = {};

            try {
                data = responseText ? JSON.parse(responseText) : {};
            } catch {
                data = {};
            }

            if (!response.ok) {
                throw new Error(
                    data.message ||
                    data.error ||
                    "Registration failed. Please try again."
                );
            }

            setSuccessMessage(
                "Registration successful! Redirecting to login..."
            );

            setTimeout(() => {
                router.replace("/auth/login");
            }, 1800);
        } catch (error: any) {
            setErrorMessage(
                error.message || "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.container}>
                    <Text style={styles.title}>Create Account</Text>

                    <Text style={styles.subtitle}>
                        Register to start shopping
                    </Text>

                    <View style={styles.form}>
                        <Text style={styles.label}>Full Name</Text>

                        <TextInput
                            style={styles.input}
                            placeholder="Enter your full name"
                            placeholderTextColor="#9CA3AF"
                            value={name}
                            onChangeText={setName}
                            autoCapitalize="words"
                            autoComplete="name"
                        />

                        <Text style={styles.label}>Email Address</Text>

                        <TextInput
                            style={styles.input}
                            placeholder="Enter your email"
                            placeholderTextColor="#9CA3AF"
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoComplete="email"
                        />

                        <Text style={styles.label}>Password</Text>

                        <View style={styles.passwordContainer}>
                            <TextInput
                                style={styles.passwordInput}
                                placeholder="Enter your password"
                                placeholderTextColor="#9CA3AF"
                                value={password}
                                onChangeText={(value) => {
                                    setPassword(value);
                                    setShowPasswordMismatch(false);
                                    setErrorMessage("");
                                }}
                                onFocus={() => setShowPasswordRules(true)}
                                secureTextEntry={!showPassword}
                                autoCapitalize="none"
                                autoComplete="new-password"
                            />

                            <TouchableOpacity
                                style={styles.eyeButton}
                                onPress={() => setShowPassword((previous) => !previous)}
                                accessibilityLabel={
                                    showPassword ? "Hide password" : "Show password"
                                }
                            >
                                {showPassword ? (
                                    <EyeOff size={21} color="#6B7280" />
                                ) : (
                                    <Eye size={21} color="#6B7280" />
                                )}
                            </TouchableOpacity>
                        </View>

                        {showPasswordRules && (
                            <View style={styles.rulesContainer}>
                                <View style={styles.rulesRow}>
                                    {passwordRules.slice(0, 2).map((rule) => (
                                        <Text
                                            key={rule.label}
                                            style={[
                                                styles.ruleText,
                                                rule.valid && styles.validRule,
                                            ]}
                                        >
                                            {rule.valid ? "✓" : "•"} {rule.label}
                                        </Text>
                                    ))}
                                </View>

                                <View style={styles.rulesRow}>
                                    {passwordRules.slice(2, 4).map((rule) => (
                                        <Text
                                            key={rule.label}
                                            style={[
                                                styles.ruleText,
                                                rule.valid && styles.validRule,
                                            ]}
                                        >
                                            {rule.valid ? "✓" : "•"} {rule.label}
                                        </Text>
                                    ))}
                                </View>
                            </View>
                        )}

                        <Text style={styles.label}>Confirm Password</Text>

                        <View style={styles.passwordContainer}>
                            <TextInput
                                style={styles.passwordInput}
                                placeholder="Re-enter your password"
                                placeholderTextColor="#9CA3AF"
                                value={confirmPassword}
                                onChangeText={(value) => {
                                    setConfirmPassword(value);
                                    setShowPasswordMismatch(false);
                                    setErrorMessage("");
                                }}
                                secureTextEntry={!showConfirmPassword}
                                autoCapitalize="none"
                                autoComplete="new-password"
                            />

                            <TouchableOpacity
                                style={styles.eyeButton}
                                onPress={() =>
                                    setShowConfirmPassword((previous) => !previous)
                                }
                                accessibilityLabel={
                                    showConfirmPassword
                                        ? "Hide confirm password"
                                        : "Show confirm password"
                                }
                            >
                                {showConfirmPassword ? (
                                    <EyeOff size={21} color="#6B7280" />
                                ) : (
                                    <Eye size={21} color="#6B7280" />
                                )}
                            </TouchableOpacity>
                        </View>

                        {showPasswordMismatch && (
                            <Text style={styles.errorText}>
                                Passwords do not match
                            </Text>
                        )}

                        {errorMessage !== "" && (
                            <Text style={styles.errorText}>{errorMessage}</Text>
                        )}

                        {successMessage !== "" && (
                            <Text style={styles.successText}>
                                {successMessage}
                            </Text>
                        )}

                        <TouchableOpacity
                            style={[
                                styles.registerButton,
                                loading && styles.disabledButton,
                            ]}
                            onPress={handleRegister}
                            disabled={loading}
                        >
                            {loading ? (
                                <ActivityIndicator color="#FFFFFF" />
                            ) : (
                                <Text style={styles.registerButtonText}>
                                    Register
                                </Text>
                            )}
                        </TouchableOpacity>

                        <View style={styles.loginContainer}>
                            <Text style={styles.loginText}>
                                Already have an account?{" "}
                            </Text>

                            <Link href="/auth/login" style={styles.loginLink}>
                                Login
                            </Link>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#F9FAFB",
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: "center",
        paddingVertical: 30,
    },
    container: {
        width: "100%",
        maxWidth: 460,
        alignSelf: "center",
        paddingHorizontal: 24,
    },
    title: {
        fontSize: 30,
        fontWeight: "700",
        color: "#111827",
        textAlign: "center",
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 15,
        color: "#6B7280",
        textAlign: "center",
        marginBottom: 30,
    },
    form: {
        width: "100%",
    },
    label: {
        fontSize: 14,
        fontWeight: "600",
        color: "#374151",
        marginBottom: 8,
        marginTop: 16,
    },
    input: {
        height: 48,
        borderWidth: 1,
        borderColor: "#D1D5DB",
        borderRadius: 8,
        paddingHorizontal: 14,
        fontSize: 15,
        color: "#111827",
        backgroundColor: "#FFFFFF",
    },
    passwordContainer: {
        height: 48,
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#D1D5DB",
        borderRadius: 8,
        backgroundColor: "#FFFFFF",
    },
    passwordInput: {
        flex: 1,
        height: "100%",
        paddingHorizontal: 14,
        fontSize: 15,
        color: "#111827",
    },
    eyeButton: {
        height: 46,
        width: 46,
        alignItems: "center",
        justifyContent: "center",
    },
    rulesContainer: {
        marginTop: 8,
        gap: 6,
    },
    rulesRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 8,
    },
    ruleText: {
        flex: 1,
        fontSize: 11,
        color: "#6B7280",
    },
    validRule: {
        color: "#15803D",
    },
    errorText: {
        color: "#DC2626",
        fontSize: 13,
        marginTop: 8,
    },
    successText: {
        color: "#15803D",
        fontSize: 13,
        marginTop: 8,
    },
    registerButton: {
        height: 48,
        backgroundColor: "#0F766E",
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 24,
    },
    disabledButton: {
        opacity: 0.65,
    },
    registerButtonText: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "600",
    },
    loginContainer: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        marginTop: 22,
    },
    loginText: {
        color: "#6B7280",
        fontSize: 14,
    },
    loginLink: {
        color: "#0F766E",
        fontSize: 14,
        fontWeight: "600",
    },
});
