

// import { useCallback, useEffect, useState } from "react";
// import { router } from "expo-router";
// import {
//     ActivityIndicator,
//     RefreshControl,
//     ScrollView,
//     StyleSheet,
//     Text,
//     TouchableOpacity,
//     View,
// } from "react-native";
// import API_URL from "../../constants/api";

// type Product = {
//     _id: string;
//     name: string;
//     category?: string | { name?: string };
//     price?: number;
//     image?: string;
// };

// type Category = {
//     _id: string;
//     name: string;
// };

// export default function Home() {
//     const [productCount, setProductCount] = useState(0);
//     const [categoryCount, setCategoryCount] = useState(0);
//     const [loading, setLoading] = useState(true);
//     const [refreshing, setRefreshing] = useState(false);
//     const [error, setError] = useState("");

//     const fetchDashboardData = useCallback(async () => {
//         try {
//             setError("");

//             const [productsResponse, categoriesResponse] =
//                 await Promise.all([
//                     fetch(`${API_URL.trim()}/api/products`),
//                     fetch(`${API_URL.trim()}/api/categories`),
//                 ]);

//             const productsText = await productsResponse.text();
//             const categoriesText = await categoriesResponse.text();

//             let productsData: any;
//             let categoriesData: any;

//             try {
//                 productsData = JSON.parse(productsText);
//             } catch {
//                 throw new Error(
//                     "Products API returned an invalid response. Check your backend URL."
//                 );
//             }

//             try {
//                 categoriesData = JSON.parse(categoriesText);
//             } catch {
//                 throw new Error(
//                     "Categories API returned an invalid response. Check your backend URL."
//                 );
//             }

//             if (!productsResponse.ok) {
//                 throw new Error(
//                     productsData.message || "Unable to load products."
//                 );
//             }

//             if (!categoriesResponse.ok) {
//                 throw new Error(
//                     categoriesData.message || "Unable to load categories."
//                 );
//             }

//             const products: Product[] = Array.isArray(productsData)
//                 ? productsData
//                 : Array.isArray(productsData.products)
//                     ? productsData.products
//                     : [];

//             const categories: Category[] = Array.isArray(categoriesData)
//                 ? categoriesData
//                 : Array.isArray(categoriesData.categories)
//                     ? categoriesData.categories
//                     : [];

//             setProductCount(products.length);
//             setCategoryCount(categories.length);
//         } catch (err) {
//             setError(
//                 err instanceof Error
//                     ? err.message
//                     : "Unable to load dashboard data."
//             );
//         } finally {
//             setLoading(false);
//             setRefreshing(false);
//         }
//     }, []);

//     useEffect(() => {
//         fetchDashboardData();
//     }, [fetchDashboardData]);

//     const onRefresh = () => {
//         setRefreshing(true);
//         fetchDashboardData();
//     };

//     return (
//         <ScrollView
//             style={styles.scrollView}
//             contentContainerStyle={styles.container}
//             refreshControl={
//                 <RefreshControl
//                     refreshing={refreshing}
//                     onRefresh={onRefresh}
//                 />
//             }
//         >
//             <View style={styles.header}>
//                 <Text style={styles.title}>Seller Dashboard</Text>
//                 <Text style={styles.subtitle}>
//                     Welcome to your Product Store
//                 </Text>
//             </View>

//             <View style={styles.statsContainer}>
//                 <View style={styles.statCard}>
//                     {loading ? (
//                         <ActivityIndicator
//                             size="small"
//                             color="#1E3A8A"
//                         />
//                     ) : (
//                         <Text style={styles.statNumber}>
//                             {productCount}
//                         </Text>
//                     )}
//                     <Text style={styles.statLabel}>Total Products</Text>
//                 </View>

//                 <View style={styles.statCard}>
//                     {loading ? (
//                         <ActivityIndicator
//                             size="small"
//                             color="#1E3A8A"
//                         />
//                     ) : (
//                         <Text style={styles.statNumber}>
//                             {categoryCount}
//                         </Text>
//                     )}
//                     <Text style={styles.statLabel}>Categories</Text>
//                 </View>
//             </View>

//             {error !== "" && (
//                 <View style={styles.errorCard}>
//                     <Text style={styles.errorText}>{error}</Text>

