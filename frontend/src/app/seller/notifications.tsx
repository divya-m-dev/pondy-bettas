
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
// import API_URL from "../../constants/api";
// import { SafeAreaView } from "react-native-safe-area-context";
// type NotificationItem = {
//     _id: string;
//     title: string;
//     message: string;
//     orderStatus?: string;
//     isRead: boolean;
//     createdAt: string;
//     order?: string | { _id: string };
// };

// export default function NotificationsScreen() {
//     const router = useRouter();

//     const [notifications, setNotifications] = useState<NotificationItem[]>([]);
//     const [loading, setLoading] = useState(true);
//     const [refreshing, setRefreshing] = useState(false);
//     const [updating, setUpdating] = useState<string | null>(null);

//     const unreadCount = notifications.filter(
//         (item) => !item.isRead
//     ).length;

//     const fetchNotifications = useCallback(async () => {
//         try {
//             const token = await AsyncStorage.getItem("token");

//             if (!token) {
//                 Alert.alert("Login required", "Please log in to view notifications.");
//                 router.replace("/auth/login");
//                 return;
//             }

//             const response = await fetch(`${API_URL}/api/notifications`, {
//                 method: "GET",
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                     "Content-Type": "application/json",
//                 },
//             });

//             const data = await response.json();

//             if (!response.ok) {
//                 throw new Error(data.message || "Unable to load notifications.");
//             }

//             const items = Array.isArray(data)
//                 ? data
//                 : Array.isArray(data.notifications)
//                     ? data.notifications
//                     : Array.isArray(data.data)
//                         ? data.data
//                         : [];

//             setNotifications(items);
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
//         fetchNotifications();
//     }, [fetchNotifications]);

//     const markAsRead = async (id: string) => {
//         try {
//             setUpdating(id);

//             const token = await AsyncStorage.getItem("token");

//             const response = await fetch(
//                 `${API_URL}/api/notifications/${id}/read`,
//                 {
//                     method: "PATCH",
//                     headers: {
//                         Authorization: `Bearer ${token}`,
//                         "Content-Type": "application/json",
//                     },
//                 }
//             );

//             const data = await response.json();

//             if (!response.ok) {
//                 throw new Error(data.message || "Unable to update notification.");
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
//         if (unreadCount === 0) return;

//         try {
//             setUpdating("all");

//             const token = await AsyncStorage.getItem("token");

//             const response = await fetch(
//                 `${API_URL}/api/notifications/read-all`,
//                 {
//                     method: "PATCH",
//                     headers: {
//                         Authorization: `Bearer ${token}`,
//                         "Content-Type": "application/json",
//                     },
//                 }
//             );

//             const data = await response.json();

//             if (!response.ok) {
//                 throw new Error(data.message || "Unable to update notifications.");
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

//     const renderNotification = ({ item }: { item: NotificationItem }) => (
//         <View
//             style={[
//                 styles.notificationCard,
//                 !item.isRead && styles.unreadCard,
//             ]}
//         >
//             <View style={styles.cardHeading}>
//                 <View style={styles.titleContainer}>
//                     <Text style={styles.notificationTitle}>{item.title}</Text>
//                     {!item.isRead && <View style={styles.unreadDot} />}
//                 </View>

//                 {item.orderStatus ? (
//                     <View style={styles.statusBadge}>
//                         <Text style={styles.statusText}>{item.orderStatus}</Text>
//                     </View>
//                 ) : null}
//             </View>

//             <Text style={styles.message}>{item.message}</Text>

//             <Text style={styles.date}>{formatDate(item.createdAt)}</Text>

//             {!item.isRead && (
//                 <TouchableOpacity
//                     style={styles.readButton}
//                     disabled={updating === item._id}
//                     onPress={() => markAsRead(item._id)}
//                 >
//                     <Text style={styles.readButtonText}>
//                         {updating === item._id ? "Updating..." : "Mark as read"}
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
//                 {/* <TouchableOpacity onPress={() => router.back()}>
//                     <Text style={styles.backText}>{"< Back"}</Text>
//                 </TouchableOpacity> */}

//                 <View style={styles.headerTitleContainer}>
//                     <Text style={styles.headerTitle}>Notifications</Text>
//                     <Text style={styles.subtitle}>
//                         {unreadCount} unread notification{unreadCount === 1 ? "" : "s"}
//                     </Text>
//                 </View>

