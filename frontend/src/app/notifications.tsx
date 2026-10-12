
// import { useCallback, useEffect, useState } from "react";
// import {
//     ActivityIndicator,
//     Alert,
//     FlatList,
//     RefreshControl,
//     StyleSheet,
//     Text,
//     TouchableOpacity,
//     View,
// } from "react-native";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { useRouter } from "expo-router";
// import { SafeAreaView } from "react-native-safe-area-context";
// import API_URL from "../constants/api";

// type NotificationItem = {
//     _id: string;
//     title: string;
//     message: string;
//     orderStatus?: string;
//     isRead: boolean;
//     createdAt: string;
//     order?: string | { _id: string };
// };

// const API_BASE_URL = API_URL.trim().replace(/\/+$/, "");

// function getNotifications(data: any): NotificationItem[] {
//     if (Array.isArray(data)) return data;
//     if (Array.isArray(data?.notifications)) return data.notifications;
//     if (Array.isArray(data?.data?.notifications)) return data.data.notifications;
//     if (Array.isArray(data?.data)) return data.data;
//     return [];
// }

// async function readResponse(response: Response) {
//     const text = await response.text();

//     if (!text) return {};

//     try {
//         return JSON.parse(text);
//     } catch {
//         return { message: text };
//     }
// }

// export default function NotificationsScreen() {
//     const router = useRouter();

//     const [notifications, setNotifications] = useState<NotificationItem[]>([]);
//     const [loading, setLoading] = useState(true);
//     const [refreshing, setRefreshing] = useState(false);
//     const [updating, setUpdating] = useState<string | null>(null);

//     const unreadCount = notifications.filter((item) => !item.isRead).length;

//     const fetchNotifications = useCallback(async () => {
//         try {
//             const token = (await AsyncStorage.getItem("token"))?.trim();

//             if (!token) {
//                 await AsyncStorage.multiRemove(["token", "role"]);
//                 router.replace("/auth/login");
//                 return;
//             }

//             const response = await fetch(
//                 `${API_BASE_URL}/api/notifications`,
//                 {
//                     method: "GET",
//                     headers: {
//                         Authorization: `Bearer ${token}`,
//                         "Content-Type": "application/json",
//                     },
//                 }
//             );

//             const data = await readResponse(response);

//             if (response.status === 401 || response.status === 403) {
//                 await AsyncStorage.multiRemove(["token", "role"]);
//                 router.replace("/auth/login");
//                 return;
//             }

//             if (!response.ok) {
//                 throw new Error(
//                     data?.message || "Unable to load notifications."
//                 );
//             }

//             setNotifications(getNotifications(data));
//         } catch (error) {
//             Alert.alert(
//                 "Notifications",
//                 error instanceof Error
//                     ? error.message
//                     : "Unable to load notifications."
//             );
//         } finally {
//             setLoading(false);
//             setRefreshing(false);
//         }
//     }, [router]);

//     useEffect(() => {
//         void fetchNotifications();
//     }, [fetchNotifications]);

//     const markAsRead = async (id: string) => {
//         try {
//             setUpdating(id);

//             const token = (await AsyncStorage.getItem("token"))?.trim();

//             if (!token) {
//                 router.replace("/auth/login");
//                 return;
//             }

//             const response = await fetch(
//                 `${API_BASE_URL}/api/notifications/${id}/read`,
//                 {
//                     method: "PATCH",
//                     headers: {
//                         Authorization: `Bearer ${token}`,
//                         "Content-Type": "application/json",
//                     },
//                 }
//             );

//             const data = await readResponse(response);

//             if (!response.ok) {
//                 throw new Error(
//                     data?.message || "Unable to mark notification as read."
//                 );
//             }

//             setNotifications((current) =>
//                 current.map((item) =>
//                     item._id === id ? { ...item, isRead: true } : item
//                 )
//             );
//         } catch (error) {
//             Alert.alert(
//                 "Error",
//                 error instanceof Error
//                     ? error.message
//                     : "Unable to mark as read."
//             );
//         } finally {
//             setUpdating(null);
//         }
//     };

//     const markAllAsRead = async () => {
//         if (unreadCount === 0 || updating !== null) return;

//         try {
//             setUpdating("all");

