
// import React from "react";
// import {
//     StyleSheet,
//     Text,
//     TextInput,
//     TouchableOpacity,
//     View,
// } from "react-native";

// type ShopHeaderProps = {
//     searchText: string;
//     onSearchChange: (text: string) => void;
//     onProfilePress: () => void;
//     onCartPress: () => void;
//     onLikesPress: () => void;
//     onNotificationsPress: () => void;
//     onMenuPress: () => void;
//     cartCount?: number;
// };

// export default function ShopHeader({
//     searchText,
//     onSearchChange,
//     onProfilePress,
//     onCartPress,
//     onLikesPress,
//     onNotificationsPress,
//     onMenuPress,
//     cartCount = 0,
// }: ShopHeaderProps) {
//     return (
//         <View style={styles.container}>
//             <View style={styles.topRow}>
//                 <TouchableOpacity
//                     style={styles.menuButton}
//                     onPress={onMenuPress}
//                     accessibilityLabel="Open categories menu"
//                 >
//                     <Text style={styles.menuIcon}>☰</Text>
//                 </TouchableOpacity>

//                 <Text style={styles.logo}>Shop</Text>

//                 <View style={styles.actions}>
//                     <TouchableOpacity
//                         style={styles.actionButton}
//                         onPress={onProfilePress}
//                     >
//                         <Text style={styles.actionIcon}>👤</Text>
//                         <Text style={styles.actionLabel}>Profile</Text>
//                     </TouchableOpacity>

//                     <TouchableOpacity
//                         style={styles.actionButton}
//                         onPress={onCartPress}
//                     >
//                         <View>
//                             <Text style={styles.actionIcon}>🛒</Text>
//                             {cartCount > 0 && (
//                                 <View style={styles.countBadge}>
//                                     <Text style={styles.countText}>
//                                         {cartCount}
//                                     </Text>
//                                 </View>
//                             )}
//                         </View>
//                         <Text style={styles.actionLabel}>Cart</Text>
//                     </TouchableOpacity>

//                     <TouchableOpacity
//                         style={styles.actionButton}
//                         onPress={onLikesPress}
//                     >
//                         <Text style={styles.actionIcon}>♥</Text>
//                         <Text style={styles.actionLabel}>Likes</Text>
//                     </TouchableOpacity>

//                     <TouchableOpacity
//                         style={styles.actionButton}
//                         onPress={onNotificationsPress}
//                     >
//                         <Text style={styles.actionIcon}>♢</Text>
//                         <Text style={styles.actionLabel}>Alerts</Text>
//                     </TouchableOpacity>
//                 </View>
//             </View>