//                 <TouchableOpacity
//                     onPress={markAllAsRead}
//                     disabled={unreadCount === 0 || updating === "all"}
//                 >
//                     <Text
//                         style={[
//                             styles.markAllText,
//                             unreadCount === 0 && styles.disabledText,
//                         ]}
//                     >
//                         {updating === "all" ? "Updating..." : "Mark all"}
//                     </Text>
//                 </TouchableOpacity>
//             </View>

//             <FlatList
//                 data={notifications}
//                 keyExtractor={(item) => item._id}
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
//                             fetchNotifications();
//                         }}
//                         colors={["#087f5b"]}
//                     />
//                 }
//                 ListEmptyComponent={
//                     <View style={styles.center}>
//                         <Text style={styles.emptyTitle}>No notifications yet</Text>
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
//     backText: {
//         color: "#087f5b",
//         fontSize: 14,
//         fontWeight: "600",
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
// import { useFocusEffect, useRouter } from "expo-router";
// import { SafeAreaView } from "react-native-safe-area-context";
// import API_URL from "../../constants/api";

// type NotificationItem = {
//     _id: string;
//     title: string;
//     message: string;
//     orderStatus?: string;
//     isRead: boolean;
//     createdAt: string;
//     order?: string | { _id: string };
// };

// type ApiResponse = {
//     message?: string;
//     notifications?: NotificationItem[];
//     data?: NotificationItem[] | { notifications?: NotificationItem[] };
// };

// export default function NotificationsScreen() {
//     const router = useRouter();

//     const [notifications, setNotifications] = useState<NotificationItem[]>([]);
//     const [loading, setLoading] = useState(true);
//     const [refreshing, setRefreshing] = useState(false);
//     const [updating, setUpdating] = useState<string | null>(null);

//     const unreadCount = notifications.filter(
//         (item) => !item.isRead
//     ).length;

//     const readResponse = async (response: Response): Promise<ApiResponse | NotificationItem[]> => {
//         const text = await response.text();

//         if (!text.trim()) {
//             return {};
//         }

//         try {
//             return JSON.parse(text) as ApiResponse | NotificationItem[];
//         } catch {
//             throw new Error(
//                 "The server returned an invalid response. Check your backend."
//             );
//         }
//     };

//     const getMessage = (
//         data: ApiResponse | NotificationItem[],
//         fallback: string
//     ) => {
//         if (
//             !Array.isArray(data) &&
//             data &&
//             typeof data.message === "string"
//         ) {
//             return data.message;
//         }

//         return fallback;
//     };

//     const handleUnauthorized = useCallback(async () => {
//         await AsyncStorage.multiRemove(["token", "role"]);
//         Alert.alert(
//             "Session expired",
//             "Please log in again to view notifications.",
//             [
//                 {
//                     text: "OK",
//                     onPress: () => router.replace("/auth/login"),
//                 },
//             ]
//         );
//     }, [router]);

//     const fetchNotifications = useCallback(async (showError = true) => {
//         try {
//             const token = (await AsyncStorage.getItem("token"))?.trim();

//             if (!token) {
//                 await handleUnauthorized();
//                 return;
//             }

//             const response = await fetch(
//                 `${API_URL.trim()}/api/notifications`,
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
//                 await handleUnauthorized();
//                 return;
//             }

//             if (!response.ok) {
//                 throw new Error(
//                     getMessage(data, "Unable to load notifications.")
//                 );
//             }

//             let items: NotificationItem[] = [];

//             if (Array.isArray(data)) {
//                 items = data;
//             } else if (Array.isArray(data.notifications)) {
//                 items = data.notifications;
//             } else if (Array.isArray(data.data)) {
//                 items = data.data;
//             } else if (
//                 data.data &&
//                 !Array.isArray(data.data) &&
//                 Array.isArray(data.data.notifications)
//             ) {
//                 items = data.data.notifications;
//             }

//             setNotifications(items);
//         } catch (error) {
//             if (showError) {
//                 Alert.alert(
//                     "Notifications",
//                     error instanceof Error
//                         ? error.message
//                         : "Unable to load notifications."
//                 );
//             }
//         } finally {
//             setLoading(false);
//             setRefreshing(false);
//         }
//     }, [handleUnauthorized]);

//     useFocusEffect(
//         useCallback(() => {
//             void fetchNotifications(false);
//         }, [fetchNotifications])
//     );

//     const onRefresh = useCallback(() => {
//         setRefreshing(true);
//         void fetchNotifications();
//     }, [fetchNotifications]);

//     const markAsRead = async (id: string) => {
//         if (updating !== null) {
//             return;
//         }

//         try {
//             setUpdating(id);