//             const token = (await AsyncStorage.getItem("token"))?.trim();

//             if (!token) {
//                 router.replace("/auth/login");
//                 return;
//             }

//             const response = await fetch(
//                 `${API_BASE_URL}/api/notifications/read-all`,
//                 {
//                     method: "PATCH",
//                     headers: {
//                         Authorization: `Bearer ${token}`,
//                         "Content-Type": "application/json",
//                     },
//                 }
//             );

//             const data = await readResponse(response);

//             if (!response.ok) {
//                 throw new Error(
//                     data?.message || "Unable to mark notifications as read."
//                 );
//             }

//             setNotifications((current) =>
//                 current.map((item) => ({ ...item, isRead: true }))
//             );
//         } catch (error) {
//             Alert.alert(
//                 "Error",
//                 error instanceof Error
//                     ? error.message
//                     : "Unable to mark all as read."
//             );
//         } finally {
//             setUpdating(null);
//         }
//     };

//     const formatDate = (date: string) => {
//         const parsedDate = new Date(date);

//         if (Number.isNaN(parsedDate.getTime())) return "";

//         return parsedDate.toLocaleString();
//     };

//     const renderNotification = ({
//         item,
//     }: {
//         item: NotificationItem;
//     }) => (
//         <View
//             style={[
//                 styles.notificationCard,
//                 !item.isRead && styles.unreadCard,
//             ]}
//         >
//             <View style={styles.cardHeading}>
//                 <View style={styles.titleContainer}>
//                     <Text style={styles.notificationTitle}>
//                         {item.title || "Notification"}
//                     </Text>
//                     {!item.isRead && <View style={styles.unreadDot} />}
//                 </View>

//                 {item.orderStatus ? (
//                     <View style={styles.statusBadge}>
//                         <Text style={styles.statusText}>
//                             {item.orderStatus}
//                         </Text>
//                     </View>
//                 ) : null}
//             </View>

//             <Text style={styles.message}>{item.message}</Text>

//             <Text style={styles.date}>{formatDate(item.createdAt)}</Text>

//             {!item.isRead && (
//                 <TouchableOpacity
//                     style={styles.readButton}
//                     disabled={updating !== null}
//                     onPress={() => void markAsRead(item._id)}
//                 >
//                     <Text style={styles.readButtonText}>
//                         {updating === item._id
//                             ? "Updating..."
//                             : "Mark as read"}
//                     </Text>
//                 </TouchableOpacity>
//             )}
//         </View>
//     );

//     if (loading) {
//         return (
//             <SafeAreaView style={styles.container}>
//                 <View style={styles.center}>
//                     <ActivityIndicator size="large" color="#087f5b" />
//                     <Text style={styles.loadingText}>
//                         Loading notifications...
//                     </Text>
//                 </View>
//             </SafeAreaView>
//         );
//     }

//     return (
//         <SafeAreaView style={styles.container}>
//             <View style={styles.header}>
//                 <View style={styles.headerTitleContainer}>
//                     <Text style={styles.headerTitle}>Notifications</Text>
//                     <Text style={styles.subtitle}>
//                         {unreadCount} unread notification
//                         {unreadCount === 1 ? "" : "s"}
//                     </Text>
//                 </View>

//                 <TouchableOpacity
//                     onPress={() => void markAllAsRead()}
//                     disabled={unreadCount === 0 || updating !== null}
//                 >
//                     <Text
//                         style={[
//                             styles.markAllText,
//                             (unreadCount === 0 || updating !== null) &&
//                             styles.disabledText,
//                         ]}
//                     >
//                         {updating === "all" ? "Updating..." : "Mark all"}
//                     </Text>
//                 </TouchableOpacity>
//             </View>

