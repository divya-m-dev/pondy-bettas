
// import { Drawer } from "expo-router/drawer";

// export default function SellerLayout() {
//     return (
//         <Drawer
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
//                     title: " Home",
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
//                     } catch (error) {
//                         Alert.alert("Error", "Unable to logout. Please try again.");
//                     }
//                 },
//             },
//         ]);
//     };

//     return (
//         <View style={styles.drawerContainer}>
//             <ScrollView>
//                 {props.state.routes.map((route: any) => {
//                     const options = props.descriptors[route.key]?.options;

//                     if (options?.drawerItemStyle?.display === "none") {
//                         return null;
//                     }

//                     const label =
//                         typeof options?.drawerLabel === "string"
//                             ? options.drawerLabel
//                             : options?.title || route.name;

//                     const focused =
//                         props.state.routes[props.state.index]?.key === route.key;

//                     return (
//                         <Pressable
//                             key={route.key}
//                             style={[
//                                 styles.drawerItem,
//                                 focused && styles.activeItem,
//                             ]}
//                             onPress={() => props.navigation.navigate(route.name)}
//                         >
//                             <Text
//                                 style={[
//                                     styles.drawerText,
//                                     focused && styles.activeText,
//                                 ]}
//                             >
//                                 {label}
//                             </Text>
//                         </Pressable>
//                     );
//                 })}
//             </ScrollView>

//             <View style={styles.logoutContainer}>
//                 <Pressable
//                     style={styles.logoutButton}
//                     onPress={handleLogout}
//                 >
//                     <Text style={styles.logoutText}>Logout</Text>
//                 </Pressable>
//             </View>
//         </View>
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
//     drawerContainer: {
//         flex: 1,
//         paddingTop: 40,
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
//         padding: 16,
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
    Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function SellerDrawerContent(props: any) {
    const router = useRouter();

    const handleLogout = () => {
        Alert.alert("Logout", "Are you sure you want to logout?", [
            {
                text: "Cancel",
                style: "cancel",
            },
            {
                text: "Logout",
                style: "destructive",
                onPress: async () => {
                    try {
                        await AsyncStorage.multiRemove(["token", "role"]);
                        router.replace("/auth/login");
                    } catch {
                        Alert.alert(
                            "Error",
                            "Unable to logout. Please try again."
                        );
                    }
                },
            },
        ]);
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
});
