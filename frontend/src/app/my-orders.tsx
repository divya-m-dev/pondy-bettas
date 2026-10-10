
// import { useCallback, useState } from "react";
// import {
//     ActivityIndicator,
//     Alert,
//     FlatList,
//     Image,
//     RefreshControl,
//     ScrollView,
//     StyleSheet,
//     Text,
//     TouchableOpacity,
//     View,
// } from "react-native";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { useFocusEffect, useRouter } from "expo-router";
// import API_URL from "../constants/api";

// type OrderItem = {
//     product?: string | { _id?: string; name?: string; image?: string };
//     productId?: string;
//     name?: string;
//     image?: string;
//     price: number;
//     quantity: number;
// };

// type Order = {
//     _id: string;
//     orderId?: string;
//     items: OrderItem[];
//     totalAmount: number;
//     orderStatus: string;
//     paymentStatus?: string;
//     paymentMethod?: string;
//     deliveryAddress?: {
//         fullName?: string;
//         phone?: string;
//         addressLine?: string;
//         city?: string;
//         state?: string;
//         postalCode?: string;
//     };
//     createdAt?: string;
// };

// export default function MyOrders() {
//     const router = useRouter();

//     const [orders, setOrders] = useState<Order[]>([]);
//     const [loading, setLoading] = useState(true);
//     const [refreshing, setRefreshing] = useState(false);
//     const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

//     const fetchOrders = async (isRefresh = false) => {
//         if (isRefresh) {
//             setRefreshing(true);
//         } else {
//             setLoading(true);
//         }

//         try {
//             const token = await AsyncStorage.getItem("token");

//             if (!token) {
//                 Alert.alert(
//                     "Login required",
//                     "Please log in to view your orders."
//                 );
//                 router.replace("/auth/login");
//                 return;
//             }

//             const response = await fetch(
//                 `${API_URL.trim()}/api/orders/my-orders`,
//                 {
//                     method: "GET",
//                     headers: {
//                         Authorization: `Bearer ${token}`,
//                         "Content-Type": "application/json",
//                     },
//                 }
//             );

//             const text = await response.text();

//             let data: any;

//             try {
//                 data = JSON.parse(text);
//             } catch {
//                 throw new Error("The server returned an invalid response.");
//             }

//             if (!response.ok) {
//                 throw new Error(
//                     data.message || "Unable to load your orders."
//                 );
//             }

//             const orderList = Array.isArray(data)
//                 ? data
//                 : Array.isArray(data.orders)
//                     ? data.orders
//                     : Array.isArray(data.data)
//                         ? data.data
//                         : [];

//             setOrders(orderList);
//         } catch (error) {
//             Alert.alert(
//                 "Unable to load orders",
//                 error instanceof Error
//                     ? error.message
//                     : "Please check your connection and try again."
//             );
//         } finally {
//             setLoading(false);
//             setRefreshing(false);
//         }
//     };

//     useFocusEffect(
//         useCallback(() => {
//             fetchOrders();
//         }, [])
//     );

//     const formatPrice = (price: number) =>
//         `₹${Number(price || 0).toLocaleString("en-IN")}`;

//     const formatDate = (date?: string) => {
//         if (!date) return "Date unavailable";

//         const parsedDate = new Date(date);

//         if (Number.isNaN(parsedDate.getTime())) {
//             return "Date unavailable";
//         }

//         return parsedDate.toLocaleDateString("en-IN", {
//             day: "2-digit",
//             month: "short",
//             year: "numeric",
//         });
//     };

//     const getStatusColor = (status: string) => {
//         switch (status.toLowerCase()) {
//             case "placed":
//             case "pending":
//                 return {
//                     background: "#FEF3C7",
//                     text: "#92400E",
//                 };

//             case "confirmed":
//                 return {
//                     background: "#DBEAFE",
//                     text: "#1D4ED8",
//                 };

//             case "shipped":
//                 return {
//                     background: "#EDE9FE",
//                     text: "#6D28D9",
//                 };

//             case "delivered":
//                 return {
//                     background: "#DCFCE7",
//                     text: "#166534",
//                 };

//             case "cancelled":
//                 return {
//                     background: "#FEE2E2",
//                     text: "#991B1B",
//                 };

//             default:
//                 return {
//                     background: "#F1F5F9",
//                     text: "#475569",
//                 };
//         }
//     };

//     const getProductName = (item: OrderItem) => {
//         if (item.name) return item.name;

//         if (typeof item.product === "object" && item.product?.name) {
//             return item.product.name;
//         }

//         return "Product";
//     };

//     const getProductImage = (item: OrderItem) => {
//         if (item.image) return item.image;