//             <FlatList
//                 data={notifications}
//                 keyExtractor={(item, index) =>
//                     item._id || `notification-${index}`
//                 }
//                 renderItem={renderNotification}
//                 contentContainerStyle={[
//                     styles.listContent,
//                     notifications.length === 0 && styles.emptyList,
//                 ]}
//                 refreshControl={
//                     <RefreshControl
//                         refreshing={refreshing}
//                         onRefresh={() => {
//                             setRefreshing(true);
//                             void fetchNotifications();
//                         }}
//                         colors={["#087f5b"]}
//                     />
//                 }
//                 ListEmptyComponent={
//                     <View style={styles.center}>
//                         <Text style={styles.emptyTitle}>
//                             No notifications yet
//                         </Text>
//                         <Text style={styles.emptyMessage}>
//                             Your order updates will appear here.
//                         </Text>
//                     </View>
//                 }
//             />
//         </SafeAreaView>
//     );
// }

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: "#f7f8fa",
//     },
//     header: {
//         flexDirection: "row",
//         alignItems: "center",
//         justifyContent: "space-between",
//         paddingHorizontal: 16,
//         paddingVertical: 18,
//         backgroundColor: "#ffffff",
//         borderBottomWidth: 1,
//         borderBottomColor: "#e5e7eb",
//         marginTop: 5,
//     },
//     headerTitleContainer: {
//         flex: 1,
//         marginHorizontal: 12,
//     },
//     headerTitle: {
//         fontSize: 21,
//         fontWeight: "700",
//         color: "#17212b",
//     },
//     subtitle: {
//         marginTop: 4,
//         fontSize: 12,
//         color: "#687582",
//     },
//     markAllText: {
//         color: "#087f5b",
//         fontSize: 13,
//         fontWeight: "600",
//     },
//     disabledText: {
//         color: "#9ca3af",
//     },
//     listContent: {
//         padding: 16,
//         paddingBottom: 30,
//     },
//     emptyList: {
//         flexGrow: 1,
//         justifyContent: "center",
//     },
//     notificationCard: {
//         backgroundColor: "#ffffff",
//         borderRadius: 12,
//         borderWidth: 1,
//         borderColor: "#e5e7eb",
//         padding: 16,
//         marginBottom: 12,
//     },
//     unreadCard: {
//         borderLeftWidth: 4,
//         borderLeftColor: "#087f5b",
//         backgroundColor: "#f0faf6",
//     },
//     cardHeading: {
//         flexDirection: "row",
//         justifyContent: "space-between",
//         alignItems: "flex-start",
//         gap: 8,
//     },
//     titleContainer: {
//         flex: 1,
//         flexDirection: "row",
//         alignItems: "center",
//         gap: 8,
//     },
//     notificationTitle: {
//         flex: 1,
//         fontSize: 15,
//         fontWeight: "700",
//         color: "#17212b",
//     },
//     unreadDot: {
//         width: 8,
//         height: 8,
//         borderRadius: 4,
//         backgroundColor: "#087f5b",
//     },
//     statusBadge: {
//         backgroundColor: "#e0f2e9",
//         paddingHorizontal: 9,
//         paddingVertical: 5,
//         borderRadius: 20,
//     },
//     statusText: {
//         color: "#087f5b",
//         fontSize: 11,
//         fontWeight: "600",
//     },
//     message: {
//         marginTop: 10,
//         fontSize: 14,
//         lineHeight: 21,
//         color: "#4b5563",
//     },
//     date: {
//         marginTop: 10,
//         fontSize: 11,
//         color: "#89939e",
//     },
//     readButton: {
//         alignSelf: "flex-start",
//         marginTop: 12,
//         paddingVertical: 7,
//         paddingHorizontal: 12,
//         borderRadius: 6,
//         backgroundColor: "#e0f2e9",
//     },
//     readButtonText: {
//         color: "#087f5b",
//         fontSize: 12,
//         fontWeight: "600",
//     },
//     center: {
//         flex: 1,
//         alignItems: "center",
//         justifyContent: "center",
//         padding: 24,
//     },
//     loadingText: {
//         marginTop: 12,
//         color: "#687582",
//     },
//     emptyTitle: {
//         fontSize: 17,
//         fontWeight: "700",
//         color: "#17212b",
//     },
//     emptyMessage: {
//         marginTop: 8,
//         fontSize: 13,
//         color: "#687582",
//         textAlign: "center",
//     },
// });