//                     <TouchableOpacity
//                         style={styles.retryButton}
//                         onPress={fetchDashboardData}
//                     >
//                         <Text style={styles.retryButtonText}>
//                             Try Again
//                         </Text>
//                     </TouchableOpacity>
//                 </View>
//             )}

//             <Text style={styles.sectionTitle}>Quick Actions</Text>

//             <TouchableOpacity
//                 style={styles.actionButton}
//                 onPress={() => router.push("/seller/add-product")}
//             >
//                 <Text style={styles.actionTitle}>Add Product</Text>
//                 <Text style={styles.actionDescription}>
//                     Add a new product to your store
//                 </Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//                 style={styles.actionButton}
//                 onPress={() => router.push("/seller/products")}
//             >
//                 <Text style={styles.actionTitle}>My Products</Text>
//                 <Text style={styles.actionDescription}>
//                     View, edit, and manage your products
//                 </Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//                 style={styles.actionButton}
//                 onPress={() => router.push("/seller/categories")}
//             >
//                 <Text style={styles.actionTitle}>Manage Categories</Text>
//                 <Text style={styles.actionDescription}>
//                     Add and manage product categories
//                 </Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//                 style={styles.actionButton}
//                 onPress={() => router.push("/seller/orders")}
//             >
//                 <Text style={styles.actionTitle}>Manage Orders</Text>
//                 <Text style={styles.actionDescription}>
//                     View customer orders and update order status
//                 </Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//                 style={styles.actionButton}
//                 onPress={() => router.push("/seller/notifications")}
//             >
//                 <Text style={styles.actionTitle}>Notifications</Text>
//                 <Text style={styles.actionDescription}>
//                     View new order alerts and order updates
//                 </Text>
//             </TouchableOpacity>
//         </ScrollView>
//     );
// }

// const styles = StyleSheet.create({
//     scrollView: {
//         flex: 1,
//         backgroundColor: "#F5F7FB",
//     },
//     container: {
//         padding: 20,
//         paddingBottom: 32,
//     },
//     header: {
//         backgroundColor: "#1E3A8A",
//         padding: 24,
//         borderRadius: 16,
//         marginBottom: 24,
//     },
//     title: {
//         fontSize: 28,
//         fontWeight: "700",
//         color: "#FFFFFF",
//         marginBottom: 8,
//     },
//     subtitle: {
//         fontSize: 15,
//         color: "#DBEAFE",
//     },
//     statsContainer: {
//         flexDirection: "row",
//         gap: 14,
//         marginBottom: 28,
//     },
//     statCard: {
//         flex: 1,
//         minHeight: 105,
//         justifyContent: "center",
//         backgroundColor: "#FFFFFF",
//         padding: 20,
//         borderRadius: 14,
//         elevation: 2,
//     },
//     statNumber: {
//         fontSize: 28,
//         fontWeight: "700",
//         color: "#1E3A8A",
//         marginBottom: 6,
//     },
//     statLabel: {
//         fontSize: 14,
//         color: "#64748B",
//     },
//     sectionTitle: {
//         fontSize: 20,
//         fontWeight: "700",
//         color: "#1E293B",
//         marginBottom: 14,
//     },
//     actionButton: {
//         backgroundColor: "#FFFFFF",
//         padding: 18,
//         borderRadius: 14,
//         marginBottom: 14,
//         borderWidth: 1,
//         borderColor: "#E2E8F0",
//     },
//     actionTitle: {
//         fontSize: 17,
//         fontWeight: "700",
//         color: "#1E293B",
//         marginBottom: 6,
//     },
//     actionDescription: {
//         fontSize: 14,
//         color: "#64748B",
//     },
//     errorCard: {
//         backgroundColor: "#FEF2F2",
//         borderColor: "#FECACA",
//         borderWidth: 1,
//         borderRadius: 12,
//         padding: 16,
//         marginBottom: 24,
//     },
//     errorText: {
//         fontSize: 14,
//         color: "#B91C1C",
//         marginBottom: 12,
//     },
//     retryButton: {
//         alignSelf: "flex-start",
//         backgroundColor: "#1E3A8A",
//         paddingVertical: 10,
//         paddingHorizontal: 16,
//         borderRadius: 8,
//     },
//     retryButtonText: {
//         color: "#FFFFFF",
//         fontSize: 14,
//         fontWeight: "600",
//     },
// });

