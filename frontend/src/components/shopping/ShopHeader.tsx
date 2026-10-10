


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