//             <TextInput
//                 style={styles.searchInput}
//                 placeholder="Search products..."
//                 placeholderTextColor="#888888"
//                 value={searchText}
//                 onChangeText={onSearchChange}
//                 returnKeyType="search"
//             />
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     container: {
//         backgroundColor: "#FFFFFF",
//         paddingHorizontal: 14,
//         paddingTop: 12,
//         marginTop: 30,
//         paddingBottom: 12,
//         borderBottomWidth: 1,
//         borderBottomColor: "#E5E7EB",
//     },
//     topRow: {
//         flexDirection: "row",
//         alignItems: "center",
//         justifyContent: "space-between",
//         minHeight: 42,
//     },
//     menuButton: {
//         padding: 6,
//         marginRight: 8,
//     },
//     menuIcon: {
//         fontSize: 23,
//         color: "#111827",
//     },
//     logo: {
//         flex: 1,
//         fontSize: 21,
//         fontWeight: "700",
//         color: "#111827",
//     },
//     actions: {
//         flexDirection: "row",
//         alignItems: "center",
//         gap: 12,
//     },
//     actionButton: {
//         alignItems: "center",
//         justifyContent: "center",
//         minWidth: 34,
//     },
//     actionIcon: {
//         fontSize: 18,
//         color: "#111827",
//     },
//     actionLabel: {
//         fontSize: 10,
//         color: "#4B5563",
//         marginTop: 2,
//     },
//     countBadge: {
//         position: "absolute",
//         top: -5,
//         right: -8,
//         backgroundColor: "#DC2626",
//         borderRadius: 10,
//         minWidth: 16,
//         height: 16,
//         alignItems: "center",
//         justifyContent: "center",
//         paddingHorizontal: 3,
//     },
//     countText: {
//         color: "#FFFFFF",
//         fontSize: 10,
//         fontWeight: "700",
//     },
//     searchInput: {
//         height: 42,
//         marginTop: 12,
//         paddingHorizontal: 12,
//         borderWidth: 1,
//         borderColor: "#D1D5DB",
//         borderRadius: 8,
//         backgroundColor: "#F9FAFB",
//         color: "#111827",
//         fontSize: 14,
//     },
// });


// import {
//     View,
//     Text,
//     TextInput,
//     TouchableOpacity,
//     StyleSheet,
// } from "react-native";

// type ShopHeaderProps = {
//     search: string;
//     onSearchChange: (value: string) => void;
//     onMenuPress: () => void;
//     onProfilePress: () => void;
//     onCartPress: () => void;
//     onLikesPress: () => void;
//     onNotificationsPress: () => void;
//     cartCount: number;
//     likedCount: number;
//     notificationCount: number;
// };

// export default function ShopHeader({
//     search,
//     onSearchChange,
//     onMenuPress,
//     onProfilePress,
//     onCartPress,
//     onLikesPress,
//     onNotificationsPress,
//     cartCount,
//     likedCount,
// }: ShopHeaderProps) {
//     return (
//         <View style={styles.container}>
//             <View style={styles.topRow}>
//                 <TouchableOpacity
//                     style={styles.menuButton}
//                     onPress={onMenuPress}
//                     accessibilityLabel="Open menu"
//                 >
//                     <Text style={styles.menuIcon}>☰</Text>
//                 </TouchableOpacity>

//                 <Text style={styles.brandName}>PONDY BETTAS</Text>

//                 <View style={styles.actions}>
//                     {/* <TouchableOpacity
//                         style={styles.actionButton}
//                         onPress={onProfilePress}
//                         accessibilityLabel="Profile"
//                     >
//                         <Text style={styles.actionIcon}>♙</Text>
//                     </TouchableOpacity> */}

//                     <TouchableOpacity
//                         style={styles.actionButton}
//                         onPress={onCartPress}
//                         accessibilityLabel="Shopping cart"
//                     >
//                         <Text style={styles.actionIcon}>🛒</Text>
//                         {cartCount > 0 && (
//                             <View style={styles.badge}>
//                                 <Text style={styles.badgeText}>
//                                     {cartCount > 99 ? "99+" : cartCount}
//                                 </Text>
//                             </View>
//                         )}
//                     </TouchableOpacity>

//                     <TouchableOpacity
//                         style={styles.actionButton}
//                         onPress={onLikesPress}
//                         accessibilityLabel="Liked products"
//                     >
//                         <Text style={styles.heartIcon}>♡</Text>
//                         {likedCount > 0 && (
//                             <View style={styles.badge}>
//                                 <Text style={styles.badgeText}>
//                                     {likedCount > 99 ? "99+" : likedCount}
//                                 </Text>
//                             </View>
//                         )}
//                     </TouchableOpacity>

//                     <TouchableOpacity
//                         style={styles.actionButton}
//                         onPress={onNotificationsPress}
//                         accessibilityLabel="Notifications"
//                     >
//                         <Text style={styles.actionIcon}>🔔</Text>
//                     </TouchableOpacity>
//                 </View>
//             </View>

//             <View style={styles.searchContainer}>
//                 <Text style={styles.searchIcon}>⌕</Text>

//                 <TextInput
//                     style={styles.searchInput}
//                     placeholder="Search products..."
//                     placeholderTextColor="#94A3B8"
//                     value={search}
//                     onChangeText={onSearchChange}
//                     returnKeyType="search"
//                 />

//                 {search.length > 0 && (
//                     <TouchableOpacity
//                         style={styles.clearButton}
//                         onPress={() => onSearchChange("")}
//                         accessibilityLabel="Clear search"
//                     >
//                         <Text style={styles.clearSearch}>×</Text>
//                     </TouchableOpacity>
//                 )}
//             </View>
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     container: {
//         backgroundColor: "#FFFFFF",
//         paddingHorizontal: 16,
//         paddingTop: 12,
//         paddingBottom: 14,
//     },
//     topRow: {
//         flexDirection: "row",
//         alignItems: "center",
//         justifyContent: "space-between",
//         minHeight: 44,
//     },
//     menuButton: {
//         width: 36,
//         height: 40,
//         justifyContent: "center",
//         alignItems: "flex-start",
//     },
//     menuIcon: {
//         fontSize: 25,
//         color: "#172554",
//     },
//     brandName: {
//         flex: 1,
//         fontSize: 21,
//         fontWeight: "700",
//         color: "#172554",
//         marginLeft: 6,
//     },
//     actions: {
//         flexDirection: "row",
//         alignItems: "center",
//         gap: 8,
//     },
//     actionButton: {
//         width: 30,
//         height: 38,
//         justifyContent: "center",
//         alignItems: "center",
//         position: "relative",
//     },
//     actionIcon: {
//         fontSize: 19,
//         color: "#172554",
//     },
//     heartIcon: {
//         fontSize: 27,
//         color: "#172554",
//         lineHeight: 32,
//     },
//     badge: {
//         position: "absolute",
//         top: 0,
//         right: -4,
//         minWidth: 16,
//         height: 16,
//         borderRadius: 8,
//         backgroundColor: "#DC2626",
//         alignItems: "center",
//         justifyContent: "center",
//         paddingHorizontal: 3,
//     },
//     badgeText: {
//         fontSize: 9,
//         fontWeight: "700",
//         color: "#FFFFFF",
//     },
//     searchContainer: {
//         flexDirection: "row",
//         alignItems: "center",
//         backgroundColor: "#F1F5F9",
//         borderRadius: 12,
//         marginTop: 14,
//         paddingHorizontal: 12,
//         height: 46,
//     },
//     searchIcon: {
//         fontSize: 27,
//         color: "#64748B",
//         marginRight: 8,
//     },
//     searchInput: {
//         flex: 1,
//         height: "100%",
//         fontSize: 15,
//         color: "#0F172A",
//         paddingVertical: 0,
//     },
//     clearButton: {
//         alignItems: "center",
//         justifyContent: "center",
//         paddingLeft: 8,
//     },
//     clearSearch: {
//         fontSize: 25,
//         color: "#64748B",
//         paddingHorizontal: 4,
//     },
// });


import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
} from "react-native";

type ShopHeaderProps = {
    search: string;
    onSearchChange: (value: string) => void;
    onMenuPress: () => void;
    onProfilePress: () => void;
    onCartPress: () => void;
    onLikesPress: () => void;
    onNotificationsPress: () => void;
    cartCount: number;
    likedCount: number;
    notificationCount: number;
};

export default function ShopHeader({
    search,
    onSearchChange,
    onMenuPress,
    onProfilePress,
    onCartPress,
    onLikesPress,
    onNotificationsPress,
    cartCount,
    likedCount,
    notificationCount,
}: ShopHeaderProps) {
    return (
        <View style={styles.container}>
            <View style={styles.topRow}>
                <TouchableOpacity
                    style={styles.menuButton}
                    onPress={onMenuPress}
                    accessibilityLabel="Open menu"
                >
                    <Text style={styles.menuIcon}>☰</Text>
                </TouchableOpacity>

                <Text style={styles.brandName}>PONDY BETTAS</Text>

                <View style={styles.actions}>
                    {/* Profile button remains hidden, as in your existing code. */}
                    {/* <TouchableOpacity
                        style={styles.actionButton}
                        onPress={onProfilePress}
                        accessibilityLabel="Profile"
                    >
                        <Text style={styles.actionIcon}>♙</Text>
                    </TouchableOpacity> */}

                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={onCartPress}
                        accessibilityLabel={`Shopping cart, ${cartCount} items`}
                    >
                        <Text style={styles.actionIcon}>🛒</Text>

                        {cartCount > 0 && (
                            <View style={styles.badge}>
                                <Text style={styles.badgeText}>
                                    {cartCount > 99 ? "99+" : cartCount}
                                </Text>
                            </View>
                        )}
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={onLikesPress}
                        accessibilityLabel={`Liked products, ${likedCount} items`}
                    >
                        <Text style={styles.heartIcon}>♡</Text>

                        {likedCount > 0 && (
                            <View style={styles.badge}>
                                <Text style={styles.badgeText}>
                                    {likedCount > 99 ? "99+" : likedCount}
                                </Text>
                            </View>
                        )}
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={onNotificationsPress}
                        accessibilityLabel={`Notifications, ${notificationCount} unread`}
                    >
                        <Text style={styles.actionIcon}>🔔</Text>

                        {notificationCount > 0 && (
                            <View style={styles.badge}>
                                <Text style={styles.badgeText}>
                                    {notificationCount > 99
                                        ? "99+"
                                        : notificationCount}
                                </Text>
                            </View>
                        )}
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.searchContainer}>
                <Text style={styles.searchIcon}>⌕</Text>

                <TextInput
                    style={styles.searchInput}
                    placeholder="Search products..."
                    placeholderTextColor="#94A3B8"
                    value={search}
                    onChangeText={onSearchChange}
                    returnKeyType="search"
                />

                {search.length > 0 && (
                    <TouchableOpacity
                        style={styles.clearButton}
                        onPress={() => onSearchChange("")}
                        accessibilityLabel="Clear search"
                    >
                        <Text style={styles.clearSearch}>×</Text>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#FFFFFF",
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 14,
    },
    topRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        minHeight: 44,
    },
    menuButton: {
        width: 36,
        height: 40,
        justifyContent: "center",
        alignItems: "flex-start",
    },
    menuIcon: {
        fontSize: 25,
        color: "#172554",
    },
    brandName: {
        flex: 1,
        fontSize: 21,
        fontWeight: "700",
        color: "#172554",
        marginLeft: 6,
    },
    actions: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    actionButton: {
        width: 30,
        height: 38,
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
    },
    actionIcon: {
        fontSize: 19,
        color: "#172554",
    },
    heartIcon: {
        fontSize: 27,
        color: "#172554",
        lineHeight: 32,
    },
    badge: {
        position: "absolute",
        top: 0,
        right: -4,
        minWidth: 16,
        height: 16,
        borderRadius: 8,
        backgroundColor: "#DC2626",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 3,
        zIndex: 1,
    },
    badgeText: {
        fontSize: 9,
        fontWeight: "700",
        color: "#FFFFFF",
        textAlign: "center",
    },
    searchContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#F1F5F9",
        borderRadius: 12,
        marginTop: 14,
        paddingHorizontal: 12,
        height: 46,
    },
    searchIcon: {
        fontSize: 27,
        color: "#64748B",
        marginRight: 8,
    },
    searchInput: {
        flex: 1,
        height: "100%",
        fontSize: 15,
        color: "#0F172A",
        paddingVertical: 0,
    },
    clearButton: {
        alignItems: "center",
        justifyContent: "center",
        paddingLeft: 8,
    },
    clearSearch: {
        fontSize: 25,
        color: "#64748B",
        paddingHorizontal: 4,
    },
});