//             const token = (await AsyncStorage.getItem("token"))?.trim();

//             if (!token) {
//                 await handleUnauthorized();
//                 return;
//             }

//             const response = await fetch(
//                 `${API_URL.trim()}/api/notifications/${id}/read`,
//                 {
//                     method: "PATCH",
//                     headers: {
//                         Authorization: `Bearer ${token}`,
//                         "Content-Type": "application/json",
//                     },
//                 }
//             );

//             const data = await readResponse(response);

//             if (response.status === 401 || response.status === 403) {
//                 await handleUnauthorized();
//                 return;
//             }

//             if (!response.ok) {
//                 throw new Error(
//                     getMessage(data, "Unable to mark notification as read.")
//                 );
//             }

//             setNotifications((current) =>
//                 current.map((item) =>
//                     item._id === id
//                         ? { ...item, isRead: true }
//                         : item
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
//         if (unreadCount === 0 || updating !== null) {
//             return;
//         }

//         try {
//             setUpdating("all");

//             const token = (await AsyncStorage.getItem("token"))?.trim();

//             if (!token) {
//                 await handleUnauthorized();
//                 return;
//             }

//             const response = await fetch(
//                 `${API_URL.trim()}/api/notifications/read-all`,
//                 {
//                     method: "PATCH",
//                     headers: {
//                         Authorization: `Bearer ${token}`,
//                         "Content-Type": "application/json",
//                     },
//                 }
//             );

//             const data = await readResponse(response);

//             if (response.status === 401 || response.status === 403) {
//                 await handleUnauthorized();
//                 return;
//             }

//             if (!response.ok) {
//                 throw new Error(
//                     getMessage(data, "Unable to mark notifications as read.")
//                 );
//             }

//             setNotifications((current) =>
//                 current.map((item) => ({
//                     ...item,
//                     isRead: true,
//                 }))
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

//         if (Number.isNaN(parsedDate.getTime())) {
//             return "";
//         }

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
//                         {item.title}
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

//             <Text style={styles.date}>
//                 {formatDate(item.createdAt)}
//             </Text>

//             {!item.isRead && (
//                 <TouchableOpacity
//                     style={styles.readButton}
//                     disabled={updating !== null}
//                     onPress={() => void markAsRead(item._id)}
//                     activeOpacity={0.8}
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
//             <SafeAreaView
//                 style={styles.container}
//                 edges={["top", "bottom"]}
//             >
//                 <View style={styles.center}>
//                     <ActivityIndicator
//                         size="large"
//                         color="#087f5b"
//                     />
//                     <Text style={styles.loadingText}>
//                         Loading notifications...
//                     </Text>
//                 </View>
//             </SafeAreaView>
//         );
//     }

//     return (
//         <SafeAreaView
//             style={styles.container}
//             edges={["top", "bottom"]}
//         >
//             <View style={styles.header}>
//                 <View style={styles.headerTitleContainer}>
//                     <Text style={styles.headerTitle}>
//                         Notifications
//                     </Text>

//                     <Text style={styles.subtitle}>
//                         {unreadCount} unread notification
//                         {unreadCount === 1 ? "" : "s"}
//                     </Text>
//                 </View>

//                 <TouchableOpacity
//                     onPress={() => void markAllAsRead()}
//                     disabled={unreadCount === 0 || updating !== null}
//                     activeOpacity={0.8}
//                 >
//                     <Text
//                         style={[
//                             styles.markAllText,
//                             unreadCount === 0 && styles.disabledText,
//                         ]}
//                     >
//                         {updating === "all"
//                             ? "Updating..."
//                             : "Mark all"}
//                     </Text>
//                 </TouchableOpacity>
//             </View>

//             <FlatList
//                 data={notifications}
//                 keyExtractor={(item) => item._id}
//                 renderItem={renderNotification}
//                 contentContainerStyle={[
//                     styles.listContent,
//                     notifications.length === 0 && styles.emptyList,
//                 ]}
//                 refreshControl={
//                     <RefreshControl
//                         refreshing={refreshing}
//                         onRefresh={onRefresh}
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

// import { useCallback, useState } from "react";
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
// import { useFocusEffect, useRouter } from "expo-router";
// import { SafeAreaView } from "react-native-safe-area-context";
// import API_URL from "../../constants/api";

// type NotificationItem = {
//     _id: string;
//     title: string;
//     message: string;
//     orderStatus?: string;
//     isRead: boolean;
//     createdAt: string;
//     order?: string | { _id: string };
// };

