
// import { useCallback, useEffect, useState } from "react";
// import { useFocusEffect, router } from "expo-router";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import {
//     ActivityIndicator,
//     Alert,
//     RefreshControl,
//     ScrollView,
//     StyleSheet,
//     Text,
//     TouchableOpacity,
//     View,
// } from "react-native";
// import API_URL from "../../constants/api";

// type OrderItem = {
//     product: string;
//     name: string;
//     image?: string;
//     price: number;
//     quantity: number;
// };

// type SellerOrder = {
//     _id: string;
//     orderId: string;
//     items: OrderItem[];
//     sellerTotal: number;
//     orderStatus: string;
//     paymentMethod: string;
//     paymentStatus: string;
//     deliveryAddress: {
//         fullName: string;
//         phone: string;
//         addressLine: string;
//         city: string;
//         state: string;
//         postalCode: string;
//     };
//     createdAt: string;
//     sellerCanUpdateStatus: boolean;
// };

// const getNextStatus = (status: string) => {
//     switch (status) {
//         case "Placed":
//             return "Confirmed";
//         case "Confirmed":
//             return "Shipped";
//         case "Shipped":
//             return "Delivered";
//         default:
//             return null;
//     }
// };

// export default function SellerOrders() {
//     const [orders, setOrders] = useState<SellerOrder[]>([]);
//     const [loading, setLoading] = useState(true);
//     const [refreshing, setRefreshing] = useState(false);
//     const [updatingId, setUpdatingId] = useState("");
//     const [error, setError] = useState("");

//     const fetchOrders = useCallback(async (isRefresh = false) => {
//         try {
//             if (isRefresh) {
//                 setRefreshing(true);
//             } else {
//                 setLoading(true);
//             }

//             setError("");

//             const token = await AsyncStorage.getItem("token");

//             if (!token) {
//                 throw new Error("Please log in again to view seller orders.");
//             }

//             const response = await fetch(
//                 `${API_URL.trim()}/api/orders/seller`,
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
//                 throw new Error("Invalid response from the server.");
//             }

//             if (!response.ok) {
//                 throw new Error(
//                     data.message || "Unable to fetch seller orders."
//                 );
//             }

//             setOrders(Array.isArray(data.orders) ? data.orders : []);
//         } catch (err) {
//             setError(
//                 err instanceof Error
//                     ? err.message
//                     : "Unable to fetch seller orders."
//             );
//         } finally {
//             setLoading(false);
//             setRefreshing(false);
//         }
//     }, []);

//     useFocusEffect(
//         useCallback(() => {
//             fetchOrders();
//         }, [fetchOrders])
//     );

//     useEffect(() => {
//         // Initial loading is handled by useFocusEffect.
//     }, []);

//     const updateOrderStatus = async (order: SellerOrder) => {
//         const nextStatus = getNextStatus(order.orderStatus);

//         if (!nextStatus) {
//             Alert.alert("Order status", "This order cannot be updated further.");
//             return;
//         }

//         if (!order.sellerCanUpdateStatus) {
//             Alert.alert(
//                 "Cannot update order",
//                 "This order may contain products from multiple sellers. Its overall status cannot be changed independently."
//             );
//             return;
//         }

//         Alert.alert(
//             "Update order",
//             `Move order ${order.orderId} to ${nextStatus}?`,
//             [
//                 { text: "Cancel", style: "cancel" },
//                 {
//                     text: "Confirm",
//                     onPress: async () => {
//                         try {
//                             setUpdatingId(order._id);

//                             const token = await AsyncStorage.getItem("token");

//                             if (!token) {
//                                 throw new Error(
//                                     "Please log in again to update this order."
//                                 );
//                             }

//                             const response = await fetch(
//                                 `${API_URL.trim()}/api/orders/${order._id}/status`,
//                                 {
//                                     method: "PATCH",
//                                     headers: {
//                                         Authorization: `Bearer ${token}`,
//                                         "Content-Type": "application/json",
//                                     },
//                                     body: JSON.stringify({
//                                         orderStatus: nextStatus,
//                                     }),
//                                 }
//                             );

//                             const text = await response.text();
//                             let data: any;

//                             try {
//                                 data = JSON.parse(text);
//                             } catch {
//                                 throw new Error(
//                                     "Invalid response from the server."
//                                 );
//                             }

//                             if (!response.ok) {
//                                 throw new Error(
//                                     data.message || "Unable to update order."
//                                 );
//                             }

//                             Alert.alert(
//                                 "Success",
//                                 `Order status updated to ${nextStatus}.`
//                             );

//                             await fetchOrders(true);
//                         } catch (err) {
//                             Alert.alert(
//                                 "Update failed",
//                                 err instanceof Error
//                                     ? err.message
//                                     : "Unable to update order."
//                             );
//                         } finally {
//                             setUpdatingId("");
//                         }
//                     },
//                 },
//             ]
//         );
//     };

//     const formatDate = (date: string) => {
//         const parsedDate = new Date(date);

//         if (Number.isNaN(parsedDate.getTime())) {
//             return "Date unavailable";
//         }

//         return parsedDate.toLocaleString();
//     };

//     const getStatusColor = (status: string) => {
//         switch (status) {
//             case "Placed":
//                 return "#2563EB";
//             case "Confirmed":
//                 return "#7C3AED";
//             case "Shipped":
//                 return "#D97706";
//             case "Delivered":
//                 return "#15803D";
//             case "Cancelled":
//                 return "#DC2626";
//             default:
//                 return "#64748B";
//         }
//     };

//     return (
//         <ScrollView
//             style={styles.screen}
//             contentContainerStyle={styles.container}
//             refreshControl={
//                 <RefreshControl
//                     refreshing={refreshing}
//                     onRefresh={() => fetchOrders(true)}
//                 />
//             }
//         >
//             <View style={styles.header}>
//                 <TouchableOpacity
//                     onPress={() => router.back()}
//                     style={styles.backButton}
//                 >
//                     <Text style={styles.backText}>{"<"} Back</Text>
//                 </TouchableOpacity>

//                 <Text style={styles.title}>Manage Orders</Text>
//                 <Text style={styles.subtitle}>
//                     View and process orders for your products
//                 </Text>
//             </View>

//             <View style={styles.summaryCard}>
//                 <Text style={styles.summaryLabel}>Total Orders</Text>
//                 <Text style={styles.summaryNumber}>{orders.length}</Text>
//             </View>

//             {loading ? (
//                 <View style={styles.center}>
//                     <ActivityIndicator size="large" color="#1E3A8A" />
//                     <Text style={styles.loadingText}>Loading orders...</Text>
//                 </View>
//             ) : error ? (
//                 <View style={styles.errorCard}>
//                     <Text style={styles.errorTitle}>Unable to load orders</Text>
//                     <Text style={styles.errorText}>{error}</Text>

//                     <TouchableOpacity
//                         style={styles.primaryButton}
//                         onPress={() => fetchOrders()}
//                     >
//                         <Text style={styles.primaryButtonText}>Try Again</Text>
//                     </TouchableOpacity>
//                 </View>
//             ) : orders.length === 0 ? (
//                 <View style={styles.emptyCard}>
//                     <Text style={styles.emptyTitle}>No orders yet</Text>
//                     <Text style={styles.emptyText}>
//                         Orders containing your products will appear here.
//                     </Text>

//                     <TouchableOpacity
//                         style={styles.secondaryButton}
//                         onPress={() => fetchOrders(true)}
//                     >
//                         <Text style={styles.secondaryButtonText}>
//                             Refresh Orders
//                         </Text>
//                     </TouchableOpacity>
//                 </View>
//             ) : (
//                 orders.map((order) => {
//                     const nextStatus = getNextStatus(order.orderStatus);
//                     const isUpdating = updatingId === order._id;