// import { useCallback, useEffect, useState } from "react";
// import { router, useFocusEffect } from "expo-router";
// import {
//     ActivityIndicator,
//     RefreshControl,
//     ScrollView,
//     StyleSheet,
//     Text,
//     TouchableOpacity,
//     View,
// } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import API_URL from "../../constants/api";

// type Product = {
//     _id: string;
//     name: string;
//     category?: string | { name?: string };
//     price?: number;
//     image?: string;
// };

// type Category = {
//     _id: string;
//     name: string;
// };

// function getArrayData<T>(
//     data: unknown,
//     key: string
// ): T[] {
//     if (Array.isArray(data)) {
//         return data as T[];
//     }

//     if (
//         data &&
//         typeof data === "object" &&
//         key in data
//     ) {
//         const value = (data as Record<string, unknown>)[key];
//         return Array.isArray(value) ? (value as T[]) : [];
//     }

//     return [];
// }

// export default function Home() {
//     const [productCount, setProductCount] = useState(0);
//     const [categoryCount, setCategoryCount] = useState(0);
//     const [loading, setLoading] = useState(true);
//     const [refreshing, setRefreshing] = useState(false);
//     const [error, setError] = useState("");
//     const [requestId, setRequestId] = useState(0);

//     const fetchDashboardData = useCallback(async () => {
//         try {
//             setError("");

//             const baseUrl = API_URL.trim();

//             if (!baseUrl) {
//                 throw new Error("Backend API URL is not configured.");
//             }

//             const [productsResponse, categoriesResponse] =
//                 await Promise.all([
//                     fetch(`${baseUrl}/api/products`),
//                     fetch(`${baseUrl}/api/categories`),
//                 ]);

//             const [productsText, categoriesText] =
//                 await Promise.all([
//                     productsResponse.text(),
//                     categoriesResponse.text(),
//                 ]);

//             let productsData: unknown;
//             let categoriesData: unknown;

//             try {
//                 productsData = JSON.parse(productsText);
//             } catch {
//                 throw new Error(
//                     "Products API returned an invalid response. Check your backend URL."
//                 );
//             }

//             try {
//                 categoriesData = JSON.parse(categoriesText);
//             } catch {
//                 throw new Error(
//                     "Categories API returned an invalid response. Check your backend URL."
//                 );
//             }

//             if (!productsResponse.ok) {
//                 const message =
//                     productsData &&
//                         typeof productsData === "object" &&
//                         "message" in productsData
//                         ? String(
//                             (productsData as { message: unknown }).message
//                         )
//                         : "Unable to load products.";

//                 throw new Error(message);
//             }

//             if (!categoriesResponse.ok) {
//                 const message =
//                     categoriesData &&
//                         typeof categoriesData === "object" &&
//                         "message" in categoriesData
//                         ? String(
//                             (categoriesData as { message: unknown }).message
//                         )
//                         : "Unable to load categories.";

//                 throw new Error(message);
//             }

//             const products = getArrayData<Product>(
//                 productsData,
//                 "products"
//             );

//             const categories = getArrayData<Category>(
//                 categoriesData,
//                 "categories"
//             );

//             setProductCount(products.length);
//             setCategoryCount(categories.length);
//         } catch (err) {
//             setError(
//                 err instanceof Error
//                     ? err.message
//                     : "Unable to load dashboard data."
//             );
//         } finally {
//             setLoading(false);
//             setRefreshing(false);
//         }
//     }, []);

//     // Refresh the dashboard whenever it becomes the active screen.
//     useFocusEffect(
//         useCallback(() => {
//             let isActive = true;

//             const loadData = async () => {
//                 try {
//                     setError("");

//                     const baseUrl = API_URL.trim();

//                     if (!baseUrl) {
//                         throw new Error(
//                             "Backend API URL is not configured."
//                         );
//                     }

//                     const [productsResponse, categoriesResponse] =
//                         await Promise.all([
//                             fetch(`${baseUrl}/api/products`),
//                             fetch(`${baseUrl}/api/categories`),
//                         ]);

//                     const [productsText, categoriesText] =
//                         await Promise.all([
//                             productsResponse.text(),
//                             categoriesResponse.text(),
//                         ]);

//                     let productsData: unknown;
//                     let categoriesData: unknown;

//                     try {
//                         productsData = JSON.parse(productsText);
//                     } catch {
//                         throw new Error(
//                             "Products API returned an invalid response. Check your backend URL."
//                         );
//                     }

