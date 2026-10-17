



// import { router } from "expo-router";
// import { useEffect, useState } from "react";
// import {
//     ActivityIndicator,
//     Alert,
//     Image,
//     Modal,
//     RefreshControl,
//     ScrollView,
//     StyleSheet,
//     Text,
//     TextInput,
//     TouchableOpacity,
//     View,
// } from "react-native";
// import API_URL from "../../constants/api";

// type Product = {
//     _id: string;
//     name: string;
//     category: string;
//     price: number;
//     image?: string;
// };

// export default function Products() {
//     const [products, setProducts] = useState<Product[]>([]);
//     const [searchQuery, setSearchQuery] = useState("");
//     const [loading, setLoading] = useState(true);
//     const [refreshing, setRefreshing] = useState(false);
//     const [deleteProductId, setDeleteProductId] = useState<string | null>(null);
//     const [deleting, setDeleting] = useState(false);

//     const fetchProducts = async () => {
//         try {
//             const response = await fetch(`${API_URL}/api/products`);

//             if (!response.ok) {
//                 throw new Error("Failed to fetch products");
//             }

//             const data = await response.json();

//             if (Array.isArray(data)) {
//                 setProducts(data);
//             } else if (Array.isArray(data.products)) {
//                 setProducts(data.products);
//             } else {
//                 setProducts([]);
//             }
//         } catch (error) {
//             console.error("Fetch products error:", error);
//             Alert.alert(
//                 "Error",
//                 "Unable to load products. Please try again."
//             );
//         } finally {
//             setLoading(false);
//         }
//     };

//     useEffect(() => {
//         void fetchProducts();
//     }, []);

//     const filteredProducts = products.filter((product) => {
//         const query = searchQuery.trim().toLowerCase();

//         return (
//             product.name.toLowerCase().includes(query) ||
//             String(product.category ?? "").toLowerCase().includes(query)
//         );
//     });

//     const onRefresh = async () => {
//         setRefreshing(true);

//         try {
//             await fetchProducts();
//         } finally {
//             setRefreshing(false);
//         }
//     };

//     const handleEdit = (productId: string) => {
//         router.push({
//             pathname: "/seller/edit-product",
//             params: {
//                 id: productId,
//             },
//         });
//     };

//     const handleDelete = async () => {
//         if (!deleteProductId) return;

//         try {
//             setDeleting(true);

//             const response = await fetch(
//                 `${API_URL}/api/products/${deleteProductId}`,
//                 {
//                     method: "DELETE",
//                 }
//             );

//             if (!response.ok) {
//                 const errorText = await response.text();
//                 console.error("Delete product error:", errorText);
//                 throw new Error("Failed to delete product");
//             }

//             setProducts((currentProducts) =>
//                 currentProducts.filter(
//                     (product) => product._id !== deleteProductId
//                 )
//             );

//             setDeleteProductId(null);

//             Alert.alert("Success", "Product deleted successfully.");
//         } catch (error) {
//             console.error("Delete product error:", error);

//             Alert.alert(
//                 "Error",
//                 "Unable to delete the product. Please try again."
//             );
//         } finally {
//             setDeleting(false);
//         }
//     };

//     if (loading) {
//         return (
//             <View style={styles.loadingScreen}>
//                 <ActivityIndicator size="large" color="#111111" />
//                 <Text style={styles.loadingText}>Loading products...</Text>
//             </View>
//         );
//     }

//     return (
//         <View style={styles.screen}>
//             <ScrollView
//                 contentContainerStyle={styles.container}
//                 keyboardShouldPersistTaps="handled"
//                 keyboardDismissMode="on-drag"
//                 showsVerticalScrollIndicator={false}
//                 refreshControl={
//                     <RefreshControl
//                         refreshing={refreshing}
//                         onRefresh={onRefresh}
//                         colors={["#111111"]}
//                         tintColor="#111111"
//                     />
//                 }
//             >
//                 <View style={styles.content}>
//                     <View style={styles.header}>
//                         <View style={styles.headerText}>
//                             <Text style={styles.title}>Products</Text>

//                             <Text style={styles.subtitle}>
//                                 Manage your products
//                             </Text>
//                         </View>

//                         <TouchableOpacity
//                             style={styles.addButton}
//                             onPress={() => router.push("/seller/add-product")}
//                             activeOpacity={0.8}
//                         >
//                             <Text style={styles.addButtonText}>
//                                 + Add Product
//                             </Text>
//                         </TouchableOpacity>
//                     </View>

//                     <TextInput
//                         style={styles.searchInput}
//                         placeholder="Search by product name or category..."
//                         placeholderTextColor="#888888"
//                         value={searchQuery}
//                         onChangeText={setSearchQuery}
//                         autoCapitalize="none"
//                         autoCorrect={false}
//                         clearButtonMode="while-editing"
//                         returnKeyType="search"
//                     />

//                     {products.length === 0 ? (
//                         <View style={styles.emptyContainer}>
//                             <Text style={styles.emptyTitle}>
//                                 No products found
//                             </Text>

//                             <Text style={styles.emptyText}>
//                                 Add your first product to see it here.
//                             </Text>

//                             <TouchableOpacity
//                                 style={styles.emptyAddButton}
//                                 onPress={() =>
//                                     router.push("/seller/add-product")
//                                 }
//                                 activeOpacity={0.8}
//                             >
//                                 <Text style={styles.emptyAddButtonText}>
//                                     Add Product
//                                 </Text>
//                             </TouchableOpacity>
//                         </View>
//                     ) : filteredProducts.length === 0 ? (
//                         <View style={styles.emptyContainer}>
//                             <Text style={styles.emptyTitle}>
//                                 No matching products
//                             </Text>

//                             <Text style={styles.emptyText}>
//                                 Try another product name or category.
//                             </Text>

//                             <TouchableOpacity
//                                 style={styles.clearSearchButton}
//                                 onPress={() => setSearchQuery("")}
//                                 activeOpacity={0.8}
//                             >
//                                 <Text style={styles.clearSearchButtonText}>
//                                     Clear Search
//                                 </Text>
//                             </TouchableOpacity>
//                         </View>
//                     ) : (
//                         <View style={styles.productList}>
//                             {filteredProducts.map((product) => (
//                                 <View
//                                     key={product._id}
//                                     style={styles.productCard}
//                                 >
//                                     {product.image ? (
//                                         <Image
//                                             source={{
//                                                 uri: product.image,
//                                             }}
//                                             style={styles.productImage}
//                                             resizeMode="cover"
//                                         />
//                                     ) : (
//                                         <View style={styles.imagePlaceholder}>
//                                             <Text
//                                                 style={
//                                                     styles.imagePlaceholderText
//                                                 }
//                                             >
//                                                 No Image
//                                             </Text>
//                                         </View>
//                                     )}

//                                     <View style={styles.productInfo}>
//                                         <View style={styles.nameCategoryRow}>
//                                             <Text
//                                                 style={styles.productName}
//                                                 numberOfLines={2}
//                                             >
//                                                 {product.name}
//                                             </Text>

//                                             <View style={styles.categoryBadge}>
//                                                 <Text
//                                                     style={styles.categoryText}
//                                                     numberOfLines={2}
//                                                 >
//                                                     {product.category}
//                                                 </Text>
//                                             </View>
//                                         </View>

//                                         <Text style={styles.price}>
//                                             ₹{product.price}
//                                         </Text>

//                                         <View style={styles.actions}>
//                                             <TouchableOpacity
//                                                 style={styles.editButton}
//                                                 onPress={() =>
//                                                     handleEdit(product._id)
//                                                 }
//                                                 activeOpacity={0.8}
//                                             >
//                                                 <Text
//                                                     style={styles.editButtonText}
//                                                 >
//                                                     Edit
//                                                 </Text>
//                                             </TouchableOpacity>

//                                             <TouchableOpacity
//                                                 style={styles.deleteButton}
//                                                 onPress={() =>
//                                                     setDeleteProductId(
//                                                         product._id
//                                                     )
//                                                 }
//                                                 activeOpacity={0.8}
//                                             >
//                                                 <Text
//                                                     style={
//                                                         styles.deleteButtonText
//                                                     }
//                                                 >
//                                                     Delete
//                                                 </Text>
//                                             </TouchableOpacity>
//                                         </View>
//                                     </View>
//                                 </View>
//                             ))}
//                         </View>
//                     )}
//                 </View>
//             </ScrollView>

//             <Modal
//                 visible={deleteProductId !== null}
//                 transparent
//                 animationType="fade"
//                 statusBarTranslucent
//                 onRequestClose={() => {
//                     if (!deleting) {
//                         setDeleteProductId(null);
//                     }
//                 }}
//             >
//                 <View style={styles.modalOverlay}>
//                     <View style={styles.modalCard}>
//                         <Text style={styles.modalTitle}>
//                             Delete Product
//                         </Text>

//                         <Text style={styles.modalMessage}>
//                             Are you sure you want to delete this product?
//                             This action cannot be undone.
//                         </Text>

//                         <View style={styles.modalActions}>
//                             <TouchableOpacity
//                                 style={styles.cancelButton}
//                                 onPress={() => setDeleteProductId(null)}
//                                 disabled={deleting}
//                                 activeOpacity={0.8}
//                             >
//                                 <Text style={styles.cancelButtonText}>
//                                     Cancel
//                                 </Text>
//                             </TouchableOpacity>

