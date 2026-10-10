// import { Redirect } from "expo-router";

// export default function Index() {
//   return <Redirect href="/auth/login" />;
// }


// import { Redirect } from "expo-router";

// export default function Index() {
//   return <Redirect href="/home" />;
// }


// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { Redirect } from "expo-router";
// import { useEffect, useState } from "react";
// import {
//   ActivityIndicator,
//   StyleSheet,
//   View,
// } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";

// export default function Index() {
//   const [destination, setDestination] = useState<
//     "/auth/login" | "/seller" | "/home" | null
//   >(null);

//   useEffect(() => {
//     let isMounted = true;

//     const restoreSession = async () => {
//       try {
//         const values = await AsyncStorage.multiGet([
//           "token",
//           "role",
//         ]);

//         const token = values[0][1];
//         const role = values[1][1];

//         if (!isMounted) return;

//         if (!token) {
//           setDestination("/auth/login");
//         } else if (role === "seller") {
//           setDestination("/seller");
//         } else if (role === "buyer") {
//           setDestination("/home");
//         } else {
//           // A token without a recognized role should not
//           // send the user to an unintended account screen.
//           await AsyncStorage.multiRemove(["token", "role"]);
//           setDestination("/auth/login");
//         }
//       } catch (error) {
//         console.error("Session restoration failed:", error);

//         if (isMounted) {
//           setDestination("/auth/login");
//         }
//       }
//     };

//     restoreSession();

//     return () => {
//       isMounted = false;
//     };
//   }, []);

//   if (destination === null) {
//     return (
//       <SafeAreaView style={styles.container}>
//         <View style={styles.loadingContainer}>
//           <ActivityIndicator size="large" color="#1D4ED8" />
//         </View>
//       </SafeAreaView>
//     );
//   }

//   return <Redirect href={destination} />;
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#FFFFFF",
//   },
//   loadingContainer: {
//     flex: 1,
//     alignItems: "center",
//     justifyContent: "center",
//   },
// });


import AsyncStorage from "@react-native-async-storage/async-storage";
import { Redirect } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Destination = "/auth/login" | "/seller" | "/home";

export default function Index() {
  const [destination, setDestination] =
    useState<Destination | null>(null);

  useEffect(() => {
    let isMounted = true;

    const restoreSession = async () => {
      try {
        const values = await AsyncStorage.multiGet([
          "token",
          "role",
        ]);

        const token = values[0][1]?.trim();
        const role = values[1][1]?.trim().toLowerCase();

        let nextDestination: Destination;

        if (!token) {
          nextDestination = "/auth/login";
        } else if (role === "seller") {
          nextDestination = "/seller";
        } else if (role === "buyer") {
          nextDestination = "/home";
        } else {
          await AsyncStorage.multiRemove(["token", "role"]);
          nextDestination = "/auth/login";
        }

        if (isMounted) {
          setDestination(nextDestination);
        }
      } catch (error) {
        console.error("Session restoration failed:", error);

        if (isMounted) {
          setDestination("/auth/login");
        }
      }
    };

    void restoreSession();

    return () => {
      isMounted = false;
    };
  }, []);

  if (destination === null) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator
            size="large"
            color="#1D4ED8"
          />
        </View>
      </SafeAreaView>
    );
  }

  return <Redirect href={destination} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
