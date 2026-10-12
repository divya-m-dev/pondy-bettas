

// import { Drawer } from "expo-router/drawer";
// import { useRouter } from "expo-router";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import {
//     View,
//     Text,
//     Pressable,
//     ScrollView,
//     StyleSheet,
//     Alert,
// } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";

// function SellerDrawerContent(props: any) {
//     const router = useRouter();

//     const handleLogout = () => {
//         Alert.alert("Logout", "Are you sure you want to logout?", [
//             {
//                 text: "Cancel",
//                 style: "cancel",
//             },
//             {
//                 text: "Logout",
//                 style: "destructive",
//                 onPress: async () => {
//                     try {
//                         await AsyncStorage.multiRemove(["token", "role"]);
//                         router.replace("/auth/login");
//                     } catch {
//                         Alert.alert(
//                             "Error",
//                             "Unable to logout. Please try again."
//                         );
//                     }
//                 },
//             },
//         ]);
//     };

//     return (
//         <SafeAreaView
//             style={styles.safeArea}
//             edges={["top", "bottom"]}
//         >
//             <View style={styles.drawerContainer}>
//                 <ScrollView
//                     style={styles.menuScroll}
//                     contentContainerStyle={styles.menuContent}
//                     showsVerticalScrollIndicator={false}
//                 >
//                     {props.state.routes.map((route: any) => {
//                         const options =
//                             props.descriptors[route.key]?.options;

//                         if (
//                             options?.drawerItemStyle?.display === "none"
//                         ) {
//                             return null;
//                         }

//                         const label =
//                             typeof options?.drawerLabel === "string"
//                                 ? options.drawerLabel
//                                 : options?.title || route.name;

//                         const focused =
//                             props.state.routes[props.state.index]?.key ===
//                             route.key;

//                         return (
//                             <Pressable
//                                 key={route.key}
//                                 style={[
//                                     styles.drawerItem,
//                                     focused && styles.activeItem,
//                                 ]}
//                                 onPress={() =>
//                                     props.navigation.navigate(route.name)
//                                 }
//                             >
//                                 <Text
//                                     style={[
//                                         styles.drawerText,
//                                         focused && styles.activeText,
//                                     ]}
//                                 >
//                                     {label}
//                                 </Text>
//                             </Pressable>
//                         );
//                     })}
//                 </ScrollView>

//                 <View style={styles.logoutContainer}>
//                     <Pressable
//                         style={styles.logoutButton}
//                         onPress={handleLogout}
//                     >
//                         <Text style={styles.logoutText}>Logout</Text>
//                     </Pressable>
//                 </View>
//             </View>
//         </SafeAreaView>
//     );
// }

// export default function SellerLayout() {
//     return (
//         <Drawer
//             drawerContent={(props) => (
//                 <SellerDrawerContent {...props} />
//             )}
//             screenOptions={{
//                 headerShown: true,
//                 drawerType: "front",
//                 drawerStyle: {
//                     width: 270,
//                 },
//                 headerTitleStyle: {
//                     fontWeight: "700",
//                 },
//             }}
//         >
//             <Drawer.Screen
//                 name="index"
//                 options={{
//                     title: "Home",
//                     drawerLabel: "Home",
//                 }}
//             />

//             <Drawer.Screen
//                 name="add-product"
//                 options={{
//                     title: "Add Product",
//                     drawerLabel: "Add Product",
//                 }}
//             />

//             <Drawer.Screen
//                 name="products"
//                 options={{
//                     title: "My Products",
//                     drawerLabel: "My Products",
//                 }}
//             />

//             <Drawer.Screen
//                 name="categories"
//                 options={{
//                     title: "Categories",
//                     drawerLabel: "Categories",
//                 }}
//             />

//             <Drawer.Screen
//                 name="orders"
//                 options={{
//                     title: "Manage Orders",
//                     drawerLabel: "Manage Orders",
//                 }}
//             />

//             <Drawer.Screen
//                 name="notifications"
//                 options={{
//                     title: "Notifications",
//                     drawerLabel: "Notifications",
//                 }}
//             />

//             <Drawer.Screen
//                 name="edit-product"
//                 options={{
//                     title: "Edit Product",
//                     drawerItemStyle: {
//                         display: "none",
//                     },
//                 }}
//             />
//         </Drawer>
//     );
// }