//                     try {
//                         categoriesData = JSON.parse(categoriesText);
//                     } catch {
//                         throw new Error(
//                             "Categories API returned an invalid response. Check your backend URL."
//                         );
//                     }

//                     if (!productsResponse.ok) {
//                         const message =
//                             productsData &&
//                                 typeof productsData === "object" &&
//                                 "message" in productsData
//                                 ? String(
//                                     (
//                                         productsData as {
//                                             message: unknown;
//                                         }
//                                     ).message
//                                 )
//                                 : "Unable to load products.";

//                         throw new Error(message);
//                     }

//                     if (!categoriesResponse.ok) {
//                         const message =
//                             categoriesData &&
//                                 typeof categoriesData === "object" &&
//                                 "message" in categoriesData
//                                 ? String(
//                                     (
//                                         categoriesData as {
//                                             message: unknown;
//                                         }
//                                     ).message
//                                 )
//                                 : "Unable to load categories.";

//                         throw new Error(message);
//                     }

//                     const products = getArrayData<Product>(
//                         productsData,
//                         "products"
//                     );

//                     const categories = getArrayData<Category>(
//                         categoriesData,
//                         "categories"
//                     );

//                     if (isActive) {
//                         setProductCount(products.length);
//                         setCategoryCount(categories.length);
//                         setError("");
//                     }
//                 } catch (err) {
//                     if (isActive) {
//                         setError(
//                             err instanceof Error
//                                 ? err.message
//                                 : "Unable to load dashboard data."
//                         );
//                     }
//                 } finally {
//                     if (isActive) {
//                         setLoading(false);
//                         setRefreshing(false);
//                     }
//                 }
//             };

//             void loadData();

//             return () => {
//                 isActive = false;
//             };
//         }, [])
//     );

//     const onRefresh = useCallback(() => {
//         setRefreshing(true);
//         void fetchDashboardData();
//     }, [fetchDashboardData]);

//     return (
//         <SafeAreaView style={styles.safeArea} edges={["top"]}>
//             <ScrollView
//                 style={styles.scrollView}
//                 contentContainerStyle={styles.container}
//                 refreshControl={
//                     <RefreshControl
//                         refreshing={refreshing}
//                         onRefresh={onRefresh}
//                     />
//                 }
//             >
//                 <View style={styles.header}>
//                     <Text style={styles.title}>
//                         Seller Dashboard
//                     </Text>

//                     <Text style={styles.subtitle}>
//                         Welcome to your Product Store
//                     </Text>
//                 </View>

//                 <View style={styles.statsContainer}>
//                     <View style={styles.statCard}>
//                         {loading ? (
//                             <ActivityIndicator
//                                 size="small"
//                                 color="#1E3A8A"
//                             />
//                         ) : (
//                             <Text style={styles.statNumber}>
//                                 {productCount}
//                             </Text>
//                         )}

//                         <Text style={styles.statLabel}>
//                             Total Products
//                         </Text>
//                     </View>

//                     <View style={styles.statCard}>
//                         {loading ? (
//                             <ActivityIndicator
//                                 size="small"
//                                 color="#1E3A8A"
//                             />
//                         ) : (
//                             <Text style={styles.statNumber}>
//                                 {categoryCount}
//                             </Text>
//                         )}

//                         <Text style={styles.statLabel}>
//                             Categories
//                         </Text>
//                     </View>
//                 </View>

//                 {error !== "" && (
//                     <View style={styles.errorCard}>
//                         <Text style={styles.errorText}>
//                             {error}
//                         </Text>

//                         <TouchableOpacity
//                             style={styles.retryButton}
//                             onPress={onRefresh}
//                             disabled={refreshing}
//                         >
//                             <Text style={styles.retryButtonText}>
//                                 {refreshing ? "Loading..." : "Try Again"}
//                             </Text>
//                         </TouchableOpacity>
//                     </View>
//                 )}

//                 <Text style={styles.sectionTitle}>
//                     Quick Actions
//                 </Text>

//                 <TouchableOpacity
//                     style={styles.actionButton}
//                     onPress={() =>
//                         router.push("/seller/add-product")
//                     }
//                     activeOpacity={0.8}
//                 >
//                     <Text style={styles.actionTitle}>
//                         Add Product
//                     </Text>

//                     <Text style={styles.actionDescription}>
//                         Add a new product to your store
//                     </Text>
//                 </TouchableOpacity>