//         if (typeof item.product === "object" && item.product?.image) {
//             return item.product.image;
//         }

//         return undefined;
//     };

//     const getOrderStatus = (order: Order) =>
//         order.orderStatus || "Placed";

//     const renderOrder = ({ item }: { item: Order }) => {
//         const status = getOrderStatus(item);
//         const statusColor = getStatusColor(status);

//         return (
//             <TouchableOpacity
//                 style={styles.orderCard}
//                 activeOpacity={0.85}
//                 onPress={() => setSelectedOrder(item)}
//             >
//                 <View style={styles.orderHeader}>
//                     <View style={styles.orderHeaderInfo}>
//                         <Text style={styles.orderId}>
//                             Order #{item.orderId || item._id}
//                         </Text>

//                         <Text style={styles.orderDate}>
//                             {formatDate(item.createdAt)}
//                         </Text>
//                     </View>

//                     <View
//                         style={[
//                             styles.statusBadge,
//                             { backgroundColor: statusColor.background },
//                         ]}
//                     >
//                         <Text
//                             style={[
//                                 styles.statusText,
//                                 { color: statusColor.text },
//                             ]}
//                         >
//                             {status}
//                         </Text>
//                     </View>
//                 </View>

//                 <View style={styles.divider} />

//                 {(item.items || []).map((product, index) => {
//                     const image = getProductImage(product);

//                     return (
//                         <View
//                             key={`${item._id}-${index}`}
//                             style={styles.productRow}
//                         >
//                             {image ? (
//                                 <Image
//                                     source={{ uri: image }}
//                                     style={styles.productImage}
//                                     resizeMode="contain"
//                                 />
//                             ) : (
//                                 <View style={styles.imagePlaceholder}>
//                                     <Text style={styles.placeholderText}>
//                                         No image
//                                     </Text>
//                                 </View>
//                             )}

//                             <View style={styles.productInfo}>
//                                 <Text style={styles.productName}>
//                                     {getProductName(product)}
//                                 </Text>

//                                 <Text style={styles.productMeta}>
//                                     Quantity: {product.quantity}
//                                 </Text>

//                                 <Text style={styles.productPrice}>
//                                     {formatPrice(
//                                         Number(product.price) *
//                                         Number(product.quantity)
//                                     )}
//                                 </Text>
//                             </View>
//                         </View>
//                     );
//                 })}

//                 <View style={styles.divider} />

//                 <View style={styles.orderFooter}>
//                     <View>
//                         <Text style={styles.totalLabel}>Order Total</Text>
//                         <Text style={styles.totalAmount}>
//                             {formatPrice(item.totalAmount)}
//                         </Text>
//                     </View>

//                     <Text style={styles.viewDetails}>View Details ›</Text>
//                 </View>
//             </TouchableOpacity>
//         );
//     };

//     if (selectedOrder) {
//         const status = getOrderStatus(selectedOrder);
//         const statusColor = getStatusColor(status);
//         const address = selectedOrder.deliveryAddress;

//         return (
//             <ScrollView
//                 style={styles.screen}
//                 contentContainerStyle={styles.detailsContent}
//                 refreshControl={
//                     <RefreshControl
//                         refreshing={refreshing}
//                         onRefresh={() => fetchOrders(true)}
//                     />
//                 }
//             >
//                 <TouchableOpacity
//                     onPress={() => setSelectedOrder(null)}
//                     style={styles.backButton}
//                 >
//                     <Text style={styles.backText}>‹ Back to My Orders</Text>
//                 </TouchableOpacity>

//                 <Text style={styles.pageTitle}>Order Details</Text>

//                 <View style={styles.orderCard}>
//                     <Text style={styles.sectionTitle}>Order Information</Text>

//                     <Detail
//                         label="Order ID"
//                         value={selectedOrder.orderId || selectedOrder._id}
//                     />

//                     <Detail
//                         label="Order Date"
//                         value={formatDate(selectedOrder.createdAt)}
//                     />

//                     <View style={styles.detailLine}>
//                         <Text style={styles.detailLabel}>Order Status</Text>

//                         <View
//                             style={[
//                                 styles.statusBadge,
//                                 {
//                                     backgroundColor: statusColor.background,
//                                 },
//                             ]}
//                         >
//                             <Text
//                                 style={[
//                                     styles.statusText,
//                                     { color: statusColor.text },
//                                 ]}
//                             >
//                                 {status}
//                             </Text>
//                         </View>
//                     </View>

//                     <Detail
//                         label="Payment Method"
//                         value={
//                             selectedOrder.paymentMethod ||
//                             "Cash on Delivery"
//                         }
//                     />

//                     <Detail
//                         label="Payment Status"
//                         value={selectedOrder.paymentStatus || "Pending"}
//                     />
//                 </View>