//                     return (
//                         <View key={order._id} style={styles.orderCard}>
//                             <View style={styles.orderHeader}>
//                                 <View style={styles.orderHeaderInfo}>
//                                     <Text style={styles.orderId}>
//                                         {order.orderId}
//                                     </Text>
//                                     <Text style={styles.orderDate}>
//                                         {formatDate(order.createdAt)}
//                                     </Text>
//                                 </View>

//                                 <View
//                                     style={[
//                                         styles.statusBadge,
//                                         {
//                                             backgroundColor: getStatusColor(
//                                                 order.orderStatus
//                                             ),
//                                         },
//                                     ]}
//                                 >
//                                     <Text style={styles.statusText}>
//                                         {order.orderStatus}
//                                     </Text>
//                                 </View>
//                             </View>

//                             <View style={styles.divider} />

//                             <Text style={styles.sectionTitle}>
//                                 Your Products
//                             </Text>

//                             {order.items.map((item, index) => (
//                                 <View
//                                     key={`${order._id}-${item.product}-${index}`}
//                                     style={styles.productRow}
//                                 >
//                                     <View style={styles.productInfo}>
//                                         <Text style={styles.productName}>
//                                             {item.name}
//                                         </Text>
//                                         <Text style={styles.productQuantity}>
//                                             Quantity: {item.quantity}
//                                         </Text>
//                                     </View>

//                                     <Text style={styles.productPrice}>
//                                         ₹
//                                         {(
//                                             Number(item.price) *
//                                             Number(item.quantity)
//                                         ).toFixed(2)}
//                                     </Text>
//                                 </View>
//                             ))}

//                             <View style={styles.totalRow}>
//                                 <Text style={styles.totalLabel}>
//                                     Your Total
//                                 </Text>
//                                 <Text style={styles.totalAmount}>
//                                     ₹{Number(order.sellerTotal || 0).toFixed(2)}
//                                 </Text>
//                             </View>

//                             <View style={styles.divider} />

//                             <Text style={styles.sectionTitle}>
//                                 Delivery Details
//                             </Text>
//                             <Text style={styles.detailText}>
//                                 {order.deliveryAddress?.fullName}
//                             </Text>
//                             <Text style={styles.detailText}>
//                                 {order.deliveryAddress?.phone}
//                             </Text>
//                             <Text style={styles.detailText}>
//                                 {order.deliveryAddress?.addressLine}
//                             </Text>
//                             <Text style={styles.detailText}>
//                                 {order.deliveryAddress?.city},{" "}
//                                 {order.deliveryAddress?.state} -{" "}
//                                 {order.deliveryAddress?.postalCode}
//                             </Text>

//                             <View style={styles.paymentRow}>
//                                 <Text style={styles.paymentLabel}>
//                                     Payment: {order.paymentMethod}
//                                 </Text>
//                                 <Text style={styles.paymentLabel}>
//                                     {order.paymentStatus}
//                                 </Text>
//                             </View>

//                             {!order.sellerCanUpdateStatus &&
//                                 order.orderStatus !== "Cancelled" && (
//                                     <Text style={styles.warningText}>
//                                         This order contains products that
//                                         cannot be processed independently.
//                                     </Text>
//                                 )}

//                             {nextStatus && (
//                                 <TouchableOpacity
//                                     style={[
//                                         styles.primaryButton,
//                                         (!order.sellerCanUpdateStatus ||
//                                             isUpdating) &&
//                                         styles.disabledButton,
//                                     ]}
//                                     disabled={
//                                         !order.sellerCanUpdateStatus ||
//                                         isUpdating
//                                     }
//                                     onPress={() => updateOrderStatus(order)}
//                                 >
//                                     {isUpdating ? (
//                                         <ActivityIndicator color="#FFFFFF" />
//                                     ) : (
//                                         <Text style={styles.primaryButtonText}>
//                                             {order.orderStatus === "Placed"
//                                                 ? "Confirm Order"
//                                                 : order.orderStatus === "Confirmed"
//                                                     ? "Mark as Shipped"
//                                                     : "Mark as Delivered"}
//                                         </Text>
//                                     )}
//                                 </TouchableOpacity>
//                             )}

//                             {order.orderStatus === "Delivered" && (
//                                 <Text style={styles.completedText}>
//                                     This order has been delivered.
//                                 </Text>
//                             )}

//                             {order.orderStatus === "Cancelled" && (
//                                 <Text style={styles.cancelledText}>
//                                     This order was cancelled by the buyer.
//                                 </Text>
//                             )}
//                         </View>
//                     );
//                 })
//             )}
//         </ScrollView>
//     );
// }