// type ApiResponse = {
//     message?: string;
//     notifications?: NotificationItem[];
//     data?: NotificationItem[] | { notifications?: NotificationItem[] };
// };

// export default function NotificationsScreen() {
//     const router = useRouter();

//     const [notifications, setNotifications] = useState<NotificationItem[]>([]);
//     const [loading, setLoading] = useState(true);
//     const [refreshing, setRefreshing] = useState(false);
//     const [updating, setUpdating] = useState<string | null>(null);
//     const [error, setError] = useState("");
//     const [sessionExpired, setSessionExpired] = useState(false);

//     const unreadCount = notifications.filter(
//         (item) => !item.isRead
//     ).length;

//     const baseUrl = API_URL.trim().replace(/\/+$/, "");

//     const readResponse = async (
//         response: Response
//     ): Promise<ApiResponse | NotificationItem[]> => {
//         const text = await response.text();

//         if (!text.trim()) {
//             return {};
//         }

//         try {
//             return JSON.parse(text) as ApiResponse | NotificationItem[];
//         } catch {
//             throw new Error(
//                 `Invalid server response (HTTP ${response.status}). Check your backend URL.`
//             );
//         }
//     };

//     const getMessage = (
//         data: ApiResponse | NotificationItem[],
//         fallback: string
//     ): string => {
//         if (
//             !Array.isArray(data) &&
//             data &&
//             typeof data.message === "string"
//         ) {
//             return data.message;
//         }

//         return fallback;
//     };

//     const handleUnauthorized = useCallback(async () => {
//         if (sessionExpired) return;

//         setSessionExpired(true);
//         await AsyncStorage.multiRemove(["token", "role"]);

//         Alert.alert(
//             "Session expired",
//             "Please log in again to view notifications.",
//             [
//                 {
//                     text: "OK",
//                     onPress: () => router.replace("/auth/login"),
//                 },
//             ],
//             { cancelable: false }
//         );
//     }, [router, sessionExpired]);

//     const fetchNotifications = useCallback(
//         async (showError = false) => {
//             try {
//                 setError("");

//                 if (!baseUrl) {
//                     throw new Error("Backend API URL is not configured.");
//                 }

//                 const token = (await AsyncStorage.getItem("token"))?.trim();

//                 if (!token) {
//                     await handleUnauthorized();
//                     return;
//                 }

//                 const response = await fetch(
//                     `${baseUrl}/api/notifications`,
//                     {
//                         method: "GET",
//                         headers: {
//                             Authorization: `Bearer ${token}`,
//                             "Content-Type": "application/json",
//                         },
//                     }
//                 );

//                 const data = await readResponse(response);

//                 if (response.status === 401 || response.status === 403) {
//                     await handleUnauthorized();
//                     return;
//                 }

//                 if (!response.ok) {
//                     throw new Error(
//                         getMessage(data, "Unable to load notifications.")
//                     );
//                 }

//                 let items: NotificationItem[] = [];

//                 if (Array.isArray(data)) {
//                     items = data;
//                 } else if (Array.isArray(data.notifications)) {
//                     items = data.notifications;
//                 } else if (Array.isArray(data.data)) {
//                     items = data.data;
//                 } else if (
//                     data.data &&
//                     !Array.isArray(data.data) &&
//                     Array.isArray(data.data.notifications)
//                 ) {
//                     items = data.data.notifications;
//                 }

//                 setNotifications(items);
//             } catch (err) {
//                 const message =
//                     err instanceof Error
//                         ? err.message
//                         : "Unable to load notifications.";

//                 setError(message);

//                 if (showError) {
//                     Alert.alert("Notifications", message);
//                 }
//             } finally {
//                 setLoading(false);
//                 setRefreshing(false);
//             }
//         },
//         [baseUrl, handleUnauthorized]
//     );

//     useFocusEffect(
//         useCallback(() => {
//             let active = true;

//             const load = async () => {
//                 if (!active) return;
//                 await fetchNotifications(false);
//             };

//             void load();

//             return () => {
//                 active = false;
//             };
//         }, [fetchNotifications])
//     );

//     const onRefresh = useCallback(() => {
//         if (refreshing || updating !== null) return;

//         setRefreshing(true);
//         void fetchNotifications(true);
//     }, [fetchNotifications, refreshing, updating]);

//     const markAsRead = async (id: string) => {
//         if (updating !== null) return;

//         try {
//             setUpdating(id);

//             const token = (await AsyncStorage.getItem("token"))?.trim();