//                 <View style={styles.orderCard}>
//                     <Text style={styles.sectionTitle}>Products Ordered</Text>

//                     {(selectedOrder.items || []).map((product, index) => {
//                         const image = getProductImage(product);

//                         return (
//                             <View
//                                 key={`${selectedOrder._id}-${index}`}
//                                 style={styles.productRow}
//                             >
//                                 {image ? (
//                                     <Image
//                                         source={{ uri: image }}
//                                         style={styles.productImage}
//                                         resizeMode="contain"
//                                     />
//                                 ) : (
//                                     <View style={styles.imagePlaceholder}>
//                                         <Text style={styles.placeholderText}>
//                                             No image
//                                         </Text>
//                                     </View>
//                                 )}

//                                 <View style={styles.productInfo}>
//                                     <Text style={styles.productName}>
//                                         {getProductName(product)}
//                                     </Text>

//                                     <Text style={styles.productMeta}>
//                                         Unit price:{" "}
//                                         {formatPrice(product.price)}
//                                     </Text>

//                                     <Text style={styles.productMeta}>
//                                         Quantity: {product.quantity}
//                                     </Text>

//                                     <Text style={styles.productPrice}>
//                                         Subtotal:{" "}
//                                         {formatPrice(
//                                             product.price * product.quantity
//                                         )}
//                                     </Text>
//                                 </View>
//                             </View>
//                         );
//                     })}

//                     <View style={styles.divider} />

//                     <View style={styles.totalRow}>
//                         <Text style={styles.totalLabel}>Total Amount</Text>
//                         <Text style={styles.totalAmount}>
//                             {formatPrice(selectedOrder.totalAmount)}
//                         </Text>
//                     </View>
//                 </View>

//                 {address && (
//                     <View style={styles.orderCard}>
//                         <Text style={styles.sectionTitle}>
//                             Delivery Address
//                         </Text>

//                         <Detail
//                             label="Recipient"
//                             value={address.fullName || "-"}
//                         />

//                         <Detail
//                             label="Phone"
//                             value={address.phone || "-"}
//                         />

//                         <Detail
//                             label="Address"
//                             value={address.addressLine || "-"}
//                         />

//                         <Detail label="City" value={address.city || "-"} />

//                         <Detail label="State" value={address.state || "-"} />

//                         <Detail
//                             label="Postal Code"
//                             value={address.postalCode || "-"}
//                         />
//                     </View>
//                 )}

//                 <TouchableOpacity
//                     style={styles.primaryButton}
//                     onPress={() => setSelectedOrder(null)}
//                 >
//                     <Text style={styles.primaryButtonText}>
//                         Back to My Orders
//                     </Text>
//                 </TouchableOpacity>
//             </ScrollView>
//         );
//     }

//     if (loading) {
//         return (
//             <View style={styles.centerContainer}>
//                 <ActivityIndicator size="large" color="#1E3A8A" />
//                 <Text style={styles.loadingText}>Loading your orders...</Text>
//             </View>
//         );
//     }

//     return (
//         <View style={styles.screen}>
//             <View style={styles.pageHeader}>
//                 <Text style={styles.pageTitle}>My Orders</Text>
//                 <Text style={styles.pageSubtitle}>
//                     View your purchases and track their status.
//                 </Text>
//             </View>

//             <FlatList
//                 data={orders}
//                 keyExtractor={(item) => item._id}
//                 renderItem={renderOrder}
//                 contentContainerStyle={[
//                     styles.listContent,
//                     orders.length === 0 && styles.emptyListContent,
//                 ]}
//                 refreshControl={
//                     <RefreshControl
//                         refreshing={refreshing}
//                         onRefresh={() => fetchOrders(true)}
//                         colors={["#1E3A8A"]}
//                     />
//                 }
//                 ListEmptyComponent={
//                     <View style={styles.emptyContainer}>
//                         <Text style={styles.emptyTitle}>No orders yet</Text>

//                         <Text style={styles.emptyMessage}>
//                             Products you order will appear here with their
//                             delivery status.
//                         </Text>

//                         <TouchableOpacity
//                             style={styles.primaryButton}
//                             onPress={() => router.replace("/home")}
//                         >
//                             <Text style={styles.primaryButtonText}>
//                                 Start Shopping
//                             </Text>
//                         </TouchableOpacity>
//                     </View>
//                 }
//             />
//         </View>
//     );
// }