// const styles = StyleSheet.create({
//     screen: {
//         flex: 1,
//         backgroundColor: "#F5F7FB",
//     },
//     container: {
//         padding: 20,
//         paddingBottom: 36,
//     },
//     header: {
//         backgroundColor: "#1E3A8A",
//         padding: 22,
//         borderRadius: 16,
//         marginBottom: 20,
//     },
//     backButton: {
//         alignSelf: "flex-start",
//         marginBottom: 18,
//         paddingVertical: 4,
//     },
//     backText: {
//         color: "#DBEAFE",
//         fontSize: 15,
//         fontWeight: "600",
//     },
//     title: {
//         color: "#FFFFFF",
//         fontSize: 27,
//         fontWeight: "700",
//         marginBottom: 8,
//     },
//     subtitle: {
//         color: "#DBEAFE",
//         fontSize: 14,
//         lineHeight: 21,
//     },
//     summaryCard: {
//         backgroundColor: "#FFFFFF",
//         borderRadius: 14,
//         padding: 20,
//         marginBottom: 20,
//         elevation: 2,
//         borderWidth: 1,
//         borderColor: "#E2E8F0",
//     },
//     summaryLabel: {
//         color: "#64748B",
//         fontSize: 14,
//     },
//     summaryNumber: {
//         color: "#1E3A8A",
//         fontSize: 30,
//         fontWeight: "700",
//         marginTop: 6,
//     },
//     center: {
//         alignItems: "center",
//         paddingVertical: 50,
//     },
//     loadingText: {
//         color: "#64748B",
//         marginTop: 12,
//         fontSize: 14,
//     },
//     errorCard: {
//         padding: 20,
//         backgroundColor: "#FEF2F2",
//         borderRadius: 14,
//         borderWidth: 1,
//         borderColor: "#FECACA",
//     },
//     errorTitle: {
//         fontSize: 17,
//         fontWeight: "700",
//         color: "#991B1B",
//         marginBottom: 8,
//     },
//     errorText: {
//         color: "#B91C1C",
//         fontSize: 14,
//         marginBottom: 16,
//     },
//     emptyCard: {
//         backgroundColor: "#FFFFFF",
//         borderRadius: 14,
//         padding: 24,
//         alignItems: "center",
//         borderWidth: 1,
//         borderColor: "#E2E8F0",
//     },
//     emptyTitle: {
//         fontSize: 19,
//         fontWeight: "700",
//         color: "#1E293B",
//         marginBottom: 8,
//     },
//     emptyText: {
//         fontSize: 14,
//         lineHeight: 21,
//         color: "#64748B",
//         textAlign: "center",
//         marginBottom: 18,
//     },
//     orderCard: {
//         backgroundColor: "#FFFFFF",
//         padding: 18,
//         borderRadius: 16,
//         marginBottom: 18,
//         borderWidth: 1,
//         borderColor: "#E2E8F0",
//         elevation: 2,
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
//         color: "#1E293B",
//         fontSize: 16,
//         fontWeight: "700",
//         marginBottom: 6,
//     },
//     orderDate: {
//         color: "#64748B",
//         fontSize: 12,
//     },
//     statusBadge: {
//         paddingHorizontal: 10,
//         paddingVertical: 7,
//         borderRadius: 20,
//     },
//     statusText: {
//         color: "#FFFFFF",
//         fontSize: 12,
//         fontWeight: "700",
//     },
//     divider: {
//         height: 1,
//         backgroundColor: "#E2E8F0",
//         marginVertical: 16,
//     },
//     sectionTitle: {
//         color: "#1E293B",
//         fontSize: 15,
//         fontWeight: "700",
//         marginBottom: 12,
//     },
//     productRow: {
//         flexDirection: "row",
//         alignItems: "flex-start",
//         justifyContent: "space-between",
//         paddingVertical: 9,
//         gap: 12,
//     },
//     productInfo: {
//         flex: 1,
//     },
//     productName: {
//         color: "#1E293B",
//         fontSize: 14,
//         fontWeight: "600",
//     },
//     productQuantity: {
//         color: "#64748B",
//         fontSize: 13,
//         marginTop: 5,
//     },
//     productPrice: {
//         color: "#1E3A8A",
//         fontSize: 14,
//         fontWeight: "700",
//     },
//     totalRow: {
//         flexDirection: "row",
//         justifyContent: "space-between",
//         alignItems: "center",
//         paddingTop: 14,
//         marginTop: 6,
//         borderTopWidth: 1,
//         borderTopColor: "#E2E8F0",
//     },
//     totalLabel: {
//         color: "#475569",
//         fontSize: 14,
//         fontWeight: "600",
//     },
//     totalAmount: {
//         color: "#1E3A8A",
//         fontSize: 19,
//         fontWeight: "700",
//     },
//     detailText: {
//         color: "#475569",
//         fontSize: 13,
//         lineHeight: 20,
//         marginBottom: 3,
//     },
//     paymentRow: {
//         flexDirection: "row",
//         justifyContent: "space-between",
//         flexWrap: "wrap",
//         gap: 8,
//         marginTop: 14,
//         marginBottom: 16,
//     },
//     paymentLabel: {
//         color: "#475569",
//         fontSize: 12,
//         fontWeight: "600",
//     },
//     primaryButton: {
//         backgroundColor: "#1E3A8A",
//         minHeight: 46,
//         justifyContent: "center",
//         alignItems: "center",
//         paddingVertical: 12,
//         paddingHorizontal: 16,
//         borderRadius: 10,
//         marginTop: 12,
//     },
//     primaryButtonText: {
//         color: "#FFFFFF",
//         fontSize: 14,
//         fontWeight: "700",
//     },
//     secondaryButton: {
//         borderWidth: 1,
//         borderColor: "#1E3A8A",
//         paddingVertical: 11,
//         paddingHorizontal: 16,
//         borderRadius: 9,
//     },
//     secondaryButtonText: {
//         color: "#1E3A8A",
//         fontWeight: "700",
//         fontSize: 14,
//     },
//     disabledButton: {
//         backgroundColor: "#94A3B8",
//     },
//     warningText: {
//         color: "#B45309",
//         fontSize: 12,
//         lineHeight: 18,
//         marginTop: 12,
//     },
//     completedText: {
//         color: "#15803D",
//         fontSize: 13,
//         fontWeight: "600",
//         marginTop: 12,
//     },
//     cancelledText: {
//         color: "#B91C1C",
//         fontSize: 13,
//         fontWeight: "600",
//         marginTop: 12,
//     },
// });

// import { useCallback, useState } from "react";
// import { useFocusEffect, router } from "expo-router";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import {
//     ActivityIndicator,
//     Alert,
//     RefreshControl,
//     ScrollView,
//     StyleSheet,
//     Text,
//     TouchableOpacity,
//     View,
// } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import API_URL from "../../constants/api";

// type OrderItem = {
//     product: string;
//     name: string;
//     image?: string;
//     price: number;
//     quantity: number;
// };

// type SellerOrder = {
//     _id: string;
//     orderId?: string;
//     items: OrderItem[];
//     sellerTotal: number;
//     orderStatus: string;
//     paymentMethod?: string;
//     paymentStatus?: string;
//     deliveryAddress?: {
//         fullName?: string;
//         phone?: string;
//         address?: string;
//         city?: string;
//         state?: string;
//         pincode?: string;
//     } | string;
//     createdAt?: string;
//     sellerCanUpdateStatus?: boolean;
// };

// type OrdersResponse = {
//     message?: string;
//     orders?: SellerOrder[];
//     data?: SellerOrder[] | { orders?: SellerOrder[] };
// };

// const getNextStatus = (status: string): string | null => {
//     switch (status.toLowerCase()) {
//         case "placed":
//             return "Confirmed";
//         case "confirmed":
//             return "Shipped";
//         case "shipped":
//             return "Delivered";
//         default:
//             return null;
//     }
// };

// const formatCurrency = (amount: number) => {
//     const value = Number(amount);
//     return `₹${(Number.isFinite(value) ? value : 0).toFixed(2)}`;
// };

// const formatDate = (date?: string) => {
//     if (!date) return "Date unavailable";

//     const parsedDate = new Date(date);

//     if (Number.isNaN(parsedDate.getTime())) {
//         return "Date unavailable";
//     }

//     return parsedDate.toLocaleString();
// };

// const getAddressText = (
//     address: SellerOrder["deliveryAddress"]
// ): string => {
//     if (!address) return "Delivery address unavailable";
//     if (typeof address === "string") return address;

//     return [
//         address.fullName,
//         address.phone,
//         address.address,
//         address.city,
//         address.state,
//         address.pincode,
//     ]
//         .filter(Boolean)
//         .join(", ");
// };

// const getStatusColor = (status: string) => {
//     switch (status.toLowerCase()) {
//         case "placed":
//             return "#D97706";
//         case "confirmed":
//             return "#2563EB";
//         case "shipped":
//             return "#7C3AED";
//         case "delivered":
//             return "#15803D";
//         case "cancelled":
//             return "#DC2626";
//         default:
//             return "#64748B";
//     }
// };

// export default function SellerOrdersScreen() {
//     const [orders, setOrders] = useState<SellerOrder[]>([]);
//     const [loading, setLoading] = useState(true);
//     const [refreshing, setRefreshing] = useState(false);
//     const [error, setError] = useState("");
//     const [updatingId, setUpdatingId] = useState<string | null>(null);

//     const handleSessionExpired = useCallback(async () => {
//         await AsyncStorage.multiRemove(["token", "role"]);

//         Alert.alert(
//             "Session expired",
//             "Please log in again to manage your orders.",
//             [
//                 {
//                     text: "OK",
//                     onPress: () => router.replace("/auth/login"),
//                 },
//             ]
//         );
//     }, []);

//     const fetchOrders = useCallback(
//         async (isRefresh = false) => {
//             if (isRefresh) {
//                 setRefreshing(true);
//             } else {
//                 setLoading(true);
//             }

//             setError("");

//             try {
//                 const token = await AsyncStorage.getItem("token");

//                 if (!token) {
//                     await handleSessionExpired();
//                     return;
//                 }

//                 const response = await fetch(
//                     `${API_URL.trim()}/api/orders/seller`,
//                     {
//                         method: "GET",
//                         headers: {
//                             Authorization: `Bearer ${token}`,
//                             Accept: "application/json",
//                         },
//                     }
//                 );

//                 const responseText = await response.text();

//                 let result: OrdersResponse = {};

//                 if (responseText) {
//                     try {
//                         result = JSON.parse(responseText) as OrdersResponse;
//                     } catch {
//                         throw new Error("The server returned an invalid response.");
//                     }
//                 }

//                 if (response.status === 401 || response.status === 403) {
//                     await handleSessionExpired();
//                     return;
//                 }