//             if (!token) {
//                 await handleUnauthorized();
//                 return;
//             }

//             const response = await fetch(
//                 `${baseUrl}/api/notifications/${encodeURIComponent(id)}/read`,
//                 {
//                     method: "PATCH",
//                     headers: {
//                         Authorization: `Bearer ${token}`,
//                         "Content-Type": "application/json",
//                     },
//                 }
//             );

//             const data = await readResponse(response);

//             if (response.status === 401 || response.status === 403) {
//                 await handleUnauthorized();
//                 return;
//             }

//             if (!response.ok) {
//                 throw new Error(
//                     getMessage(data, "Unable to mark notification as read.")
//                 );
//             }

//             setNotifications((current) =>
//                 current.map((item) =>
//                     item._id === id ? { ...item, isRead: true } : item
//                 )
//             );
//         } catch (err) {
//             Alert.alert(
//                 "Error",
//                 err instanceof Error
//                     ? err.message
//                     : "Unable to mark notification as read."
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
//                 await handleUnauthorized();
//                 return;
//             }

//             const response = await fetch(
//                 `${baseUrl}/api/notifications/read-all`,
//                 {
//                     method: "PATCH",
//                     headers: {
//                         Authorization: `Bearer ${token}`,
//                         "Content-Type": "application/json",
//                     },
//                 }
//             );

//             const data = await readResponse(response);

//             if (response.status === 401 || response.status === 403) {
//                 await handleUnauthorized();
//                 return;
//             }

//             if (!response.ok) {
//                 throw new Error(
//                     getMessage(data, "Unable to mark notifications as read.")
//                 );
//             }

//             setNotifications((current) =>
//                 current.map((item) => ({ ...item, isRead: true }))
//             );
//         } catch (err) {
//             Alert.alert(
//                 "Error",
//                 err instanceof Error
//                     ? err.message
//                     : "Unable to mark all notifications as read."
//             );
//         } finally {
//             setUpdating(null);
//         }
//     };

//     const formatDate = (date: string) => {
//         const parsedDate = new Date(date);

//         if (Number.isNaN(parsedDate.getTime())) {
//             return "";
//         }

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
//                         {item.title}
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

//             <Text style={styles.date}>
//                 {formatDate(item.createdAt)}
//             </Text>

//             {!item.isRead && (
//                 <TouchableOpacity
//                     style={styles.readButton}
//                     disabled={updating !== null}
//                     onPress={() => void markAsRead(item._id)}
//                     activeOpacity={0.8}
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
//             <SafeAreaView
//                 style={styles.container}
//                 edges={["top", "bottom"]}
//             >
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
//         <SafeAreaView
//             style={styles.container}
//             edges={["top", "bottom"]}
//         >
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
//                     activeOpacity={0.8}
//                 >
//                     <Text
//                         style={[
//                             styles.markAllText,
//                             unreadCount === 0 && styles.disabledText,
//                         ]}
//                     >
//                         {updating === "all" ? "Updating..." : "Mark all"}
//                     </Text>
//                 </TouchableOpacity>
//             </View>

//             {error !== "" && notifications.length > 0 && (
//                 <View style={styles.errorCard}>
//                     <Text style={styles.errorText}>{error}</Text>

//                     <TouchableOpacity
//                         onPress={() => {
//                             if (refreshing) return;
//                             setRefreshing(true);
//                             void fetchNotifications(true);
//                         }}
//                         disabled={refreshing}
//                     >
//                         <Text style={styles.retryText}>
//                             {refreshing ? "Retrying..." : "Try Again"}
//                         </Text>
//                     </TouchableOpacity>
//                 </View>
//             )}

//             <FlatList
//                 data={notifications}
//                 keyExtractor={(item) => item._id}
//                 renderItem={renderNotification}
//                 contentContainerStyle={[
//                     styles.listContent,
//                     notifications.length === 0 && styles.emptyList,
//                 ]}
//                 refreshControl={
//                     <RefreshControl
//                         refreshing={refreshing}
//                         onRefresh={onRefresh}
//                         colors={["#087f5b"]}
//                     />
//                 }
//                 ListEmptyComponent={
//                     <View style={styles.center}>
//                         {error !== "" ? (
//                             <>
//                                 <Text style={styles.emptyTitle}>
//                                     Could not load notifications
//                                 </Text>

//                                 <Text style={styles.emptyMessage}>
//                                     {error}
//                                 </Text>

