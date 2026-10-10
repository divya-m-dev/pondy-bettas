

import {
    View,
    Text,
    TouchableOpacity,
    Modal,
    StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";

export type ShopCategory = {
    _id: string;
    name: string;
};

type CategoryDrawerProps = {
    visible: boolean;
    categories: ShopCategory[];
    selectedCategory: string;
    onSelectCategory: (categoryId: string) => void;
    onClose: () => void;
    onLogout: () => void;
};

export default function CategoryDrawer({
    visible,
    categories,
    selectedCategory,
    onSelectCategory,
    onClose,
    onLogout,
}: CategoryDrawerProps) {
    const router = useRouter();

    const openMyOrders = () => {
        onClose();
        router.push("/my-orders");
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            presentationStyle="overFullScreen"
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                <TouchableOpacity
                    style={styles.backdrop}
                    activeOpacity={1}
                    onPress={onClose}
                    accessibilityLabel="Close menu"
                />

                <View style={styles.drawer}>
                    <View style={styles.drawerHeader}>
                        <Text style={styles.drawerBrand}>
                            PONDY BETTAS
                        </Text>
                        <Text style={styles.drawerSubtitle}>
                            Shop by category
                        </Text>
                    </View>

                    <View style={styles.drawerContent}>
                        <TouchableOpacity
                            style={[
                                styles.categoryItem,
                                selectedCategory === "all" &&
                                styles.selectedCategory,
                            ]}
                            onPress={() => {
                                onSelectCategory("all");
                                onClose();
                            }}
                        >
                            <Text
                                style={[
                                    styles.categoryText,
                                    selectedCategory === "all" &&
                                    styles.selectedCategoryText,
                                ]}
                            >
                                Home
                            </Text>
                        </TouchableOpacity>

                        {/* My Orders */}
                        <TouchableOpacity
                            style={styles.categoryItem}
                            onPress={openMyOrders}
                        >
                            <Text style={styles.categoryText}>
                                My Orders
                            </Text>
                        </TouchableOpacity>

                        <Text style={styles.sectionTitle}>
                            CATEGORIES
                        </Text>

                        {categories.map((category) => {
                            const isSelected =
                                selectedCategory === category._id;

                            return (
                                <TouchableOpacity
                                    key={category._id}
                                    style={[
                                        styles.categoryItem,
                                        isSelected &&
                                        styles.selectedCategory,
                                    ]}
                                    onPress={() => {
                                        onSelectCategory(category._id);
                                        onClose();
                                    }}
                                >
                                    <Text
                                        style={[
                                            styles.categoryText,
                                            isSelected &&
                                            styles.selectedCategoryText,
                                        ]}
                                    >
                                        {category.name}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>

                    <View style={styles.drawerFooter}>
                        <TouchableOpacity
                            style={styles.logoutButton}
                            onPress={onLogout}
                        >
                            <Text style={styles.logoutIcon}>↪</Text>
                            <Text style={styles.logoutText}>
                                Logout
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(15, 23, 42, 0.42)",
    },
    backdrop: {
        ...StyleSheet.absoluteFillObject,
        zIndex: 0,
    },
    drawer: {
        width: "78%",
        maxWidth: 320,
        height: "100%",
        backgroundColor: "#FFFFFF",
        elevation: 12,
        zIndex: 1,
    },
    drawerHeader: {
        backgroundColor: "#172554",
        paddingHorizontal: 22,
        paddingTop: 56,
        paddingBottom: 24,
    },
    drawerBrand: {
        fontSize: 23,
        fontWeight: "700",
        color: "#FFFFFF",
    },
    drawerSubtitle: {
        fontSize: 14,
        color: "#CBD5E1",
        marginTop: 6,
    },
    drawerContent: {
        flex: 1,
        paddingHorizontal: 14,
        paddingTop: 16,
    },
    sectionTitle: {
        fontSize: 11,
        fontWeight: "700",
        letterSpacing: 1,
        color: "#94A3B8",
        marginTop: 20,
        marginBottom: 8,
        paddingHorizontal: 12,
    },
    categoryItem: {
        minHeight: 46,
        justifyContent: "center",
        paddingHorizontal: 14,
        borderRadius: 10,
        marginBottom: 4,
    },
    selectedCategory: {
        backgroundColor: "#DBEAFE",
    },
    categoryText: {
        fontSize: 15,
        color: "#334155",
        fontWeight: "500",
    },
    selectedCategoryText: {
        color: "#1D4ED8",
        fontWeight: "700",
    },
    drawerFooter: {
        borderTopWidth: 1,
        borderTopColor: "#E2E8F0",
        paddingHorizontal: 14,
        paddingVertical: 16,
    },
    logoutButton: {
        minHeight: 46,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 14,
        borderRadius: 10,
    },
    logoutIcon: {
        fontSize: 21,
        color: "#DC2626",
        marginRight: 12,
    },
    logoutText: {
        fontSize: 15,
        fontWeight: "600",
        color: "#DC2626",
    },
});