// function Detail({
//     label,
//     value,
// }: {
//     label: string;
//     value: string;
// }) {
//     return (
//         <View style={styles.detailLine}>
//             <Text style={styles.detailLabel}>{label}</Text>
//             <Text style={styles.detailValue}>{value}</Text>
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     screen: {
//         flex: 1,
//         backgroundColor: "#F5F7FB",
//     },
//     pageHeader: {
//         paddingHorizontal: 20,
//         paddingTop: 20,
//         paddingBottom: 12,
//     },
//     pageTitle: {
//         fontSize: 25,
//         fontWeight: "700",
//         color: "#172554",
//     },
//     pageSubtitle: {
//         fontSize: 14,
//         lineHeight: 20,
//         color: "#64748B",
//         marginTop: 6,
//     },
//     listContent: {
//         padding: 16,
//         paddingTop: 6,
//         paddingBottom: 32,
//     },
//     emptyListContent: {
//         flexGrow: 1,
//         justifyContent: "center",
//     },
//     orderCard: {
//         backgroundColor: "#FFFFFF",
//         borderRadius: 12,
//         padding: 16,
//         marginBottom: 14,
//         borderWidth: 1,
//         borderColor: "#E2E8F0",
//     },
//     orderHeader: {
//         flexDirection: "row",
//         justifyContent: "space-between",
//         alignItems: "flex-start",
//         gap: 10,
//     },
//     orderHeaderInfo: {
//         flex: 1,
//     },
//     orderId: {
//         fontSize: 14,
//         fontWeight: "700",
//         color: "#172554",
//     },
//     orderDate: {
//         fontSize: 12,
//         color: "#64748B",
//         marginTop: 6,
//     },
//     statusBadge: {
//         paddingHorizontal: 10,
//         paddingVertical: 6,
//         borderRadius: 20,
//         alignSelf: "flex-start",
//     },
//     statusText: {
//         fontSize: 12,
//         fontWeight: "700",
//     },
//     divider: {
//         height: 1,
//         backgroundColor: "#E2E8F0",
//         marginVertical: 14,
//     },
//     productRow: {
//         flexDirection: "row",
//         alignItems: "flex-start",
//         marginBottom: 14,
//     },
//     productImage: {
//         width: 78,
//         height: 82,
//         borderRadius: 8,
//         backgroundColor: "#FFFFFF",
//     },
//     imagePlaceholder: {
//         width: 78,
//         height: 82,
//         borderRadius: 8,
//         backgroundColor: "#F1F5F9",
//         alignItems: "center",
//         justifyContent: "center",
//     },
//     placeholderText: {
//         fontSize: 10,
//         color: "#64748B",
//     },
//     productInfo: {
//         flex: 1,
//         marginLeft: 12,
//         paddingTop: 4,
//     },
//     productName: {
//         fontSize: 14,
//         fontWeight: "700",
//         color: "#172554",
//         marginBottom: 6,
//     },
//     productMeta: {
//         fontSize: 12,
//         color: "#64748B",
//         marginBottom: 5,
//     },
//     productPrice: {
//         fontSize: 13,
//         fontWeight: "700",
//         color: "#1E3A8A",
//         marginTop: 3,
//     },
//     orderFooter: {
//         flexDirection: "row",
//         justifyContent: "space-between",
//         alignItems: "center",
//         gap: 8,
//     },
//     totalLabel: {
//         fontSize: 12,
//         color: "#64748B",
//         marginBottom: 5,
//     },
//     totalAmount: {
//         fontSize: 18,
//         fontWeight: "700",
//         color: "#172554",
//     },
//     viewDetails: {
//         fontSize: 13,
//         fontWeight: "600",
//         color: "#1E3A8A",
//     },
//     centerContainer: {
//         flex: 1,
//         alignItems: "center",
//         justifyContent: "center",
//         backgroundColor: "#F5F7FB",
//     },
//     loadingText: {
//         marginTop: 12,
//         color: "#64748B",
//         fontSize: 14,
//     },
//     emptyContainer: {
//         alignItems: "center",
//         paddingHorizontal: 20,
//     },
//     emptyTitle: {
//         fontSize: 20,
//         fontWeight: "700",
//         color: "#172554",
//         textAlign: "center",
//     },
//     emptyMessage: {
//         fontSize: 14,
//         lineHeight: 21,
//         color: "#64748B",
//         textAlign: "center",
//         marginTop: 10,
//         marginBottom: 22,
//     },
//     primaryButton: {
//         backgroundColor: "#1E3A8A",
//         paddingVertical: 14,
//         paddingHorizontal: 20,
//         borderRadius: 10,
//         alignItems: "center",
//         justifyContent: "center",
//         marginTop: 8,
//     },
//     primaryButtonText: {
//         fontSize: 14,
//         fontWeight: "700",
//         color: "#FFFFFF",
//     },
//     detailsContent: {
//         padding: 16,
//         paddingBottom: 32,
//     },
//     backButton: {
//         alignSelf: "flex-start",
//         paddingVertical: 8,
//         marginBottom: 14,
//     },
//     backText: {
//         fontSize: 15,
//         color: "#1E3A8A",
//         fontWeight: "600",
//     },
//     sectionTitle: {
//         fontSize: 17,
//         fontWeight: "700",
//         color: "#172554",
//         marginBottom: 12,
//     },
//     detailLine: {
//         flexDirection: "row",
//         justifyContent: "space-between",
//         alignItems: "flex-start",
//         gap: 12,
//         paddingVertical: 10,
//         borderBottomWidth: 1,
//         borderBottomColor: "#F1F5F9",
//     },
//     detailLabel: {
//         flex: 1,
//         fontSize: 13,
//         color: "#64748B",
//     },
//     detailValue: {
//         flex: 1.3,
//         fontSize: 13,
//         lineHeight: 19,
//         fontWeight: "600",
//         color: "#172554",
//         textAlign: "right",
//     },
//     totalRow: {
//         flexDirection: "row",
//         justifyContent: "space-between",
//         alignItems: "center",
//         gap: 10,
//         marginTop: 6,
//     },
// });



import { useCallback, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    FlatList,
    Image,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect, useRouter } from "expo-router";
import API_URL from "../constants/api";

type OrderItem = {
    product?: string | { _id?: string; name?: string; image?: string };
    productId?: string;
    name?: string;
    image?: string;
    price: number;
    quantity: number;
};

type Order = {
    _id: string;
    orderId?: string;
    items: OrderItem[];
    totalAmount: number;
    orderStatus: string;
    paymentStatus?: string;
    paymentMethod?: string;
    deliveryAddress?: {
        fullName?: string;
        phone?: string;
        addressLine?: string;
        city?: string;
        state?: string;
        postalCode?: string;
    };
    createdAt?: string;
};

const API_BASE_URL = API_URL.trim().replace(/\/+$/, "");

async function parseResponse(response: Response): Promise<any> {
    const text = await response.text();

    if (!text.trim()) return {};

    try {
        return JSON.parse(text);
    } catch {
        throw new Error("The server returned an invalid response.");
    }
}

function extractOrders(data: any): Order[] {
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.orders)) return data.orders;
    if (Array.isArray(data?.data)) return data.data;
    if (Array.isArray(data?.data?.orders)) return data.data.orders;
    return [];
}