//                             <TouchableOpacity
//                                 style={styles.confirmDeleteButton}
//                                 onPress={() => void handleDelete()}
//                                 disabled={deleting}
//                                 activeOpacity={0.8}
//                             >
//                                 {deleting ? (
//                                     <ActivityIndicator
//                                         size="small"
//                                         color="#ffffff"
//                                     />
//                                 ) : (
//                                     <Text
//                                         style={
//                                             styles.confirmDeleteButtonText
//                                         }
//                                     >
//                                         Delete
//                                     </Text>
//                                 )}
//                             </TouchableOpacity>
//                         </View>
//                     </View>
//                 </View>
//             </Modal>
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     screen: {
//         flex: 1,
//         backgroundColor: "#f8f8f8",
//     },

//     loadingScreen: {
//         flex: 1,
//         backgroundColor: "#f8f8f8",
//         justifyContent: "center",
//         alignItems: "center",
//     },

//     loadingText: {
//         marginTop: 12,
//         fontSize: 14,
//         color: "#666666",
//     },

//     container: {
//         flexGrow: 1,
//         padding: 16,
//         paddingBottom: 32,
//     },

//     content: {
//         width: "100%",
//         maxWidth: 1000,
//         alignSelf: "center",
//     },

//     header: {
//         flexDirection: "row",
//         justifyContent: "space-between",
//         alignItems: "center",
//         marginBottom: 18,
//         gap: 8,
//     },

//     headerText: {
//         flex: 1,
//         minWidth: 0,
//     },

//     title: {
//         fontSize: 25,
//         fontWeight: "700",
//         color: "#111111",
//         marginBottom: 6,
//     },

//     subtitle: {
//         fontSize: 13,
//         color: "#666666",
//         lineHeight: 19,
//     },

//     addButton: {
//         backgroundColor: "#111111",
//         paddingHorizontal: 12,
//         paddingVertical: 12,
//         borderRadius: 10,
//         alignItems: "center",
//         justifyContent: "center",
//         flexShrink: 0,
//     },

//     addButtonText: {
//         color: "#ffffff",
//         fontSize: 13,
//         fontWeight: "600",
//     },

//     searchInput: {
//         width: "100%",
//         minHeight: 46,
//         borderWidth: 1,
//         borderColor: "#d4d4d4",
//         borderRadius: 10,
//         paddingHorizontal: 14,
//         fontSize: 15,
//         color: "#111111",
//         backgroundColor: "#ffffff",
//         marginBottom: 20,
//     },

//     productList: {
//         gap: 18,
//     },

//     productCard: {
//         width: "100%",
//         backgroundColor: "#ffffff",
//         borderRadius: 14,
//         padding: 14,
//         flexDirection: "column",
//         borderWidth: 1,
//         borderColor: "#e5e5e5",
//         overflow: "hidden",
//     },

//     productImage: {
//         width: "100%",
//         height: 220,
//         borderRadius: 10,
//         backgroundColor: "#eeeeee",
//     },

//     imagePlaceholder: {
//         width: "100%",
//         height: 220,
//         borderRadius: 10,
//         backgroundColor: "#eeeeee",
//         alignItems: "center",
//         justifyContent: "center",
//     },

//     imagePlaceholderText: {
//         fontSize: 14,
//         color: "#888888",
//     },

//     productInfo: {
//         width: "100%",
//         marginTop: 16,
//         gap: 16,
//     },

//     nameCategoryRow: {
//         width: "100%",
//         flexDirection: "row",
//         justifyContent: "space-between",
//         alignItems: "center",
//         gap: 10,
//     },

//     productName: {
//         flex: 1,
//         fontSize: 21,
//         fontWeight: "700",
//         color: "#111111",
//     },

//     categoryBadge: {
//         maxWidth: "50%",
//         backgroundColor: "#f1f1f1",
//         paddingHorizontal: 10,
//         paddingVertical: 5,
//         borderRadius: 20,
//         flexShrink: 0,
//     },

//     categoryText: {
//         fontSize: 13,
//         fontWeight: "600",
//         color: "#555555",
//         textAlign: "center",
//     },

//     price: {
//         fontSize: 20,
//         fontWeight: "700",
//         color: "#111111",
//     },

//     actions: {
//         flexDirection: "row",
//         gap: 12,
//         marginTop: 2,
//     },

//     editButton: {
//         flex: 1,
//         borderWidth: 1,
//         borderColor: "#111111",
//         backgroundColor: "#ffffff",
//         borderRadius: 8,
//         paddingVertical: 12,
//         alignItems: "center",
//         justifyContent: "center",
//     },

//     editButtonText: {
//         color: "#111111",
//         fontSize: 14,
//         fontWeight: "600",
//     },

//     deleteButton: {
//         flex: 1,
//         borderWidth: 1,
//         borderColor: "#dc2626",
//         backgroundColor: "#ffffff",
//         borderRadius: 8,
//         paddingVertical: 12,
//         alignItems: "center",
//         justifyContent: "center",
//     },

//     deleteButtonText: {
//         color: "#dc2626",
//         fontSize: 14,
//         fontWeight: "600",
//     },

//     emptyContainer: {
//         backgroundColor: "#ffffff",
//         borderRadius: 14,
//         borderWidth: 1,
//         borderColor: "#e5e5e5",
//         padding: 32,
//         alignItems: "center",
//         justifyContent: "center",
//     },

//     emptyTitle: {
//         fontSize: 20,
//         fontWeight: "700",
//         color: "#111111",
//         marginBottom: 8,
//         textAlign: "center",
//     },

//     emptyText: {
//         fontSize: 14,
//         color: "#666666",
//         textAlign: "center",
//         marginBottom: 20,
//     },

//     emptyAddButton: {
//         backgroundColor: "#111111",
//         paddingHorizontal: 20,
//         paddingVertical: 12,
//         borderRadius: 9,
//     },

//     emptyAddButtonText: {
//         color: "#ffffff",
//         fontSize: 14,
//         fontWeight: "600",
//     },

//     clearSearchButton: {
//         borderWidth: 1,
//         borderColor: "#111111",
//         paddingHorizontal: 20,
//         paddingVertical: 12,
//         borderRadius: 9,
//     },

//     clearSearchButtonText: {
//         color: "#111111",
//         fontSize: 14,
//         fontWeight: "600",
//     },

//     modalOverlay: {
//         flex: 1,
//         backgroundColor: "rgba(0, 0, 0, 0.45)",
//         justifyContent: "center",
//         alignItems: "center",
//         padding: 24,
//     },

//     modalCard: {
//         width: "100%",
//         maxWidth: 420,
//         backgroundColor: "#ffffff",
//         borderRadius: 16,
//         padding: 22,
//     },

//     modalTitle: {
//         fontSize: 20,
//         fontWeight: "700",
//         color: "#111111",
//         marginBottom: 10,
//     },

//     modalMessage: {
//         fontSize: 14,
//         lineHeight: 21,
//         color: "#666666",
//         marginBottom: 22,
//     },

//     modalActions: {
//         flexDirection: "row",
//         gap: 10,
//     },

//     cancelButton: {
//         flex: 1,
//         borderWidth: 1,
//         borderColor: "#d1d1d1",
//         borderRadius: 9,
//         paddingVertical: 12,
//         alignItems: "center",
//         justifyContent: "center",
//     },

//     cancelButtonText: {
//         color: "#333333",
//         fontSize: 14,
//         fontWeight: "600",
//     },

//     confirmDeleteButton: {
//         flex: 1,
//         backgroundColor: "#dc2626",
//         borderRadius: 9,
//         paddingVertical: 12,
//         alignItems: "center",
//         justifyContent: "center",
//     },

//     confirmDeleteButtonText: {
//         color: "#ffffff",
//         fontSize: 14,
//         fontWeight: "600",
//     },
// });

// import { router, useFocusEffect } from "expo-router";
// import { useCallback, useState } from "react";
// import {
//     ActivityIndicator,
//     Alert,
//     Image,
//     Modal,
//     RefreshControl,
//     ScrollView,
//     StyleSheet,
//     Text,
//     TextInput,
//     TouchableOpacity,
//     View,
// } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import API_URL from "../../constants/api";

// type Product = {
//     _id: string;
//     name: string;
//     category: string;
//     price: number;
//     image?: string;
// };

// type ProductsResponse = {
//     products?: unknown;
//     message?: string;
// };

// const normalizeProducts = (data: unknown): Product[] => {
//     let items: unknown[] = [];

//     if (Array.isArray(data)) {
//         items = data;
//     } else if (
//         data &&
//         typeof data === "object" &&
//         Array.isArray((data as ProductsResponse).products)
//     ) {
//         items = (data as ProductsResponse).products as unknown[];
//     }

//     return items.filter(
//         (item): item is Product => {
//             if (!item || typeof item !== "object") return false;

//             const product = item as Partial<Product>;

//             return (
//                 typeof product._id === "string" &&
//                 typeof product.name === "string" &&
//                 typeof product.category === "string" &&
//                 Number.isFinite(Number(product.price))
//             );
//         }
//     ).map((product) => ({
//         ...product,
//         price: Number(product.price),
//     }));
// };

// export default function Products() {
//     const [products, setProducts] = useState<Product[]>([]);
//     const [searchQuery, setSearchQuery] = useState("");
//     const [loading, setLoading] = useState(true);
//     const [refreshing, setRefreshing] = useState(false);
//     const [deleteProductId, setDeleteProductId] = useState<string | null>(null);
//     const [deleting, setDeleting] = useState(false);
//     const [loadError, setLoadError] = useState("");

//     const fetchProducts = useCallback(async (isRefresh = false) => {
//         if (isRefresh) {
//             setRefreshing(true);
//         } else {
//             setLoading(true);
//         }

//         setLoadError("");

//         try {
//             const response = await fetch(
//                 `${API_URL.trim()}/api/products`,
//                 {
//                     method: "GET",
//                     headers: {
//                         Accept: "application/json",
//                     },
//                 }
//             );

//             const responseText = await response.text();

//             let data: unknown = [];

//             if (responseText) {
//                 try {
//                     data = JSON.parse(responseText);
//                 } catch {
//                     throw new Error("The server returned an invalid response.");
//                 }
//             }

//             if (!response.ok) {
//                 const message =
//                     data &&
//                         typeof data === "object" &&
//                         "message" in data &&
//                         typeof data.message === "string"
//                         ? data.message
//                         : "Failed to fetch products.";

//                 throw new Error(message);
//             }

//             setProducts(normalizeProducts(data));
//         } catch (error) {
//             console.error("Fetch products error:", error);

//             const message =
//                 error instanceof Error
//                     ? error.message
//                     : "Unable to load products. Please try again.";

//             setLoadError(message);

//             Alert.alert(
//                 "Error",
//                 "Unable to load products. Please check your connection and try again."
//             );
//         } finally {
//             setLoading(false);
//             setRefreshing(false);
//         }
//     }, []);

//     useFocusEffect(
//         useCallback(() => {
//             void fetchProducts();
//         }, [fetchProducts])
//     );

//     const filteredProducts = products.filter((product) => {
//         const query = searchQuery.trim().toLowerCase();

//         return (
//             product.name.toLowerCase().includes(query) ||
//             product.category.toLowerCase().includes(query)
//         );
//     });

//     const onRefresh = async () => {
//         await fetchProducts(true);
//     };

//     const handleEdit = (productId: string) => {
//         router.push({
//             pathname: "/seller/edit-product",
//             params: {
//                 id: productId,
//             },
//         });
//     };

//     const handleDelete = async () => {
//         if (!deleteProductId || deleting) return;

//         const productId = deleteProductId;

//         setDeleting(true);

//         try {
//             const response = await fetch(
//                 `${API_URL.trim()}/api/products/${productId}`,
//                 {
//                     method: "DELETE",
//                     headers: {
//                         Accept: "application/json",
//                     },
//                 }
//             );

//             const responseText = await response.text();

//             let result: { message?: string } = {};

//             if (responseText) {
//                 try {
//                     result = JSON.parse(responseText) as {
//                         message?: string;
//                     };
//                 } catch {
//                     if (response.ok) {
//                         throw new Error(
//                             "The product may have been deleted, but the server response was invalid."
//                         );
//                     }
//                 }
//             }

//             if (!response.ok) {
//                 throw new Error(
//                     result.message || "Failed to delete product."
//                 );
//             }

//             setProducts((currentProducts) =>
//                 currentProducts.filter(
//                     (product) => product._id !== productId
//                 )
//             );

//             setDeleteProductId(null);

//             Alert.alert(
//                 "Success",
//                 result.message || "Product deleted successfully."
//             );
//         } catch (error) {
//             console.error("Delete product error:", error);

//             Alert.alert(
//                 "Error",
//                 error instanceof Error
//                     ? error.message
//                     : "Unable to delete the product. Please try again."
//             );
//         } finally {
//             setDeleting(false);
//         }
//     };

//     if (loading) {
//         return (
//             <SafeAreaView style={styles.loadingScreen} edges={["top", "bottom"]}>
//                 <ActivityIndicator size="large" color="#111111" />
//                 <Text style={styles.loadingText}>Loading products...</Text>
//             </SafeAreaView>
//         );
//     }

//     return (
//         <SafeAreaView style={styles.screen} edges={["top", "bottom"]}>
//             <ScrollView
//                 contentContainerStyle={styles.container}
//                 keyboardShouldPersistTaps="handled"
//                 keyboardDismissMode="on-drag"
//                 showsVerticalScrollIndicator={false}
//                 refreshControl={
//                     <RefreshControl
//                         refreshing={refreshing}
//                         onRefresh={onRefresh}
//                         colors={["#111111"]}
//                         tintColor="#111111"
//                     />
//                 }
//             >
//                 <View style={styles.content}>
//                     <View style={styles.header}>
//                         <View style={styles.headerText}>
//                             <Text style={styles.title}>Products</Text>

//                             <Text style={styles.subtitle}>
//                                 Manage your products
//                             </Text>
//                         </View>

//                         <TouchableOpacity
//                             style={styles.addButton}
//                             onPress={() => router.push("/seller/add-product")}
//                             activeOpacity={0.8}
//                         >
//                             <Text style={styles.addButtonText}>
//                                 + Add Product
//                             </Text>
//                         </TouchableOpacity>
//                     </View>

//                     <TextInput
//                         style={styles.searchInput}
//                         placeholder="Search by product name or category..."
//                         placeholderTextColor="#888888"
//                         value={searchQuery}
//                         onChangeText={setSearchQuery}
//                         autoCapitalize="none"
//                         autoCorrect={false}
//                         clearButtonMode="while-editing"
//                         returnKeyType="search"
//                     />

//                     {loadError ? (
//                         <View style={styles.emptyContainer}>
//                             <Text style={styles.emptyTitle}>
//                                 Unable to load products
//                             </Text>

//                             <Text style={styles.emptyText}>
//                                 {loadError}
//                             </Text>

//                             <TouchableOpacity
//                                 style={styles.emptyAddButton}
//                                 onPress={() => void fetchProducts()}
//                                 activeOpacity={0.8}
//                             >
//                                 <Text style={styles.emptyAddButtonText}>
//                                     Try Again
//                                 </Text>
//                             </TouchableOpacity>
//                         </View>
//                     ) : products.length === 0 ? (
//                         <View style={styles.emptyContainer}>
//                             <Text style={styles.emptyTitle}>
//                                 No products found
//                             </Text>

//                             <Text style={styles.emptyText}>
//                                 Add your first product to see it here.
//                             </Text>

//                             <TouchableOpacity
//                                 style={styles.emptyAddButton}
//                                 onPress={() =>
//                                     router.push("/seller/add-product")
//                                 }
//                                 activeOpacity={0.8}
//                             >
//                                 <Text style={styles.emptyAddButtonText}>
//                                     Add Product
//                                 </Text>
//                             </TouchableOpacity>
//                         </View>
//                     ) : filteredProducts.length === 0 ? (
//                         <View style={styles.emptyContainer}>
//                             <Text style={styles.emptyTitle}>
//                                 No matching products
//                             </Text>

//                             <Text style={styles.emptyText}>
//                                 Try another product name or category.
//                             </Text>

//                             <TouchableOpacity
//                                 style={styles.clearSearchButton}
//                                 onPress={() => setSearchQuery("")}
//                                 activeOpacity={0.8}
//                             >
//                                 <Text style={styles.clearSearchButtonText}>
//                                     Clear Search
//                                 </Text>
//                             </TouchableOpacity>
//                         </View>
//                     ) : (
//                         <View style={styles.productList}>
//                             {filteredProducts.map((product) => (
//                                 <View
//                                     key={product._id}
//                                     style={styles.productCard}
//                                 >
//                                     {product.image ? (
//                                         <Image
//                                             source={{ uri: product.image }}
//                                             style={styles.productImage}
//                                             resizeMode="cover"
//                                         />
//                                     ) : (
//                                         <View style={styles.imagePlaceholder}>
//                                             <Text
//                                                 style={styles.imagePlaceholderText}
//                                             >
//                                                 No Image
//                                             </Text>
//                                         </View>
//                                     )}

//                                     <View style={styles.productInfo}>
//                                         <View style={styles.nameCategoryRow}>
//                                             <Text
//                                                 style={styles.productName}
//                                                 numberOfLines={2}
//                                             >
//                                                 {product.name}
//                                             </Text>

//                                             <View style={styles.categoryBadge}>
//                                                 <Text
//                                                     style={styles.categoryText}
//                                                     numberOfLines={2}
//                                                 >
//                                                     {product.category}
//                                                 </Text>
//                                             </View>
//                                         </View>

//                                         <Text style={styles.price}>
//                                             ₹{product.price}
//                                         </Text>

//                                         <View style={styles.actions}>
//                                             <TouchableOpacity
//                                                 style={styles.editButton}
//                                                 onPress={() =>
//                                                     handleEdit(product._id)
//                                                 }
//                                                 activeOpacity={0.8}
//                                             >
//                                                 <Text style={styles.editButtonText}>
//                                                     Edit
//                                                 </Text>
//                                             </TouchableOpacity>

//                                             <TouchableOpacity
//                                                 style={styles.deleteButton}
//                                                 onPress={() =>
//                                                     setDeleteProductId(product._id)
//                                                 }
//                                                 activeOpacity={0.8}
//                                                 disabled={deleting}
//                                             >
//                                                 <Text style={styles.deleteButtonText}>
//                                                     Delete
//                                                 </Text>
//                                             </TouchableOpacity>
//                                         </View>
//                                     </View>
//                                 </View>
//                             ))}
//                         </View>
//                     )}
//                 </View>
//             </ScrollView>

//             <Modal
//                 visible={deleteProductId !== null}
//                 transparent
//                 animationType="fade"
//                 statusBarTranslucent
//                 onRequestClose={() => {
//                     if (!deleting) {
//                         setDeleteProductId(null);
//                     }
//                 }}
//             >
//                 <View style={styles.modalOverlay}>
//                     <View style={styles.modalCard}>
//                         <Text style={styles.modalTitle}>
//                             Delete Product
//                         </Text>

//                         <Text style={styles.modalMessage}>
//                             Are you sure you want to delete this product?
//                             This action cannot be undone.
//                         </Text>

//                         <View style={styles.modalActions}>
//                             <TouchableOpacity
//                                 style={styles.cancelButton}
//                                 onPress={() => setDeleteProductId(null)}
//                                 disabled={deleting}
//                                 activeOpacity={0.8}
//                             >
//                                 <Text style={styles.cancelButtonText}>
//                                     Cancel
//                                 </Text>
//                             </TouchableOpacity>

//                             <TouchableOpacity
//                                 style={styles.confirmDeleteButton}
//                                 onPress={() => void handleDelete()}
//                                 disabled={deleting}
//                                 activeOpacity={0.8}
//                             >
//                                 {deleting ? (
//                                     <ActivityIndicator
//                                         size="small"
//                                         color="#ffffff"
//                                     />
//                                 ) : (
//                                     <Text style={styles.confirmDeleteButtonText}>
//                                         Delete
//                                     </Text>
//                                 )}
//                             </TouchableOpacity>
//                         </View>
//                     </View>
//                 </View>
//             </Modal>
//         </SafeAreaView>
//     );
// }

// const styles = StyleSheet.create({
//     screen: {
//         flex: 1,
//         backgroundColor: "#f8f8f8",
//     },

//     loadingScreen: {
//         flex: 1,
//         backgroundColor: "#f8f8f8",
//         justifyContent: "center",
//         alignItems: "center",
//     },

//     loadingText: {
//         marginTop: 12,
//         fontSize: 14,
//         color: "#666666",
//     },

//     container: {
//         flexGrow: 1,
//         padding: 16,
//         paddingBottom: 32,
//     },

//     content: {
//         width: "100%",
//         maxWidth: 1000,
//         alignSelf: "center",
//     },

//     header: {
//         flexDirection: "row",
//         justifyContent: "space-between",
//         alignItems: "center",
//         marginBottom: 18,
//         gap: 8,
//     },

//     headerText: {
//         flex: 1,
//         minWidth: 0,
//     },

//     title: {
//         fontSize: 25,
//         fontWeight: "700",
//         color: "#111111",
//         marginBottom: 6,
//     },

//     subtitle: {
//         fontSize: 13,
//         color: "#666666",
//         lineHeight: 19,
//     },

//     addButton: {
//         backgroundColor: "#111111",
//         paddingHorizontal: 12,
//         paddingVertical: 12,
//         borderRadius: 10,
//         alignItems: "center",
//         justifyContent: "center",
//         flexShrink: 0,
//     },

//     addButtonText: {
//         color: "#ffffff",
//         fontSize: 13,
//         fontWeight: "600",
//     },

//     searchInput: {
//         width: "100%",
//         minHeight: 46,
//         borderWidth: 1,
//         borderColor: "#d4d4d4",
//         borderRadius: 10,
//         paddingHorizontal: 14,
//         fontSize: 15,
//         color: "#111111",
//         backgroundColor: "#ffffff",
//         marginBottom: 20,
//     },

//     productList: {
//         gap: 18,
//     },

//     productCard: {
//         width: "100%",
//         backgroundColor: "#ffffff",
//         borderRadius: 14,
//         padding: 14,
//         flexDirection: "column",
//         borderWidth: 1,
//         borderColor: "#e5e5e5",
//         overflow: "hidden",
//     },

//     productImage: {
//         width: "100%",
//         height: 220,
//         borderRadius: 10,
//         backgroundColor: "#eeeeee",
//     },

//     imagePlaceholder: {
//         width: "100%",
//         height: 220,
//         borderRadius: 10,
//         backgroundColor: "#eeeeee",
//         alignItems: "center",
//         justifyContent: "center",
//     },

//     imagePlaceholderText: {
//         fontSize: 14,
//         color: "#888888",
//     },

//     productInfo: {
//         width: "100%",
//         marginTop: 16,
//         gap: 16,
//     },

//     nameCategoryRow: {
//         width: "100%",
//         flexDirection: "row",
//         justifyContent: "space-between",
//         alignItems: "center",
//         gap: 10,
//     },

//     productName: {
//         flex: 1,
//         fontSize: 21,
//         fontWeight: "700",
//         color: "#111111",
//     },

//     categoryBadge: {
//         maxWidth: "50%",
//         backgroundColor: "#f1f1f1",
//         paddingHorizontal: 10,
//         paddingVertical: 5,
//         borderRadius: 20,
//         flexShrink: 0,
//     },

//     categoryText: {
//         fontSize: 13,
//         fontWeight: "600",
//         color: "#555555",
//         textAlign: "center",
//     },

//     price: {
//         fontSize: 20,
//         fontWeight: "700",
//         color: "#111111",
//     },

//     actions: {
//         flexDirection: "row",
//         gap: 12,
//         marginTop: 2,
//     },

//     editButton: {
//         flex: 1,
//         borderWidth: 1,
//         borderColor: "#111111",
//         backgroundColor: "#ffffff",
//         borderRadius: 8,
//         paddingVertical: 12,
//         alignItems: "center",
//         justifyContent: "center",
//     },

//     editButtonText: {
//         color: "#111111",
//         fontSize: 14,
//         fontWeight: "600",
//     },

//     deleteButton: {
//         flex: 1,
//         borderWidth: 1,
//         borderColor: "#dc2626",
//         backgroundColor: "#ffffff",
//         borderRadius: 8,
//         paddingVertical: 12,
//         alignItems: "center",
//         justifyContent: "center",
//     },

//     deleteButtonText: {
//         color: "#dc2626",
//         fontSize: 14,
//         fontWeight: "600",
//     },

//     emptyContainer: {
//         backgroundColor: "#ffffff",
//         borderRadius: 14,
//         borderWidth: 1,
//         borderColor: "#e5e5e5",
//         padding: 32,
//         alignItems: "center",
//         justifyContent: "center",
//     },

//     emptyTitle: {
//         fontSize: 20,
//         fontWeight: "700",
//         color: "#111111",
//         marginBottom: 8,
//         textAlign: "center",
//     },

//     emptyText: {
//         fontSize: 14,
//         color: "#666666",
//         textAlign: "center",
//         marginBottom: 20,
//     },

//     emptyAddButton: {
//         backgroundColor: "#111111",
//         paddingHorizontal: 20,
//         paddingVertical: 12,
//         borderRadius: 9,
//     },

//     emptyAddButtonText: {
//         color: "#ffffff",
//         fontSize: 14,
//         fontWeight: "600",
//     },

//     clearSearchButton: {
//         borderWidth: 1,
//         borderColor: "#111111",
//         paddingHorizontal: 20,
//         paddingVertical: 12,
//         borderRadius: 9,
//     },

//     clearSearchButtonText: {
//         color: "#111111",
//         fontSize: 14,
//         fontWeight: "600",
//     },

//     modalOverlay: {
//         flex: 1,
//         backgroundColor: "rgba(0, 0, 0, 0.45)",
//         justifyContent: "center",
//         alignItems: "center",
//         padding: 24,
//     },

//     modalCard: {
//         width: "100%",
//         maxWidth: 420,
//         backgroundColor: "#ffffff",
//         borderRadius: 16,
//         padding: 22,
//     },

//     modalTitle: {
//         fontSize: 20,
//         fontWeight: "700",
//         color: "#111111",
//         marginBottom: 10,
//     },

//     modalMessage: {
//         fontSize: 14,
//         lineHeight: 21,
//         color: "#666666",
//         marginBottom: 22,
//     },

//     modalActions: {
//         flexDirection: "row",
//         gap: 10,
//     },

//     cancelButton: {
//         flex: 1,
//         borderWidth: 1,
//         borderColor: "#d1d1d1",
//         borderRadius: 9,
//         paddingVertical: 12,
//         alignItems: "center",
//         justifyContent: "center",
//     },

//     cancelButtonText: {
//         color: "#333333",
//         fontSize: 14,
//         fontWeight: "600",
//     },

//     confirmDeleteButton: {
//         flex: 1,
//         backgroundColor: "#dc2626",
//         borderRadius: 9,
//         paddingVertical: 12,
//         alignItems: "center",
//         justifyContent: "center",
//     },

//     confirmDeleteButtonText: {
//         color: "#ffffff",
//         fontSize: 14,
//         fontWeight: "600",
//     },
// });
// import { useCallback, useState } from "react";
// import {
//     ActivityIndicator,
//     Alert,
//     Image,
//     Modal,
//     Pressable,
//     RefreshControl,
//     ScrollView,
//     StyleSheet,
//     Text,
//     TextInput,
//     TouchableOpacity,
//     View,
// } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { useFocusEffect, router } from "expo-router";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import API_URL from "../../constants/api";

// type Product = {
//     _id: string;
//     name: string;
//     category: string;
//     price: number;
//     image?: string;
//     description?: string;
// };

// type ProductsResponse = {
//     message?: string;
//     products?: Product[];
//     data?: Product[] | { products?: Product[] };
// };

// const API_BASE_URL = API_URL.trim().replace(/\/+$/, "");

// const formatPrice = (price: number) => {
//     const amount = Number(price);
//     return `₹${(Number.isFinite(amount) ? amount : 0).toFixed(2)}`;
// };

// export default function SellerProductsScreen() {
//     const [products, setProducts] = useState<Product[]>([]);
//     const [search, setSearch] = useState("");
//     const [loading, setLoading] = useState(true);
//     const [refreshing, setRefreshing] = useState(false);
//     const [error, setError] = useState("");
//     const [deletingId, setDeletingId] = useState<string | null>(null);
//     const [selectedProduct, setSelectedProduct] = useState<Product | null>(
//         null
//     );

//     const fetchProducts = useCallback(
//         async (isRefresh = false) => {
//             if (isRefresh) {
//                 setRefreshing(true);
//             } else {
//                 setLoading(true);
//             }

//             setError("");

//             try {
//                 const token = await AsyncStorage.getItem("token");

//                 const response = await fetch(
//                     `${API_BASE_URL}/api/products`,
//                     {
//                         method: "GET",
//                         headers: {
//                             Accept: "application/json",
//                             ...(token
//                                 ? {
//                                     Authorization: `Bearer ${token}`,
//                                 }
//                                 : {}),
//                         },
//                     }
//                 );

//                 const responseText = await response.text();

//                 let result: ProductsResponse = {};

//                 if (responseText) {
//                     try {
//                         result = JSON.parse(
//                             responseText
//                         ) as ProductsResponse;
//                     } catch {
//                         throw new Error(
//                             "The server returned an invalid response."
//                         );
//                     }
//                 }

//                 if (!response.ok) {
//                     throw new Error(
//                         result.message || "Unable to load products."
//                     );
//                 }

//                 let receivedProducts: Product[] = [];

//                 if (Array.isArray(result.products)) {
//                     receivedProducts = result.products;
//                 } else if (Array.isArray(result.data)) {
//                     receivedProducts = result.data;
//                 } else if (
//                     result.data &&
//                     !Array.isArray(result.data) &&
//                     Array.isArray(result.data.products)
//                 ) {
//                     receivedProducts = result.data.products;
//                 } else if (Array.isArray(result as unknown)) {
//                     receivedProducts = result as unknown as Product[];
//                 }

//                 setProducts(receivedProducts);
//             } catch (err) {
//                 setError(
//                     err instanceof Error
//                         ? err.message
//                         : "Something went wrong while loading products."
//                 );
//             } finally {
//                 setLoading(false);
//                 setRefreshing(false);
//             }
//         },
//         []
//     );

//     useFocusEffect(
//         useCallback(() => {
//             void fetchProducts();
//         }, [fetchProducts])
//     );

//     const filteredProducts = products.filter((product) => {
//         const query = search.trim().toLowerCase();

//         return (
//             product.name?.toLowerCase().includes(query) ||
//             product.category?.toLowerCase().includes(query)
//         );
//     });

//     const openDeleteConfirmation = (product: Product) => {
//         setSelectedProduct(product);
//     };

//     const closeDeleteConfirmation = () => {
//         if (deletingId) return;
//         setSelectedProduct(null);
//     };

//     const deleteProduct = async () => {
//         if (!selectedProduct || deletingId) return;

//         const product = selectedProduct;
//         setDeletingId(product._id);

//         try {
//             const token = await AsyncStorage.getItem("token");

//             if (!token) {
//                 setSelectedProduct(null);

//                 Alert.alert(
//                     "Login required",
//                     "Please log in again to manage your products.",
//                     [
//                         {
//                             text: "OK",
//                             onPress: () => router.replace("/auth/login"),
//                         },
//                     ]
//                 );

//                 return;
//             }

//             const response = await fetch(
//                 `${API_BASE_URL}/api/products/${product._id}`,
//                 {
//                     method: "DELETE",
//                     headers: {
//                         Authorization: `Bearer ${token}`,
//                         Accept: "application/json",
//                     },
//                 }
//             );

//             const responseText = await response.text();

//             let result: { message?: string } = {};

//             if (responseText) {
//                 try {
//                     result = JSON.parse(responseText) as {
//                         message?: string;
//                     };
//                 } catch {
//                     throw new Error(
//                         "The server returned an invalid response."
//                     );
//                 }
//             }

//             if (response.status === 401 || response.status === 403) {
//                 setSelectedProduct(null);

//                 await AsyncStorage.multiRemove(["token", "role"]);

//                 Alert.alert(
//                     "Session expired",
//                     "Please log in again to manage your products.",
//                     [
//                         {
//                             text: "OK",
//                             onPress: () => router.replace("/auth/login"),
//                         },
//                     ]
//                 );

//                 return;
//             }

//             if (!response.ok) {
//                 throw new Error(
//                     result.message || "Unable to delete this product."
//                 );
//             }

//             setProducts((currentProducts) =>
//                 currentProducts.filter(
//                     (item) => item._id !== product._id
//                 )
//             );

//             setSelectedProduct(null);
//         } catch (err) {
//             Alert.alert(
//                 "Delete failed",
//                 err instanceof Error
//                     ? err.message
//                     : "Something went wrong while deleting the product."
//             );
//         } finally {
//             setDeletingId(null);
//         }
//     };

//     const renderProduct = (product: Product) => (
//         <View key={product._id} style={styles.productCard}>
//             {product.image ? (
//                 <Image
//                     source={{ uri: product.image }}
//                     style={styles.productImage}
//                     resizeMode="cover"
//                 />
//             ) : (
//                 <View style={styles.imagePlaceholder}>
//                     <Text style={styles.placeholderText}>
//                         No image available
//                     </Text>
//                 </View>
//             )}

//             <View style={styles.productContent}>
//                 <View style={styles.productTitleRow}>
//                     <Text
//                         style={styles.productName}
//                         numberOfLines={2}
//                     >
//                         {product.name}
//                     </Text>

//                     <View style={styles.categoryBadge}>
//                         <Text
//                             style={styles.categoryText}
//                             numberOfLines={1}
//                         >
//                             {product.category}
//                         </Text>
//                     </View>
//                 </View>

//                 <Text style={styles.productPrice}>
//                     {formatPrice(product.price)}
//                 </Text>

//                 {product.description ? (
//                     <Text
//                         style={styles.productDescription}
//                         numberOfLines={2}
//                     >
//                         {product.description}
//                     </Text>
//                 ) : null}

//                 <View style={styles.actionRow}>
//                     <TouchableOpacity
//                         style={styles.editButton}
//                         activeOpacity={0.8}
//                         onPress={() =>
//                             router.push({
//                                 pathname: "/seller/edit-product",
//                                 params: { id: product._id },
//                             })
//                         }
//                     >
//                         <Text style={styles.editButtonText}>
//                             Edit
//                         </Text>
//                     </TouchableOpacity>

//                     <TouchableOpacity
//                         style={styles.deleteButton}
//                         activeOpacity={0.8}
//                         onPress={() =>
//                             openDeleteConfirmation(product)
//                         }
//                     >
//                         <Text style={styles.deleteButtonText}>
//                             Delete
//                         </Text>
//                     </TouchableOpacity>
//                 </View>
//             </View>
//         </View>
//     );

//     return (
//         <SafeAreaView
//             style={styles.screen}
//             edges={["top", "bottom"]}
//         >
//             <ScrollView
//                 style={styles.scrollView}
//                 contentContainerStyle={styles.contentContainer}
//                 showsVerticalScrollIndicator={false}
//                 keyboardShouldPersistTaps="handled"
//                 refreshControl={
//                     <RefreshControl
//                         refreshing={refreshing}
//                         onRefresh={() => void fetchProducts(true)}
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
//                         <Text style={styles.backButtonText}>
//                             {"<"}
//                         </Text>
//                     </TouchableOpacity>

//                     <View style={styles.headerText}>
//                         <Text style={styles.headerTitle}>
//                             My Products
//                         </Text>
//                         <Text style={styles.headerSubtitle}>
//                             Manage your products and prices
//                         </Text>
//                     </View>

//                     <TouchableOpacity
//                         style={styles.addButton}
//                         onPress={() =>
//                             router.push("/seller/add-product")
//                         }
//                         activeOpacity={0.8}
//                     >
//                         <Text style={styles.addButtonText}>
//                             + Add
//                         </Text>
//                     </TouchableOpacity>
//                 </View>

//                 <View style={styles.summaryCard}>
//                     <View>
//                         <Text style={styles.summaryLabel}>
//                             Total products
//                         </Text>
//                         <Text style={styles.summaryCount}>
//                             {products.length}
//                         </Text>
//                     </View>

//                     <Text style={styles.summaryDescription}>
//                         Your product catalogue
//                     </Text>
//                 </View>

//                 <View style={styles.searchContainer}>
//                     <Text style={styles.searchIcon}>⌕</Text>
//                     <TextInput
//                         style={styles.searchInput}
//                         placeholder="Search products or categories"
//                         placeholderTextColor="#94A3B8"
//                         value={search}
//                         onChangeText={setSearch}
//                         autoCapitalize="none"
//                         returnKeyType="search"
//                     />

//                     {search.length > 0 && (
//                         <TouchableOpacity
//                             onPress={() => setSearch("")}
//                             activeOpacity={0.7}
//                         >
//                             <Text style={styles.clearSearch}>
//                                 Clear
//                             </Text>
//                         </TouchableOpacity>
//                     )}
//                 </View>

//                 {loading ? (
//                     <View style={styles.loadingContainer}>
//                         <ActivityIndicator
//                             size="large"
//                             color="#2563EB"
//                         />
//                         <Text style={styles.loadingText}>
//                             Loading products...
//                         </Text>
//                     </View>
//                 ) : error ? (
//                     <View style={styles.messageCard}>
//                         <Text style={styles.errorTitle}>
//                             Unable to load products
//                         </Text>
//                         <Text style={styles.messageText}>
//                             {error}
//                         </Text>

//                         <TouchableOpacity
//                             style={styles.retryButton}
//                             onPress={() => void fetchProducts()}
//                             activeOpacity={0.8}
//                         >
//                             <Text style={styles.retryButtonText}>
//                                 Try again
//                             </Text>
//                         </TouchableOpacity>
//                     </View>
//                 ) : filteredProducts.length === 0 ? (
//                     <View style={styles.messageCard}>
//                         <Text style={styles.emptyTitle}>
//                             {search.trim()
//                                 ? "No matching products"
//                                 : "No products yet"}
//                         </Text>
//                         <Text style={styles.messageText}>
//                             {search.trim()
//                                 ? "Try another product name or category."
//                                 : "Add your first product to start building your catalogue."}
//                         </Text>

//                         {!search.trim() && (
//                             <TouchableOpacity
//                                 style={styles.retryButton}
//                                 onPress={() =>
//                                     router.push("/seller/add-product")
//                                 }
//                                 activeOpacity={0.8}
//                             >
//                                 <Text style={styles.retryButtonText}>
//                                     Add your first product
//                                 </Text>
//                             </TouchableOpacity>
//                         )}
//                     </View>
//                 ) : (
//                     <View style={styles.productsContainer}>
//                         {filteredProducts.map(renderProduct)}
//                     </View>
//                 )}
//             </ScrollView>

//             <Modal
//                 visible={selectedProduct !== null}
//                 transparent
//                 animationType="fade"
//                 onRequestClose={closeDeleteConfirmation}
//             >
//                 <Pressable
//                     style={styles.modalOverlay}
//                     onPress={closeDeleteConfirmation}
//                 >
//                     <Pressable
//                         style={styles.modalCard}
//                         onPress={(event) => event.stopPropagation()}
//                     >
//                         <Text style={styles.modalTitle}>
//                             Delete product?
//                         </Text>

//                         <Text style={styles.modalMessage}>
//                             Are you sure you want to delete{" "}
//                             <Text style={styles.modalProductName}>
//                                 {selectedProduct?.name}
//                             </Text>
//                             ? This action cannot be undone.
//                         </Text>

//                         <View style={styles.modalActions}>
//                             <TouchableOpacity
//                                 style={styles.cancelButton}
//                                 onPress={closeDeleteConfirmation}
//                                 disabled={Boolean(deletingId)}
//                                 activeOpacity={0.8}
//                             >
//                                 <Text style={styles.cancelButtonText}>
//                                     Cancel
//                                 </Text>
//                             </TouchableOpacity>

//                             <TouchableOpacity
//                                 style={[
//                                     styles.confirmDeleteButton,
//                                     deletingId &&
//                                     styles.disabledButton,
//                                 ]}
//                                 onPress={() => void deleteProduct()}
//                                 disabled={Boolean(deletingId)}
//                                 activeOpacity={0.8}
//                             >
//                                 {deletingId ? (
//                                     <ActivityIndicator color="#FFFFFF" />
//                                 ) : (
//                                     <Text
//                                         style={
//                                             styles.confirmDeleteText
//                                         }
//                                     >
//                                         Delete
//                                     </Text>
//                                 )}
//                             </TouchableOpacity>
//                         </View>
//                     </Pressable>
//                 </Pressable>
//             </Modal>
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
//         gap: 10,
//     },
//     backButton: {
//         width: 40,
//         height: 40,
//         borderRadius: 12,
//         backgroundColor: "#FFFFFF",
//         borderWidth: 1,
//         borderColor: "#E2E8F0",
//         alignItems: "center",
//         justifyContent: "center",
//     },
//     backButtonText: {
//         color: "#0F172A",
//         fontSize: 22,
//         fontWeight: "600",
//     },
//     headerText: {
//         flex: 1,
//     },
//     headerTitle: {
//         color: "#0F172A",
//         fontSize: 22,
//         fontWeight: "700",
//     },
//     headerSubtitle: {
//         color: "#64748B",
//         fontSize: 12,
//         marginTop: 4,
//     },
//     addButton: {
//         backgroundColor: "#2563EB",
//         paddingVertical: 11,
//         paddingHorizontal: 13,
//         borderRadius: 10,
//         alignItems: "center",
//         justifyContent: "center",
//     },
//     addButtonText: {
//         color: "#FFFFFF",
//         fontSize: 13,
//         fontWeight: "700",
//     },
//     summaryCard: {
//         backgroundColor: "#FFFFFF",
//         borderRadius: 16,
//         borderWidth: 1,
//         borderColor: "#E2E8F0",
//         padding: 18,
//         marginBottom: 16,
//         flexDirection: "row",
//         alignItems: "center",
//         justifyContent: "space-between",
//     },
//     summaryLabel: {
//         color: "#64748B",
//         fontSize: 13,
//     },
//     summaryCount: {
//         color: "#0F172A",
//         fontSize: 26,
//         fontWeight: "700",
//         marginTop: 4,
//     },
//     summaryDescription: {
//         color: "#64748B",
//         fontSize: 12,
//     },
//     searchContainer: {
//         flexDirection: "row",
//         alignItems: "center",
//         backgroundColor: "#FFFFFF",
//         borderWidth: 1,
//         borderColor: "#E2E8F0",
//         borderRadius: 12,
//         paddingHorizontal: 13,
//         minHeight: 48,
//         marginBottom: 18,
//     },
//     searchIcon: {
//         fontSize: 25,
//         color: "#64748B",
//         marginRight: 8,
//     },
//     searchInput: {
//         flex: 1,
//         color: "#0F172A",
//         fontSize: 14,
//         paddingVertical: 10,
//     },
//     clearSearch: {
//         color: "#2563EB",
//         fontSize: 12,
//         fontWeight: "600",
//         marginLeft: 8,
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
//     productsContainer: {
//         gap: 16,
//     },
//     productCard: {
//         backgroundColor: "#FFFFFF",
//         borderWidth: 1,
//         borderColor: "#E2E8F0",
//         borderRadius: 16,
//         overflow: "hidden",
//     },
//     productImage: {
//         width: "100%",
//         height: 190,
//         backgroundColor: "#F1F5F9",
//     },
//     imagePlaceholder: {
//         width: "100%",
//         height: 150,
//         backgroundColor: "#F1F5F9",
//         alignItems: "center",
//         justifyContent: "center",
//     },
//     placeholderText: {
//         color: "#64748B",
//         fontSize: 13,
//     },
//     productContent: {
//         padding: 15,
//     },
//     productTitleRow: {
//         flexDirection: "row",
//         alignItems: "flex-start",
//         justifyContent: "space-between",
//         gap: 10,
//     },
//     productName: {
//         flex: 1,
//         color: "#0F172A",
//         fontSize: 17,
//         fontWeight: "700",
//     },
//     categoryBadge: {
//         backgroundColor: "#DBEAFE",
//         paddingVertical: 5,
//         paddingHorizontal: 9,
//         borderRadius: 8,
//         maxWidth: "45%",
//     },
//     categoryText: {
//         color: "#1D4ED8",
//         fontSize: 11,
//         fontWeight: "600",
//     },
//     productPrice: {
//         color: "#15803D",
//         fontSize: 19,
//         fontWeight: "700",
//         marginTop: 10,
//     },
//     productDescription: {
//         color: "#64748B",
//         fontSize: 13,
//         lineHeight: 19,
//         marginTop: 8,
//     },
//     actionRow: {
//         flexDirection: "row",
//         gap: 10,
//         marginTop: 16,
//     },
//     editButton: {
//         flex: 1,
//         minHeight: 42,
//         borderWidth: 1,
//         borderColor: "#2563EB",
//         borderRadius: 10,
//         alignItems: "center",
//         justifyContent: "center",
//     },
//     editButtonText: {
//         color: "#2563EB",
//         fontSize: 14,
//         fontWeight: "700",
//     },
//     deleteButton: {
//         flex: 1,
//         minHeight: 42,
//         backgroundColor: "#FEF2F2",
//         borderWidth: 1,
//         borderColor: "#FECACA",
//         borderRadius: 10,
//         alignItems: "center",
//         justifyContent: "center",
//     },
//     deleteButtonText: {
//         color: "#DC2626",
//         fontSize: 14,
//         fontWeight: "700",
//     },
//     messageCard: {
//         backgroundColor: "#FFFFFF",
//         padding: 24,
//         borderRadius: 16,
//         borderWidth: 1,
//         borderColor: "#E2E8F0",
//         alignItems: "center",
//     },
//     errorTitle: {
//         color: "#991B1B",
//         fontSize: 17,
//         fontWeight: "700",
//         textAlign: "center",
//     },
//     emptyTitle: {
//         color: "#0F172A",
//         fontSize: 18,
//         fontWeight: "700",
//         textAlign: "center",
//     },
//     messageText: {
//         color: "#64748B",
//         fontSize: 14,
//         lineHeight: 21,
//         textAlign: "center",
//         marginTop: 8,
//     },
//     retryButton: {
//         backgroundColor: "#2563EB",
//         paddingVertical: 12,
//         paddingHorizontal: 18,
//         borderRadius: 10,
//         marginTop: 16,
//     },
//     retryButtonText: {
//         color: "#FFFFFF",
//         fontSize: 13,
//         fontWeight: "700",
//     },
//     modalOverlay: {
//         flex: 1,
//         backgroundColor: "rgba(15, 23, 42, 0.55)",
//         justifyContent: "center",
//         alignItems: "center",
//         padding: 24,
//     },
//     modalCard: {
//         width: "100%",
//         maxWidth: 400,
//         backgroundColor: "#FFFFFF",
//         borderRadius: 18,
//         padding: 22,
//     },
//     modalTitle: {
//         color: "#0F172A",
//         fontSize: 20,
//         fontWeight: "700",
//     },
//     modalMessage: {
//         color: "#64748B",
//         fontSize: 14,
//         lineHeight: 22,
//         marginTop: 12,
//     },
//     modalProductName: {
//         color: "#0F172A",
//         fontWeight: "700",
//     },
//     modalActions: {
//         flexDirection: "row",
//         gap: 12,
//         marginTop: 24,
//     },
//     cancelButton: {
//         flex: 1,
//         minHeight: 44,
//         borderWidth: 1,
//         borderColor: "#CBD5E1",
//         borderRadius: 10,
//         alignItems: "center",
//         justifyContent: "center",
//     },
//     cancelButtonText: {
//         color: "#334155",
//         fontSize: 14,
//         fontWeight: "600",
//     },
//     confirmDeleteButton: {
//         flex: 1,
//         minHeight: 44,
//         backgroundColor: "#DC2626",
//         borderRadius: 10,
//         alignItems: "center",
//         justifyContent: "center",
//     },
//     confirmDeleteText: {
//         color: "#FFFFFF",
//         fontSize: 14,
//         fontWeight: "700",
//     },
//     disabledButton: {
//         opacity: 0.6,
//     },
// });


import { useCallback, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Image,
    Modal,
    Platform,
    Pressable,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    useWindowDimensions,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect, router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import API_URL from "../../constants/api";

type Product = {
    _id: string;
    name: string;
    category: string;
    price: number;
    image?: string;
    description?: string;
};

type ProductsResponse = {
    message?: string;
    products?: Product[];
    data?: Product[] | { products?: Product[] };
};

const API_BASE_URL = API_URL.trim().replace(/\/+$/, "");

const formatPrice = (price: number) => {
    const amount = Number(price);
    return `₹${(Number.isFinite(amount) ? amount : 0).toFixed(2)}`;
};

export default function SellerProductsScreen() {
    const { width } = useWindowDimensions();
    const isWeb = Platform.OS === "web";

    const columns = !isWeb
        ? 1
        : width >= 1200
            ? 3
            : width >= 768
                ? 2
                : 1;

    const horizontalPadding = isWeb
        ? width >= 1200
            ? 32
            : 24
        : 16;

    const contentWidth = Math.min(
        width - horizontalPadding * 2,
        isWeb ? 1440 : width
    );

    const cardWidth =
        isWeb && columns > 1
            ? (contentWidth - (columns - 1) * 16) / columns
            : undefined;

    const [products, setProducts] = useState<Product[]>([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState("");
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [selectedProduct, setSelectedProduct] =
        useState<Product | null>(null);

    const fetchProducts = useCallback(
        async (isRefresh = false) => {
            if (isRefresh) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            setError("");

            try {
                const token = await AsyncStorage.getItem("token");

                const response = await fetch(
                    `${API_BASE_URL}/api/products`,
                    {
                        method: "GET",
                        headers: {
                            Accept: "application/json",
                            ...(token
                                ? { Authorization: `Bearer ${token}` }
                                : {}),
                        },
                    }
                );

                const responseText = await response.text();
                let result: ProductsResponse = {};

                if (responseText) {
                    try {
                        result = JSON.parse(
                            responseText
                        ) as ProductsResponse;
                    } catch {
                        throw new Error(
                            "The server returned an invalid response."
                        );
                    }
                }

                if (!response.ok) {
                    throw new Error(
                        result.message || "Unable to load products."
                    );
                }

                let receivedProducts: Product[] = [];

                if (Array.isArray(result.products)) {
                    receivedProducts = result.products;
                } else if (Array.isArray(result.data)) {
                    receivedProducts = result.data;
                } else if (
                    result.data &&
                    !Array.isArray(result.data) &&
                    Array.isArray(result.data.products)
                ) {
                    receivedProducts = result.data.products;
                } else if (Array.isArray(result as unknown)) {
                    receivedProducts = result as unknown as Product[];
                }

                setProducts(receivedProducts);
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Something went wrong while loading products."
                );
            } finally {
                setLoading(false);
                setRefreshing(false);
            }
        },
        []
    );

    useFocusEffect(
        useCallback(() => {
            void fetchProducts();
        }, [fetchProducts])
    );

    const query = search.trim().toLowerCase();

    const filteredProducts = products.filter((product) => {
        return (
            product.name?.toLowerCase().includes(query) ||
            product.category?.toLowerCase().includes(query)
        );
    });

    const openDeleteConfirmation = (product: Product) => {
        setSelectedProduct(product);
    };

    const closeDeleteConfirmation = () => {
        if (deletingId) return;
        setSelectedProduct(null);
    };

    const deleteProduct = async () => {
        if (!selectedProduct || deletingId) return;

        const product = selectedProduct;
        setDeletingId(product._id);

        try {
            const token = await AsyncStorage.getItem("token");

            if (!token) {
                setSelectedProduct(null);

                Alert.alert(
                    "Login required",
                    "Please log in again to manage your products.",
                    [
                        {
                            text: "OK",
                            onPress: () => router.replace("/auth/login"),
                        },
                    ]
                );

                return;
            }

            const response = await fetch(
                `${API_BASE_URL}/api/products/${product._id}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        Accept: "application/json",
                    },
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
                setSelectedProduct(null);
                await AsyncStorage.multiRemove(["token", "role"]);

                Alert.alert(
                    "Session expired",
                    "Please log in again to manage your products.",
                    [
                        {
                            text: "OK",
                            onPress: () => router.replace("/auth/login"),
                        },
                    ]
                );

                return;
            }

            if (!response.ok) {
                throw new Error(
                    result.message || "Unable to delete this product."
                );
            }

            setProducts((current) =>
                current.filter((item) => item._id !== product._id)
            );

            setSelectedProduct(null);
        } catch (err) {
            Alert.alert(
                "Delete failed",
                err instanceof Error
                    ? err.message
                    : "Something went wrong while deleting the product."
            );
        } finally {
            setDeletingId(null);
        }
    };

    const renderProduct = (product: Product) => (
        <View
            key={product._id}
            style={[
                styles.productCard,
                isWeb &&
                columns > 1 && {
                    width: cardWidth,
                    flexGrow: 0,
                    flexShrink: 0,
                },
            ]}
        >
            {product.image ? (
                <Image
                    source={{ uri: product.image }}
                    style={[
                        styles.productImage,
                        isWeb && styles.webProductImage,
                    ]}
                    resizeMode="cover"
                />
            ) : (
                <View
                    style={[
                        styles.imagePlaceholder,
                        isWeb && styles.webProductImage,
                    ]}
                >
                    <Text style={styles.placeholderIcon}>▧</Text>
                    <Text style={styles.placeholderText}>
                        No image available
                    </Text>
                </View>
            )}

            <View style={styles.productContent}>
                <View style={styles.productTitleRow}>
                    <Text
                        style={styles.productName}
                        numberOfLines={2}
                    >
                        {product.name}
                    </Text>

                    <View style={styles.categoryBadge}>
                        <Text
                            style={styles.categoryText}
                            numberOfLines={1}
                        >
                            {product.category}
                        </Text>
                    </View>
                </View>

                <Text style={styles.productPrice}>
                    {formatPrice(product.price)}
                </Text>

                <View style={styles.descriptionContainer}>
                    {product.description ? (
                        <Text
                            style={styles.productDescription}
                            numberOfLines={2}
                        >
                            {product.description}
                        </Text>
                    ) : (
                        <Text style={styles.noDescription}>
                            No description available
                        </Text>
                    )}
                </View>

                <View style={styles.actionRow}>
                    <TouchableOpacity
                        style={styles.editButton}
                        activeOpacity={0.8}
                        onPress={() =>
                            router.push({
                                pathname: "/seller/edit-product",
                                params: { id: product._id },
                            })
                        }
                    >
                        <Text style={styles.editButtonText}>
                            Edit product
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.deleteButton}
                        activeOpacity={0.8}
                        onPress={() =>
                            openDeleteConfirmation(product)
                        }
                    >
                        <Text style={styles.deleteButtonText}>
                            Delete
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );

    return (
        <SafeAreaView
            style={styles.screen}
            edges={["top", "bottom"]}
        >
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={[
                    styles.contentContainer,
                    isWeb && styles.webContentContainer,
                    { paddingHorizontal: horizontalPadding },
                ]}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={() => void fetchProducts(true)}
                        colors={["#2563EB"]}
                        tintColor="#2563EB"
                    />
                }
            >
                <View
                    style={[
                        styles.pageContent,
                        isWeb && styles.webPageContent,
                    ]}
                >
                    <View style={styles.header}>
                        <TouchableOpacity
                            style={styles.backButton}
                            onPress={() => router.back()}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.backButtonText}>
                                {"<"}
                            </Text>
                        </TouchableOpacity>

                        <View style={styles.headerText}>
                            <Text
                                style={[
                                    styles.headerTitle,
                                    isWeb && styles.webHeaderTitle,
                                ]}
                            >
                                My Products
                            </Text>
                            <Text style={styles.headerSubtitle}>
                                Manage your products, prices and catalogue
                            </Text>
                        </View>

                        <TouchableOpacity
                            style={styles.addButton}
                            onPress={() =>
                                router.push("/seller/add-product")
                            }
                            activeOpacity={0.8}
                        >
                            <Text style={styles.addButtonText}>
                                + Add Product
                            </Text>
                        </TouchableOpacity>
                    </View>

                    <View
                        style={[
                            styles.summaryCard,
                            isWeb && styles.webSummaryCard,
                        ]}
                    >
                        <View style={styles.summaryIcon}>
                            <Text style={styles.summaryIconText}>
                                ▦
                            </Text>
                        </View>

                        <View style={styles.summaryDetails}>
                            <Text style={styles.summaryLabel}>
                                Total products
                            </Text>
                            <Text style={styles.summaryCount}>
                                {products.length}
                            </Text>
                        </View>

                        <View style={styles.summaryDivider} />

                        <View style={styles.summaryRight}>
                            <Text style={styles.summaryDescription}>
                                Your product catalogue
                            </Text>
                            <Text style={styles.summaryHint}>
                                {filteredProducts.length}{" "}
                                {search.trim() ? "matching" : "available"}{" "}
                                product
                                {filteredProducts.length === 1 ? "" : "s"}
                            </Text>
                        </View>
                    </View>

                    <View
                        style={[
                            styles.toolbar,
                            isWeb && styles.webToolbar,
                        ]}
                    >
                        <View style={styles.searchContainer}>
                            <Text style={styles.searchIcon}>⌕</Text>

                            <TextInput
                                style={styles.searchInput}
                                placeholder="Search products or categories..."
                                placeholderTextColor="#94A3B8"
                                value={search}
                                onChangeText={setSearch}
                                autoCapitalize="none"
                                returnKeyType="search"
                            />

                            {search.length > 0 && (
                                <TouchableOpacity
                                    onPress={() => setSearch("")}
                                    activeOpacity={0.7}
                                >
                                    <Text style={styles.clearSearch}>
                                        Clear
                                    </Text>
                                </TouchableOpacity>
                            )}
                        </View>

                        <Text style={styles.resultCount}>
                            {filteredProducts.length}{" "}
                            {filteredProducts.length === 1
                                ? "product"
                                : "products"}
                        </Text>
                    </View>

                    {loading ? (
                        <View style={styles.loadingContainer}>
                            <ActivityIndicator
                                size="large"
                                color="#2563EB"
                            />
                            <Text style={styles.loadingText}>
                                Loading products...
                            </Text>
                        </View>
                    ) : error ? (
                        <View style={styles.messageCard}>
                            <Text style={styles.errorTitle}>
                                Unable to load products
                            </Text>
                            <Text style={styles.messageText}>
                                {error}
                            </Text>

                            <TouchableOpacity
                                style={styles.retryButton}
                                onPress={() => void fetchProducts()}
                                activeOpacity={0.8}
                            >
                                <Text style={styles.retryButtonText}>
                                    Try again
                                </Text>
                            </TouchableOpacity>
                        </View>
                    ) : filteredProducts.length === 0 ? (
                        <View style={styles.messageCard}>
                            <View style={styles.emptyIcon}>
                                <Text style={styles.emptyIconText}>
                                    ▦
                                </Text>
                            </View>

                            <Text style={styles.emptyTitle}>
                                {search.trim()
                                    ? "No matching products"
                                    : "No products yet"}
                            </Text>

                            <Text style={styles.messageText}>
                                {search.trim()
                                    ? "Try another product name or category."
                                    : "Add your first product to start building your catalogue."}
                            </Text>

                            {!search.trim() && (
                                <TouchableOpacity
                                    style={styles.retryButton}
                                    onPress={() =>
                                        router.push(
                                            "/seller/add-product"
                                        )
                                    }
                                    activeOpacity={0.8}
                                >
                                    <Text style={styles.retryButtonText}>
                                        + Add your first product
                                    </Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    ) : (
                        <View
                            style={[
                                styles.productsContainer,
                                isWeb && styles.webProductsContainer,
                            ]}
                        >
                            {filteredProducts.map(renderProduct)}
                        </View>
                    )}
                </View>
            </ScrollView>

            <Modal
                visible={selectedProduct !== null}
                transparent
                animationType="fade"
                onRequestClose={closeDeleteConfirmation}
            >
                <Pressable
                    style={styles.modalOverlay}
                    onPress={closeDeleteConfirmation}
                >
                    <Pressable
                        style={styles.modalCard}
                        onPress={(event) => event.stopPropagation()}
                    >
                        <View style={styles.modalIcon}>
                            <Text style={styles.modalIconText}>!</Text>
                        </View>

                        <Text style={styles.modalTitle}>
                            Delete product?
                        </Text>

                        <Text style={styles.modalMessage}>
                            Are you sure you want to delete{" "}
                            <Text style={styles.modalProductName}>
                                {selectedProduct?.name}
                            </Text>
                            ? This action cannot be undone.
                        </Text>

                        <View style={styles.modalActions}>
                            <TouchableOpacity
                                style={styles.cancelButton}
                                onPress={closeDeleteConfirmation}
                                disabled={Boolean(deletingId)}
                                activeOpacity={0.8}
                            >
                                <Text style={styles.cancelButtonText}>
                                    Cancel
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[
                                    styles.confirmDeleteButton,
                                    deletingId && styles.disabledButton,
                                ]}
                                onPress={() => void deleteProduct()}
                                disabled={Boolean(deletingId)}
                                activeOpacity={0.8}
                            >
                                {deletingId ? (
                                    <ActivityIndicator color="#FFFFFF" />
                                ) : (
                                    <Text
                                        style={styles.confirmDeleteText}
                                    >
                                        Delete
                                    </Text>
                                )}
                            </TouchableOpacity>
                        </View>
                    </Pressable>
                </Pressable>
            </Modal>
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
        width: "100%",
    },
    contentContainer: {
        flexGrow: 1,
        paddingTop: 16,
        paddingBottom: 32,
    },
    webContentContainer: {
        paddingTop: 32,
        paddingBottom: 48,
    },
    pageContent: {
        width: "100%",
    },
    webPageContent: {
        maxWidth: 1440,
        width: "100%",
        alignSelf: "center",
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 24,
        gap: 12,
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
    },
    backButtonText: {
        color: "#0F172A",
        fontSize: 22,
        fontWeight: "600",
    },
    headerText: {
        flex: 1,
        minWidth: 0,
    },
    headerTitle: {
        color: "#0F172A",
        fontSize: 22,
        fontWeight: "700",
    },
    webHeaderTitle: {
        fontSize: 30,
        letterSpacing: -0.6,
    },
    headerSubtitle: {
        color: "#64748B",
        fontSize: 13,
        marginTop: 5,
        lineHeight: 19,
    },
    addButton: {
        backgroundColor: "#2563EB",
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        minHeight: 44,
    },
    addButtonText: {
        color: "#FFFFFF",
        fontSize: 13,
        fontWeight: "700",
    },
    summaryCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#E2E8F0",
        padding: 18,
        marginBottom: 22,
        flexDirection: "row",
        alignItems: "center",
        gap: 14,
    },
    webSummaryCard: {
        padding: 24,
        borderRadius: 18,
        marginBottom: 24,
        minHeight: 120,
    },
    summaryIcon: {
        width: 52,
        height: 52,
        borderRadius: 14,
        backgroundColor: "#EFF6FF",
        alignItems: "center",
        justifyContent: "center",
    },
    summaryIconText: {
        color: "#2563EB",
        fontSize: 28,
        fontWeight: "700",
    },
    summaryDetails: {
        minWidth: 90,
    },
    summaryLabel: {
        color: "#64748B",
        fontSize: 13,
        fontWeight: "500",
    },
    summaryCount: {
        color: "#0F172A",
        fontSize: 27,
        fontWeight: "700",
        marginTop: 3,
    },
    summaryDivider: {
        width: 1,
        height: 48,
        backgroundColor: "#E2E8F0",
        marginHorizontal: 8,
    },
    summaryRight: {
        flex: 1,
        gap: 6,
    },
    summaryDescription: {
        color: "#334155",
        fontSize: 13,
        fontWeight: "600",
    },
    summaryHint: {
        color: "#64748B",
        fontSize: 12,
    },
    toolbar: {
        marginBottom: 20,
        gap: 12,
    },
    webToolbar: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 24,
    },
    searchContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#E2E8F0",
        borderRadius: 12,
        paddingHorizontal: 14,
        minHeight: 48,
        flex: 1,
    },
    searchIcon: {
        fontSize: 25,
        color: "#64748B",
        marginRight: 10,
    },
    searchInput: {
        flex: 1,
        minWidth: 0,
        color: "#0F172A",
        fontSize: 14,
        paddingVertical: 11,
        outlineStyle: "none",
    } as any,
    clearSearch: {
        color: "#2563EB",
        fontSize: 12,
        fontWeight: "600",
        marginLeft: 8,
    },
    resultCount: {
        color: "#64748B",
        fontSize: 13,
        fontWeight: "600",
    },
    loadingContainer: {
        paddingVertical: 60,
        alignItems: "center",
        justifyContent: "center",
    },
    loadingText: {
        color: "#64748B",
        fontSize: 14,
        marginTop: 12,
    },
    productsContainer: {
        gap: 16,
    },
    webProductsContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        alignItems: "stretch",
        gap: 16,
    },
    productCard: {
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#E2E8F0",
        borderRadius: 16,
        overflow: "hidden",
        width: "100%",
    },
    productImage: {
        width: "100%",
        height: 190,
        backgroundColor: "#F1F5F9",
    },
    webProductImage: {
        height: 220,
    },
    imagePlaceholder: {
        width: "100%",
        height: 150,
        backgroundColor: "#F1F5F9",
        alignItems: "center",
        justifyContent: "center",
    },
    placeholderIcon: {
        color: "#94A3B8",
        fontSize: 30,
        marginBottom: 6,
    },
    placeholderText: {
        color: "#64748B",
        fontSize: 13,
    },
    productContent: {
        padding: 16,
        flex: 1,
    },
    productTitleRow: {
        flexDirection: "row",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 10,
    },
    productName: {
        flex: 1,
        color: "#0F172A",
        fontSize: 17,
        lineHeight: 23,
        fontWeight: "700",
    },
    categoryBadge: {
        backgroundColor: "#DBEAFE",
        paddingVertical: 5,
        paddingHorizontal: 9,
        borderRadius: 8,
        maxWidth: "45%",
        flexShrink: 1,
    },
    categoryText: {
        color: "#1D4ED8",
        fontSize: 11,
        fontWeight: "600",
    },
    productPrice: {
        color: "#15803D",
        fontSize: 20,
        fontWeight: "700",
        marginTop: 12,
    },
    descriptionContainer: {
        minHeight: 45,
        marginTop: 8,
    },
    productDescription: {
        color: "#64748B",
        fontSize: 13,
        lineHeight: 19,
    },
    noDescription: {
        color: "#94A3B8",
        fontSize: 12,
        lineHeight: 19,
    },
    actionRow: {
        flexDirection: "row",
        gap: 10,
        marginTop: "auto" as any,
        paddingTop: 14,
    },
    editButton: {
        flex: 1,
        minWidth: 0,
        minHeight: 42,
        borderWidth: 1,
        borderColor: "#2563EB",
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 6,
    },
    editButtonText: {
        color: "#2563EB",
        fontSize: 13,
        fontWeight: "700",
    },
    deleteButton: {
        flex: 1,
        minWidth: 0,
        minHeight: 42,
        backgroundColor: "#FEF2F2",
        borderWidth: 1,
        borderColor: "#FECACA",
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 6,
    },
    deleteButtonText: {
        color: "#DC2626",
        fontSize: 13,
        fontWeight: "700",
    },
    messageCard: {
        backgroundColor: "#FFFFFF",
        padding: 28,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#E2E8F0",
        alignItems: "center",
        marginTop: 8,
    },
    errorTitle: {
        color: "#991B1B",
        fontSize: 18,
        fontWeight: "700",
        textAlign: "center",
    },
    emptyTitle: {
        color: "#0F172A",
        fontSize: 19,
        fontWeight: "700",
        textAlign: "center",
    },
    messageText: {
        color: "#64748B",
        fontSize: 14,
        lineHeight: 21,
        textAlign: "center",
        marginTop: 8,
    },
    retryButton: {
        backgroundColor: "#2563EB",
        paddingVertical: 12,
        paddingHorizontal: 18,
        borderRadius: 10,
        marginTop: 18,
    },
    retryButtonText: {
        color: "#FFFFFF",
        fontSize: 13,
        fontWeight: "700",
    },
    emptyIcon: {
        width: 60,
        height: 60,
        borderRadius: 18,
        backgroundColor: "#EFF6FF",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 16,
    },
    emptyIconText: {
        fontSize: 30,
        color: "#2563EB",
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(15, 23, 42, 0.55)",
        justifyContent: "center",
        alignItems: "center",
        padding: 24,
    },
    modalCard: {
        width: "100%",
        maxWidth: 420,
        backgroundColor: "#FFFFFF",
        borderRadius: 18,
        padding: 24,
    },
    modalIcon: {
        width: 44,
        height: 44,
        borderRadius: 13,
        backgroundColor: "#FEF2F2",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 16,
    },
    modalIconText: {
        color: "#DC2626",
        fontSize: 24,
        fontWeight: "700",
    },
    modalTitle: {
        color: "#0F172A",
        fontSize: 21,
        fontWeight: "700",
    },
    modalMessage: {
        color: "#64748B",
        fontSize: 14,
        lineHeight: 22,
        marginTop: 12,
    },
    modalProductName: {
        color: "#0F172A",
        fontWeight: "700",
    },
    modalActions: {
        flexDirection: "row",
        gap: 12,
        marginTop: 24,
    },
    cancelButton: {
        flex: 1,
        minHeight: 44,
        borderWidth: 1,
        borderColor: "#CBD5E1",
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
    },
    cancelButtonText: {
        color: "#334155",
        fontSize: 14,
        fontWeight: "600",
    },
    confirmDeleteButton: {
        flex: 1,
        minHeight: 44,
        backgroundColor: "#DC2626",
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
    },
    confirmDeleteText: {
        color: "#FFFFFF",
        fontSize: 14,
        fontWeight: "700",
    },
    disabledButton: {
        opacity: 0.6,
    },
});