//                 if (!response.ok) {
//                     throw new Error(
//                         result.message || "Unable to load your orders."
//                     );
//                 }

//                 let receivedOrders: SellerOrder[] = [];

//                 if (Array.isArray(result.orders)) {
//                     receivedOrders = result.orders;
//                 } else if (Array.isArray(result.data)) {
//                     receivedOrders = result.data;
//                 } else if (
//                     result.data &&
//                     !Array.isArray(result.data) &&
//                     Array.isArray(result.data.orders)
//                 ) {
//                     receivedOrders = result.data.orders;
//                 }

//                 setOrders(receivedOrders);
//             } catch (err) {
//                 const message =
//                     err instanceof Error
//                         ? err.message
//                         : "Something went wrong while loading orders.";

//                 setError(message);
//             } finally {
//                 setLoading(false);
//                 setRefreshing(false);
//             }
//         },
//         [handleSessionExpired]
//     );

//     useFocusEffect(
//         useCallback(() => {
//             fetchOrders();
//         }, [fetchOrders])
//     );

//     const confirmStatusUpdate = (order: SellerOrder) => {
//         if (updatingId) return;

//         const nextStatus = getNextStatus(order.orderStatus);

//         if (!nextStatus) {
//             Alert.alert(
//                 "Status unavailable",
//                 "This order cannot be moved to another status."
//             );
//             return;
//         }

//         if (order.sellerCanUpdateStatus === false) {
//             Alert.alert(
//                 "Update unavailable",
//                 "You cannot update the status of this order."
//             );
//             return;
//         }

//         Alert.alert(
//             "Update order status",
//             `Change this order from ${order.orderStatus} to ${nextStatus}?`,
//             [
//                 {
//                     text: "Cancel",
//                     style: "cancel",
//                 },
//                 {
//                     text: "Confirm",
//                     onPress: () => {
//                         void updateOrderStatus(order, nextStatus);
//                     },
//                 },
//             ]
//         );
//     };

//     const updateOrderStatus = async (
//         order: SellerOrder,
//         nextStatus: string
//     ) => {
//         if (updatingId) return;

//         setUpdatingId(order._id);

//         try {
//             const token = await AsyncStorage.getItem("token");

//             if (!token) {
//                 await handleSessionExpired();
//                 return;
//             }

//             const response = await fetch(
//                 `${API_URL.trim()}/api/orders/${order._id}/status`,
//                 {
//                     method: "PATCH",
//                     headers: {
//                         Authorization: `Bearer ${token}`,
//                         Accept: "application/json",
//                         "Content-Type": "application/json",
//                     },
//                     body: JSON.stringify({
//                         orderStatus: nextStatus,
//                     }),
//                 }
//             );

//             const responseText = await response.text();

//             let result: { message?: string } = {};

//             if (responseText) {
//                 try {
//                     result = JSON.parse(responseText) as { message?: string };
//                 } catch {
//                     throw new Error("The server returned an invalid response.");
//                 }
//             }

//             if (response.status === 401 || response.status === 403) {
//                 await handleSessionExpired();
//                 return;
//             }

//             if (!response.ok) {
//                 throw new Error(
//                     result.message || "Unable to update the order status."
//                 );
//             }

//             // Update the current screen immediately.
//             setOrders((currentOrders) =>
//                 currentOrders.map((currentOrder) =>
//                     currentOrder._id === order._id
//                         ? { ...currentOrder, orderStatus: nextStatus }
//                         : currentOrder
//                 )
//             );

//             Alert.alert(
//                 "Success",
//                 `Order status updated to ${nextStatus}.`
//             );

//             // Reload the server data to keep the screen in sync.
//             await fetchOrders(true);
//         } catch (err) {
//             const message =
//                 err instanceof Error
//                     ? err.message
//                     : "Something went wrong while updating the order.";

//             Alert.alert("Update failed", message);
//         } finally {
//             setUpdatingId(null);
//         }
//     };

//     const renderOrder = (order: SellerOrder) => {
//         const nextStatus = getNextStatus(order.orderStatus);
//         const isUpdating = updatingId === order._id;
//         const canUpdate =
//             order.sellerCanUpdateStatus !== false && Boolean(nextStatus);

//         return (
//             <View key={order._id} style={styles.orderCard}>
//                 <View style={styles.orderHeader}>
//                     <View style={styles.orderHeading}>
//                         <Text style={styles.orderTitle}>
//                             Order #{order.orderId || order._id.slice(-8).toUpperCase()}
//                         </Text>

//                         <Text style={styles.orderDate}>
//                             {formatDate(order.createdAt)}
//                         </Text>
//                     </View>

//                     <View
//                         style={[
//                             styles.statusBadge,
//                             {
//                                 backgroundColor: `${getStatusColor(order.orderStatus)}15`,
//                             },
//                         ]}
//                     >
//                         <Text
//                             style={[
//                                 styles.statusText,
//                                 { color: getStatusColor(order.orderStatus) },
//                             ]}
//                         >
//                             {order.orderStatus}
//                         </Text>
//                     </View>
//                 </View>

//                 <View style={styles.sectionDivider} />

//                 <Text style={styles.sectionTitle}>Products</Text>

//                 {Array.isArray(order.items) && order.items.length > 0 ? (
//                     order.items.map((item, index) => (
//                         <View
//                             key={`${item.product || item.name}-${index}`}
//                             style={styles.productRow}
//                         >
//                             <View style={styles.productDetails}>
//                                 <Text style={styles.productName}>
//                                     {item.name || "Product"}
//                                 </Text>

//                                 <Text style={styles.productQuantity}>
//                                     Quantity: {item.quantity}
//                                 </Text>
//                             </View>

//                             <Text style={styles.productPrice}>
//                                 {formatCurrency(Number(item.price) * Number(item.quantity))}
//                             </Text>
//                         </View>
//                     ))
//                 ) : (
//                     <Text style={styles.mutedText}>
//                         No product details available.
//                     </Text>
//                 )}

//                 <View style={styles.totalRow}>
//                     <Text style={styles.totalLabel}>Your total</Text>
//                     <Text style={styles.totalAmount}>
//                         {formatCurrency(order.sellerTotal)}
//                     </Text>
//                 </View>

//                 <View style={styles.sectionDivider} />

//                 <Text style={styles.sectionTitle}>Delivery address</Text>
//                 <Text style={styles.infoText}>
//                     {getAddressText(order.deliveryAddress)}
//                 </Text>

//                 <View style={styles.paymentRow}>
//                     <View style={styles.paymentItem}>
//                         <Text style={styles.infoLabel}>Payment method</Text>
//                         <Text style={styles.infoValue}>
//                             {order.paymentMethod || "Not specified"}
//                         </Text>
//                     </View>

//                     <View style={styles.paymentItem}>
//                         <Text style={styles.infoLabel}>Payment status</Text>
//                         <Text style={styles.infoValue}>
//                             {order.paymentStatus || "Not specified"}
//                         </Text>
//                     </View>
//                 </View>

//                 {order.sellerCanUpdateStatus === false && (
//                     <View style={styles.warningBox}>
//                         <Text style={styles.warningText}>
//                             You cannot update the status of this order.
//                         </Text>
//                     </View>
//                 )}

//                 {canUpdate && (
//                     <TouchableOpacity
//                         style={[
//                             styles.updateButton,
//                             isUpdating && styles.disabledButton,
//                         ]}
//                         onPress={() => confirmStatusUpdate(order)}
//                         disabled={Boolean(updatingId)}
//                         activeOpacity={0.8}
//                     >
//                         {isUpdating ? (
//                             <ActivityIndicator color="#FFFFFF" />
//                         ) : (
//                             <Text style={styles.updateButtonText}>
//                                 {`Mark as ${nextStatus}`}
//                             </Text>
//                         )}
//                     </TouchableOpacity>
//                 )}