import { useCallback, useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    FlatList,
    RefreshControl,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import API_URL from "../constants/api";

type OrderItem = {
    name: string;
    image?: string;
    price: number;
    quantity: number;
};

type OrderDetails = {
    _id: string;
    orderId?: string;
    buyer?: string;
    deliveryAddress?: {
        fullName?: string;
    };
    items?: OrderItem[];
    totalAmount?: number;
    orderStatus?: string;
};

type NotificationItem = {
    _id: string;
    title: string;
    message: string;
    orderStatus?: string;
    isRead: boolean;
    createdAt: string;
    order?: string | OrderDetails | null;
};

const API_BASE_URL = API_URL.trim().replace(/\/+$/, "");

function getNotifications(data: any): NotificationItem[] {
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.notifications)) return data.notifications;
    if (Array.isArray(data?.data?.notifications)) {
        return data.data.notifications;
    }
    if (Array.isArray(data?.data)) return data.data;
    return [];
}

async function readResponse(response: Response) {
    const text = await response.text();

    if (!text) return {};

    try {
        return JSON.parse(text);
    } catch {
        return { message: text };
    }
}

export default function NotificationsScreen() {
    const router = useRouter();

    const [notifications, setNotifications] = useState<NotificationItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [updating, setUpdating] = useState<string | null>(null);

    const unreadCount = notifications.filter((item) => !item.isRead).length;

    const fetchNotifications = useCallback(async () => {
        try {
            const token = (await AsyncStorage.getItem("token"))?.trim();

            if (!token) {
                await AsyncStorage.multiRemove(["token", "role"]);
                router.replace("/auth/login");
                return;
            }

            const response = await fetch(
                `${API_BASE_URL}/api/notifications`,
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                }
            );

            const data = await readResponse(response);

            if (response.status === 401 || response.status === 403) {
                await AsyncStorage.multiRemove(["token", "role"]);
                router.replace("/auth/login");
                return;
            }

            if (!response.ok) {
                throw new Error(
                    data?.message || "Unable to load notifications."
                );
            }

            setNotifications(getNotifications(data));
        } catch (error) {
            Alert.alert(
                "Notifications",
                error instanceof Error
                    ? error.message
                    : "Unable to load notifications."
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [router]);

    useEffect(() => {
        void fetchNotifications();
    }, [fetchNotifications]);

    const markAsRead = async (id: string) => {
        try {
            setUpdating(id);

            const token = (await AsyncStorage.getItem("token"))?.trim();

            if (!token) {
                router.replace("/auth/login");
                return;
            }

            const response = await fetch(
                `${API_BASE_URL}/api/notifications/${id}/read`,
                {
                    method: "PATCH",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                }
            );

            const data = await readResponse(response);

            if (!response.ok) {
                throw new Error(
                    data?.message || "Unable to mark notification as read."
                );
            }

            setNotifications((current) =>
                current.map((item) =>
                    item._id === id ? { ...item, isRead: true } : item
                )
            );
        } catch (error) {
            Alert.alert(
                "Error",
                error instanceof Error
                    ? error.message
                    : "Unable to mark as read."
            );
        } finally {
            setUpdating(null);
        }
    };

    const markAllAsRead = async () => {
        if (unreadCount === 0 || updating !== null) return;

        try {
            setUpdating("all");

            const token = (await AsyncStorage.getItem("token"))?.trim();

            if (!token) {
                router.replace("/auth/login");
                return;
            }

            const response = await fetch(
                `${API_BASE_URL}/api/notifications/read-all`,
                {
                    method: "PATCH",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                }
            );

            const data = await readResponse(response);

            if (!response.ok) {
                throw new Error(
                    data?.message || "Unable to mark notifications as read."
                );
            }

            setNotifications((current) =>
                current.map((item) => ({ ...item, isRead: true }))
            );
        } catch (error) {
            Alert.alert(
                "Error",
                error instanceof Error
                    ? error.message
                    : "Unable to mark all as read."
            );
        } finally {
            setUpdating(null);
        }
    };

    const formatDate = (date: string) => {
        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) return "";

        return parsedDate.toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
        });
    };

    const formatCurrency = (amount: number) =>
        `₹${Number(amount).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        })}`;

    const renderNotification = ({
        item,
    }: {
        item: NotificationItem;
    }) => {
        const order =
            item.order && typeof item.order === "object"
                ? item.order
                : null;

        const buyerName = order?.deliveryAddress?.fullName;
        const products = order?.items ?? [];

        return (
            <View
                style={[
                    styles.notificationCard,
                    !item.isRead && styles.unreadCard,
                ]}
            >
                <View style={styles.cardHeading}>
                    <View style={styles.titleContainer}>
                        <Text style={styles.notificationTitle}>
                            {item.title || "Notification"}
                        </Text>

                        {!item.isRead && <View style={styles.unreadDot} />}
                    </View>

                    {(order?.orderStatus || item.orderStatus) ? (
                        <View style={styles.statusBadge}>
                            <Text style={styles.statusText}>
                                {order?.orderStatus || item.orderStatus}
                            </Text>
                        </View>
                    ) : null}
                </View>

                <Text style={styles.message}>{item.message}</Text>

                {order && (
                    <View style={styles.orderDetails}>
                        <Text style={styles.detailsHeading}>
                            Order details
                        </Text>

                        {(order.orderId || order._id) && (
                            <View style={styles.detailRow}>
                                <Text style={styles.detailLabel}>
                                    Order ID
                                </Text>
                                <Text style={styles.detailValue}>
                                    {order.orderId || order._id}
                                </Text>
                            </View>
                        )}

                        {buyerName ? (
                            <View style={styles.detailRow}>
                                <Text style={styles.detailLabel}>
                                    Buyer
                                </Text>
                                <Text style={styles.detailValue}>
                                    {buyerName}
                                </Text>
                            </View>
                        ) : null}

                        {products.length > 0 && (
                            <View style={styles.productsSection}>
                                <Text style={styles.detailLabel}>
                                    Products
                                </Text>

                                {products.map((product, index) => (
                                    <View
                                        key={`${product.name}-${index}`}
                                        style={styles.productRow}
                                    >
                                        <View style={styles.productInfo}>
                                            <Text style={styles.productName}>
                                                {product.name}
                                            </Text>
                                            <Text style={styles.productQuantity}>
                                                Quantity: {product.quantity}
                                            </Text>
                                        </View>

                                        <Text style={styles.productPrice}>
                                            {formatCurrency(
                                                Number(product.price) *
                                                Number(product.quantity)
                                            )}
                                        </Text>
                                    </View>
                                ))}
                            </View>
                        )}

                        {typeof order.totalAmount === "number" && (
                            <View style={styles.totalRow}>
                                <Text style={styles.totalLabel}>
                                    Order total
                                </Text>
                                <Text style={styles.totalAmount}>
                                    {formatCurrency(order.totalAmount)}
                                </Text>
                            </View>
                        )}
                    </View>
                )}

                <Text style={styles.date}>
                    {formatDate(item.createdAt)}
                </Text>

                {!item.isRead && (
                    <TouchableOpacity
                        style={styles.readButton}
                        disabled={updating !== null}
                        onPress={() => void markAsRead(item._id)}
                    >
                        <Text style={styles.readButtonText}>
                            {updating === item._id
                                ? "Updating..."
                                : "Mark as read"}
                        </Text>
                    </TouchableOpacity>
                )}
            </View>
        );
    };

    if (loading) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.center}>
                    <ActivityIndicator size="large" color="#087f5b" />
                    <Text style={styles.loadingText}>
                        Loading notifications...
                    </Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View style={styles.headerTitleContainer}>
                    <Text style={styles.headerTitle}>Notifications</Text>
                    <Text style={styles.subtitle}>
                        {unreadCount} unread notification
                        {unreadCount === 1 ? "" : "s"}
                    </Text>
                </View>

                <TouchableOpacity
                    onPress={() => void markAllAsRead()}
                    disabled={unreadCount === 0 || updating !== null}
                >
                    <Text
                        style={[
                            styles.markAllText,
                            (unreadCount === 0 || updating !== null) &&
                            styles.disabledText,
                        ]}
                    >
                        {updating === "all" ? "Updating..." : "Mark all"}
                    </Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={notifications}
                keyExtractor={(item, index) =>
                    item._id || `notification-${index}`
                }
                renderItem={renderNotification}
                contentContainerStyle={[
                    styles.listContent,
                    notifications.length === 0 && styles.emptyList,
                ]}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={() => {
                            setRefreshing(true);
                            void fetchNotifications();
                        }}
                        colors={["#087f5b"]}
                    />
                }
                ListEmptyComponent={
                    <View style={styles.center}>
                        <Text style={styles.emptyTitle}>
                            No notifications yet
                        </Text>
                        <Text style={styles.emptyMessage}>
                            Your order updates will appear here.
                        </Text>
                    </View>
                }
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f7f8fa",
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 16,
        paddingVertical: 18,
        backgroundColor: "#ffffff",
        borderBottomWidth: 1,
        borderBottomColor: "#e5e7eb",
        marginTop: 5,
    },
    headerTitleContainer: {
        flex: 1,
        marginHorizontal: 12,
    },
    headerTitle: {
        fontSize: 21,
        fontWeight: "700",
        color: "#17212b",
    },
    subtitle: {
        marginTop: 4,
        fontSize: 12,
        color: "#687582",
    },
    markAllText: {
        color: "#087f5b",
        fontSize: 13,
        fontWeight: "600",
    },
    disabledText: {
        color: "#9ca3af",
    },
    listContent: {
        padding: 16,
        paddingBottom: 30,
    },
    emptyList: {
        flexGrow: 1,
        justifyContent: "center",
    },
    notificationCard: {
        backgroundColor: "#ffffff",
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#e5e7eb",
        padding: 16,
        marginBottom: 12,
    },
    unreadCard: {
        borderLeftWidth: 4,
        borderLeftColor: "#087f5b",
        backgroundColor: "#f0faf6",
    },
    cardHeading: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        gap: 8,
    },
    titleContainer: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    notificationTitle: {
        flex: 1,
        fontSize: 15,
        fontWeight: "700",
        color: "#17212b",
    },
    unreadDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: "#087f5b",
    },
    statusBadge: {
        backgroundColor: "#e0f2e9",
        paddingHorizontal: 9,
        paddingVertical: 5,
        borderRadius: 20,
    },
    statusText: {
        color: "#087f5b",
        fontSize: 11,
        fontWeight: "600",
    },
    message: {
        marginTop: 10,
        fontSize: 14,
        lineHeight: 21,
        color: "#4b5563",
    },
    orderDetails: {
        marginTop: 14,
        padding: 12,
        borderRadius: 9,
        backgroundColor: "#f8faf9",
        borderWidth: 1,
        borderColor: "#e5e7eb",
    },
    detailsHeading: {
        fontSize: 14,
        fontWeight: "700",
        color: "#17212b",
        marginBottom: 12,
    },
    detailRow: {
        marginBottom: 10,
    },
    detailLabel: {
        fontSize: 12,
        color: "#687582",
        marginBottom: 4,
    },
    detailValue: {
        fontSize: 13,
        fontWeight: "600",
        color: "#17212b",
        lineHeight: 19,
    },
    productsSection: {
        marginTop: 2,
    },
    productRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        gap: 12,
        paddingVertical: 9,
        borderBottomWidth: 1,
        borderBottomColor: "#e5e7eb",
    },
    productInfo: {
        flex: 1,
    },
    productName: {
        fontSize: 13,
        fontWeight: "600",
        color: "#17212b",
    },
    productQuantity: {
        marginTop: 4,
        fontSize: 12,
        color: "#687582",
    },
    productPrice: {
        fontSize: 13,
        fontWeight: "600",
        color: "#17212b",
    },
    totalRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 12,
        marginTop: 12,
        paddingTop: 10,
        borderTopWidth: 1,
        borderTopColor: "#d1d5db",
    },
    totalLabel: {
        fontSize: 13,
        fontWeight: "700",
        color: "#17212b",
    },
    totalAmount: {
        fontSize: 15,
        fontWeight: "700",
        color: "#087f5b",
    },
    date: {
        marginTop: 12,
        fontSize: 11,
        color: "#89939e",
    },
    readButton: {
        alignSelf: "flex-start",
        marginTop: 12,
        paddingVertical: 7,
        paddingHorizontal: 12,
        borderRadius: 6,
        backgroundColor: "#e0f2e9",
    },
    readButtonText: {
        color: "#087f5b",
        fontSize: 12,
        fontWeight: "600",
    },
    center: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
    },
    loadingText: {
        marginTop: 12,
        color: "#687582",
    },
    emptyTitle: {
        fontSize: 17,
        fontWeight: "700",
        color: "#17212b",
    },
    emptyMessage: {
        marginTop: 8,
        fontSize: 13,
        color: "#687582",
        textAlign: "center",
    },
});