// const styles = StyleSheet.create({
//     safeArea: {
//         flex: 1,
//         backgroundColor: "#FFFFFF",
//     },
//     drawerContainer: {
//         flex: 1,
//     },
//     menuScroll: {
//         flex: 1,
//     },
//     menuContent: {
//         paddingTop: 12,
//         paddingBottom: 12,
//     },
//     drawerItem: {
//         paddingVertical: 16,
//         paddingHorizontal: 22,
//     },
//     activeItem: {
//         backgroundColor: "#E8F0FE",
//     },
//     drawerText: {
//         fontSize: 16,
//         color: "#333333",
//     },
//     activeText: {
//         color: "#1D4ED8",
//         fontWeight: "700",
//     },
//     logoutContainer: {
//         borderTopWidth: 1,
//         borderTopColor: "#E5E7EB",
//         paddingHorizontal: 16,
//         paddingTop: 10,
//         paddingBottom: 8,
//     },
//     logoutButton: {
//         paddingVertical: 14,
//         paddingHorizontal: 12,
//     },
//     logoutText: {
//         color: "#DC2626",
//         fontSize: 16,
//         fontWeight: "600",
//     },
// });

import { Drawer } from "expo-router/drawer";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
    View,
    Text,
    Pressable,
    ScrollView,
    StyleSheet,
    Modal,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";

function SellerDrawerContent(props: any) {
    const router = useRouter();
    const [logoutModalVisible, setLogoutModalVisible] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);
    const [logoutError, setLogoutError] = useState("");

    const handleLogout = () => {
        setLogoutError("");
        setLogoutModalVisible(true);
    };

    const confirmLogout = async () => {
        if (loggingOut) return;

        setLoggingOut(true);
        setLogoutError("");

        try {
            await AsyncStorage.multiRemove(["token", "role"]);
            setLogoutModalVisible(false);
            router.replace("/auth/login");
        } catch {
            setLogoutError("Unable to logout. Please try again.");
        } finally {
            setLoggingOut(false);
        }
    };

    return (
        <SafeAreaView
            style={styles.safeArea}
            edges={["top", "bottom"]}
        >
            <View style={styles.drawerContainer}>
                <ScrollView
                    style={styles.menuScroll}
                    contentContainerStyle={styles.menuContent}
                    showsVerticalScrollIndicator={false}
                >
                    {props.state.routes.map((route: any) => {
                        const options =
                            props.descriptors[route.key]?.options;

                        if (
                            options?.drawerItemStyle?.display === "none"
                        ) {
                            return null;
                        }

                        const label =
                            typeof options?.drawerLabel === "string"
                                ? options.drawerLabel
                                : options?.title || route.name;

                        const focused =
                            props.state.routes[props.state.index]?.key ===
                            route.key;

                        return (
                            <Pressable
                                key={route.key}
                                style={[
                                    styles.drawerItem,
                                    focused && styles.activeItem,
                                ]}
                                onPress={() =>
                                    props.navigation.navigate(route.name)
                                }
                            >
                                <Text
                                    style={[
                                        styles.drawerText,
                                        focused && styles.activeText,
                                    ]}
                                >
                                    {label}
                                </Text>
                            </Pressable>
                        );
                    })}
                </ScrollView>

                <View style={styles.logoutContainer}>
                    <Pressable
                        style={styles.logoutButton}
                        onPress={handleLogout}
                    >
                        <Text style={styles.logoutText}>Logout</Text>
                    </Pressable>
                </View>
            </View>

            <Modal
                visible={logoutModalVisible}
                transparent
                animationType="fade"
                statusBarTranslucent
                onRequestClose={() => {
                    if (!loggingOut) {
                        setLogoutModalVisible(false);
                    }
                }}
            >
                <View style={styles.logoutOverlay}>
                    <View style={styles.logoutModal}>
                        <View style={styles.logoutIconContainer}>
                            <Text style={styles.logoutModalIcon}>↪</Text>
                        </View>

                        <Text style={styles.logoutModalTitle}>
                            Confirm Logout
                        </Text>

                        <Text style={styles.logoutModalMessage}>
                            Are you sure you want to logout from your account?
                        </Text>

                        {logoutError !== "" && (
                            <Text style={styles.logoutErrorText}>
                                {logoutError}
                            </Text>
                        )}

                        <View style={styles.logoutModalActions}>
                            <Pressable
                                style={styles.logoutCancelButton}
                                onPress={() => {
                                    setLogoutModalVisible(false);
                                    setLogoutError("");
                                }}
                                disabled={loggingOut}
                            >
                                <Text style={styles.logoutCancelText}>
                                    Cancel
                                </Text>
                            </Pressable>

                            <Pressable
                                style={[
                                    styles.logoutConfirmButton,
                                    loggingOut && styles.logoutDisabledButton,
                                ]}
                                onPress={confirmLogout}
                                disabled={loggingOut}
                            >
                                <Text style={styles.logoutConfirmText}>
                                    {loggingOut ? "Logging out..." : "Logout"}
                                </Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
}