//                 <TouchableOpacity
//                     style={styles.actionButton}
//                     onPress={() =>
//                         router.push("/seller/products")
//                     }
//                     activeOpacity={0.8}
//                 >
//                     <Text style={styles.actionTitle}>
//                         My Products
//                     </Text>

//                     <Text style={styles.actionDescription}>
//                         View, edit, and manage your products
//                     </Text>
//                 </TouchableOpacity>

//                 <TouchableOpacity
//                     style={styles.actionButton}
//                     onPress={() =>
//                         router.push("/seller/categories")
//                     }
//                     activeOpacity={0.8}
//                 >
//                     <Text style={styles.actionTitle}>
//                         Manage Categories
//                     </Text>

//                     <Text style={styles.actionDescription}>
//                         Add and manage product categories
//                     </Text>
//                 </TouchableOpacity>

//                 <TouchableOpacity
//                     style={styles.actionButton}
//                     onPress={() =>
//                         router.push("/seller/orders")
//                     }
//                     activeOpacity={0.8}
//                 >
//                     <Text style={styles.actionTitle}>
//                         Manage Orders
//                     </Text>

//                     <Text style={styles.actionDescription}>
//                         View customer orders and update order status
//                     </Text>
//                 </TouchableOpacity>

//                 <TouchableOpacity
//                     style={styles.actionButton}
//                     onPress={() =>
//                         router.push("/seller/notifications")
//                     }
//                     activeOpacity={0.8}
//                 >
//                     <Text style={styles.actionTitle}>
//                         Notifications
//                     </Text>

//                     <Text style={styles.actionDescription}>
//                         View new order alerts and order updates
//                     </Text>
//                 </TouchableOpacity>
//             </ScrollView>
//         </SafeAreaView>
//     );
// }

// const styles = StyleSheet.create({
//     safeArea: {
//         flex: 1,
//         backgroundColor: "#F5F7FB",
//     },
//     scrollView: {
//         flex: 1,
//         backgroundColor: "#F5F7FB",
//     },
//     container: {
//         padding: 20,
//         paddingBottom: 32,
//     },
//     header: {
//         backgroundColor: "#1E3A8A",
//         padding: 24,
//         borderRadius: 16,
//         marginBottom: 24,
//     },
//     title: {
//         fontSize: 28,
//         fontWeight: "700",
//         color: "#FFFFFF",
//         marginBottom: 8,
//     },
//     subtitle: {
//         fontSize: 15,
//         color: "#DBEAFE",
//     },
//     statsContainer: {
//         flexDirection: "row",
//         gap: 14,
//         marginBottom: 28,
//     },
//     statCard: {
//         flex: 1,
//         minHeight: 105,
//         justifyContent: "center",
//         backgroundColor: "#FFFFFF",
//         padding: 20,
//         borderRadius: 14,
//         elevation: 2,
//     },
//     statNumber: {
//         fontSize: 28,
//         fontWeight: "700",
//         color: "#1E3A8A",
//         marginBottom: 6,
//     },
//     statLabel: {
//         fontSize: 14,
//         color: "#64748B",
//     },
//     sectionTitle: {
//         fontSize: 20,
//         fontWeight: "700",
//         color: "#1E293B",
//         marginBottom: 14,
//     },
//     actionButton: {
//         backgroundColor: "#FFFFFF",
//         padding: 18,
//         borderRadius: 14,
//         marginBottom: 14,
//         borderWidth: 1,
//         borderColor: "#E2E8F0",
//     },
//     actionTitle: {
//         fontSize: 17,
//         fontWeight: "700",
//         color: "#1E293B",
//         marginBottom: 6,
//     },
//     actionDescription: {
//         fontSize: 14,
//         color: "#64748B",
//     },
//     errorCard: {
//         backgroundColor: "#FEF2F2",
//         borderColor: "#FECACA",
//         borderWidth: 1,
//         borderRadius: 12,
//         padding: 16,
//         marginBottom: 24,
//     },
//     errorText: {
//         fontSize: 14,
//         color: "#B91C1C",
//         marginBottom: 12,
//     },
//     retryButton: {
//         alignSelf: "flex-start",
//         backgroundColor: "#1E3A8A",
//         paddingVertical: 10,
//         paddingHorizontal: 16,
//         borderRadius: 8,
//     },
//     retryButtonText: {
//         color: "#FFFFFF",
//         fontSize: 14,
//         fontWeight: "600",
//     },
// });