export default function MyOrders() {
    const router = useRouter();

    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [cancelling, setCancelling] = useState(false);
    const [loadError, setLoadError] = useState("");

    const fetchOrders = useCallback(async (isRefresh = false) => {
        if (isRefresh) {
            setRefreshing(true);
        } else {
            setLoading(true);
        }

        try {
            const token = (await AsyncStorage.getItem("token"))?.trim();

            if (!token) {
                setOrders([]);
                router.replace("/auth/login");
                return;
            }

            const response = await fetch(
                `${API_BASE_URL}/api/orders/my-orders`,
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                }
            );

            const data = await parseResponse(response);

            if (response.status === 401 || response.status === 403) {
                await AsyncStorage.multiRemove(["token", "role"]);
                setOrders([]);
                router.replace("/auth/login");
                return;
            }

            if (!response.ok) {
                throw new Error(
                    data?.message || "Unable to load your orders."
                );
            }

            setOrders(extractOrders(data));
            setLoadError("");
        } catch (error) {
            const message =
                error instanceof Error
                    ? error.message
                    : "Please check your connection and try again.";

            setLoadError(message);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [router]);

    useFocusEffect(
        useCallback(() => {
            void fetchOrders();
        }, [fetchOrders])
    );

    const performCancelOrder = async (order: Order) => {
        if (cancelling) return;

        setCancelling(true);

        try {
            const token = (await AsyncStorage.getItem("token"))?.trim();

            if (!token) {
                router.replace("/auth/login");
                return;
            }

            const response = await fetch(
                `${API_BASE_URL}/api/orders/${order._id}/cancel`,
                {
                    method: "PATCH",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                }
            );

            const data = await parseResponse(response);

            if (response.status === 401 || response.status === 403) {
                await AsyncStorage.multiRemove(["token", "role"]);
                router.replace("/auth/login");
                return;
            }

            if (!response.ok) {
                throw new Error(
                    data?.message || "Unable to cancel this order."
                );
            }

            setSelectedOrder(null);
            await fetchOrders(true);

            Alert.alert(
                "Order cancelled",
                data?.message || "Your order has been cancelled successfully."
            );
        } catch (error) {
            Alert.alert(
                "Cancellation failed",
                error instanceof Error
                    ? error.message
                    : "Please try again."
            );
        } finally {
            setCancelling(false);
        }
    };

    const confirmCancelOrder = (order: Order) => {
        const status = (order.orderStatus || "Placed").toLowerCase();

        if (!["placed", "pending"].includes(status)) {
            Alert.alert(
                "Cannot cancel order",
                "This order can no longer be cancelled because its status has changed."
            );
            return;
        }

        Alert.alert(
            "Cancel Order?",
            "Are you sure you want to cancel this order?",
            [
                { text: "Keep Order", style: "cancel" },
                {
                    text: "Cancel Order",
                    style: "destructive",
                    onPress: () => void performCancelOrder(order),
                },
            ]
        );
    };

    const formatPrice = (price?: number) =>
        `₹${Number(price || 0).toLocaleString("en-IN")}`;

    const formatDate = (date?: string) => {
        if (!date) return "Date unavailable";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "Date unavailable";
        }

        return parsedDate.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    const getStatusColor = (status: string) => {
        switch (status.toLowerCase()) {
            case "placed":
            case "pending":
                return { background: "#FEF3C7", text: "#92400E" };
            case "confirmed":
                return { background: "#DBEAFE", text: "#1D4ED8" };
            case "shipped":
                return { background: "#EDE9FE", text: "#6D28D9" };
            case "delivered":
                return { background: "#DCFCE7", text: "#166534" };
            case "cancelled":
                return { background: "#FEE2E2", text: "#991B1B" };
            default:
                return { background: "#F1F5F9", text: "#475569" };
        }
    };

    const getOrderStatus = (order: Order) =>
        order.orderStatus || "Placed";

    const getProductName = (item: OrderItem) => {
        if (item.name) return item.name;

        if (typeof item.product === "object" && item.product?.name) {
            return item.product.name;
        }

        return "Product";
    };

    const getProductImage = (item: OrderItem) => {
        if (item.image) return item.image;

        if (typeof item.product === "object" && item.product?.image) {
            return item.product.image;
        }

        return undefined;
    };

    const renderProduct = (product: OrderItem, index: number, orderId: string) => {
        const image = getProductImage(product);

        return (
            <View key={`${orderId}-${index}`} style={styles.productRow}>
                {image ? (
                    <Image
                        source={{ uri: image }}
                        style={styles.productImage}
                        resizeMode="contain"
                    />
                ) : (
                    <View style={styles.imagePlaceholder}>
                        <Text style={styles.placeholderText}>No image</Text>
                    </View>
                )}

                <View style={styles.productInfo}>
                    <Text style={styles.productName}>
                        {getProductName(product)}
                    </Text>
                    <Text style={styles.productMeta}>
                        Quantity: {product.quantity}
                    </Text>
                    <Text style={styles.productPrice}>
                        {formatPrice(Number(product.price) * Number(product.quantity))}
                    </Text>
                </View>
            </View>
        );
    };

    const renderOrder = ({ item }: { item: Order }) => {
        const status = getOrderStatus(item);
        const statusColor = getStatusColor(status);

        return (
            <TouchableOpacity
                style={styles.orderCard}
                activeOpacity={0.85}
                onPress={() => setSelectedOrder(item)}
            >
                <View style={styles.orderHeader}>
                    <View style={styles.orderHeaderInfo}>
                        <Text style={styles.orderId}>
                            Order #{item.orderId || item._id}
                        </Text>
                        <Text style={styles.orderDate}>
                            {formatDate(item.createdAt)}
                        </Text>
                    </View>

                    <View
                        style={[
                            styles.statusBadge,
                            { backgroundColor: statusColor.background },
                        ]}
                    >
                        <Text style={[styles.statusText, { color: statusColor.text }]}>
                            {status}
                        </Text>
                    </View>
                </View>

                <View style={styles.divider} />

                {(item.items || []).map((product, index) =>
                    renderProduct(product, index, item._id)
                )}

                <View style={styles.divider} />

                <View style={styles.orderFooter}>
                    <View>
                        <Text style={styles.totalLabel}>Order Total</Text>
                        <Text style={styles.totalAmount}>
                            {formatPrice(item.totalAmount)}
                        </Text>
                    </View>
                    <Text style={styles.viewDetails}>View Details ›</Text>
                </View>
            </TouchableOpacity>
        );
    };

    if (loading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#1E3A8A" />
                <Text style={styles.loadingText}>Loading your orders...</Text>
            </View>
        );
    }

    if (selectedOrder) {
        const status = getOrderStatus(selectedOrder);
        const statusColor = getStatusColor(status);
        const address = selectedOrder.deliveryAddress;
        const canCancel = ["placed", "pending"].includes(status.toLowerCase());

        return (
            <ScrollView
                style={styles.screen}
                contentContainerStyle={styles.detailsContent}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={() => void fetchOrders(true)}
                    />
                }
            >
                <TouchableOpacity
                    onPress={() => setSelectedOrder(null)}
                    style={styles.backButton}
                >
                    <Text style={styles.backText}>‹ Back to My Orders</Text>
                </TouchableOpacity>

                <Text style={styles.pageTitle}>Order Details</Text>

                <View style={styles.orderCard}>
                    <Text style={styles.sectionTitle}>Order Information</Text>
                    <Detail
                        label="Order ID"
                        value={selectedOrder.orderId || selectedOrder._id}
                    />
                    <Detail
                        label="Order Date"
                        value={formatDate(selectedOrder.createdAt)}
                    />

                    <View style={styles.detailLine}>
                        <Text style={styles.detailLabel}>Order Status</Text>
                        <View
                            style={[
                                styles.statusBadge,
                                { backgroundColor: statusColor.background },
                            ]}
                        >
                            <Text style={[styles.statusText, { color: statusColor.text }]}>
                                {status}
                            </Text>
                        </View>
                    </View>

                    <Detail
                        label="Payment Method"
                        value={selectedOrder.paymentMethod || "Cash on Delivery"}
                    />
                    <Detail
                        label="Payment Status"
                        value={selectedOrder.paymentStatus || "Pending"}
                    />
                </View>

                <View style={styles.orderCard}>
                    <Text style={styles.sectionTitle}>Products Ordered</Text>

                    {(selectedOrder.items || []).map((product, index) => (
                        <View key={`${selectedOrder._id}-${index}`}>
                            {renderProduct(product, index, selectedOrder._id)}
                            <Text style={styles.productMeta}>
                                Unit price: {formatPrice(product.price)}
                            </Text>
                        </View>
                    ))}

                    <View style={styles.divider} />

                    <View style={styles.totalRow}>
                        <Text style={styles.totalLabel}>Total Amount</Text>
                        <Text style={styles.totalAmount}>
                            {formatPrice(selectedOrder.totalAmount)}
                        </Text>
                    </View>
                </View>

                {address && (
                    <View style={styles.orderCard}>
                        <Text style={styles.sectionTitle}>Delivery Address</Text>
                        <Detail label="Recipient" value={address.fullName || "-"} />
                        <Detail label="Phone" value={address.phone || "-"} />
                        <Detail label="Address" value={address.addressLine || "-"} />
                        <Detail label="City" value={address.city || "-"} />
                        <Detail label="State" value={address.state || "-"} />
                        <Detail label="Postal Code" value={address.postalCode || "-"} />
                    </View>
                )}

                {canCancel && (
                    <TouchableOpacity
                        style={[styles.cancelButton, cancelling && styles.disabledButton]}
                        onPress={() => confirmCancelOrder(selectedOrder)}
                        disabled={cancelling}
                    >
                        {cancelling ? (
                            <ActivityIndicator color="#FFFFFF" />
                        ) : (
                            <Text style={styles.cancelButtonText}>Cancel Order</Text>
                        )}
                    </TouchableOpacity>
                )}

                <TouchableOpacity
                    style={styles.primaryButton}
                    onPress={() => setSelectedOrder(null)}
                >
                    <Text style={styles.primaryButtonText}>Back to My Orders</Text>
                </TouchableOpacity>
            </ScrollView>
        );
    }

    return (
        <View style={styles.screen}>
            <View style={styles.pageHeader}>
                <Text style={styles.pageTitle}>My Orders</Text>
                <Text style={styles.pageSubtitle}>
                    View your purchases and track their status.
                </Text>
            </View>

            {loadError !== "" && (
                <View style={styles.errorContainer}>
                    <Text style={styles.errorText}>{loadError}</Text>
                    <TouchableOpacity
                        style={styles.retryButton}
                        onPress={() => void fetchOrders()}
                    >
                        <Text style={styles.retryText}>Try Again</Text>
                    </TouchableOpacity>
                </View>
            )}

            <FlatList
                data={orders}
                keyExtractor={(item) => item._id}
                renderItem={renderOrder}
                contentContainerStyle={[
                    styles.listContent,
                    orders.length === 0 && styles.emptyListContent,
                ]}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={() => void fetchOrders(true)}
                        colors={["#1E3A8A"]}
                    />
                }
                ListEmptyComponent={
                    !loadError ? (
                        <View style={styles.emptyContainer}>
                            <Text style={styles.emptyTitle}>No orders yet</Text>
                            <Text style={styles.emptyMessage}>
                                Products you order will appear here with their delivery status.
                            </Text>
                            <TouchableOpacity
                                style={styles.primaryButton}
                                onPress={() => router.replace("/home")}
                            >
                                <Text style={styles.primaryButtonText}>Start Shopping</Text>
                            </TouchableOpacity>
                        </View>
                    ) : null
                }
            />
        </View>
    );
}