//                 {order.orderStatus.toLowerCase() === "delivered" && (
//                     <View style={styles.completedBox}>
//                         <Text style={styles.completedText}>
//                             This order has been delivered.
//                         </Text>
//                     </View>
//                 )}

//                 {order.orderStatus.toLowerCase() === "cancelled" && (
//                     <View style={styles.cancelledBox}>
//                         <Text style={styles.cancelledText}>
//                             This order has been cancelled.
//                         </Text>
//                     </View>
//                 )}
//             </View>
//         );
//     };

//     return (
//         <SafeAreaView style={styles.screen} edges={["top", "bottom"]}>
//             <ScrollView
//                 style={styles.scrollView}
//                 contentContainerStyle={styles.contentContainer}
//                 showsVerticalScrollIndicator={false}
//                 refreshControl={
//                     <RefreshControl
//                         refreshing={refreshing}
//                         onRefresh={() => fetchOrders(true)}
//                         colors={["#2563EB"]}
//                         tintColor="#2563EB"
//                     />
//                 }
//             >
//                 <View style={styles.header}>
//                     <TouchableOpacity
//                         style={styles.backButton}
//                         onPress={() => router.back()}
//                         activeOpacity={0.7}
//                     >
//                         <Text style={styles.backButtonText}>{"<"}</Text>
//                     </TouchableOpacity>

//                     <View style={styles.headerTextContainer}>
//                         <Text style={styles.headerTitle}>Manage Orders</Text>
//                         <Text style={styles.headerSubtitle}>
//                             View and update your customer orders
//                         </Text>
//                     </View>
//                 </View>

//                 <View style={styles.summaryCard}>
//                     <View style={styles.summaryIcon}>
//                         <Text style={styles.summaryIconText}>#</Text>
//                     </View>

//                     <View>
//                         <Text style={styles.summaryLabel}>Total orders</Text>
//                         <Text style={styles.summaryCount}>{orders.length}</Text>
//                     </View>
//                 </View>

//                 {loading ? (
//                     <View style={styles.loadingContainer}>
//                         <ActivityIndicator size="large" color="#2563EB" />
//                         <Text style={styles.loadingText}>Loading orders...</Text>
//                     </View>
//                 ) : error ? (
//                     <View style={styles.errorCard}>
//                         <Text style={styles.errorTitle}>Unable to load orders</Text>
//                         <Text style={styles.errorMessage}>{error}</Text>

//                         <TouchableOpacity
//                             style={styles.retryButton}
//                             onPress={() => fetchOrders()}
//                             activeOpacity={0.8}
//                         >
//                             <Text style={styles.retryButtonText}>Try again</Text>
//                         </TouchableOpacity>
//                     </View>
//                 ) : orders.length === 0 ? (
//                     <View style={styles.emptyCard}>
//                         <Text style={styles.emptyTitle}>No orders yet</Text>
//                         <Text style={styles.emptyMessage}>
//                             Customer orders will appear here when they place an order for
//                             your products.
//                         </Text>

//                         <TouchableOpacity
//                             style={styles.retryButton}
//                             onPress={() => fetchOrders(true)}
//                             activeOpacity={0.8}
//                         >
//                             <Text style={styles.retryButtonText}>Refresh orders</Text>
//                         </TouchableOpacity>
//                     </View>
//                 ) : (
//                     <View style={styles.ordersContainer}>
//                         {orders.map(renderOrder)}
//                     </View>
//                 )}
//             </ScrollView>
//         </SafeAreaView>
//     );
// }

// const styles = StyleSheet.create({
//     screen: {
//         flex: 1,
//         backgroundColor: "#F8FAFC",
//     },
//     scrollView: {
//         flex: 1,
//     },
//     contentContainer: {
//         padding: 16,
//         paddingBottom: 32,
//     },
//     header: {
//         flexDirection: "row",
//         alignItems: "center",
//         marginBottom: 20,
//     },
//     backButton: {
//         width: 42,
//         height: 42,
//         borderRadius: 12,
//         backgroundColor: "#FFFFFF",
//         borderWidth: 1,
//         borderColor: "#E2E8F0",
//         alignItems: "center",
//         justifyContent: "center",
//         marginRight: 12,
//     },
//     backButtonText: {
//         color: "#0F172A",
//         fontSize: 23,
//         fontWeight: "600",
//     },
//     headerTextContainer: {
//         flex: 1,
//     },
//     headerTitle: {
//         color: "#0F172A",
//         fontSize: 23,
//         fontWeight: "700",
//     },
//     headerSubtitle: {
//         color: "#64748B",
//         fontSize: 13,
//         marginTop: 4,
//     },
//     summaryCard: {
//         flexDirection: "row",
//         alignItems: "center",
//         backgroundColor: "#FFFFFF",
//         padding: 18,
//         borderRadius: 16,
//         borderWidth: 1,
//         borderColor: "#E2E8F0",
//         marginBottom: 20,
//     },
//     summaryIcon: {
//         width: 48,
//         height: 48,
//         borderRadius: 14,
//         backgroundColor: "#DBEAFE",
//         alignItems: "center",
//         justifyContent: "center",
//         marginRight: 14,
//     },
//     summaryIconText: {
//         color: "#1D4ED8",
//         fontSize: 25,
//         fontWeight: "700",
//     },
//     summaryLabel: {
//         color: "#64748B",
//         fontSize: 13,
//     },
//     summaryCount: {
//         color: "#0F172A",
//         fontSize: 24,
//         fontWeight: "700",
//         marginTop: 3,
//     },
//     loadingContainer: {
//         paddingVertical: 50,
//         alignItems: "center",
//         justifyContent: "center",
//     },
//     loadingText: {
//         color: "#64748B",
//         fontSize: 14,
//         marginTop: 12,
//     },
//     errorCard: {
//         backgroundColor: "#FFFFFF",
//         padding: 22,
//         borderRadius: 16,
//         borderWidth: 1,
//         borderColor: "#FECACA",
//         alignItems: "center",
//     },
//     errorTitle: {
//         color: "#991B1B",
//         fontSize: 17,
//         fontWeight: "700",
//         textAlign: "center",
//     },
//     errorMessage: {
//         color: "#64748B",
//         fontSize: 14,
//         lineHeight: 21,
//         textAlign: "center",
//         marginTop: 8,
//     },
//     retryButton: {
//         backgroundColor: "#2563EB",
//         paddingVertical: 11,
//         paddingHorizontal: 20,
//         borderRadius: 10,
//         marginTop: 16,
//     },
//     retryButtonText: {
//         color: "#FFFFFF",
//         fontSize: 14,
//         fontWeight: "600",
//     },
//     emptyCard: {
//         backgroundColor: "#FFFFFF",
//         padding: 28,
//         borderRadius: 16,
//         borderWidth: 1,
//         borderColor: "#E2E8F0",
//         alignItems: "center",
//     },
//     emptyTitle: {
//         color: "#0F172A",
//         fontSize: 18,
//         fontWeight: "700",
//         textAlign: "center",
//     },
//     emptyMessage: {
//         color: "#64748B",
//         fontSize: 14,
//         lineHeight: 21,
//         textAlign: "center",
//         marginTop: 8,
//     },
//     ordersContainer: {
//         gap: 16,
//     },
//     orderCard: {
//         backgroundColor: "#FFFFFF",
//         padding: 16,
//         borderRadius: 16,
//         borderWidth: 1,
//         borderColor: "#E2E8F0",
//     },
//     orderHeader: {
//         flexDirection: "row",
//         alignItems: "flex-start",
//         justifyContent: "space-between",
//         gap: 10,
//     },
//     orderHeading: {
//         flex: 1,
//     },
//     orderTitle: {
//         color: "#0F172A",
//         fontSize: 16,
//         fontWeight: "700",
//     },
//     orderDate: {
//         color: "#64748B",
//         fontSize: 12,
//         marginTop: 5,
//     },
//     statusBadge: {
//         paddingVertical: 6,
//         paddingHorizontal: 9,
//         borderRadius: 8,
//     },
//     statusText: {
//         fontSize: 12,
//         fontWeight: "700",
//         textTransform: "capitalize",
//     },
//     sectionDivider: {
//         height: 1,
//         backgroundColor: "#E2E8F0",
//         marginVertical: 16,
//     },
//     sectionTitle: {
//         color: "#334155",
//         fontSize: 14,
//         fontWeight: "700",
//         marginBottom: 12,
//     },
//     productRow: {
//         flexDirection: "row",
//         alignItems: "center",
//         justifyContent: "space-between",
//         paddingVertical: 8,
//         gap: 12,
//     },
//     productDetails: {
//         flex: 1,
//     },
//     productName: {
//         color: "#0F172A",
//         fontSize: 14,
//         fontWeight: "600",
//     },
//     productQuantity: {
//         color: "#64748B",
//         fontSize: 12,
//         marginTop: 4,
//     },
//     productPrice: {
//         color: "#0F172A",
//         fontSize: 14,
//         fontWeight: "600",
//     },
//     mutedText: {
//         color: "#64748B",
//         fontSize: 13,
//     },
//     totalRow: {
//         flexDirection: "row",
//         alignItems: "center",
//         justifyContent: "space-between",
//         borderTopWidth: 1,
//         borderTopColor: "#E2E8F0",
//         marginTop: 10,
//         paddingTop: 14,
//     },
//     totalLabel: {
//         color: "#334155",
//         fontSize: 14,
//         fontWeight: "600",
//     },
//     totalAmount: {
//         color: "#15803D",
//         fontSize: 18,
//         fontWeight: "700",
//     },
//     infoText: {
//         color: "#475569",
//         fontSize: 13,
//         lineHeight: 20,
//     },
//     paymentRow: {
//         flexDirection: "row",
//         gap: 12,
//         marginTop: 16,
//     },
//     paymentItem: {
//         flex: 1,
//         backgroundColor: "#F8FAFC",
//         borderRadius: 10,
//         padding: 12,
//     },
//     infoLabel: {
//         color: "#64748B",
//         fontSize: 11,
//     },
//     infoValue: {
//         color: "#0F172A",
//         fontSize: 13,
//         fontWeight: "600",
//         marginTop: 5,
//         textTransform: "capitalize",
//     },
//     warningBox: {
//         backgroundColor: "#FFFBEB",
//         borderRadius: 10,
//         padding: 12,
//         marginTop: 16,
//     },
//     warningText: {
//         color: "#92400E",
//         fontSize: 13,
//         lineHeight: 19,
//     },
//     updateButton: {
//         backgroundColor: "#2563EB",
//         minHeight: 46,
//         borderRadius: 10,
//         alignItems: "center",
//         justifyContent: "center",
//         paddingHorizontal: 16,
//         marginTop: 16,
//     },
//     disabledButton: {
//         opacity: 0.6,
//     },
//     updateButtonText: {
//         color: "#FFFFFF",
//         fontSize: 14,
//         fontWeight: "700",
//     },
//     completedBox: {
//         backgroundColor: "#F0FDF4",
//         borderRadius: 10,
//         padding: 12,
//         marginTop: 16,
//     },
//     completedText: {
//         color: "#166534",
//         fontSize: 13,
//         fontWeight: "600",
//     },
//     cancelledBox: {
//         backgroundColor: "#FEF2F2",
//         borderRadius: 10,
//         padding: 12,
//         marginTop: 16,
//     },
//     cancelledText: {
//         color: "#991B1B",
//         fontSize: 13,
//         fontWeight: "600",
//     },
// });