import { useCallback, useState } from "react";
import { router, useFocusEffect } from "expo-router";
import {
    ActivityIndicator,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import API_URL from "../../constants/api";

type Product = {
    _id: string;
    name: string;
    category?: string | { name?: string };
    price?: number;
    image?: string;
};

type Category = {
    _id: string;
    name: string;
    isActive?: boolean;
};

function getArrayData<T>(data: unknown, key: string): T[] {
    if (Array.isArray(data)) {
        return data as T[];
    }

    if (
        data &&
        typeof data === "object" &&
        key in data
    ) {
        const value = (data as Record<string, unknown>)[key];
        return Array.isArray(value) ? (value as T[]) : [];
    }

    return [];
}

async function readResponse(response: Response): Promise<unknown> {
    const text = await response.text();

    if (!text.trim()) {
        throw new Error(
            `The server returned an empty response (HTTP ${response.status}).`
        );
    }

    try {
        return JSON.parse(text);
    } catch {
        throw new Error(
            `Invalid server response (HTTP ${response.status}). Check your backend URL.`
        );
    }
}

function getErrorMessage(data: unknown, fallback: string): string {
    if (
        data &&
        typeof data === "object" &&
        "message" in data &&
        typeof data.message === "string"
    ) {
        return data.message;
    }

    return fallback;
}

export default function Home() {
    const [productCount, setProductCount] = useState(0);
    const [categoryCount, setCategoryCount] = useState(0);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState("");

    const fetchDashboardData = useCallback(
        async (isActive: () => boolean = () => true) => {
            try {
                setError("");

                const baseUrl = API_URL.trim().replace(/\/+$/, "");

                if (!baseUrl) {
                    throw new Error(
                        "Backend API URL is not configured."
                    );
                }

                const [productsResponse, categoriesResponse] =
                    await Promise.all([
                        fetch(`${baseUrl}/api/products`),
                        fetch(`${baseUrl}/api/categories`),
                    ]);

                const [productsData, categoriesData] =
                    await Promise.all([
                        readResponse(productsResponse),
                        readResponse(categoriesResponse),
                    ]);

                if (!productsResponse.ok) {
                    throw new Error(
                        getErrorMessage(
                            productsData,
                            "Unable to load products."
                        )
                    );
                }

                if (!categoriesResponse.ok) {
                    throw new Error(
                        getErrorMessage(
                            categoriesData,
                            "Unable to load categories."
                        )
                    );
                }

                const products = getArrayData<Product>(
                    productsData,
                    "products"
                );

                const allCategories = getArrayData<Category>(
                    categoriesData,
                    "categories"
                );

                const activeCategories = allCategories.filter(
                    (item) =>
                        item &&
                        typeof item.name === "string" &&
                        item.isActive !== false
                );

                if (isActive()) {
                    setProductCount(products.length);
                    setCategoryCount(activeCategories.length);
                    setError("");
                }
            } catch (err) {
                if (isActive()) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : "Unable to load dashboard data."
                    );
                }
            } finally {
                if (isActive()) {
                    setLoading(false);
                    setRefreshing(false);
                }
            }
        },
        []
    );

    // Load fresh dashboard data whenever this screen becomes active.
    useFocusEffect(
        useCallback(() => {
            let isActive = true;

            setLoading(true);

            void fetchDashboardData(() => isActive);

            return () => {
                isActive = false;
            };
        }, [fetchDashboardData])
    );

    const onRefresh = useCallback(() => {
        if (refreshing) return;

        setRefreshing(true);
        void fetchDashboardData();
    }, [fetchDashboardData, refreshing]);

    return (
        <SafeAreaView style={styles.safeArea} edges={["top"]}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.container}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                    />
                }
            >
                <View style={styles.header}>
                    <Text style={styles.title}>
                        Seller Dashboard
                    </Text>

                    <Text style={styles.subtitle}>
                        Welcome to your Product Store
                    </Text>
                </View>

                <View style={styles.statsContainer}>
                    <View style={styles.statCard}>
                        {loading ? (
                            <ActivityIndicator
                                size="small"
                                color="#1E3A8A"
                            />
                        ) : (
                            <Text style={styles.statNumber}>
                                {productCount}
                            </Text>
                        )}

                        <Text style={styles.statLabel}>
                            Total Products
                        </Text>
                    </View>

                    <View style={styles.statCard}>
                        {loading ? (
                            <ActivityIndicator
                                size="small"
                                color="#1E3A8A"
                            />
                        ) : (
                            <Text style={styles.statNumber}>
                                {categoryCount}
                            </Text>
                        )}

                        <Text style={styles.statLabel}>
                            Categories
                        </Text>
                    </View>
                </View>

                {error !== "" && (
                    <View style={styles.errorCard}>
                        <Text style={styles.errorText}>
                            {error}
                        </Text>

                        <TouchableOpacity
                            style={styles.retryButton}
                            onPress={onRefresh}
                            disabled={refreshing}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.retryButtonText}>
                                {refreshing ? "Loading..." : "Try Again"}
                            </Text>
                        </TouchableOpacity>
                    </View>
                )}

                <Text style={styles.sectionTitle}>
                    Quick Actions
                </Text>

                <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => router.push("/seller/add-product")}
                    activeOpacity={0.8}
                >
                    <Text style={styles.actionTitle}>
                        Add Product
                    </Text>

                    <Text style={styles.actionDescription}>
                        Add a new product to your store
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => router.push("/seller/products")}
                    activeOpacity={0.8}
                >
                    <Text style={styles.actionTitle}>
                        My Products
                    </Text>

                    <Text style={styles.actionDescription}>
                        View, edit, and manage your products
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => router.push("/seller/categories")}
                    activeOpacity={0.8}
                >
                    <Text style={styles.actionTitle}>
                        Manage Categories
                    </Text>

                    <Text style={styles.actionDescription}>
                        Add and manage product categories
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => router.push("/seller/orders")}
                    activeOpacity={0.8}
                >
                    <Text style={styles.actionTitle}>
                        Manage Orders
                    </Text>

                    <Text style={styles.actionDescription}>
                        View customer orders and update order status
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.actionButton}
                    onPress={() => router.push("/seller/notifications")}
                    activeOpacity={0.8}
                >
                    <Text style={styles.actionTitle}>
                        Notifications
                    </Text>

                    <Text style={styles.actionDescription}>
                        View new order alerts and order updates
                    </Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#F5F7FB",
    },
    scrollView: {
        flex: 1,
        backgroundColor: "#F5F7FB",
    },
    container: {
        padding: 20,
        paddingBottom: 32,
    },
    header: {
        backgroundColor: "#1E3A8A",
        padding: 24,
        borderRadius: 16,
        marginBottom: 24,
    },
    title: {
        fontSize: 28,
        fontWeight: "700",
        color: "#FFFFFF",
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 15,
        color: "#DBEAFE",
    },
    statsContainer: {
        flexDirection: "row",
        gap: 14,
        marginBottom: 28,
    },
    statCard: {
        flex: 1,
        minHeight: 105,
        justifyContent: "center",
        backgroundColor: "#FFFFFF",
        padding: 20,
        borderRadius: 14,
        elevation: 2,
    },
    statNumber: {
        fontSize: 28,
        fontWeight: "700",
        color: "#1E3A8A",
        marginBottom: 6,
    },
    statLabel: {
        fontSize: 14,
        color: "#64748B",
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: "700",
        color: "#1E293B",
        marginBottom: 14,
    },
    actionButton: {
        backgroundColor: "#FFFFFF",
        padding: 18,
        borderRadius: 14,
        marginBottom: 14,
        borderWidth: 1,
        borderColor: "#E2E8F0",
    },
    actionTitle: {
        fontSize: 17,
        fontWeight: "700",
        color: "#1E293B",
        marginBottom: 6,
    },
    actionDescription: {
        fontSize: 14,
        color: "#64748B",
    },
    errorCard: {
        backgroundColor: "#FEF2F2",
        borderColor: "#FECACA",
        borderWidth: 1,
        borderRadius: 12,
        padding: 16,
        marginBottom: 24,
    },
    errorText: {
        fontSize: 14,
        color: "#B91C1C",
        marginBottom: 12,
    },
    retryButton: {
        alignSelf: "flex-start",
        backgroundColor: "#1E3A8A",
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 8,
    },
    retryButtonText: {
        color: "#FFFFFF",
        fontSize: 14,
        fontWeight: "600",
    },
});