function Detail({ label, value }: { label: string; value: string }) {
    return (
        <View style={styles.detailLine}>
            <Text style={styles.detailLabel}>{label}</Text>
            <Text style={styles.detailValue}>{value}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: "#F5F7FB" },
    pageHeader: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 12 },
    pageTitle: { fontSize: 25, fontWeight: "700", color: "#172554" },
    pageSubtitle: { fontSize: 14, lineHeight: 20, color: "#64748B", marginTop: 6 },
    listContent: { padding: 16, paddingTop: 6, paddingBottom: 32 },
    emptyListContent: { flexGrow: 1, justifyContent: "center" },
    orderCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        padding: 16,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: "#E2E8F0",
    },
    orderHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", gap: 10 },
    orderHeaderInfo: { flex: 1 },
    orderId: { fontSize: 14, fontWeight: "700", color: "#172554" },
    orderDate: { fontSize: 12, color: "#64748B", marginTop: 6 },
    statusBadge: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20, alignSelf: "flex-start" },
    statusText: { fontSize: 12, fontWeight: "700" },
    divider: { height: 1, backgroundColor: "#E2E8F0", marginVertical: 14 },
    productRow: { flexDirection: "row", alignItems: "flex-start", marginBottom: 14 },
    productImage: { width: 78, height: 82, borderRadius: 8, backgroundColor: "#FFFFFF" },
    imagePlaceholder: { width: 78, height: 82, borderRadius: 8, backgroundColor: "#F1F5F9", alignItems: "center", justifyContent: "center" },
    placeholderText: { fontSize: 10, color: "#64748B" },
    productInfo: { flex: 1, marginLeft: 12, paddingTop: 4 },
    productName: { fontSize: 14, fontWeight: "700", color: "#172554", marginBottom: 6 },
    productMeta: { fontSize: 12, color: "#64748B", marginBottom: 5 },
    productPrice: { fontSize: 13, fontWeight: "700", color: "#1E3A8A", marginTop: 3 },
    orderFooter: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 8 },
    totalLabel: { fontSize: 12, color: "#64748B", marginBottom: 5 },
    totalAmount: { fontSize: 18, fontWeight: "700", color: "#172554" },
    viewDetails: { fontSize: 13, fontWeight: "600", color: "#1E3A8A" },
    centerContainer: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#F5F7FB" },
    loadingText: { marginTop: 12, color: "#64748B", fontSize: 14 },
    emptyContainer: { alignItems: "center", paddingHorizontal: 20 },
    emptyTitle: { fontSize: 20, fontWeight: "700", color: "#172554", textAlign: "center" },
    emptyMessage: { fontSize: 14, lineHeight: 21, color: "#64748B", textAlign: "center", marginTop: 10, marginBottom: 22 },
    primaryButton: { backgroundColor: "#1E3A8A", paddingVertical: 14, paddingHorizontal: 20, borderRadius: 10, alignItems: "center", justifyContent: "center", marginTop: 8 },
    primaryButtonText: { fontSize: 14, fontWeight: "700", color: "#FFFFFF" },
    cancelButton: { backgroundColor: "#DC2626", paddingVertical: 14, paddingHorizontal: 20, borderRadius: 10, alignItems: "center", justifyContent: "center", marginTop: 8 },
    cancelButtonText: { fontSize: 14, fontWeight: "700", color: "#FFFFFF" },
    disabledButton: { opacity: 0.6 },
    detailsContent: { padding: 16, paddingBottom: 32 },
    backButton: { alignSelf: "flex-start", paddingVertical: 8, marginBottom: 14 },
    backText: { fontSize: 15, color: "#1E3A8A", fontWeight: "600" },
    sectionTitle: { fontSize: 17, fontWeight: "700", color: "#172554", marginBottom: 12 },
    detailLine: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", gap: 12, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: "#F1F5F9" },
    detailLabel: { flex: 1, fontSize: 13, color: "#64748B" },
    detailValue: { flex: 1.3, fontSize: 13, lineHeight: 19, fontWeight: "600", color: "#172554", textAlign: "right" },
    totalRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 10, marginTop: 6 },
    errorContainer: { marginHorizontal: 16, marginBottom: 10, padding: 12, borderRadius: 8, backgroundColor: "#FEF2F2" },
    errorText: { color: "#B91C1C", fontSize: 13 },
    retryButton: { alignSelf: "flex-start", marginTop: 8, paddingVertical: 6 },
    retryText: { color: "#1E3A8A", fontWeight: "700" },
});