export default function SellerLayout() {
    return (
        <Drawer
            drawerContent={(props) => (
                <SellerDrawerContent {...props} />
            )}
            screenOptions={{
                headerShown: true,
                drawerType: "front",
                drawerStyle: {
                    width: 270,
                },
                headerTitleStyle: {
                    fontWeight: "700",
                },
            }}
        >
            <Drawer.Screen
                name="index"
                options={{
                    title: "Home",
                    drawerLabel: "Home",
                }}
            />

            <Drawer.Screen
                name="add-product"
                options={{
                    title: "Add Product",
                    drawerLabel: "Add Product",
                }}
            />

            <Drawer.Screen
                name="products"
                options={{
                    title: "My Products",
                    drawerLabel: "My Products",
                }}
            />

            <Drawer.Screen
                name="categories"
                options={{
                    title: "Categories",
                    drawerLabel: "Categories",
                }}
            />

            <Drawer.Screen
                name="orders"
                options={{
                    title: "Manage Orders",
                    drawerLabel: "Manage Orders",
                }}
            />

            <Drawer.Screen
                name="notifications"
                options={{
                    title: "Notifications",
                    drawerLabel: "Notifications",
                }}
            />

            <Drawer.Screen
                name="edit-product"
                options={{
                    title: "Edit Product",
                    drawerItemStyle: {
                        display: "none",
                    },
                }}
            />
        </Drawer>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#FFFFFF",
    },
    drawerContainer: {
        flex: 1,
    },
    menuScroll: {
        flex: 1,
    },
    menuContent: {
        paddingTop: 12,
        paddingBottom: 12,
    },
    drawerItem: {
        paddingVertical: 16,
        paddingHorizontal: 22,
    },
    activeItem: {
        backgroundColor: "#E8F0FE",
    },
    drawerText: {
        fontSize: 16,
        color: "#333333",
    },
    activeText: {
        color: "#1D4ED8",
        fontWeight: "700",
    },
    logoutContainer: {
        borderTopWidth: 1,
        borderTopColor: "#E5E7EB",
        paddingHorizontal: 16,
        paddingTop: 10,
        paddingBottom: 8,
    },
    logoutButton: {
        paddingVertical: 14,
        paddingHorizontal: 12,
    },
    logoutText: {
        color: "#DC2626",
        fontSize: 16,
        fontWeight: "600",
    },

    // Logout confirmation modal
    logoutOverlay: {
        flex: 1,
        backgroundColor: "rgba(15, 23, 42, 0.55)",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },
    logoutModal: {
        width: "100%",
        maxWidth: 380,
        backgroundColor: "#FFFFFF",
        borderRadius: 18,
        padding: 24,
        alignItems: "center",
        elevation: 10,
        shadowColor: "#000000",
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.2,
        shadowRadius: 12,
    },
    logoutIconContainer: {
        width: 58,
        height: 58,
        borderRadius: 29,
        backgroundColor: "#FEE2E2",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 16,
    },
    logoutModalIcon: {
        fontSize: 30,
        color: "#DC2626",
    },
    logoutModalTitle: {
        fontSize: 21,
        fontWeight: "700",
        color: "#172554",
        textAlign: "center",
        marginBottom: 10,
    },
    logoutModalMessage: {
        fontSize: 14,
        lineHeight: 21,
        color: "#64748B",
        textAlign: "center",
        marginBottom: 24,
    },
    logoutModalActions: {
        flexDirection: "row",
        width: "100%",
        gap: 12,
    },
    logoutCancelButton: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 9,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#F1F5F9",
    },
    logoutCancelText: {
        color: "#334155",
        fontSize: 14,
        fontWeight: "600",
    },
    logoutConfirmButton: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 9,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#DC2626",
    },
    logoutConfirmText: {
        color: "#FFFFFF",
        fontSize: 14,
        fontWeight: "600",
    },
    logoutDisabledButton: {
        opacity: 0.6,
    },
    logoutErrorText: {
        color: "#DC2626",
        fontSize: 13,
        textAlign: "center",
        marginBottom: 16,
    },
});