//                                 <TouchableOpacity
//                                     style={styles.retryButton}
//                                     onPress={() => {
//                                         if (refreshing) return;
//                                         setRefreshing(true);
//                                         void fetchNotifications(true);
//                                     }}
//                                     disabled={refreshing}
//                                 >
//                                     <Text style={styles.retryButtonText}>
//                                         {refreshing ? "Retrying..." : "Try Again"}
//                                     </Text>
//                                 </TouchableOpacity>
//                             </>
//                         ) : (
//                             <>
//                                 <Text style={styles.emptyTitle}>
//                                     No notifications yet
//                                 </Text>

//                                 <Text style={styles.emptyMessage}>
//                                     Your order updates will appear here.
//                                 </Text>
//                             </>
//                         )}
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
//         textAlign: "center",
//     },
//     emptyMessage: {
//         marginTop: 8,
//         fontSize: 13,
//         lineHeight: 19,
//         color: "#687582",
//         textAlign: "center",
//     },
//     errorCard: {
//         marginHorizontal: 16,
//         marginTop: 12,
//         padding: 12,
//         borderRadius: 8,
//         backgroundColor: "#fef2f2",
//     },
//     errorText: {
//         color: "#b91c1c",
//         fontSize: 13,
//         marginBottom: 8,
//     },
//     retryText: {
//         color: "#087f5b",
//         fontSize: 13,
//         fontWeight: "600",
//     },
//     retryButton: {
//         marginTop: 16,
//         paddingVertical: 10,
//         paddingHorizontal: 16,
//         borderRadius: 8,
//         backgroundColor: "#087f5b",
//     },
//     retryButtonText: {
//         color: "#ffffff",
//         fontSize: 14,
//         fontWeight: "600",
//     },
// });