import { useCallback, useState } from "react";
import { useFocusEffect, router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
    ActivityIndicator,
    Alert,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import API_URL from "../../constants/api";

type OrderItem = {
    product: string;
    name: string;
    image?: string;
    price: number;
    quantity: number;
};

type SellerOrder = {
    _id: string;
    orderId?: string;
    items: OrderItem[];
    sellerTotal: number;
    orderStatus: string;
    paymentMethod?: string;
    paymentStatus?: string;
    deliveryAddress?: {
        fullName?: string;
        phone?: string;
        address?: string;
        city?: string;
        state?: string;
        pincode?: string;
    } | string;
    createdAt?: string;
    sellerCanUpdateStatus?: boolean;
};

type OrdersResponse = {
    message?: string;
    orders?: SellerOrder[];
    data?: SellerOrder[] | { orders?: SellerOrder[] };
};

const API_BASE_URL = API_URL.trim().replace(/\/+$/, "");

const getNextStatus = (status: string): string | null => {
    switch (status.toLowerCase()) {
        case "placed":
            return "Confirmed";
        case "confirmed":
            return "Shipped";
        case "shipped":
            return "Delivered";
        default:
            return null;
    }
};

const formatCurrency = (amount: number) => {
    const value = Number(amount);
    return `₹${(Number.isFinite(value) ? value : 0).toFixed(2)}`;
};

const formatDate = (date?: string) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return "Date unavailable";
    }

    return parsedDate.toLocaleString();
};

const getAddressText = (
    address: SellerOrder["deliveryAddress"]
): string => {
    if (!address) return "Delivery address unavailable";
    if (typeof address === "string") return address;

    return [
        address.fullName,
        address.phone,
        address.address,
        address.city,
        address.state,
        address.pincode,
    ]
        .filter(Boolean)
        .join(", ");
};

const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
        case "placed":
            return "#D97706";
        case "confirmed":
            return "#2563EB";
        case "shipped":
            return "#7C3AED";
        case "delivered":
            return "#15803D";
        case "cancelled":
            return "#DC2626";
        default:
            return "#64748B";
    }
};

