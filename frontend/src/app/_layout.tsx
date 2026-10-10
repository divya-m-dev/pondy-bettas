

// import { Stack, router } from "expo-router";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { useEffect, useState } from "react";
// import {
//   ActivityIndicator,
//   StyleSheet,
//   View,
// } from "react-native";

// export default function RootLayout() {
//   const [isCheckingSession, setIsCheckingSession] = useState(true);

//   useEffect(() => {
//     let isMounted = true;

//     const restoreSession = async () => {
//       try {
//         const values = await AsyncStorage.multiGet(["token", "role"]);

//         const token = values[0][1];
//         const role = values[1][1];

//         if (token) {
//           if (role === "seller") {
//             router.replace("/seller");
//           } else {
//             router.replace("/home");
//           }
//         } else {
//           router.replace("/auth/login");
//         }
//       } catch (error) {
//         console.error("Session restoration failed:", error);
//         router.replace("/auth/login");
//       } finally {
//         if (isMounted) {
//           setIsCheckingSession(false);
//         }
//       }
//     };

//     restoreSession();

//     return () => {
//       isMounted = false;
//     };
//   }, []);

//   return (
//     <View style={styles.container}>
//       <Stack
//         screenOptions={{
//           headerShown: false,
//         }}
//       >
//         <Stack.Screen
//           name="index"
//           options={{
//             headerShown: false,
//           }}
//         />

//         <Stack.Screen
//           name="auth/login"
//           options={{
//             headerShown: false,
//           }}
//         />

//         <Stack.Screen
//           name="auth/register"
//           options={{
//             headerShown: false,
//           }}
//         />

//         <Stack.Screen
//           name="home"
//           options={{
//             headerShown: false,
//           }}
//         />

//         <Stack.Screen
//           name="seller"
//           options={{
//             headerShown: false,
//           }}
//         />
//       </Stack>

//       {isCheckingSession && (
//         <View style={styles.loadingOverlay}>
//           <ActivityIndicator size="large" color="#1D4ED8" />
//         </View>
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   loadingOverlay: {
//     ...StyleSheet.absoluteFillObject,
//     backgroundColor: "#FFFFFF",
//     alignItems: "center",
//     justifyContent: "center",
//     zIndex: 999,
//   },
// });

// import { Stack } from "expo-router";

// export default function RootLayout() {
//   return (
//     <Stack
//       screenOptions={{
//         headerShown: false,
//       }}
//     >
//       <Stack.Screen name="index" />
//       <Stack.Screen name="auth/login" />
//       <Stack.Screen name="auth/register" />
//       <Stack.Screen name="home" />
//       <Stack.Screen name="seller" />
//     </Stack>
//   );
// }
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    />
  );
}