import { useCallback, useState } from "react";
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
import { useFocusEffect, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import API_URL from "../../constants/api";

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

type ApiResponse = {
    message?: string;
    notifications?: NotificationItem[];
    data?: NotificationItem[] | { notifications?: NotificationItem[] };
};

export default function NotificationsScreen() {
    const router = useRouter();

    const [notifications, setNotifications] = useState<NotificationItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [updating, setUpdating] = useState<string | null>(null);
    const [error, setError] = useState("");
    const [sessionExpired, setSessionExpired] = useState(false);

    const unreadCount = notifications.filter(
        (item) => !item.isRead
    ).length;

    const baseUrl = API_URL.trim().replace(/\/+$/, "");

    const readResponse = async (
        response: Response
    ): Promise<ApiResponse | NotificationItem[]> => {
        const text = await response.text();

        if (!text.trim()) {
            return {};
        }

        try {
            return JSON.parse(text) as ApiResponse | NotificationItem[];
        } catch {
            throw new Error(
                `Invalid server response (HTTP ${response.status}). Check your backend URL.`
            );
        }
    };

    const getMessage = (
        data: ApiResponse | NotificationItem[],
        fallback: string
    ): string => {
        if (
            !Array.isArray(data) &&
            data &&
            typeof data.message === "string"
        ) {
            return data.message;
        }

        return fallback;
    };

    const handleUnauthorized = useCallback(async () => {
        if (sessionExpired) return;

        setSessionExpired(true);
        await AsyncStorage.multiRemove(["token", "role"]);

        Alert.alert(
            "Session expired",
            "Please log in again to view notifications.",
            [
                {
                    text: "OK",
                    onPress: () => router.replace("/auth/login"),
                },
            ],
            { cancelable: false }
        );
    }, [router, sessionExpired]);

    const fetchNotifications = useCallback(
        async (showError = false) => {
            try {
                setError("");

                if (!baseUrl) {
                    throw new Error("Backend API URL is not configured.");
                }

                const token = (await AsyncStorage.getItem("token"))?.trim();

                if (!token) {
                    await handleUnauthorized();
                    return;
                }

                const response = await fetch(
                    `${baseUrl}/api/notifications`,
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
                    await handleUnauthorized();
                    return;
                }

                if (!response.ok) {
                    throw new Error(
                        getMessage(data, "Unable to load notifications.")
                    );
                }

                let items: NotificationItem[] = [];

                if (Array.isArray(data)) {
                    items = data;
                } else if (Array.isArray(data.notifications)) {
                    items = data.notifications;
                } else if (Array.isArray(data.data)) {
                    items = data.data;
                } else if (
                    data.data &&
                    !Array.isArray(data.data) &&
                    Array.isArray(data.data.notifications)
                ) {
                    items = data.data.notifications;
                }

                setNotifications(items);
            } catch (err) {
                const message =
                    err instanceof Error
                        ? err.message
                        : "Unable to load notifications.";

                setError(message);

                if (showError) {
                    Alert.alert("Notifications", message);
                }
            } finally {
                setLoading(false);
                setRefreshing(false);
            }
        },
        [baseUrl, handleUnauthorized]
    );

    useFocusEffect(
        useCallback(() => {
            void fetchNotifications(false);
        }, [fetchNotifications])
    );

    const onRefresh = useCallback(() => {
        if (refreshing || updating !== null) return;

        setRefreshing(true);
        void fetchNotifications(true);
    }, [fetchNotifications, refreshing, updating]);

    const markAsRead = async (id: string) => {
        if (updating !== null) return;

        try {
            setUpdating(id);

            const token = (await AsyncStorage.getItem("token"))?.trim();

            if (!token) {
                await handleUnauthorized();
                return;
            }

            const response = await fetch(
                `${baseUrl}/api/notifications/${encodeURIComponent(id)}/read`,
                {
                    method: "PATCH",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                }
            );

            const data = await readResponse(response);

            if (response.status === 401 || response.status === 403) {
                await handleUnauthorized();
                return;
            }

            if (!response.ok) {
                throw new Error(
                    getMessage(data, "Unable to mark notification as read.")
                );
            }

            setNotifications((current) =>
                current.map((item) =>
                    item._id === id ? { ...item, isRead: true } : item
                )
            );
        } catch (err) {
            Alert.alert(
                "Error",
                err instanceof Error
                    ? err.message
                    : "Unable to mark notification as read."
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
                await handleUnauthorized();
                return;
            }

            const response = await fetch(
                `${baseUrl}/api/notifications/read-all`,
                {
                    method: "PATCH",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                }
            );

            const data = await readResponse(response);

            if (response.status === 401 || response.status === 403) {
                await handleUnauthorized();
                return;
            }

            if (!response.ok) {
                throw new Error(
                    getMessage(data, "Unable to mark notifications as read.")
                );
            }

            setNotifications((current) =>
                current.map((item) => ({ ...item, isRead: true }))
            );
        } catch (err) {
            Alert.alert(
                "Error",
                err instanceof Error
                    ? err.message
                    : "Unable to mark all notifications as read."
            );
        } finally {
            setUpdating(null);
        }
    };

    const formatDate = (date: string) => {
        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "";
        }

        return parsedDate.toLocaleString();
    };

    const formatAmount = (amount?: number) => {
        if (typeof amount !== "number" || !Number.isFinite(amount)) {
            return null;
        }

        return `₹${amount.toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        })}`;
    };

    const getOrderDetails = (
        order?: string | OrderDetails | null
    ): OrderDetails | null => {
        if (!order || typeof order === "string") {
            return null;
        }

        return order;
    };

    const renderNotification = ({
        item,
    }: {
        item: NotificationItem;
    }) => {
        const order = getOrderDetails(item.order);
        const buyerName = order?.deliveryAddress?.fullName;
        const products = order?.items ?? [];
        const total = formatAmount(order?.totalAmount);
        const status = order?.orderStatus ?? item.orderStatus;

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
                            {item.title}
                        </Text>

                        {!item.isRead && <View style={styles.unreadDot} />}
                    </View>

                    {status ? (
                        <View style={styles.statusBadge}>
                            <Text style={styles.statusText}>
                                {status}
                            </Text>
                        </View>
                    ) : null}
                </View>

                <Text style={styles.message}>{item.message}</Text>

                {order ? (
                    <View style={styles.orderDetails}>
                        <Text style={styles.sectionTitle}>
                            Order details
                        </Text>

                        {order.orderId ? (
                            <View style={styles.detailRow}>
                                <Text style={styles.detailLabel}>
                                    Order ID
                                </Text>
                                <Text style={styles.detailValue}>
                                    {order.orderId}
                                </Text>
                            </View>
                        ) : null}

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

                        {products.length > 0 ? (
                            <View style={styles.productSection}>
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
                                            {formatAmount(
                                                product.price * product.quantity
                                            )}
                                        </Text>
                                    </View>
                                ))}
                            </View>
                        ) : null}

                        {total !== null ? (
                            <View style={[styles.detailRow, styles.totalRow]}>
                                <Text style={styles.totalLabel}>
                                    Order total
                                </Text>
                                <Text style={styles.totalValue}>
                                    {total}
                                </Text>
                            </View>
                        ) : null}
                    </View>
                ) : null}

                <Text style={styles.date}>
                    {formatDate(item.createdAt)}
                </Text>

                {!item.isRead && (
                    <TouchableOpacity
                        style={styles.readButton}
                        disabled={updating !== null}
                        onPress={() => void markAsRead(item._id)}
                        activeOpacity={0.8}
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
            <SafeAreaView
                style={styles.container}
                edges={["top", "bottom"]}
            >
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
        <SafeAreaView
            style={styles.container}
            edges={["top", "bottom"]}
        >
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
                    activeOpacity={0.8}
                >
                    <Text
                        style={[
                            styles.markAllText,
                            unreadCount === 0 && styles.disabledText,
                        ]}
                    >
                        {updating === "all" ? "Updating..." : "Mark all"}
                    </Text>
                </TouchableOpacity>
            </View>

            {error !== "" && notifications.length > 0 && (
                <View style={styles.errorCard}>
                    <Text style={styles.errorText}>{error}</Text>

                    <TouchableOpacity
                        onPress={() => {
                            if (refreshing) return;
                            setRefreshing(true);
                            void fetchNotifications(true);
                        }}
                        disabled={refreshing}
                    >
                        <Text style={styles.retryText}>
                            {refreshing ? "Retrying..." : "Try Again"}
                        </Text>
                    </TouchableOpacity>
                </View>
            )}

            <FlatList
                data={notifications}
                keyExtractor={(item) => item._id}
                renderItem={renderNotification}
                contentContainerStyle={[
                    styles.listContent,
                    notifications.length === 0 && styles.emptyList,
                ]}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        colors={["#087f5b"]}
                    />
                }
                ListEmptyComponent={
                    <View style={styles.center}>
                        {error !== "" ? (
                            <>
                                <Text style={styles.emptyTitle}>
                                    Could not load notifications
                                </Text>

                                <Text style={styles.emptyMessage}>
                                    {error}
                                </Text>

                                <TouchableOpacity
                                    style={styles.retryButton}
                                    onPress={() => {
                                        if (refreshing) return;
                                        setRefreshing(true);
                                        void fetchNotifications(true);
                                    }}
                                    disabled={refreshing}
                                >
                                    <Text style={styles.retryButtonText}>
                                        {refreshing ? "Retrying..." : "Try Again"}
                                    </Text>
                                </TouchableOpacity>
                            </>
                        ) : (
                            <>
                                <Text style={styles.emptyTitle}>
                                    No notifications yet
                                </Text>

                                <Text style={styles.emptyMessage}>
                                    Your order updates will appear here.
                                </Text>
                            </>
                        )}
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
        borderRadius: 8,
        backgroundColor: "#f8fafc",
        borderWidth: 1,
        borderColor: "#e5e7eb",
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: "700",
        color: "#17212b",
        marginBottom: 10,
    },
    detailRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        gap: 12,
        marginBottom: 8,
    },
    detailLabel: {
        fontSize: 12,
        color: "#687582",
        flexShrink: 0,
    },
    detailValue: {
        flex: 1,
        fontSize: 12,
        fontWeight: "600",
        color: "#17212b",
        textAlign: "right",
    },
    productSection: {
        marginTop: 4,
    },
    productRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        gap: 10,
        paddingVertical: 10,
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
        fontSize: 12,
        fontWeight: "600",
        color: "#17212b",
    },
    totalRow: {
        marginTop: 12,
        marginBottom: 0,
        paddingTop: 10,
        borderTopWidth: 1,
        borderTopColor: "#d1d5db",
    },
    totalLabel: {
        fontSize: 13,
        fontWeight: "700",
        color: "#17212b",
    },
    totalValue: {
        fontSize: 14,
        fontWeight: "700",
        color: "#087f5b",
    },
    date: {
        marginTop: 10,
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
        textAlign: "center",
    },
    emptyMessage: {
        marginTop: 8,
        fontSize: 13,
        lineHeight: 19,
        color: "#687582",
        textAlign: "center",
    },
    errorCard: {
        marginHorizontal: 16,
        marginTop: 12,
        padding: 12,
        borderRadius: 8,
        backgroundColor: "#fef2f2",
    },
    errorText: {
        color: "#b91c1c",
        fontSize: 13,
        marginBottom: 8,
    },
    retryText: {
        color: "#087f5b",
        fontSize: 13,
        fontWeight: "600",
    },
    retryButton: {
        marginTop: 16,
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 8,
        backgroundColor: "#087f5b",
    },
    retryButtonText: {
        color: "#ffffff",
        fontSize: 14,
        fontWeight: "600",
    },
});