export default function SellerOrdersScreen() {
    const [orders, setOrders] = useState<SellerOrder[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState("");
    const [updatingId, setUpdatingId] = useState<string | null>(null);

    const handleSessionExpired = useCallback(async () => {
        await AsyncStorage.multiRemove(["token", "role"]);

        Alert.alert(
            "Session expired",
            "Please log in again to manage your orders.",
            [
                {
                    text: "OK",
                    onPress: () => router.replace("/auth/login"),
                },
            ]
        );
    }, []);

    const fetchOrders = useCallback(
        async (isRefresh = false) => {
            if (isRefresh) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            setError("");

            try {
                const token = await AsyncStorage.getItem("token");

                if (!token) {
                    await handleSessionExpired();
                    return;
                }

                const response = await fetch(
                    `${API_BASE_URL}/api/orders/seller`,
                    {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${token}`,
                            Accept: "application/json",
                        },
                    }
                );

                const responseText = await response.text();

                let result: OrdersResponse = {};

                if (responseText) {
                    try {
                        result = JSON.parse(responseText) as OrdersResponse;
                    } catch {
                        throw new Error(
                            "The server returned an invalid response."
                        );
                    }
                }

                if (
                    response.status === 401 ||
                    response.status === 403
                ) {
                    await handleSessionExpired();
                    return;
                }

                if (!response.ok) {
                    throw new Error(
                        result.message || "Unable to load your orders."
                    );
                }

                let receivedOrders: SellerOrder[] = [];

                if (Array.isArray(result.orders)) {
                    receivedOrders = result.orders;
                } else if (Array.isArray(result.data)) {
                    receivedOrders = result.data;
                } else if (
                    result.data &&
                    !Array.isArray(result.data) &&
                    Array.isArray(result.data.orders)
                ) {
                    receivedOrders = result.data.orders;
                }

                setOrders(receivedOrders);
            } catch (err) {
                const message =
                    err instanceof Error
                        ? err.message
                        : "Something went wrong while loading orders.";

                setError(message);
            } finally {
                setLoading(false);
                setRefreshing(false);
            }
        },
        [handleSessionExpired]
    );

    useFocusEffect(
        useCallback(() => {
            void fetchOrders();
        }, [fetchOrders])
    );

    const updateOrderStatus = async (
        order: SellerOrder,
        nextStatus: string
    ) => {
        if (updatingId) return;

        setUpdatingId(order._id);

        try {
            const token = await AsyncStorage.getItem("token");

            if (!token) {
                await handleSessionExpired();
                return;
            }

            const response = await fetch(
                `${API_BASE_URL}/api/orders/${order._id}/status`,
                {
                    method: "PATCH",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        Accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        orderStatus: nextStatus,
                    }),
                }
            );

            const responseText = await response.text();

            let result: { message?: string } = {};

            if (responseText) {
                try {
                    result = JSON.parse(responseText) as {
                        message?: string;
                    };
                } catch {
                    throw new Error(
                        "The server returned an invalid response."
                    );
                }
            }

            if (
                response.status === 401 ||
                response.status === 403
            ) {
                await handleSessionExpired();
                return;
            }

            if (!response.ok) {
                throw new Error(
                    result.message ||
                    "Unable to update the order status."
                );
            }

            // Update the order status immediately.
            setOrders((currentOrders) =>
                currentOrders.map((currentOrder) =>
                    currentOrder._id === order._id
                        ? {
                            ...currentOrder,
                            orderStatus: nextStatus,
                        }
                        : currentOrder
                )
            );

            // Refresh the order list without showing a success popup.
            await fetchOrders(true);
        } catch (err) {
            const message =
                err instanceof Error
                    ? err.message
                    : "Something went wrong while updating the order.";

            Alert.alert("Update failed", message);
        } finally {
            setUpdatingId(null);
        }
    };

    const confirmStatusUpdate = (order: SellerOrder) => {
        if (updatingId) return;

        const nextStatus = getNextStatus(order.orderStatus);

        if (!nextStatus) {
            Alert.alert(
                "Status unavailable",
                "This order cannot be moved to another status."
            );
            return;
        }

        if (order.sellerCanUpdateStatus === false) {
            Alert.alert(
                "Update unavailable",
                "You cannot update the status of this order."
            );
            return;
        }

        Alert.alert(
            "Update order status",
            `Change this order from ${order.orderStatus} to ${nextStatus}?`,
            [
                {
                    text: "Cancel",
                    style: "cancel",
                },
                {
                    text: "Confirm",
                    onPress: () => {
                        void updateOrderStatus(order, nextStatus);
                    },
                },
            ]
        );
    };

    const renderOrder = (order: SellerOrder) => {
        const nextStatus = getNextStatus(order.orderStatus);
        const isUpdating = updatingId === order._id;
        const canUpdate =
            order.sellerCanUpdateStatus !== false &&
            Boolean(nextStatus);

        return (
            <View key={order._id} style={styles.orderCard}>
                <View style={styles.orderHeader}>
                    <View style={styles.orderHeading}>
                        <Text style={styles.orderTitle}>
                            Order #
                            {order.orderId ||
                                order._id.slice(-8).toUpperCase()}
                        </Text>

                        <Text style={styles.orderDate}>
                            {formatDate(order.createdAt)}
                        </Text>
                    </View>

                    <View
                        style={[
                            styles.statusBadge,
                            {
                                backgroundColor: `${getStatusColor(
                                    order.orderStatus
                                )}15`,
                            },
                        ]}
                    >
                        <Text
                            style={[
                                styles.statusText,
                                {
                                    color: getStatusColor(
                                        order.orderStatus
                                    ),
                                },
                            ]}
                        >
                            {order.orderStatus}
                        </Text>
                    </View>
                </View>

                <View style={styles.sectionDivider} />

                <Text style={styles.sectionTitle}>Products</Text>

                {Array.isArray(order.items) && order.items.length > 0 ? (
                    order.items.map((item, index) => (
                        <View
                            key={`${item.product || item.name}-${index}`}
                            style={styles.productRow}
                        >
                            <View style={styles.productDetails}>
                                <Text style={styles.productName}>
                                    {item.name || "Product"}
                                </Text>

                                <Text style={styles.productQuantity}>
                                    Quantity: {item.quantity}
                                </Text>
                            </View>

                            <Text style={styles.productPrice}>
                                {formatCurrency(
                                    Number(item.price) *
                                    Number(item.quantity)
                                )}
                            </Text>
                        </View>
                    ))
                ) : (
                    <Text style={styles.mutedText}>
                        No product details available.
                    </Text>
                )}

                <View style={styles.totalRow}>
                    <Text style={styles.totalLabel}>Your total</Text>
                    <Text style={styles.totalAmount}>
                        {formatCurrency(order.sellerTotal)}
                    </Text>
                </View>

                <View style={styles.sectionDivider} />

                <Text style={styles.sectionTitle}>
                    Delivery address
                </Text>

                <Text style={styles.infoText}>
                    {getAddressText(order.deliveryAddress)}
                </Text>

                <View style={styles.paymentRow}>
                    <View style={styles.paymentItem}>
                        <Text style={styles.infoLabel}>
                            Payment method
                        </Text>
                        <Text style={styles.infoValue}>
                            {order.paymentMethod || "Not specified"}
                        </Text>
                    </View>

                    <View style={styles.paymentItem}>
                        <Text style={styles.infoLabel}>
                            Payment status
                        </Text>
                        <Text style={styles.infoValue}>
                            {order.paymentStatus || "Not specified"}
                        </Text>
                    </View>
                </View>

                {order.sellerCanUpdateStatus === false && (
                    <View style={styles.warningBox}>
                        <Text style={styles.warningText}>
                            You cannot update the status of this order.
                        </Text>
                    </View>
                )}

                {canUpdate && (
                    <TouchableOpacity
                        style={[
                            styles.updateButton,
                            isUpdating && styles.disabledButton,
                        ]}
                        onPress={() => confirmStatusUpdate(order)}
                        disabled={Boolean(updatingId)}
                        activeOpacity={0.8}
                    >
                        {isUpdating ? (
                            <ActivityIndicator color="#FFFFFF" />
                        ) : (
                            <Text style={styles.updateButtonText}>
                                {`Mark as ${nextStatus}`}
                            </Text>
                        )}
                    </TouchableOpacity>
                )}

                {order.orderStatus.toLowerCase() === "delivered" && (
                    <View style={styles.completedBox}>
                        <Text style={styles.completedText}>
                            This order has been delivered.
                        </Text>
                    </View>
                )}

                {order.orderStatus.toLowerCase() === "cancelled" && (
                    <View style={styles.cancelledBox}>
                        <Text style={styles.cancelledText}>
                            This order has been cancelled.
                        </Text>
                    </View>
                )}
            </View>
        );
    };

    return (
        <SafeAreaView
            style={styles.screen}
            edges={["top", "bottom"]}
        >
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.contentContainer}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={() => void fetchOrders(true)}
                        colors={["#2563EB"]}
                        tintColor="#2563EB"
                    />
                }
            >
                <View style={styles.header}>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => router.back()}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.backButtonText}>{"<"}</Text>
                    </TouchableOpacity>

                    <View style={styles.headerTextContainer}>
                        <Text style={styles.headerTitle}>
                            Manage Orders
                        </Text>
                        <Text style={styles.headerSubtitle}>
                            View and update your customer orders
                        </Text>
                    </View>
                </View>

                <View style={styles.summaryCard}>
                    <View style={styles.summaryIcon}>
                        <Text style={styles.summaryIconText}>#</Text>
                    </View>

                    <View>
                        <Text style={styles.summaryLabel}>
                            Total orders
                        </Text>
                        <Text style={styles.summaryCount}>
                            {orders.length}
                        </Text>
                    </View>
                </View>

                {loading ? (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator
                            size="large"
                            color="#2563EB"
                        />
                        <Text style={styles.loadingText}>
                            Loading orders...
                        </Text>
                    </View>
                ) : error ? (
                    <View style={styles.errorCard}>
                        <Text style={styles.errorTitle}>
                            Unable to load orders
                        </Text>
                        <Text style={styles.errorMessage}>
                            {error}
                        </Text>

                        <TouchableOpacity
                            style={styles.retryButton}
                            onPress={() => void fetchOrders()}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.retryButtonText}>
                                Try again
                            </Text>
                        </TouchableOpacity>
                    </View>
                ) : orders.length === 0 ? (
                    <View style={styles.emptyCard}>
                        <Text style={styles.emptyTitle}>
                            No orders yet
                        </Text>
                        <Text style={styles.emptyMessage}>
                            Customer orders will appear here when they
                            place an order for your products.
                        </Text>

                        <TouchableOpacity
                            style={styles.retryButton}
                            onPress={() => void fetchOrders(true)}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.retryButtonText}>
                                Refresh orders
                            </Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <View style={styles.ordersContainer}>
                        {orders.map(renderOrder)}
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: "#F8FAFC",
    },
    scrollView: {
        flex: 1,
    },
    contentContainer: {
        padding: 16,
        paddingBottom: 32,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 20,
    },
    backButton: {
        width: 42,
        height: 42,
        borderRadius: 12,
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#E2E8F0",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
    },
    backButtonText: {
        color: "#0F172A",
        fontSize: 23,
        fontWeight: "600",
    },
    headerTextContainer: {
        flex: 1,
    },
    headerTitle: {
        color: "#0F172A",
        fontSize: 23,
        fontWeight: "700",
    },
    headerSubtitle: {
        color: "#64748B",
        fontSize: 13,
        marginTop: 4,
    },
    summaryCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        padding: 18,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#E2E8F0",
        marginBottom: 20,
    },
    summaryIcon: {
        width: 48,
        height: 48,
        borderRadius: 14,
        backgroundColor: "#DBEAFE",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 14,
    },
    summaryIconText: {
        color: "#1D4ED8",
        fontSize: 25,
        fontWeight: "700",
    },
    summaryLabel: {
        color: "#64748B",
        fontSize: 13,
    },
    summaryCount: {
        color: "#0F172A",
        fontSize: 24,
        fontWeight: "700",
        marginTop: 3,
    },
    loadingContainer: {
        paddingVertical: 50,
        alignItems: "center",
        justifyContent: "center",
    },
    loadingText: {
        color: "#64748B",
        fontSize: 14,
        marginTop: 12,
    },
    errorCard: {
        backgroundColor: "#FFFFFF",
        padding: 22,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#FECACA",
        alignItems: "center",
    },
    errorTitle: {
        color: "#991B1B",
        fontSize: 17,
        fontWeight: "700",
        textAlign: "center",
    },
    errorMessage: {
        color: "#64748B",
        fontSize: 14,
        lineHeight: 21,
        textAlign: "center",
        marginTop: 8,
    },
    retryButton: {
        backgroundColor: "#2563EB",
        paddingVertical: 11,
        paddingHorizontal: 20,
        borderRadius: 10,
        marginTop: 16,
    },
    retryButtonText: {
        color: "#FFFFFF",
        fontSize: 14,
        fontWeight: "600",
    },
    emptyCard: {
        backgroundColor: "#FFFFFF",
        padding: 28,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#E2E8F0",
        alignItems: "center",
    },
    emptyTitle: {
        color: "#0F172A",
        fontSize: 18,
        fontWeight: "700",
        textAlign: "center",
    },
    emptyMessage: {
        color: "#64748B",
        fontSize: 14,
        lineHeight: 21,
        textAlign: "center",
        marginTop: 8,
    },
    ordersContainer: {
        gap: 16,
    },
    orderCard: {
        backgroundColor: "#FFFFFF",
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#E2E8F0",
    },
    orderHeader: {
        flexDirection: "row",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 10,
    },
    orderHeading: {
        flex: 1,
    },
    orderTitle: {
        color: "#0F172A",
        fontSize: 16,
        fontWeight: "700",
    },
    orderDate: {
        color: "#64748B",
        fontSize: 12,
        marginTop: 5,
    },
    statusBadge: {
        paddingVertical: 6,
        paddingHorizontal: 9,
        borderRadius: 8,
    },
    statusText: {
        fontSize: 12,
        fontWeight: "700",
        textTransform: "capitalize",
    },
    sectionDivider: {
        height: 1,
        backgroundColor: "#E2E8F0",
        marginVertical: 16,
    },
    sectionTitle: {
        color: "#334155",
        fontSize: 14,
        fontWeight: "700",
        marginBottom: 12,
    },
    productRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: 8,
        gap: 12,
    },
    productDetails: {
        flex: 1,
    },
    productName: {
        color: "#0F172A",
        fontSize: 14,
        fontWeight: "600",
    },
    productQuantity: {
        color: "#64748B",
        fontSize: 12,
        marginTop: 4,
    },
    productPrice: {
        color: "#0F172A",
        fontSize: 14,
        fontWeight: "600",
    },
    mutedText: {
        color: "#64748B",
        fontSize: 13,
    },
    totalRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        borderTopWidth: 1,
        borderTopColor: "#E2E8F0",
        marginTop: 10,
        paddingTop: 14,
    },
    totalLabel: {
        color: "#334155",
        fontSize: 14,
        fontWeight: "600",
    },
    totalAmount: {
        color: "#15803D",
        fontSize: 18,
        fontWeight: "700",
    },
    infoText: {
        color: "#475569",
        fontSize: 13,
        lineHeight: 20,
    },
    paymentRow: {
        flexDirection: "row",
        gap: 12,
        marginTop: 16,
    },
    paymentItem: {
        flex: 1,
        backgroundColor: "#F8FAFC",
        borderRadius: 10,
        padding: 12,
    },
    infoLabel: {
        color: "#64748B",
        fontSize: 11,
    },
    infoValue: {
        color: "#0F172A",
        fontSize: 13,
        fontWeight: "600",
        marginTop: 5,
        textTransform: "capitalize",
    },
    warningBox: {
        backgroundColor: "#FFFBEB",
        borderRadius: 10,
        padding: 12,
        marginTop: 16,
    },
    warningText: {
        color: "#92400E",
        fontSize: 13,
        lineHeight: 19,
    },
    updateButton: {
        backgroundColor: "#2563EB",
        minHeight: 46,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 16,
        marginTop: 16,
    },
    disabledButton: {
        opacity: 0.6,
    },
    updateButtonText: {
        color: "#FFFFFF",
        fontSize: 14,
        fontWeight: "700",
    },
    completedBox: {
        backgroundColor: "#F0FDF4",
        borderRadius: 10,
        padding: 12,
        marginTop: 16,
    },
    completedText: {
        color: "#166534",
        fontSize: 13,
        fontWeight: "600",
    },
    cancelledBox: {
        backgroundColor: "#FEF2F2",
        borderRadius: 10,
        padding: 12,
        marginTop: 16,
    },
    cancelledText: {
        color: "#991B1B",
        fontSize: 13,
        fontWeight: "600",
    },
});
