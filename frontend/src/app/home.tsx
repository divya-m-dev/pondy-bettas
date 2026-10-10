

// import { useCallback, useEffect, useMemo, useRef, useState } from "react";
// import {
//     ActivityIndicator,
//     Alert,
//     FlatList,
//     Image,
//     Modal,
//     RefreshControl,
//     StyleSheet,
//     Text,
//     TouchableOpacity,
//     View,
// } from "react-native";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { useLocalSearchParams, useRouter } from "expo-router";
// import API_URL from "../constants/api";
// import ShopHeader from "../components/shopping/ShopHeader";
// import CategoryDrawer from "../components/shopping/CategoryDrawer";

// type Category = {
//     _id: string;
//     name: string;
//     isActive?: boolean;
// };

// type Product = {
//     _id: string;
//     name: string;
//     price: number;
//     image?: string;
//     category?: string | { _id?: string; name?: string };
//     description?: string;
// };

// type CartItem = {
//     product: Product;
//     quantity: number;
// };

// type Notification = {
//     _id: string;
//     isRead: boolean;
// };

// export default function Home() {
//     const router = useRouter();

//     const params = useLocalSearchParams<{
//         orderPlaced?: string;
//     }>();

//     const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

//     const [products, setProducts] = useState<Product[]>([]);
//     const [categories, setCategories] = useState<Category[]>([]);
//     const [loading, setLoading] = useState(true);
//     const [refreshing, setRefreshing] = useState(false);
//     const [error, setError] = useState("");
//     const [search, setSearch] = useState("");

//     const [selectedCategory, setSelectedCategory] = useState("all");
//     const [drawerVisible, setDrawerVisible] = useState(false);
//     const [cartVisible, setCartVisible] = useState(false);
//     const [likesVisible, setLikesVisible] = useState(false);

//     const [likedIds, setLikedIds] = useState<Set<string>>(new Set());
//     const [cartItems, setCartItems] = useState<CartItem[]>([]);
//     const [toastMessage, setToastMessage] = useState("");

//     // Notification list used for the unread notification badge.
//     const [notifications, setNotifications] = useState<Notification[]>([]);

//     useEffect(() => {
//         return () => {
//             if (toastTimer.current) {
//                 clearTimeout(toastTimer.current);
//             }
//         };
//     }, []);

//     const showToast = (message: string) => {
//         if (toastTimer.current) {
//             clearTimeout(toastTimer.current);
//         }

//         setToastMessage(message);

//         toastTimer.current = setTimeout(() => {
//             setToastMessage("");
//             toastTimer.current = null;
//         }, 2500);
//     };

//     // Clear the cart after checkout returns a successful order ID.
//     useEffect(() => {
//         if (
//             typeof params.orderPlaced === "string" &&
//             params.orderPlaced
//         ) {
//             setCartItems([]);
//             setCartVisible(false);

//             showToast(
//                 `Order placed successfully: ${params.orderPlaced} `
//             );

//             router.setParams({
//                 orderPlaced: "",
//             });
//         }
//     }, [params.orderPlaced, router]);

//     const fetchProducts = useCallback(async () => {
//         try {
//             const response = await fetch(
//                 `${API_URL.trim()}/api/products`
//             );

//             const responseText = await response.text();

//             let data: any;

//             try {
//                 data = JSON.parse(responseText);
//             } catch {
//                 throw new Error(
//                     "Invalid products response from server."
//                 );
//             }

//             if (!response.ok) {
//                 throw new Error(
//                     data.message || "Unable to load products."
//                 );
//             }

//             const list: Product[] = Array.isArray(data)
//                 ? data
//                 : Array.isArray(data.products)
//                     ? data.products
//                     : [];

//             setProducts(list);
//             setError("");
//         } catch (err) {
//             setError(
//                 err instanceof Error
//                     ? err.message
//                     : "Unable to load products."
//             );
//         } finally {
//             setLoading(false);
//             setRefreshing(false);
//         }
//     }, []);

//     const fetchCategories = useCallback(async () => {
//         try {
//             const response = await fetch(
//                 `${API_URL.trim()}/api/categories`
//             );

//             const responseText = await response.text();

//             let data: any;

//             try {
//                 data = JSON.parse(responseText);
//             } catch {
//                 throw new Error(
//                     "Invalid categories response."
//                 );
//             }

//             if (!response.ok) {
//                 throw new Error(
//                     data.message || "Unable to load categories."
//                 );
//             }

//             const list = Array.isArray(data)
//                 ? data
//                 : Array.isArray(data.categories)
//                     ? data.categories
//                     : [];

//             setCategories(
//                 list.filter(
//                     (category: any) =>
//                         category &&
//                         typeof category._id === "string" &&
//                         typeof category.name === "string" &&
//                         category.isActive !== false
//                 )
//             );
//         } catch (err) {
//             console.warn(
//                 "Could not load categories:",
//                 err
//             );
//         }
//     }, []);

//     // Fetch buyer notifications for the header badge.
//     const fetchNotifications = useCallback(async () => {
//         try {
//             const token = await AsyncStorage.getItem("token");

//             if (!token) {
//                 setNotifications([]);
//                 return;
//             }

//             const response = await fetch(
//                 `${API_URL.trim()}/api/notifications`,
//                 {
//                     headers: {
//                         Authorization: `Bearer ${token} `,
//                     },
//                 }
//             );

//             if (!response.ok) {
//                 return;
//             }

//             const data = await response.json();

//             const list: Notification[] = Array.isArray(data)
//                 ? data
//                 : Array.isArray(data.notifications)
//                     ? data.notifications
//                     : Array.isArray(data.data)
//                         ? data.data
//                         : [];

//             setNotifications(list);
//         } catch (err) {
//             console.warn(
//                 "Could not load notifications:",
//                 err
//             );
//         }
//     }, []);

//     useEffect(() => {
//         fetchProducts();
//         fetchCategories();
//         fetchNotifications();
//     }, [
//         fetchProducts,
//         fetchCategories,
//         fetchNotifications,
//     ]);

//     // Search by product name/category and filter by selected drawer category.
//     const filteredProducts = useMemo(() => {
//         const query = search.trim().toLowerCase();

//         const selectedCategoryData = categories.find(
//             (category) =>
//                 category._id === selectedCategory
//         );

//         return products.filter((product) => {
//             let categoryId = "";
//             let categoryName = "";

//             if (
//                 typeof product.category === "object" &&
//                 product.category !== null
//             ) {
//                 categoryId =
//                     product.category._id ?? "";

//                 categoryName =
//                     product.category.name ?? "";
//             } else if (
//                 typeof product.category === "string"
//             ) {
//                 const matchingCategory = categories.find(
//                     (category) =>
//                         category._id === product.category
//                 );

//                 if (matchingCategory) {
//                     categoryId =
//                         matchingCategory._id;

//                     categoryName =
//                         matchingCategory.name;
//                 } else {
//                     categoryName =
//                         product.category;
//                 }
//             }

//             const normalizedCategoryName =
//                 categoryName.trim().toLowerCase();

//             const selectedCategoryName =
//                 selectedCategoryData?.name
//                     .trim()
//                     .toLowerCase() ?? "";

//             const matchesCategory =
//                 selectedCategory === "all" ||
//                 categoryId === selectedCategory ||
//                 (
//                     selectedCategoryName !== "" &&
//                     normalizedCategoryName ===
//                     selectedCategoryName
//                 ) ||
//                 normalizedCategoryName ===
//                 selectedCategory
//                     .trim()
//                     .toLowerCase();

//             const productName =
//                 (product.name ?? "").toLowerCase();

//             const matchesSearch =
//                 query === "" ||
//                 productName.includes(query) ||
//                 normalizedCategoryName.includes(query);

//             return (
//                 matchesCategory &&
//                 matchesSearch
//             );
//         });
//     }, [
//         products,
//         search,
//         selectedCategory,
//         categories,
//     ]);

//     const likedProducts = useMemo(
//         () =>
//             products.filter((product) =>
//                 likedIds.has(product._id)
//             ),
//         [products, likedIds]
//     );

//     const cartCount = cartItems.reduce(
//         (total, item) =>
//             total + item.quantity,
//         0
//     );

//     // Number shown on the notification bell.
//     const unreadNotificationCount =
//         notifications.filter(
//             (notification) =>
//                 !notification.isRead
//         ).length;

//     const cartTotal = cartItems.reduce(
//         (total, item) =>
//             total +
//             Number(item.product.price) *
//             item.quantity,
//         0
//     );

//     // Open the selected product in a separate details page.
//     const openProductDetails = (
//         product: Product
//     ) => {
//         router.push({
//             pathname: "/product-details",
//             params: {
//                 product: JSON.stringify(product),
//             },
//         });
//     };

//     // Add a product only once. Repeated taps do not increase its quantity.
//     const addToCart = (product: Product) => {
//         const alreadyExists =
//             cartItems.some(
//                 (item) =>
//                     item.product._id ===
//                     product._id
//             );

//         if (alreadyExists) {
//             showToast(
//                 "Product is already in your cart"
//             );
//             return;
//         }

//         setCartItems((previous) => [
//             ...previous,
//             {
//                 product,
//                 quantity: 1,
//             },
//         ]);

//         showToast(
//             "Added to cart successfully"
//         );
//     };

//     // Quantity changes only through the controls inside the Cart page.
//     const changeQuantity = (
//         productId: string,
//         change: number
//     ) => {
//         setCartItems((previous) =>
//             previous
//                 .map((item) =>
//                     item.product._id ===
//                         productId
//                         ? {
//                             ...item,
//                             quantity:
//                                 item.quantity +
//                                 change,
//                         }
//                         : item
//                 )
//                 .filter(
//                     (item) =>
//                         item.quantity > 0
//                 )
//         );
//     };

//     // A second tap removes the product from the liked list.
//     const toggleLike = (
//         productId: string
//     ) => {
//         const isAlreadyLiked =
//             likedIds.has(productId);

//         setLikedIds((previous) => {
//             const next = new Set(previous);

//             if (next.has(productId)) {
//                 next.delete(productId);
//             } else {
//                 next.add(productId);
//             }

//             return next;
//         });

//         showToast(
//             isAlreadyLiked
//                 ? "Removed from liked products"
//                 : "Added to liked products successfully"
//         );
//     };

//     const onRefresh = () => {
//         setRefreshing(true);
//         fetchProducts();
//         fetchCategories();
//         fetchNotifications();
//     };

//     const logout = () => {
//         Alert.alert(
//             "Logout",
//             "Are you sure you want to logout?",
//             [
//                 {
//                     text: "Cancel",
//                     style: "cancel",
//                 },
//                 {
//                     text: "Logout",
//                     style: "destructive",
//                     onPress: async () => {
//                         try {
//                             await AsyncStorage.multiRemove(
//                                 [
//                                     "token",
//                                     "role",
//                                 ]
//                             );

//                             setDrawerVisible(
//                                 false
//                             );

//                             router.replace(
//                                 "/auth/login"
//                             );
//                         } catch {
//                             Alert.alert(
//                                 "Error",
//                                 "Unable to logout. Please try again."
//                             );
//                         }
//                     },
//                 },
//             ]
//         );
//     };

//     const selectCategory = (
//         categoryId: string
//     ) => {
//         setSelectedCategory(categoryId);
//         setDrawerVisible(false);
//     };

//     const renderProduct = ({
//         item,
//     }: {
//         item: Product;
//     }) => {
//         const isLiked =
//             likedIds.has(item._id);

//         return (
//             <View style={styles.productCard}>
//                 <View
//                     style={
//                         styles.productImageContainer
//                     }
//                 >
//                     <TouchableOpacity
//                         style={
//                             styles.productImageTapArea
//                         }
//                         activeOpacity={0.9}
//                         onPress={() =>
//                             openProductDetails(
//                                 item
//                             )
//                         }
//                         accessibilityLabel={`View ${item.name} details`}
//                     >
//                         {item.image ? (
//                             <Image
//                                 source={{
//                                     uri: item.image,
//                                 }}
//                                 style={
//                                     styles.productImage
//                                 }
//                                 resizeMode="cover"
//                             />
//                         ) : (
//                             <View
//                                 style={
//                                     styles.imagePlaceholder
//                                 }
//                             >
//                                 <Text
//                                     style={
//                                         styles.placeholderText
//                                     }
//                                 >
//                                     No Image
//                                 </Text>
//                             </View>
//                         )}
//                     </TouchableOpacity>

//                     <View
//                         style={
//                             styles.imageActions
//                         }
//                     >
//                         <TouchableOpacity
//                             style={[
//                                 styles.imageActionButton,
//                                 isLiked &&
//                                 styles.likedButton,
//                             ]}
//                             onPress={() =>
//                                 toggleLike(
//                                     item._id
//                                 )
//                             }
//                             accessibilityLabel="Like product"
//                         >
//                             <Text
//                                 style={[
//                                     styles.smallHeartIcon,
//                                     isLiked &&
//                                     styles.likedHeart,
//                                 ]}
//                             >
//                                 {isLiked
//                                     ? "♥"
//                                     : "♡"}
//                             </Text>
//                         </TouchableOpacity>

//                         <TouchableOpacity
//                             style={
//                                 styles.imageActionButton
//                             }
//                             onPress={() =>
//                                 addToCart(
//                                     item
//                                 )
//                             }
//                             accessibilityLabel="Add to cart"
//                         >
//                             <Text
//                                 style={
//                                     styles.smallCartIcon
//                                 }
//                             >
//                                 🛒
//                             </Text>
//                         </TouchableOpacity>
//                     </View>
//                 </View>

//                 <TouchableOpacity
//                     style={styles.productInfo}
//                     activeOpacity={0.8}
//                     onPress={() =>
//                         openProductDetails(
//                             item
//                         )
//                     }
//                     accessibilityLabel={`View ${item.name} details`}
//                 >
//                     <Text
//                         style={styles.productName}
//                         numberOfLines={2}
//                     >
//                         {item.name}
//                     </Text>

//                     <Text style={styles.price}>
//                         ₹
//                         {Number(
//                             item.price
//                         ).toLocaleString(
//                             "en-IN"
//                         )}
//                     </Text>
//                 </TouchableOpacity>
//             </View>
//         );
//     };

//     const renderGridProduct = (
//         product: Product,
//         type: "liked" | "cart"
//     ) => {
//         const cartItem =
//             cartItems.find(
//                 (item) =>
//                     item.product._id ===
//                     product._id
//             );

//         const quantity =
//             cartItem?.quantity ?? 0;

//         return (
//             <View style={styles.productCard}>
//                 <View
//                     style={
//                         styles.productImageContainer
//                     }
//                 >
//                     <TouchableOpacity
//                         style={
//                             styles.productImageTapArea
//                         }
//                         activeOpacity={0.9}
//                         onPress={() =>
//                             openProductDetails(
//                                 product
//                             )
//                         }
//                         accessibilityLabel={`View ${product.name} details`}
//                     >
//                         {product.image ? (
//                             <Image
//                                 source={{
//                                     uri: product.image,
//                                 }}
//                                 style={
//                                     styles.productImage
//                                 }
//                                 resizeMode="cover"
//                             />
//                         ) : (
//                             <View
//                                 style={
//                                     styles.imagePlaceholder
//                                 }
//                             >
//                                 <Text
//                                     style={
//                                         styles.placeholderText
//                                     }
//                                 >
//                                     No Image
//                                 </Text>
//                             </View>
//                         )}
//                     </TouchableOpacity>

//                     <View
//                         style={
//                             styles.imageActions
//                         }
//                     >
//                         {type === "liked" ? (
//                             <>
//                                 <TouchableOpacity
//                                     style={[
//                                         styles.imageActionButton,
//                                         styles.likedButton,
//                                     ]}
//                                     onPress={() =>
//                                         toggleLike(
//                                             product._id
//                                         )
//                                     }
//                                     accessibilityLabel="Remove from liked products"
//                                 >
//                                     <Text
//                                         style={[
//                                             styles.smallHeartIcon,
//                                             styles.likedHeart,
//                                         ]}
//                                     >
//                                         ♥
//                                     </Text>
//                                 </TouchableOpacity>

//                                 <TouchableOpacity
//                                     style={
//                                         styles.imageActionButton
//                                     }
//                                     onPress={() =>
//                                         addToCart(
//                                             product
//                                         )
//                                     }
//                                     accessibilityLabel="Add to cart"
//                                 >
//                                     <Text
//                                         style={
//                                             styles.smallCartIcon
//                                         }
//                                     >
//                                         🛒
//                                     </Text>
//                                 </TouchableOpacity>
//                             </>
//                         ) : (
//                             <TouchableOpacity
//                                 style={
//                                     styles.imageActionButton
//                                 }
//                                 onPress={() =>
//                                     setCartItems(
//                                         (
//                                             previous
//                                         ) =>
//                                             previous.filter(
//                                                 (
//                                                     item
//                                                 ) =>
//                                                     item
//                                                         .product
//                                                         ._id !==
//                                                     product._id
//                                             )
//                                     )
//                                 }
//                                 accessibilityLabel="Remove from cart"
//                             >
//                                 <Text
//                                     style={
//                                         styles.removeIcon
//                                     }
//                                 >
//                                     ×
//                                 </Text>
//                             </TouchableOpacity>
//                         )}
//                     </View>
//                 </View>

//                 <TouchableOpacity
//                     style={styles.productInfo}
//                     activeOpacity={0.8}
//                     onPress={() =>
//                         openProductDetails(
//                             product
//                         )
//                     }
//                     accessibilityLabel={`View ${product.name} details`}
//                 >
//                     <Text
//                         style={styles.productName}
//                         numberOfLines={2}
//                     >
//                         {product.name}
//                     </Text>

//                     <Text style={styles.price}>
//                         ₹
//                         {Number(
//                             product.price
//                         ).toLocaleString(
//                             "en-IN"
//                         )}
//                     </Text>
//                 </TouchableOpacity>

//                 {type === "cart" && (
//                     <View
//                         style={
//                             styles.cartProductControls
//                         }
//                     >
//                         <View
//                             style={
//                                 styles.cartQuantityRow
//                             }
//                         >
//                             <TouchableOpacity
//                                 style={
//                                     styles.quantityButton
//                                 }
//                                 onPress={() =>
//                                     changeQuantity(
//                                         product._id,
//                                         -1
//                                     )
//                                 }
//                                 accessibilityLabel="Decrease quantity"
//                             >
//                                 <Text
//                                     style={
//                                         styles.quantityButtonText
//                                     }
//                                 >
//                                     −
//                                 </Text>
//                             </TouchableOpacity>

//                             <Text
//                                 style={
//                                     styles.quantityText
//                                 }
//                             >
//                                 Qty: {quantity}
//                             </Text>

//                             <TouchableOpacity
//                                 style={
//                                     styles.quantityButton
//                                 }
//                                 onPress={() =>
//                                     changeQuantity(
//                                         product._id,
//                                         1
//                                     )
//                                 }
//                                 accessibilityLabel="Increase quantity"
//                             >
//                                 <Text
//                                     style={
//                                         styles.quantityButtonText
//                                     }
//                                 >
//                                     +
//                                 </Text>
//                             </TouchableOpacity>
//                         </View>

//                         <Text
//                             style={
//                                 styles.cartSubtotal
//                             }
//                         >
//                             Subtotal: ₹
//                             {(
//                                 Number(
//                                     product.price
//                                 ) * quantity
//                             ).toLocaleString(
//                                 "en-IN"
//                             )}
//                         </Text>
//                     </View>
//                 )}
//             </View>
//         );
//     };

//     if (loading) {
//         return (
//             <View
//                 style={
//                     styles.centerContainer
//                 }
//             >
//                 <ActivityIndicator
//                     size="large"
//                     color="#1E3A8A"
//                 />
//                 <Text
//                     style={
//                         styles.messageText
//                     }
//                 >
//                     Loading products...
//                 </Text>
//             </View>
//         );
//     }

//     if (
//         error &&
//         products.length === 0
//     ) {
//         return (
//             <View
//                 style={
//                     styles.centerContainer
//                 }
//             >
//                 <Text
//                     style={
//                         styles.errorText
//                     }
//                 >
//                     {error}
//                 </Text>

//                 <TouchableOpacity
//                     style={
//                         styles.retryButton
//                     }
//                     onPress={() => {
//                         setLoading(true);
//                         fetchProducts();
//                         fetchCategories();
//                         fetchNotifications();
//                     }}
//                 >
//                     <Text
//                         style={
//                             styles.retryText
//                         }
//                     >
//                         Try Again
//                     </Text>
//                 </TouchableOpacity>
//             </View>
//         );
//     }

//     return (
//         <View style={styles.container}>
//             <ShopHeader
//                 search={search}
//                 onSearchChange={setSearch}
//                 onMenuPress={() =>
//                     setDrawerVisible(true)
//                 }
//                 onProfilePress={() =>
//                     Alert.alert(
//                         "Profile",
//                         "Your profile page can be connected next."
//                     )
//                 }
//                 onCartPress={() =>
//                     setCartVisible(true)
//                 }
//                 onLikesPress={() =>
//                     setLikesVisible(true)
//                 }
//                 onNotificationsPress={() =>
//                     router.push(
//                         "/notifications"
//                     )
//                 }
//                 cartCount={cartCount}
//                 likedCount={likedIds.size}
//                 notificationCount={
//                     unreadNotificationCount
//                 }
//             />

//             <View
//                 style={styles.pageHeading}
//             >
//                 <View>
//                     <Text
//                         style={styles.title}
//                     >
//                         {selectedCategory ===
//                             "all"
//                             ? "Discover Products"
//                             : categories.find(
//                                 (
//                                     category
//                                 ) =>
//                                     category._id ===
//                                     selectedCategory
//                             )?.name ??
//                             "Products"}
//                     </Text>

//                     <Text
//                         style={
//                             styles.subtitle
//                         }
//                     >
//                         {
//                             filteredProducts.length
//                         }{" "}
//                         product
//                         {filteredProducts.length ===
//                             1
//                             ? ""
//                             : "s"}{" "}
//                         available
//                     </Text>
//                 </View>

//                 <TouchableOpacity
//                     style={
//                         styles.categoryButton
//                     }
//                     onPress={() =>
//                         setDrawerVisible(
//                             true
//                         )
//                     }
//                 >
//                     <Text
//                         style={
//                             styles.categoryButtonText
//                         }
//                     >
//                         Categories ☰
//                     </Text>
//                 </TouchableOpacity>
//             </View>

//             {error ? (
//                 <Text
//                     style={
//                         styles.warningText
//                     }
//                 >
//                     {error} Pull down to try
//                     again.
//                 </Text>
//             ) : null}

//             <FlatList
//                 key="home-products-grid"
//                 data={filteredProducts}
//                 keyExtractor={(item) =>
//                     item._id
//                 }
//                 renderItem={renderProduct}
//                 numColumns={2}
//                 columnWrapperStyle={
//                     styles.productRow
//                 }
//                 contentContainerStyle={
//                     styles.listContent
//                 }
//                 showsVerticalScrollIndicator={
//                     false
//                 }
//                 keyboardShouldPersistTaps="handled"
//                 refreshControl={
//                     <RefreshControl
//                         refreshing={
//                             refreshing
//                         }
//                         onRefresh={onRefresh}
//                     />
//                 }
//                 ListEmptyComponent={
//                     <View
//                         style={
//                             styles.emptyContainer
//                         }
//                     >
//                         <Text
//                             style={
//                                 styles.emptyTitle
//                             }
//                         >
//                             {search ||
//                                 selectedCategory !==
//                                 "all"
//                                 ? "No matching products"
//                                 : "No products yet"}
//                         </Text>

//                         <Text
//                             style={
//                                 styles.emptySubtitle
//                             }
//                         >
//                             {search ||
//                                 selectedCategory !==
//                                 "all"
//                                 ? "Try another search or category."
//                                 : "Products added by the seller will appear here."}
//                         </Text>

//                         {selectedCategory !==
//                             "all" && (
//                                 <TouchableOpacity
//                                     style={
//                                         styles.retryButton
//                                     }
//                                     onPress={() =>
//                                         selectCategory(
//                                             "all"
//                                         )
//                                     }
//                                 >
//                                     <Text
//                                         style={
//                                             styles.retryText
//                                         }
//                                     >
//                                         Show All
//                                         Products
//                                     </Text>
//                                 </TouchableOpacity>
//                             )}
//                     </View>
//                 }
//             />

//             <CategoryDrawer
//                 visible={drawerVisible}
//                 categories={categories}
//                 selectedCategory={
//                     selectedCategory
//                 }
//                 onSelectCategory={
//                     selectCategory
//                 }
//                 onClose={() =>
//                     setDrawerVisible(false)
//                 }
//                 onLogout={logout}
//             />

//             {toastMessage !== "" && (
//                 <View
//                     style={
//                         styles.toastContainer
//                     }
//                     pointerEvents="none"
//                 >
//                     <Text
//                         style={
//                             styles.toastText
//                         }
//                     >
//                         {toastMessage}
//                     </Text>
//                 </View>
//             )}

//             <Modal
//                 visible={likesVisible}
//                 animationType="slide"
//                 presentationStyle="pageSheet"
//                 onRequestClose={() =>
//                     setLikesVisible(false)
//                 }
//             >
//                 <View
//                     style={
//                         styles.modalContainer
//                     }
//                 >
//                     <View
//                         style={
//                             styles.modalHeader
//                         }
//                     >
//                         <Text
//                             style={
//                                 styles.modalTitle
//                             }
//                         >
//                             Liked Products (
//                             {
//                                 likedProducts.length
//                             }
//                             )
//                         </Text>

//                         <TouchableOpacity
//                             onPress={() =>
//                                 setLikesVisible(
//                                     false
//                                 )
//                             }
//                             style={
//                                 styles.closeButton
//                             }
//                         >
//                             <Text
//                                 style={
//                                     styles.closeButtonText
//                                 }
//                             >
//                                 ×
//                             </Text>
//                         </TouchableOpacity>
//                     </View>

//                     <FlatList
//                         key="liked-products-grid"
//                         data={
//                             likedProducts
//                         }
//                         keyExtractor={(
//                             item
//                         ) => item._id}
//                         numColumns={2}
//                         columnWrapperStyle={
//                             styles.productRow
//                         }
//                         contentContainerStyle={
//                             styles.listContent
//                         }
//                         renderItem={({
//                             item,
//                         }) =>
//                             renderGridProduct(
//                                 item,
//                                 "liked"
//                             )
//                         }
//                         ListEmptyComponent={
//                             <View
//                                 style={
//                                     styles.emptyContainer
//                                 }
//                             >
//                                 <Text
//                                     style={
//                                         styles.emptyTitle
//                                     }
//                                 >
//                                     No liked
//                                     products
//                                 </Text>

//                                 <Text
//                                     style={
//                                         styles.emptySubtitle
//                                     }
//                                 >
//                                     Tap the
//                                     heart on
//                                     a product
//                                     to save
//                                     it here.
//                                 </Text>
//                             </View>
//                         }
//                     />
//                 </View>
//             </Modal>

//             <Modal
//                 visible={cartVisible}
//                 animationType="slide"
//                 presentationStyle="pageSheet"
//                 onRequestClose={() =>
//                     setCartVisible(false)
//                 }
//             >
//                 <View
//                     style={
//                         styles.modalContainer
//                     }
//                 >
//                     <View
//                         style={
//                             styles.modalHeader
//                         }
//                     >
//                         <Text
//                             style={
//                                 styles.modalTitle
//                             }
//                         >
//                             My Cart (
//                             {cartCount})
//                         </Text>

//                         <TouchableOpacity
//                             onPress={() =>
//                                 setCartVisible(
//                                     false
//                                 )
//                             }
//                             style={
//                                 styles.closeButton
//                             }
//                         >
//                             <Text
//                                 style={
//                                     styles.closeButtonText
//                                 }
//                             >
//                                 ×
//                             </Text>
//                         </TouchableOpacity>
//                     </View>

//                     {cartItems.length ===
//                         0 ? (
//                         <View
//                             style={
//                                 styles.emptyCart
//                             }
//                         >
//                             <Text
//                                 style={
//                                     styles.emptyCartIcon
//                                 }
//                             >
//                                 🛒
//                             </Text>

//                             <Text
//                                 style={
//                                     styles.emptyTitle
//                                 }
//                             >
//                                 Your cart is
//                                 empty
//                             </Text>

//                             <Text
//                                 style={
//                                     styles.emptySubtitle
//                                 }
//                             >
//                                 Add products
//                                 to see them
//                                 here.
//                             </Text>

//                             <TouchableOpacity
//                                 style={
//                                     styles.continueButton
//                                 }
//                                 onPress={() =>
//                                     setCartVisible(
//                                         false
//                                     )
//                                 }
//                             >
//                                 <Text
//                                     style={
//                                         styles.continueButtonText
//                                     }
//                                 >
//                                     Continue
//                                     Shopping
//                                 </Text>
//                             </TouchableOpacity>
//                         </View>
//                     ) : (
//                         <>
//                             <FlatList
//                                 key="cart-products-grid"
//                                 data={
//                                     cartItems
//                                 }
//                                 keyExtractor={(
//                                     item
//                                 ) =>
//                                     item
//                                         .product
//                                         ._id
//                                 }
//                                 numColumns={
//                                     2
//                                 }
//                                 columnWrapperStyle={
//                                     styles.productRow
//                                 }
//                                 contentContainerStyle={
//                                     styles.listContent
//                                 }
//                                 renderItem={({
//                                     item,
//                                 }) =>
//                                     renderGridProduct(
//                                         item.product,
//                                         "cart"
//                                     )
//                                 }
//                             />

//                             <View
//                                 style={
//                                     styles.cartFooter
//                                 }
//                             >
//                                 <View
//                                     style={
//                                         styles.totalRow
//                                     }
//                                 >
//                                     <Text
//                                         style={
//                                             styles.totalLabel
//                                         }
//                                     >
//                                         Total
//                                         Amount
//                                     </Text>

//                                     <Text
//                                         style={
//                                             styles.totalPrice
//                                         }
//                                     >
//                                         ₹
//                                         {cartTotal.toLocaleString(
//                                             "en-IN"
//                                         )}
//                                     </Text>
//                                 </View>

//                                 <TouchableOpacity
//                                     style={
//                                         styles.checkoutButton
//                                     }
//                                     onPress={() => {
//                                         if (
//                                             cartItems.length ===
//                                             0
//                                         ) {
//                                             Alert.alert(
//                                                 "Empty Cart",
//                                                 "Please add products first."
//                                             );
//                                             return;
//                                         }

//                                         setCartVisible(
//                                             false
//                                         );

//                                         router.push(
//                                             {
//                                                 pathname:
//                                                     "/checkout",
//                                                 params: {
//                                                     items: JSON.stringify(
//                                                         cartItems.map(
//                                                             (
//                                                                 item
//                                                             ) => ({
//                                                                 productId:
//                                                                     item
//                                                                         .product
//                                                                         ._id,
//                                                                 quantity:
//                                                                     item.quantity,
//                                                             })
//                                                         )
//                                                     ),
//                                                 },
//                                             }
//                                         );
//                                     }}
//                                 >
//                                     <Text
//                                         style={
//                                             styles.checkoutButtonText
//                                         }
//                                     >
//                                         Proceed
//                                         to
//                                         Checkout
//                                     </Text>
//                                 </TouchableOpacity>
//                             </View>
//                         </>
//                     )}
//                 </View>
//             </Modal>
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         marginTop: 25,
//         backgroundColor: "#F5F7FB",
//     },

//     pageHeading: {
//         paddingHorizontal: 14,
//         paddingTop: 16,
//         paddingBottom: 4,
//         flexDirection: "row",
//         alignItems: "center",
//         justifyContent: "space-between",
//     },

//     title: {
//         fontSize: 21,
//         fontWeight: "700",
//         color: "#172554",
//     },

//     subtitle: {
//         fontSize: 12,
//         color: "#64748B",
//         marginTop: 3,
//     },

//     categoryButton: {
//         backgroundColor: "#E8EEFF",
//         borderRadius: 8,
//         paddingVertical: 9,
//         paddingHorizontal: 10,
//     },

//     categoryButtonText: {
//         fontSize: 11,
//         color: "#1E3A8A",
//         fontWeight: "700",
//     },

//     listContent: {
//         paddingHorizontal: 12,
//         paddingTop: 12,
//         paddingBottom: 28,
//         flexGrow: 1,
//     },

//     productRow: {
//         justifyContent: "space-between",
//     },

//     productCard: {
//         width: "48.5%",
//         backgroundColor: "#FFFFFF",
//         borderRadius: 12,
//         marginBottom: 14,
//         overflow: "hidden",
//         borderWidth: 1,
//         borderColor: "#E2E8F0",
//     },

//     productImageContainer: {
//         width: "100%",
//         height: 140,
//         position: "relative",
//         backgroundColor: "#F1F5F9",
//     },

//     productImageTapArea: {
//         ...StyleSheet.absoluteFillObject,
//     },

//     productImage: {
//         width: "100%",
//         height: "100%",
//     },

//     imagePlaceholder: {
//         flex: 1,
//         alignItems: "center",
//         justifyContent: "center",
//         backgroundColor: "#E2E8F0",
//     },

//     placeholderText: {
//         fontSize: 12,
//         color: "#64748B",
//     },

//     imageActions: {
//         position: "absolute",
//         top: 7,
//         right: 7,
//         flexDirection: "row",
//         gap: 5,
//     },

//     imageActionButton: {
//         width: 27,
//         height: 27,
//         borderRadius: 7,
//         backgroundColor: "#FFFFFF",
//         alignItems: "center",
//         justifyContent: "center",
//         elevation: 2,
//     },

//     smallHeartIcon: {
//         fontSize: 17,
//         color: "#64748B",
//         lineHeight: 21,
//     },

//     smallCartIcon: {
//         fontSize: 13,
//     },

//     likedButton: {
//         backgroundColor: "#FEF2F2",
//     },

//     likedHeart: {
//         color: "#DC2626",
//     },

//     productInfo: {
//         paddingHorizontal: 9,
//         paddingTop: 6,
//         paddingBottom: 8,
//     },

//     productName: {
//         fontSize: 13,
//         fontWeight: "600",
//         color: "#1E293B",
//     },

//     price: {
//         fontSize: 13,
//         fontWeight: "700",
//         color: "#1E3A8A",
//         marginTop: 2,
//     },

//     centerContainer: {
//         flex: 1,
//         backgroundColor: "#F5F7FB",
//         justifyContent: "center",
//         alignItems: "center",
//         padding: 24,
//     },

//     messageText: {
//         color: "#64748B",
//         marginTop: 12,
//         fontSize: 14,
//     },

//     errorText: {
//         color: "#B91C1C",
//         fontSize: 15,
//         textAlign: "center",
//         marginBottom: 16,
//     },

//     warningText: {
//         color: "#B91C1C",
//         backgroundColor: "#FEF2F2",
//         padding: 10,
//         fontSize: 13,
//     },

//     retryButton: {
//         backgroundColor: "#1E3A8A",
//         paddingHorizontal: 22,
//         paddingVertical: 11,
//         borderRadius: 8,
//         marginTop: 14,
//     },

//     retryText: {
//         color: "#FFFFFF",
//         fontWeight: "600",
//     },

//     emptyContainer: {
//         flex: 1,
//         justifyContent: "center",
//         alignItems: "center",
//         padding: 30,
//         marginTop: 45,
//     },

//     emptyTitle: {
//         fontSize: 19,
//         fontWeight: "700",
//         color: "#1E293B",
//         marginBottom: 8,
//         textAlign: "center",
//     },

//     emptySubtitle: {
//         fontSize: 14,
//         color: "#64748B",
//         textAlign: "center",
//         lineHeight: 21,
//     },

//     modalContainer: {
//         flex: 1,
//         backgroundColor: "#F8FAFC",
//     },

//     modalHeader: {
//         flexDirection: "row",
//         alignItems: "center",
//         justifyContent: "space-between",
//         paddingHorizontal: 18,
//         paddingVertical: 17,
//         backgroundColor: "#FFFFFF",
//         borderBottomWidth: 1,
//         borderBottomColor: "#E2E8F0",
//     },

//     modalTitle: {
//         fontSize: 20,
//         fontWeight: "700",
//         color: "#172554",
//         flex: 1,
//     },

//     closeButton: {
//         width: 36,
//         height: 36,
//         borderRadius: 18,
//         alignItems: "center",
//         justifyContent: "center",
//         backgroundColor: "#F1F5F9",
//     },

//     closeButtonText: {
//         fontSize: 26,
//         color: "#334155",
//         lineHeight: 30,
//     },

//     emptyCart: {
//         flex: 1,
//         justifyContent: "center",
//         alignItems: "center",
//         padding: 24,
//     },

//     emptyCartIcon: {
//         fontSize: 40,
//         marginBottom: 12,
//     },

//     continueButton: {
//         marginTop: 20,
//         backgroundColor: "#1E3A8A",
//         paddingVertical: 13,
//         paddingHorizontal: 22,
//         borderRadius: 9,
//     },

//     continueButtonText: {
//         color: "#FFFFFF",
//         fontWeight: "600",
//         fontSize: 14,
//     },

//     cartFooter: {
//         padding: 18,
//         backgroundColor: "#FFFFFF",
//         borderTopWidth: 1,
//         borderTopColor: "#E2E8F0",
//     },

//     totalRow: {
//         flexDirection: "row",
//         justifyContent: "space-between",
//         alignItems: "center",
//         marginBottom: 16,
//     },

//     totalLabel: {
//         fontSize: 15,
//         color: "#475569",
//         fontWeight: "500",
//     },

//     totalPrice: {
//         fontSize: 22,
//         fontWeight: "700",
//         color: "#172554",
//     },

//     checkoutButton: {
//         backgroundColor: "#1E3A8A",
//         paddingVertical: 15,
//         borderRadius: 10,
//         alignItems: "center",
//     },

//     checkoutButtonText: {
//         color: "#FFFFFF",
//         fontSize: 15,
//         fontWeight: "700",
//     },

//     cartProductControls: {
//         paddingHorizontal: 9,
//         paddingBottom: 10,
//     },

//     cartQuantityRow: {
//         flexDirection: "row",
//         alignItems: "center",
//         gap: 8,
//         marginTop: 2,
//     },

//     quantityButton: {
//         width: 27,
//         height: 27,
//         borderRadius: 7,
//         borderWidth: 1,
//         borderColor: "#CBD5E1",
//         alignItems: "center",
//         justifyContent: "center",
//         backgroundColor: "#F8FAFC",
//     },

//     quantityButtonText: {
//         fontSize: 18,
//         color: "#1E293B",
//         lineHeight: 22,
//     },

//     quantityText: {
//         fontSize: 12,
//         fontWeight: "600",
//         color: "#1E293B",
//     },

//     cartSubtotal: {
//         fontSize: 12,
//         fontWeight: "600",
//         color: "#475569",
//         marginTop: 7,
//     },

//     removeIcon: {
//         fontSize: 22,
//         color: "#DC2626",
//         lineHeight: 25,
//     },

//     toastContainer: {
//         position: "absolute",
//         bottom: 90,
//         left: 16,
//         right: 16,
//         alignSelf: "center",
//         backgroundColor: "#1E293B",
//         paddingHorizontal: 18,
//         paddingVertical: 12,
//         borderRadius: 10,
//         zIndex: 9999,
//         elevation: 20,
//         maxWidth: 420,
//         alignItems: "center",
//     },

//     toastText: {
//         color: "#FFFFFF",
//         fontSize: 13,
//         fontWeight: "600",
//         textAlign: "center",
//     },
// });


// import { useCallback, useEffect, useMemo, useRef, useState } from "react";
// import {
//     ActivityIndicator,
//     Alert,
//     FlatList,
//     Image,
//     Modal,
//     RefreshControl,
//     StyleSheet,
//     Text,
//     TouchableOpacity,
//     View,
// } from "react-native";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import {
//     useFocusEffect,
//     useLocalSearchParams,
//     useRouter,
// } from "expo-router";
// import { SafeAreaView } from "react-native-safe-area-context";
// import API_URL from "../constants/api";
// import ShopHeader from "../components/shopping/ShopHeader";
// import CategoryDrawer from "../components/shopping/CategoryDrawer";

// type Category = {
//     _id: string;
//     name: string;
//     isActive?: boolean;
// };

// type Product = {
//     _id: string;
//     name: string;
//     price: number;
//     image?: string;
//     category?: string | { _id?: string; name?: string };
//     description?: string;
// };

// type CartItem = {
//     product: Product;
//     quantity: number;
// };

// type Notification = {
//     _id: string;
//     isRead: boolean;
// };

// export default function Home() {
//     const router = useRouter();

//     const params = useLocalSearchParams<{
//         orderPlaced?: string;
//     }>();

//     const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
//     const hasLoadedRef = useRef(false);

//     const [products, setProducts] = useState<Product[]>([]);
//     const [categories, setCategories] = useState<Category[]>([]);
//     const [loading, setLoading] = useState(true);
//     const [refreshing, setRefreshing] = useState(false);
//     const [error, setError] = useState("");
//     const [search, setSearch] = useState("");

//     const [selectedCategory, setSelectedCategory] = useState("all");
//     const [drawerVisible, setDrawerVisible] = useState(false);
//     const [cartVisible, setCartVisible] = useState(false);
//     const [likesVisible, setLikesVisible] = useState(false);

//     const [likedIds, setLikedIds] = useState<Set<string>>(new Set());
//     const [cartItems, setCartItems] = useState<CartItem[]>([]);
//     const [toastMessage, setToastMessage] = useState("");
//     const [notifications, setNotifications] = useState<Notification[]>([]);

//     useEffect(() => {
//         return () => {
//             if (toastTimer.current) {
//                 clearTimeout(toastTimer.current);
//             }
//         };
//     }, []);

//     const showToast = useCallback((message: string) => {
//         if (toastTimer.current) {
//             clearTimeout(toastTimer.current);
//         }

//         setToastMessage(message);

//         toastTimer.current = setTimeout(() => {
//             setToastMessage("");
//             toastTimer.current = null;
//         }, 2500);
//     }, []);

//     // Clear the cart after checkout reports a successful order.
//     useEffect(() => {
//         if (
//             typeof params.orderPlaced === "string" &&
//             params.orderPlaced
//         ) {
//             setCartItems([]);
//             setCartVisible(false);

//             showToast(
//                 `Order placed successfully: ${params.orderPlaced}`
//             );

//             router.setParams({ orderPlaced: "" });
//         }
//     }, [params.orderPlaced, router, showToast]);

//     const fetchProducts = useCallback(async () => {
//         try {
//             const response = await fetch(
//                 `${API_URL.trim()}/api/products`
//             );

//             const responseText = await response.text();
//             let data: any;

//             try {
//                 data = JSON.parse(responseText);
//             } catch {
//                 throw new Error("Invalid products response from server.");
//             }

//             if (!response.ok) {
//                 throw new Error(
//                     data.message || "Unable to load products."
//                 );
//             }

//             const list: Product[] = Array.isArray(data)
//                 ? data
//                 : Array.isArray(data.products)
//                     ? data.products
//                     : [];

//             setProducts(list);
//             setError("");
//         } catch (err) {
//             setError(
//                 err instanceof Error
//                     ? err.message
//                     : "Unable to load products."
//             );
//         } finally {
//             setLoading(false);
//         }
//     }, []);

//     const fetchCategories = useCallback(async () => {
//         try {
//             const response = await fetch(
//                 `${API_URL.trim()}/api/categories`
//             );

//             const responseText = await response.text();
//             let data: any;

//             try {
//                 data = JSON.parse(responseText);
//             } catch {
//                 throw new Error("Invalid categories response.");
//             }

//             if (!response.ok) {
//                 throw new Error(
//                     data.message || "Unable to load categories."
//                 );
//             }

//             const list = Array.isArray(data)
//                 ? data
//                 : Array.isArray(data.categories)
//                     ? data.categories
//                     : [];

//             setCategories(
//                 list.filter(
//                     (category: any) =>
//                         category &&
//                         typeof category._id === "string" &&
//                         typeof category.name === "string" &&
//                         category.isActive !== false
//                 )
//             );
//         } catch (err) {
//             console.warn("Could not load categories:", err);
//         }
//     }, []);

//     // Fetch buyer notifications for the header badge.
//     const fetchNotifications = useCallback(async () => {
//         try {
//             const token = await AsyncStorage.getItem("token");

//             if (!token) {
//                 setNotifications([]);
//                 return;
//             }

//             const response = await fetch(
//                 `${API_URL.trim()}/api/notifications`,
//                 {
//                     headers: {
//                         Authorization: `Bearer ${token}`,
//                     },
//                 }
//             );

//             if (!response.ok) {
//                 return;
//             }

//             const data = await response.json();

//             const list: Notification[] = Array.isArray(data)
//                 ? data
//                 : Array.isArray(data.notifications)
//                     ? data.notifications
//                     : Array.isArray(data.data)
//                         ? data.data
//                         : [];

//             setNotifications(list);
//         } catch (err) {
//             console.warn("Could not load notifications:", err);
//         }
//     }, []);

//     // Reload data when the buyer returns to the home screen.
//     useFocusEffect(
//         useCallback(() => {
//             let isActive = true;

//             const loadHomeData = async () => {
//                 if (hasLoadedRef.current) {
//                     setRefreshing(true);
//                 }

//                 try {
//                     await Promise.allSettled([
//                         fetchProducts(),
//                         fetchCategories(),
//                         fetchNotifications(),
//                     ]);
//                 } finally {
//                     if (isActive) {
//                         setLoading(false);
//                         setRefreshing(false);
//                         hasLoadedRef.current = true;
//                     }
//                 }
//             };

//             void loadHomeData();

//             return () => {
//                 isActive = false;
//             };
//         }, [
//             fetchProducts,
//             fetchCategories,
//             fetchNotifications,
//         ])
//     );

//     // Search by product name/category and filter by selected category.
//     const filteredProducts = useMemo(() => {
//         const query = search.trim().toLowerCase();

//         const selectedCategoryData = categories.find(
//             (category) => category._id === selectedCategory
//         );

//         return products.filter((product) => {
//             let categoryId = "";
//             let categoryName = "";

//             if (
//                 typeof product.category === "object" &&
//                 product.category !== null
//             ) {
//                 categoryId = product.category._id ?? "";
//                 categoryName = product.category.name ?? "";
//             } else if (typeof product.category === "string") {
//                 const matchingCategory = categories.find(
//                     (category) => category._id === product.category
//                 );

//                 if (matchingCategory) {
//                     categoryId = matchingCategory._id;
//                     categoryName = matchingCategory.name;
//                 } else {
//                     categoryName = product.category;
//                 }
//             }

//             const normalizedCategoryName =
//                 categoryName.trim().toLowerCase();

//             const selectedCategoryName =
//                 selectedCategoryData?.name.trim().toLowerCase() ?? "";

//             const matchesCategory =
//                 selectedCategory === "all" ||
//                 categoryId === selectedCategory ||
//                 (
//                     selectedCategoryName !== "" &&
//                     normalizedCategoryName === selectedCategoryName
//                 ) ||
//                 normalizedCategoryName ===
//                 selectedCategory.trim().toLowerCase();

//             const productName = (product.name ?? "").toLowerCase();

//             const matchesSearch =
//                 query === "" ||
//                 productName.includes(query) ||
//                 normalizedCategoryName.includes(query);

//             return matchesCategory && matchesSearch;
//         });
//     }, [products, search, selectedCategory, categories]);

//     const likedProducts = useMemo(
//         () => products.filter((product) => likedIds.has(product._id)),
//         [products, likedIds]
//     );

//     const cartCount = cartItems.reduce(
//         (total, item) => total + item.quantity,
//         0
//     );

//     const unreadNotificationCount = notifications.filter(
//         (notification) => !notification.isRead
//     ).length;

//     const cartTotal = cartItems.reduce(
//         (total, item) =>
//             total + Number(item.product.price) * item.quantity,
//         0
//     );

//     const openProductDetails = (product: Product) => {
//         router.push({
//             pathname: "/product-details",
//             params: {
//                 product: JSON.stringify(product),
//             },
//         });
//     };

//     // Add each product only once to the cart.
//     const addToCart = (product: Product) => {
//         const alreadyExists = cartItems.some(
//             (item) => item.product._id === product._id
//         );

//         if (alreadyExists) {
//             showToast("Product is already in your cart");
//             return;
//         }

//         setCartItems((previous) => [
//             ...previous,
//             { product, quantity: 1 },
//         ]);

//         showToast("Added to cart successfully");
//     };

//     const changeQuantity = (
//         productId: string,
//         change: number
//     ) => {
//         setCartItems((previous) =>
//             previous
//                 .map((item) =>
//                     item.product._id === productId
//                         ? {
//                             ...item,
//                             quantity: item.quantity + change,
//                         }
//                         : item
//                 )
//                 .filter((item) => item.quantity > 0)
//         );
//     };

//     const toggleLike = (productId: string) => {
//         const isAlreadyLiked = likedIds.has(productId);

//         setLikedIds((previous) => {
//             const next = new Set(previous);

//             if (next.has(productId)) {
//                 next.delete(productId);
//             } else {
//                 next.add(productId);
//             }

//             return next;
//         });

//         showToast(
//             isAlreadyLiked
//                 ? "Removed from liked products"
//                 : "Added to liked products successfully"
//         );
//     };

//     const onRefresh = useCallback(async () => {
//         if (refreshing) return;

//         setRefreshing(true);

//         try {
//             await Promise.allSettled([
//                 fetchProducts(),
//                 fetchCategories(),
//                 fetchNotifications(),
//             ]);
//         } finally {
//             setRefreshing(false);
//         }
//     }, [
//         refreshing,
//         fetchProducts,
//         fetchCategories,
//         fetchNotifications,
//     ]);

//     const logout = () => {
//         Alert.alert(
//             "Logout",
//             "Are you sure you want to logout?",
//             [
//                 {
//                     text: "Cancel",
//                     style: "cancel",
//                 },
//                 {
//                     text: "Logout",
//                     style: "destructive",
//                     onPress: async () => {
//                         try {
//                             await AsyncStorage.multiRemove([
//                                 "token",
//                                 "role",
//                             ]);

//                             setDrawerVisible(false);
//                             router.replace("/auth/login");
//                         } catch {
//                             Alert.alert(
//                                 "Error",
//                                 "Unable to logout. Please try again."
//                             );
//                         }
//                     },
//                 },
//             ]
//         );
//     };

//     const selectCategory = (categoryId: string) => {
//         setSelectedCategory(categoryId);
//         setDrawerVisible(false);
//     };

//     const renderProduct = ({ item }: { item: Product }) => {
//         const isLiked = likedIds.has(item._id);

//         return (
//             <View style={styles.productCard}>
//                 <View style={styles.productImageContainer}>
//                     <TouchableOpacity
//                         style={styles.productImageTapArea}
//                         activeOpacity={0.9}
//                         onPress={() => openProductDetails(item)}
//                         accessibilityLabel={`View ${item.name} details`}
//                     >
//                         {item.image ? (
//                             <Image
//                                 source={{ uri: item.image }}
//                                 style={styles.productImage}
//                                 resizeMode="cover"
//                             />
//                         ) : (
//                             <View style={styles.imagePlaceholder}>
//                                 <Text style={styles.placeholderText}>
//                                     No Image
//                                 </Text>
//                             </View>
//                         )}
//                     </TouchableOpacity>

//                     <View style={styles.imageActions}>
//                         <TouchableOpacity
//                             style={[
//                                 styles.imageActionButton,
//                                 isLiked && styles.likedButton,
//                             ]}
//                             onPress={() => toggleLike(item._id)}
//                             accessibilityLabel="Like product"
//                         >
//                             <Text
//                                 style={[
//                                     styles.smallHeartIcon,
//                                     isLiked && styles.likedHeart,
//                                 ]}
//                             >
//                                 {isLiked ? "♥" : "♡"}
//                             </Text>
//                         </TouchableOpacity>

//                         <TouchableOpacity
//                             style={styles.imageActionButton}
//                             onPress={() => addToCart(item)}
//                             accessibilityLabel="Add to cart"
//                         >
//                             <Text style={styles.smallCartIcon}>🛒</Text>
//                         </TouchableOpacity>
//                     </View>
//                 </View>

//                 <TouchableOpacity
//                     style={styles.productInfo}
//                     activeOpacity={0.8}
//                     onPress={() => openProductDetails(item)}
//                     accessibilityLabel={`View ${item.name} details`}
//                 >
//                     <Text style={styles.productName} numberOfLines={2}>
//                         {item.name}
//                     </Text>

//                     <Text style={styles.price}>
//                         ₹{Number(item.price).toLocaleString("en-IN")}
//                     </Text>
//                 </TouchableOpacity>
//             </View>
//         );
//     };

//     const renderGridProduct = (
//         product: Product,
//         type: "liked" | "cart"
//     ) => {
//         const cartItem = cartItems.find(
//             (item) => item.product._id === product._id
//         );

//         const quantity = cartItem?.quantity ?? 0;

//         return (
//             <View style={styles.productCard}>
//                 <View style={styles.productImageContainer}>
//                     <TouchableOpacity
//                         style={styles.productImageTapArea}
//                         activeOpacity={0.9}
//                         onPress={() => openProductDetails(product)}
//                         accessibilityLabel={`View ${product.name} details`}
//                     >
//                         {product.image ? (
//                             <Image
//                                 source={{ uri: product.image }}
//                                 style={styles.productImage}
//                                 resizeMode="cover"
//                             />
//                         ) : (
//                             <View style={styles.imagePlaceholder}>
//                                 <Text style={styles.placeholderText}>
//                                     No Image
//                                 </Text>
//                             </View>
//                         )}
//                     </TouchableOpacity>

//                     <View style={styles.imageActions}>
//                         {type === "liked" ? (
//                             <>
//                                 <TouchableOpacity
//                                     style={[
//                                         styles.imageActionButton,
//                                         styles.likedButton,
//                                     ]}
//                                     onPress={() => toggleLike(product._id)}
//                                     accessibilityLabel="Remove from liked products"
//                                 >
//                                     <Text
//                                         style={[
//                                             styles.smallHeartIcon,
//                                             styles.likedHeart,
//                                         ]}
//                                     >
//                                         ♥
//                                     </Text>
//                                 </TouchableOpacity>

//                                 <TouchableOpacity
//                                     style={styles.imageActionButton}
//                                     onPress={() => addToCart(product)}
//                                     accessibilityLabel="Add to cart"
//                                 >
//                                     <Text style={styles.smallCartIcon}>
//                                         🛒
//                                     </Text>
//                                 </TouchableOpacity>
//                             </>
//                         ) : (
//                             <TouchableOpacity
//                                 style={styles.imageActionButton}
//                                 onPress={() =>
//                                     setCartItems((previous) =>
//                                         previous.filter(
//                                             (item) =>
//                                                 item.product._id !==
//                                                 product._id
//                                         )
//                                     )
//                                 }
//                                 accessibilityLabel="Remove from cart"
//                             >
//                                 <Text style={styles.removeIcon}>×</Text>
//                             </TouchableOpacity>
//                         )}
//                     </View>
//                 </View>

//                 <TouchableOpacity
//                     style={styles.productInfo}
//                     activeOpacity={0.8}
//                     onPress={() => openProductDetails(product)}
//                     accessibilityLabel={`View ${product.name} details`}
//                 >
//                     <Text style={styles.productName} numberOfLines={2}>
//                         {product.name}
//                     </Text>

//                     <Text style={styles.price}>
//                         ₹{Number(product.price).toLocaleString("en-IN")}
//                     </Text>
//                 </TouchableOpacity>

//                 {type === "cart" && (
//                     <View style={styles.cartProductControls}>
//                         <View style={styles.cartQuantityRow}>
//                             <TouchableOpacity
//                                 style={styles.quantityButton}
//                                 onPress={() =>
//                                     changeQuantity(product._id, -1)
//                                 }
//                                 accessibilityLabel="Decrease quantity"
//                             >
//                                 <Text style={styles.quantityButtonText}>
//                                     −
//                                 </Text>
//                             </TouchableOpacity>

//                             <Text style={styles.quantityText}>
//                                 Qty: {quantity}
//                             </Text>

//                             <TouchableOpacity
//                                 style={styles.quantityButton}
//                                 onPress={() =>
//                                     changeQuantity(product._id, 1)
//                                 }
//                                 accessibilityLabel="Increase quantity"
//                             >
//                                 <Text style={styles.quantityButtonText}>
//                                     +
//                                 </Text>
//                             </TouchableOpacity>
//                         </View>

//                         <Text style={styles.cartSubtotal}>
//                             Subtotal: ₹
//                             {(
//                                 Number(product.price) * quantity
//                             ).toLocaleString("en-IN")}
//                         </Text>
//                     </View>
//                 )}
//             </View>
//         );
//     };

//     if (loading) {
//         return (
//             <SafeAreaView
//                 style={styles.safeArea}
//                 edges={["top", "bottom"]}
//             >
//                 <View style={styles.centerContainer}>
//                     <ActivityIndicator
//                         size="large"
//                         color="#1E3A8A"
//                     />
//                     <Text style={styles.messageText}>
//                         Loading products...
//                     </Text>
//                 </View>
//             </SafeAreaView>
//         );
//     }

//     if (error && products.length === 0) {
//         return (
//             <SafeAreaView
//                 style={styles.safeArea}
//                 edges={["top", "bottom"]}
//             >
//                 <View style={styles.centerContainer}>
//                     <Text style={styles.errorText}>{error}</Text>

//                     <TouchableOpacity
//                         style={styles.retryButton}
//                         onPress={() => {
//                             setLoading(true);

//                             void Promise.allSettled([
//                                 fetchProducts(),
//                                 fetchCategories(),
//                                 fetchNotifications(),
//                             ]);
//                         }}
//                     >
//                         <Text style={styles.retryText}>
//                             Try Again
//                         </Text>
//                     </TouchableOpacity>
//                 </View>
//             </SafeAreaView>
//         );
//     }

//     return (
//         <SafeAreaView
//             style={styles.safeArea}
//             edges={["top", "bottom"]}
//         >
//             <View style={styles.container}>
//                 <ShopHeader
//                     search={search}
//                     onSearchChange={setSearch}
//                     onMenuPress={() => setDrawerVisible(true)}
//                     onProfilePress={() =>
//                         Alert.alert(
//                             "Profile",
//                             "Your profile page can be connected next."
//                         )
//                     }
//                     onCartPress={() => setCartVisible(true)}
//                     onLikesPress={() => setLikesVisible(true)}
//                     onNotificationsPress={() =>
//                         router.push("/notifications")
//                     }
//                     cartCount={cartCount}
//                     likedCount={likedIds.size}
//                     notificationCount={unreadNotificationCount}
//                 />

//                 <View style={styles.pageHeading}>
//                     <View>
//                         <Text style={styles.title}>
//                             {selectedCategory === "all"
//                                 ? "Discover Products"
//                                 : categories.find(
//                                     (category) =>
//                                         category._id === selectedCategory
//                                 )?.name ?? "Products"}
//                         </Text>

//                         <Text style={styles.subtitle}>
//                             {filteredProducts.length} product
//                             {filteredProducts.length === 1 ? "" : "s"}{" "}
//                             available
//                         </Text>
//                     </View>

//                     <TouchableOpacity
//                         style={styles.categoryButton}
//                         onPress={() => setDrawerVisible(true)}
//                     >
//                         <Text style={styles.categoryButtonText}>
//                             Categories ☰
//                         </Text>
//                     </TouchableOpacity>
//                 </View>

//                 {error ? (
//                     <Text style={styles.warningText}>
//                         {error} Pull down to try again.
//                     </Text>
//                 ) : null}

//                 <FlatList
//                     key="home-products-grid"
//                     data={filteredProducts}
//                     keyExtractor={(item) => item._id}
//                     renderItem={renderProduct}
//                     numColumns={2}
//                     columnWrapperStyle={styles.productRow}
//                     contentContainerStyle={styles.listContent}
//                     showsVerticalScrollIndicator={false}
//                     keyboardShouldPersistTaps="handled"
//                     refreshControl={
//                         <RefreshControl
//                             refreshing={refreshing}
//                             onRefresh={onRefresh}
//                         />
//                     }
//                     ListEmptyComponent={
//                         <View style={styles.emptyContainer}>
//                             <Text style={styles.emptyTitle}>
//                                 {search || selectedCategory !== "all"
//                                     ? "No matching products"
//                                     : "No products yet"}
//                             </Text>

//                             <Text style={styles.emptySubtitle}>
//                                 {search || selectedCategory !== "all"
//                                     ? "Try another search or category."
//                                     : "Products added by the seller will appear here."}
//                             </Text>

//                             {selectedCategory !== "all" && (
//                                 <TouchableOpacity
//                                     style={styles.retryButton}
//                                     onPress={() =>
//                                         selectCategory("all")
//                                     }
//                                 >
//                                     <Text style={styles.retryText}>
//                                         Show All Products
//                                     </Text>
//                                 </TouchableOpacity>
//                             )}
//                         </View>
//                     }
//                 />

//                 <CategoryDrawer
//                     visible={drawerVisible}
//                     categories={categories}
//                     selectedCategory={selectedCategory}
//                     onSelectCategory={selectCategory}
//                     onClose={() => setDrawerVisible(false)}
//                     onLogout={logout}
//                 />

//                 {toastMessage !== "" && (
//                     <View
//                         style={styles.toastContainer}
//                         pointerEvents="none"
//                     >
//                         <Text style={styles.toastText}>
//                             {toastMessage}
//                         </Text>
//                     </View>
//                 )}

//                 <Modal
//                     visible={likesVisible}
//                     animationType="slide"
//                     presentationStyle="pageSheet"
//                     onRequestClose={() => setLikesVisible(false)}
//                 >
//                     <SafeAreaView
//                         style={styles.modalContainer}
//                         edges={["top", "bottom"]}
//                     >
//                         <View style={styles.modalHeader}>
//                             <Text style={styles.modalTitle}>
//                                 Liked Products ({likedProducts.length})
//                             </Text>

//                             <TouchableOpacity
//                                 onPress={() => setLikesVisible(false)}
//                                 style={styles.closeButton}
//                             >
//                                 <Text style={styles.closeButtonText}>
//                                     ×
//                                 </Text>
//                             </TouchableOpacity>
//                         </View>

//                         <FlatList
//                             key="liked-products-grid"
//                             data={likedProducts}
//                             keyExtractor={(item) => item._id}
//                             numColumns={2}
//                             columnWrapperStyle={styles.productRow}
//                             contentContainerStyle={styles.listContent}
//                             renderItem={({ item }) =>
//                                 renderGridProduct(item, "liked")
//                             }
//                             ListEmptyComponent={
//                                 <View style={styles.emptyContainer}>
//                                     <Text style={styles.emptyTitle}>
//                                         No liked products
//                                     </Text>
//                                     <Text style={styles.emptySubtitle}>
//                                         Tap the heart on a product to save
//                                         it here.
//                                     </Text>
//                                 </View>
//                             }
//                         />
//                     </SafeAreaView>
//                 </Modal>

//                 <Modal
//                     visible={cartVisible}
//                     animationType="slide"
//                     presentationStyle="pageSheet"
//                     onRequestClose={() => setCartVisible(false)}
//                 >
//                     <SafeAreaView
//                         style={styles.modalContainer}
//                         edges={["top", "bottom"]}
//                     >
//                         <View style={styles.modalHeader}>
//                             <Text style={styles.modalTitle}>
//                                 My Cart ({cartCount})
//                             </Text>

//                             <TouchableOpacity
//                                 onPress={() => setCartVisible(false)}
//                                 style={styles.closeButton}
//                             >
//                                 <Text style={styles.closeButtonText}>
//                                     ×
//                                 </Text>
//                             </TouchableOpacity>
//                         </View>

//                         {cartItems.length === 0 ? (
//                             <View style={styles.emptyCart}>
//                                 <Text style={styles.emptyCartIcon}>
//                                     🛒
//                                 </Text>

//                                 <Text style={styles.emptyTitle}>
//                                     Your cart is empty
//                                 </Text>

//                                 <Text style={styles.emptySubtitle}>
//                                     Add products to see them here.
//                                 </Text>

//                                 <TouchableOpacity
//                                     style={styles.continueButton}
//                                     onPress={() =>
//                                         setCartVisible(false)
//                                     }
//                                 >
//                                     <Text
//                                         style={styles.continueButtonText}
//                                     >
//                                         Continue Shopping
//                                     </Text>
//                                 </TouchableOpacity>
//                             </View>
//                         ) : (
//                             <>
//                                 <FlatList
//                                     key="cart-products-grid"
//                                     data={cartItems}
//                                     keyExtractor={(item) =>
//                                         item.product._id
//                                     }
//                                     numColumns={2}
//                                     columnWrapperStyle={styles.productRow}
//                                     contentContainerStyle={styles.listContent}
//                                     renderItem={({ item }) =>
//                                         renderGridProduct(
//                                             item.product,
//                                             "cart"
//                                         )
//                                     }
//                                 />

//                                 <View style={styles.cartFooter}>
//                                     <View style={styles.totalRow}>
//                                         <Text style={styles.totalLabel}>
//                                             Total Amount
//                                         </Text>

//                                         <Text style={styles.totalPrice}>
//                                             ₹
//                                             {cartTotal.toLocaleString(
//                                                 "en-IN"
//                                             )}
//                                         </Text>
//                                     </View>

//                                     <TouchableOpacity
//                                         style={styles.checkoutButton}
//                                         onPress={() => {
//                                             if (cartItems.length === 0) {
//                                                 Alert.alert(
//                                                     "Empty Cart",
//                                                     "Please add products first."
//                                                 );
//                                                 return;
//                                             }

//                                             setCartVisible(false);

//                                             router.push({
//                                                 pathname: "/checkout",
//                                                 params: {
//                                                     items: JSON.stringify(
//                                                         cartItems.map(
//                                                             (item) => ({
//                                                                 productId:
//                                                                     item.product._id,
//                                                                 quantity:
//                                                                     item.quantity,
//                                                             })
//                                                         )
//                                                     ),
//                                                 },
//                                             });
//                                         }}
//                                     >
//                                         <Text
//                                             style={
//                                                 styles.checkoutButtonText
//                                             }
//                                         >
//                                             Proceed to Checkout
//                                         </Text>
//                                     </TouchableOpacity>
//                                 </View>
//                             </>
//                         )}
//                     </SafeAreaView>
//                 </Modal>
//             </View>
//         </SafeAreaView>
//     );
// }

// const styles = StyleSheet.create({
//     safeArea: {
//         flex: 1,
//         backgroundColor: "#F5F7FB",
//     },

//     container: {
//         flex: 1,
//         backgroundColor: "#F5F7FB",
//     },

//     pageHeading: {
//         paddingHorizontal: 14,
//         paddingTop: 16,
//         paddingBottom: 4,
//         flexDirection: "row",
//         alignItems: "center",
//         justifyContent: "space-between",
//     },

//     title: {
//         fontSize: 21,
//         fontWeight: "700",
//         color: "#172554",
//     },

//     subtitle: {
//         fontSize: 12,
//         color: "#64748B",
//         marginTop: 3,
//     },

//     categoryButton: {
//         backgroundColor: "#E8EEFF",
//         borderRadius: 8,
//         paddingVertical: 9,
//         paddingHorizontal: 10,
//     },

//     categoryButtonText: {
//         fontSize: 11,
//         color: "#1E3A8A",
//         fontWeight: "700",
//     },

//     listContent: {
//         paddingHorizontal: 12,
//         paddingTop: 12,
//         paddingBottom: 28,
//         flexGrow: 1,
//     },

//     productRow: {
//         justifyContent: "space-between",
//     },

//     productCard: {
//         width: "48.5%",
//         backgroundColor: "#FFFFFF",
//         borderRadius: 12,
//         marginBottom: 14,
//         overflow: "hidden",
//         borderWidth: 1,
//         borderColor: "#E2E8F0",
//     },

//     productImageContainer: {
//         width: "100%",
//         height: 140,
//         position: "relative",
//         backgroundColor: "#F1F5F9",
//     },

//     productImageTapArea: {
//         ...StyleSheet.absoluteFillObject,
//     },

//     productImage: {
//         width: "100%",
//         height: "100%",
//     },

//     imagePlaceholder: {
//         flex: 1,
//         alignItems: "center",
//         justifyContent: "center",
//         backgroundColor: "#E2E8F0",
//     },

//     placeholderText: {
//         fontSize: 12,
//         color: "#64748B",
//     },

//     imageActions: {
//         position: "absolute",
//         top: 7,
//         right: 7,
//         flexDirection: "row",
//         gap: 5,
//     },

//     imageActionButton: {
//         width: 27,
//         height: 27,
//         borderRadius: 7,
//         backgroundColor: "#FFFFFF",
//         alignItems: "center",
//         justifyContent: "center",
//         elevation: 2,
//     },

//     smallHeartIcon: {
//         fontSize: 17,
//         color: "#64748B",
//         lineHeight: 21,
//     },

//     smallCartIcon: {
//         fontSize: 13,
//     },

//     likedButton: {
//         backgroundColor: "#FEF2F2",
//     },

//     likedHeart: {
//         color: "#DC2626",
//     },

//     productInfo: {
//         paddingHorizontal: 9,
//         paddingTop: 6,
//         paddingBottom: 8,
//     },

//     productName: {
//         fontSize: 13,
//         fontWeight: "600",
//         color: "#1E293B",
//     },

//     price: {
//         fontSize: 13,
//         fontWeight: "700",
//         color: "#1E3A8A",
//         marginTop: 2,
//     },

//     centerContainer: {
//         flex: 1,
//         backgroundColor: "#F5F7FB",
//         justifyContent: "center",
//         alignItems: "center",
//         padding: 24,
//     },

//     messageText: {
//         color: "#64748B",
//         marginTop: 12,
//         fontSize: 14,
//     },

//     errorText: {
//         color: "#B91C1C",
//         fontSize: 15,
//         textAlign: "center",
//         marginBottom: 16,
//     },

//     warningText: {
//         color: "#B91C1C",
//         backgroundColor: "#FEF2F2",
//         padding: 10,
//         fontSize: 13,
//     },

//     retryButton: {
//         backgroundColor: "#1E3A8A",
//         paddingHorizontal: 22,
//         paddingVertical: 11,
//         borderRadius: 8,
//         marginTop: 14,
//     },

//     retryText: {
//         color: "#FFFFFF",
//         fontWeight: "600",
//     },

//     emptyContainer: {
//         flex: 1,
//         justifyContent: "center",
//         alignItems: "center",
//         padding: 30,
//         marginTop: 45,
//     },

//     emptyTitle: {
//         fontSize: 19,
//         fontWeight: "700",
//         color: "#1E293B",
//         marginBottom: 8,
//         textAlign: "center",
//     },

//     emptySubtitle: {
//         fontSize: 14,
//         color: "#64748B",
//         textAlign: "center",
//         lineHeight: 21,
//     },

//     modalContainer: {
//         flex: 1,
//         backgroundColor: "#F8FAFC",
//     },

//     modalHeader: {
//         flexDirection: "row",
//         alignItems: "center",
//         justifyContent: "space-between",
//         paddingHorizontal: 18,
//         paddingVertical: 17,
//         backgroundColor: "#FFFFFF",
//         borderBottomWidth: 1,
//         borderBottomColor: "#E2E8F0",
//     },

//     modalTitle: {
//         fontSize: 20,
//         fontWeight: "700",
//         color: "#172554",
//         flex: 1,
//     },

//     closeButton: {
//         width: 36,
//         height: 36,
//         borderRadius: 18,
//         alignItems: "center",
//         justifyContent: "center",
//         backgroundColor: "#F1F5F9",
//     },

//     closeButtonText: {
//         fontSize: 26,
//         color: "#334155",
//         lineHeight: 30,
//     },

//     emptyCart: {
//         flex: 1,
//         justifyContent: "center",
//         alignItems: "center",
//         padding: 24,
//     },

//     emptyCartIcon: {
//         fontSize: 40,
//         marginBottom: 12,
//     },

//     continueButton: {
//         marginTop: 20,
//         backgroundColor: "#1E3A8A",
//         paddingVertical: 13,
//         paddingHorizontal: 22,
//         borderRadius: 9,
//     },

//     continueButtonText: {
//         color: "#FFFFFF",
//         fontWeight: "600",
//         fontSize: 14,
//     },

//     cartFooter: {
//         padding: 18,
//         backgroundColor: "#FFFFFF",
//         borderTopWidth: 1,
//         borderTopColor: "#E2E8F0",
//     },

//     totalRow: {
//         flexDirection: "row",
//         justifyContent: "space-between",
//         alignItems: "center",
//         marginBottom: 16,
//     },

//     totalLabel: {
//         fontSize: 15,
//         color: "#475569",
//         fontWeight: "500",
//     },

//     totalPrice: {
//         fontSize: 22,
//         fontWeight: "700",
//         color: "#172554",
//     },

//     checkoutButton: {
//         backgroundColor: "#1E3A8A",
//         paddingVertical: 15,
//         borderRadius: 10,
//         alignItems: "center",
//     },

//     checkoutButtonText: {
//         color: "#FFFFFF",
//         fontSize: 15,
//         fontWeight: "700",
//     },

//     cartProductControls: {
//         paddingHorizontal: 9,
//         paddingBottom: 10,
//     },

//     cartQuantityRow: {
//         flexDirection: "row",
//         alignItems: "center",
//         gap: 8,
//         marginTop: 2,
//     },

//     quantityButton: {
//         width: 27,
//         height: 27,
//         borderRadius: 7,
//         borderWidth: 1,
//         borderColor: "#CBD5E1",
//         alignItems: "center",
//         justifyContent: "center",
//         backgroundColor: "#F8FAFC",
//     },

//     quantityButtonText: {
//         fontSize: 18,
//         color: "#1E293B",
//         lineHeight: 22,
//     },

//     quantityText: {
//         fontSize: 12,
//         fontWeight: "600",
//         color: "#1E293B",
//     },

//     cartSubtotal: {
//         fontSize: 12,
//         fontWeight: "600",
//         color: "#475569",
//         marginTop: 7,
//     },

//     removeIcon: {
//         fontSize: 22,
//         color: "#DC2626",
//         lineHeight: 25,
//     },

//     toastContainer: {
//         position: "absolute",
//         bottom: 90,
//         left: 16,
//         right: 16,
//         alignSelf: "center",
//         backgroundColor: "#1E293B",
//         paddingHorizontal: 18,
//         paddingVertical: 12,
//         borderRadius: 10,
//         zIndex: 9999,
//         elevation: 20,
//         maxWidth: 420,
//         alignItems: "center",
//     },

//     toastText: {
//         color: "#FFFFFF",
//         fontSize: 13,
//         fontWeight: "600",
//         textAlign: "center",
//     },
// });
import {
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";
import {
    ActivityIndicator,
    Alert,
    FlatList,
    Image,
    Modal,
    RefreshControl,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
    useFocusEffect,
    useLocalSearchParams,
    useRouter,
} from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import API_URL from "../constants/api";
import ShopHeader from "../components/shopping/ShopHeader";
import CategoryDrawer from "../components/shopping/CategoryDrawer";

type Category = {
    _id: string;
    name: string;
    isActive?: boolean;
};

type Product = {
    _id: string;
    name: string;
    price: number;
    image?: string;
    category?: string | { _id?: string; name?: string };
    description?: string;
};

type CartItem = {
    product: Product;
    quantity: number;
};

type Notification = {
    _id: string;
    isRead: boolean;
};

const API_BASE_URL = API_URL.trim().replace(/\/+$/, "");

const CART_STORAGE_KEY = "buyer_cart";
const LIKES_STORAGE_KEY = "buyer_liked_product_ids";

async function readJsonResponse(response: Response): Promise<any> {
    const text = await response.text();

    if (!text.trim()) {
        return {};
    }

    try {
        return JSON.parse(text);
    } catch {
        throw new Error(
            response.ok
                ? "The server returned an invalid response."
                : "Unable to process the request. Please try again."
        );
    }
}

function getProductList(data: any): Product[] {
    if (Array.isArray(data)) {
        return data;
    }

    if (Array.isArray(data?.products)) {
        return data.products;
    }

    if (Array.isArray(data?.data)) {
        return data.data;
    }

    if (Array.isArray(data?.data?.products)) {
        return data.data.products;
    }

    return [];
}

function getCategoryList(data: any): Category[] {
    if (Array.isArray(data)) {
        return data;
    }

    if (Array.isArray(data?.categories)) {
        return data.categories;
    }

    if (Array.isArray(data?.data)) {
        return data.data;
    }

    return [];
}

function getCategoryName(product: Product, categories: Category[]) {
    if (
        product.category &&
        typeof product.category === "object"
    ) {
        return product.category.name ?? "";
    }

    if (typeof product.category === "string") {
        const matchingCategory = categories.find(
            (category) => category._id === product.category
        );

        return matchingCategory?.name ?? product.category;
    }

    return "";
}

export default function Home() {
    const router = useRouter();

    const params = useLocalSearchParams<{
        orderPlaced?: string | string[];
    }>();

    const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const hasLoadedRef = useRef(false);
    const handledOrderRef = useRef("");

    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    const [selectedCategory, setSelectedCategory] = useState("all");
    const [drawerVisible, setDrawerVisible] = useState(false);
    const [cartVisible, setCartVisible] = useState(false);
    const [likesVisible, setLikesVisible] = useState(false);

    const [likedIds, setLikedIds] = useState<Set<string>>(new Set());
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    const [toastMessage, setToastMessage] = useState("");
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [storageLoaded, setStorageLoaded] = useState(false);

    useEffect(() => {
        return () => {
            if (toastTimer.current) {
                clearTimeout(toastTimer.current);
            }
        };
    }, []);

    const showToast = useCallback((message: string) => {
        if (toastTimer.current) {
            clearTimeout(toastTimer.current);
        }

        setToastMessage(message);

        toastTimer.current = setTimeout(() => {
            setToastMessage("");
            toastTimer.current = null;
        }, 2500);
    }, []);

    // Restore the buyer's cart and liked products when the app opens.
    useEffect(() => {
        let cancelled = false;

        const restoreBuyerData = async () => {
            try {
                const [savedCart, savedLikes] = await Promise.all([
                    AsyncStorage.getItem(CART_STORAGE_KEY),
                    AsyncStorage.getItem(LIKES_STORAGE_KEY),
                ]);

                if (cancelled) return;

                if (savedCart) {
                    try {
                        const parsed: unknown = JSON.parse(savedCart);

                        if (Array.isArray(parsed)) {
                            const validItems = parsed.filter((item: any) =>
                                item &&
                                item.product &&
                                typeof item.product._id === "string" &&
                                Number.isSafeInteger(item.quantity) &&
                                item.quantity >= 1 &&
                                item.quantity <= 99
                            ) as CartItem[];

                            setCartItems(validItems);
                        }
                    } catch {
                        await AsyncStorage.removeItem(CART_STORAGE_KEY);
                    }
                }

                if (savedLikes) {
                    try {
                        const parsed: unknown = JSON.parse(savedLikes);

                        if (
                            Array.isArray(parsed) &&
                            parsed.every((id) => typeof id === "string")
                        ) {
                            setLikedIds(new Set(parsed));
                        }
                    } catch {
                        await AsyncStorage.removeItem(LIKES_STORAGE_KEY);
                    }
                }
            } catch (err) {
                console.warn("Could not restore buyer data:", err);
            } finally {
                if (!cancelled) {
                    setStorageLoaded(true);
                }
            }
        };

        void restoreBuyerData();

        return () => {
            cancelled = true;
        };
    }, []);

    // Persist cart changes.
    useEffect(() => {
        if (!storageLoaded) return;

        AsyncStorage.setItem(
            CART_STORAGE_KEY,
            JSON.stringify(cartItems)
        ).catch((err) => {
            console.warn("Could not save cart:", err);
        });
    }, [cartItems, storageLoaded]);

    // Persist liked products.
    useEffect(() => {
        if (!storageLoaded) return;

        AsyncStorage.setItem(
            LIKES_STORAGE_KEY,
            JSON.stringify(Array.from(likedIds))
        ).catch((err) => {
            console.warn("Could not save liked products:", err);
        });
    }, [likedIds, storageLoaded]);

    // Handle successful checkout navigation once.
    useEffect(() => {
        const orderPlaced = Array.isArray(params.orderPlaced)
            ? params.orderPlaced[0]
            : params.orderPlaced;

        if (!orderPlaced || handledOrderRef.current === orderPlaced) {
            return;
        }

        handledOrderRef.current = orderPlaced;

        setCartItems([]);
        setCartVisible(false);

        showToast(`Order placed successfully: ${orderPlaced}`);

        router.setParams({ orderPlaced: "" });
    }, [params.orderPlaced, router, showToast]);

    const fetchProducts = useCallback(async () => {
        try {
            const response = await fetch(
                `${API_BASE_URL}/api/products`
            );

            const data = await readJsonResponse(response);

            if (!response.ok) {
                throw new Error(
                    data?.message || "Unable to load products."
                );
            }

            const list = getProductList(data);

            const validProducts = list.filter((product: any) =>
                product &&
                typeof product._id === "string" &&
                typeof product.name === "string" &&
                Number.isFinite(Number(product.price)) &&
                Number(product.price) >= 0
            ).map((product) => ({
                ...product,
                price: Number(product.price),
            }));

            setProducts(validProducts);
            setError("");
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to load products."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    const fetchCategories = useCallback(async () => {
        try {
            const response = await fetch(
                `${API_BASE_URL}/api/categories`
            );

            const data = await readJsonResponse(response);

            if (!response.ok) {
                throw new Error(
                    data?.message || "Unable to load categories."
                );
            }

            const list = getCategoryList(data);

            setCategories(
                list.filter(
                    (category: any) =>
                        category &&
                        typeof category._id === "string" &&
                        typeof category.name === "string" &&
                        category.isActive !== false
                )
            );
        } catch (err) {
            console.warn("Could not load categories:", err);
        }
    }, []);

    const fetchNotifications = useCallback(async () => {
        try {
            const token = await AsyncStorage.getItem("token");

            if (!token?.trim()) {
                setNotifications([]);
                return;
            }

            const response = await fetch(
                `${API_BASE_URL}/api/notifications`,
                {
                    headers: {
                        Authorization: `Bearer ${token.trim()}`,
                    },
                }
            );

            if (!response.ok) {
                if (response.status === 401 || response.status === 403) {
                    setNotifications([]);
                }
                return;
            }

            const data = await readJsonResponse(response);

            const list: Notification[] = Array.isArray(data)
                ? data
                : Array.isArray(data?.notifications)
                    ? data.notifications
                    : Array.isArray(data?.data)
                        ? data.data
                        : [];

            setNotifications(
                list.filter(
                    (notification: any) =>
                        notification &&
                        typeof notification._id === "string"
                )
            );
        } catch (err) {
            console.warn("Could not load notifications:", err);
        }
    }, []);

    // Reload data whenever the buyer returns to the home page.
    useFocusEffect(
        useCallback(() => {
            let active = true;

            const loadHomeData = async () => {
                if (hasLoadedRef.current) {
                    setRefreshing(true);
                }

                try {
                    await Promise.allSettled([
                        fetchProducts(),
                        fetchCategories(),
                        fetchNotifications(),
                    ]);
                } finally {
                    if (active) {
                        setLoading(false);
                        setRefreshing(false);
                        hasLoadedRef.current = true;
                    }
                }
            };

            void loadHomeData();

            return () => {
                active = false;
            };
        }, [
            fetchProducts,
            fetchCategories,
            fetchNotifications,
        ])
    );

    const filteredProducts = useMemo(() => {
        const query = search.trim().toLowerCase();

        const selectedCategoryData = categories.find(
            (category) => category._id === selectedCategory
        );

        return products.filter((product) => {
            const categoryName = getCategoryName(product, categories);
            const normalizedCategoryName = categoryName.toLowerCase();

            let categoryId = "";

            if (
                product.category &&
                typeof product.category === "object"
            ) {
                categoryId = product.category._id ?? "";
            } else if (typeof product.category === "string") {
                categoryId = product.category;
            }

            const selectedName =
                selectedCategoryData?.name.trim().toLowerCase() ?? "";

            const matchesCategory =
                selectedCategory === "all" ||
                categoryId === selectedCategory ||
                (
                    selectedName !== "" &&
                    normalizedCategoryName === selectedName
                );

            const matchesSearch =
                query === "" ||
                product.name.toLowerCase().includes(query) ||
                normalizedCategoryName.includes(query);

            return matchesCategory && matchesSearch;
        });
    }, [products, search, selectedCategory, categories]);

    const likedProducts = useMemo(
        () => products.filter((product) => likedIds.has(product._id)),
        [products, likedIds]
    );

    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const unreadNotificationCount = notifications.filter(
        (notification) => !notification.isRead
    ).length;

    const cartTotal = cartItems.reduce(
        (total, item) =>
            total + Number(item.product.price) * item.quantity,
        0
    );

    const openProductDetails = (product: Product) => {
        router.push({
            pathname: "/product-details",
            params: {
                product: JSON.stringify(product),
            },
        });
    };

    const addToCart = (product: Product) => {
        if (!storageLoaded) return;

        const alreadyExists = cartItems.some(
            (item) => item.product._id === product._id
        );

        if (alreadyExists) {
            showToast("Product is already in your cart");
            return;
        }

        setCartItems((previous) => [
            ...previous,
            { product, quantity: 1 },
        ]);

        showToast("Added to cart");
    };

    const changeQuantity = (
        productId: string,
        change: number
    ) => {
        setCartItems((previous) =>
            previous
                .map((item) =>
                    item.product._id === productId
                        ? {
                            ...item,
                            quantity: Math.max(
                                0,
                                Math.min(99, item.quantity + change)
                            ),
                        }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    const toggleLike = (productId: string) => {
        if (!storageLoaded) return;

        const wasLiked = likedIds.has(productId);

        setLikedIds((previous) => {
            const next = new Set(previous);

            if (next.has(productId)) {
                next.delete(productId);
            } else {
                next.add(productId);
            }

            return next;
        });

        showToast(
            wasLiked
                ? "Removed from liked products"
                : "Added to liked products"
        );
    };

    const onRefresh = useCallback(async () => {
        if (refreshing) return;

        setRefreshing(true);

        try {
            await Promise.allSettled([
                fetchProducts(),
                fetchCategories(),
                fetchNotifications(),
            ]);
        } finally {
            setRefreshing(false);
        }
    }, [
        refreshing,
        fetchProducts,
        fetchCategories,
        fetchNotifications,
    ]);

    const logout = () => {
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
                        await AsyncStorage.multiRemove([
                            "token",
                            "role",
                        ]);

                        setDrawerVisible(false);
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

    const selectCategory = (categoryId: string) => {
        setSelectedCategory(categoryId);
        setDrawerVisible(false);
    };

    const renderProduct = ({ item }: { item: Product }) => {
        const isLiked = likedIds.has(item._id);

        return (
            <View style={styles.productCard}>
                <View style={styles.productImageContainer}>
                    <TouchableOpacity
                        style={styles.productImageTapArea}
                        activeOpacity={0.9}
                        onPress={() => openProductDetails(item)}
                        accessibilityLabel={`View ${item.name} details`}
                    >
                        {item.image ? (
                            <Image
                                source={{ uri: item.image }}
                                style={styles.productImage}
                                resizeMode="cover"
                            />
                        ) : (
                            <View style={styles.imagePlaceholder}>
                                <Text style={styles.placeholderText}>
                                    No Image
                                </Text>
                            </View>
                        )}
                    </TouchableOpacity>

                    <View style={styles.imageActions}>
                        <TouchableOpacity
                            style={[
                                styles.imageActionButton,
                                isLiked && styles.likedButton,
                            ]}
                            onPress={() => toggleLike(item._id)}
                            accessibilityLabel="Like product"
                        >
                            <Text
                                style={[
                                    styles.smallHeartIcon,
                                    isLiked && styles.likedHeart,
                                ]}
                            >
                                {isLiked ? "♥" : "♡"}
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.imageActionButton}
                            onPress={() => addToCart(item)}
                            accessibilityLabel="Add to cart"
                        >
                            <Text style={styles.smallCartIcon}>🛒</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <TouchableOpacity
                    style={styles.productInfo}
                    activeOpacity={0.8}
                    onPress={() => openProductDetails(item)}
                >
                    <Text style={styles.productName} numberOfLines={2}>
                        {item.name}
                    </Text>

                    <Text style={styles.price}>
                        ₹{Number(item.price).toLocaleString("en-IN")}
                    </Text>
                </TouchableOpacity>
            </View>
        );
    };

    const renderGridProduct = (
        product: Product,
        type: "liked" | "cart"
    ) => {
        const cartItem = cartItems.find(
            (item) => item.product._id === product._id
        );

        const quantity = cartItem?.quantity ?? 0;

        return (
            <View style={styles.productCard}>
                <View style={styles.productImageContainer}>
                    <TouchableOpacity
                        style={styles.productImageTapArea}
                        activeOpacity={0.9}
                        onPress={() => openProductDetails(product)}
                    >
                        {product.image ? (
                            <Image
                                source={{ uri: product.image }}
                                style={styles.productImage}
                                resizeMode="cover"
                            />
                        ) : (
                            <View style={styles.imagePlaceholder}>
                                <Text style={styles.placeholderText}>
                                    No Image
                                </Text>
                            </View>
                        )}
                    </TouchableOpacity>

                    <View style={styles.imageActions}>
                        {type === "liked" ? (
                            <>
                                <TouchableOpacity
                                    style={[
                                        styles.imageActionButton,
                                        styles.likedButton,
                                    ]}
                                    onPress={() => toggleLike(product._id)}
                                    accessibilityLabel="Remove from liked products"
                                >
                                    <Text
                                        style={[
                                            styles.smallHeartIcon,
                                            styles.likedHeart,
                                        ]}
                                    >
                                        ♥
                                    </Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    style={styles.imageActionButton}
                                    onPress={() => addToCart(product)}
                                    accessibilityLabel="Add to cart"
                                >
                                    <Text style={styles.smallCartIcon}>
                                        🛒
                                    </Text>
                                </TouchableOpacity>
                            </>
                        ) : (
                            <TouchableOpacity
                                style={styles.imageActionButton}
                                onPress={() =>
                                    setCartItems((previous) =>
                                        previous.filter(
                                            (item) =>
                                                item.product._id !==
                                                product._id
                                        )
                                    )
                                }
                                accessibilityLabel="Remove from cart"
                            >
                                <Text style={styles.removeIcon}>×</Text>
                            </TouchableOpacity>
                        )}
                    </View>
                </View>

                <TouchableOpacity
                    style={styles.productInfo}
                    activeOpacity={0.8}
                    onPress={() => openProductDetails(product)}
                >
                    <Text style={styles.productName} numberOfLines={2}>
                        {product.name}
                    </Text>

                    <Text style={styles.price}>
                        ₹{Number(product.price).toLocaleString("en-IN")}
                    </Text>
                </TouchableOpacity>

                {type === "cart" && (
                    <View style={styles.cartProductControls}>
                        <View style={styles.cartQuantityRow}>
                            <TouchableOpacity
                                style={styles.quantityButton}
                                onPress={() =>
                                    changeQuantity(product._id, -1)
                                }
                                accessibilityLabel="Decrease quantity"
                            >
                                <Text style={styles.quantityButtonText}>
                                    −
                                </Text>
                            </TouchableOpacity>

                            <Text style={styles.quantityText}>
                                Qty: {quantity}
                            </Text>

                            <TouchableOpacity
                                style={styles.quantityButton}
                                onPress={() =>
                                    changeQuantity(product._id, 1)
                                }
                                disabled={quantity >= 99}
                                accessibilityLabel="Increase quantity"
                            >
                                <Text style={styles.quantityButtonText}>
                                    +
                                </Text>
                            </TouchableOpacity>
                        </View>

                        <Text style={styles.cartSubtotal}>
                            Subtotal: ₹
                            {(
                                Number(product.price) * quantity
                            ).toLocaleString("en-IN")}
                        </Text>
                    </View>
                )}
            </View>
        );
    };

    if (loading) {
        return (
            <SafeAreaView
                style={styles.safeArea}
                edges={["top", "bottom"]}
            >
                <View style={styles.centerContainer}>
                    <ActivityIndicator
                        size="large"
                        color="#1E3A8A"
                    />
                    <Text style={styles.messageText}>
                        Loading products...
                    </Text>
                </View>
            </SafeAreaView>
        );
    }

    if (error && products.length === 0) {
        return (
            <SafeAreaView
                style={styles.safeArea}
                edges={["top", "bottom"]}
            >
                <View style={styles.centerContainer}>
                    <Text style={styles.errorText}>{error}</Text>

                    <TouchableOpacity
                        style={styles.retryButton}
                        onPress={() => {
                            setLoading(true);
                            void Promise.allSettled([
                                fetchProducts(),
                                fetchCategories(),
                                fetchNotifications(),
                            ]);
                        }}
                    >
                        <Text style={styles.retryText}>Try Again</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView
            style={styles.safeArea}
            edges={["top", "bottom"]}
        >
            <View style={styles.container}>
                <ShopHeader
                    search={search}
                    onSearchChange={setSearch}
                    onMenuPress={() => setDrawerVisible(true)}
                    onProfilePress={() =>
                        router.push("/profile")
                    }
                    onCartPress={() => setCartVisible(true)}
                    onLikesPress={() => setLikesVisible(true)}
                    onNotificationsPress={() =>
                        router.push("/notifications")
                    }
                    cartCount={cartCount}
                    likedCount={likedIds.size}
                    notificationCount={unreadNotificationCount}
                />

                <View style={styles.pageHeading}>
                    <View style={styles.headingTextContainer}>
                        <Text style={styles.title}>
                            {selectedCategory === "all"
                                ? "Discover Products"
                                : categories.find(
                                    (category) =>
                                        category._id === selectedCategory
                                )?.name ?? "Products"}
                        </Text>

                        <Text style={styles.subtitle}>
                            {filteredProducts.length} product
                            {filteredProducts.length === 1 ? "" : "s"}{" "}
                            available
                        </Text>
                    </View>

                    <TouchableOpacity
                        style={styles.categoryButton}
                        onPress={() => setDrawerVisible(true)}
                    >
                        <Text style={styles.categoryButtonText}>
                            Categories ☰
                        </Text>
                    </TouchableOpacity>
                </View>

                {error ? (
                    <Text style={styles.warningText}>
                        {error} Pull down to try again.
                    </Text>
                ) : null}

                <FlatList
                    key="home-products-grid"
                    data={filteredProducts}
                    keyExtractor={(item) => item._id}
                    renderItem={renderProduct}
                    numColumns={2}
                    columnWrapperStyle={styles.productRow}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={onRefresh}
                        />
                    }
                    ListEmptyComponent={
                        <View style={styles.emptyContainer}>
                            <Text style={styles.emptyTitle}>
                                {search || selectedCategory !== "all"
                                    ? "No matching products"
                                    : "No products yet"}
                            </Text>

                            <Text style={styles.emptySubtitle}>
                                {search || selectedCategory !== "all"
                                    ? "Try another search or category."
                                    : "Products added by the seller will appear here."}
                            </Text>

                            {selectedCategory !== "all" && (
                                <TouchableOpacity
                                    style={styles.retryButton}
                                    onPress={() => selectCategory("all")}
                                >
                                    <Text style={styles.retryText}>
                                        Show All Products
                                    </Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    }
                />

                <CategoryDrawer
                    visible={drawerVisible}
                    categories={categories}
                    selectedCategory={selectedCategory}
                    onSelectCategory={selectCategory}
                    onClose={() => setDrawerVisible(false)}
                    onLogout={logout}
                />

                {toastMessage !== "" && (
                    <View
                        style={styles.toastContainer}
                        pointerEvents="none"
                    >
                        <Text style={styles.toastText}>
                            {toastMessage}
                        </Text>
                    </View>
                )}

                <Modal
                    visible={likesVisible}
                    animationType="slide"
                    presentationStyle="pageSheet"
                    onRequestClose={() => setLikesVisible(false)}
                >
                    <SafeAreaView
                        style={styles.modalContainer}
                        edges={["top", "bottom"]}
                    >
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>
                                Liked Products ({likedProducts.length})
                            </Text>

                            <TouchableOpacity
                                onPress={() => setLikesVisible(false)}
                                style={styles.closeButton}
                            >
                                <Text style={styles.closeButtonText}>×</Text>
                            </TouchableOpacity>
                        </View>

                        <FlatList
                            key="liked-products-grid"
                            data={likedProducts}
                            keyExtractor={(item) => item._id}
                            numColumns={2}
                            columnWrapperStyle={styles.productRow}
                            contentContainerStyle={styles.listContent}
                            renderItem={({ item }) =>
                                renderGridProduct(item, "liked")
                            }
                            ListEmptyComponent={
                                <View style={styles.emptyContainer}>
                                    <Text style={styles.emptyTitle}>
                                        No liked products
                                    </Text>
                                    <Text style={styles.emptySubtitle}>
                                        Tap the heart on a product to save it here.
                                    </Text>
                                </View>
                            }
                        />
                    </SafeAreaView>
                </Modal>

                <Modal
                    visible={cartVisible}
                    animationType="slide"
                    presentationStyle="pageSheet"
                    onRequestClose={() => setCartVisible(false)}
                >
                    <SafeAreaView
                        style={styles.modalContainer}
                        edges={["top", "bottom"]}
                    >
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>
                                My Cart ({cartCount})
                            </Text>

                            <TouchableOpacity
                                onPress={() => setCartVisible(false)}
                                style={styles.closeButton}
                            >
                                <Text style={styles.closeButtonText}>×</Text>
                            </TouchableOpacity>
                        </View>

                        {cartItems.length === 0 ? (
                            <View style={styles.emptyCart}>
                                <Text style={styles.emptyCartIcon}>🛒</Text>

                                <Text style={styles.emptyTitle}>
                                    Your cart is empty
                                </Text>

                                <Text style={styles.emptySubtitle}>
                                    Add products to see them here.
                                </Text>

                                <TouchableOpacity
                                    style={styles.continueButton}
                                    onPress={() => setCartVisible(false)}
                                >
                                    <Text style={styles.continueButtonText}>
                                        Continue Shopping
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        ) : (
                            <>
                                <FlatList
                                    key="cart-products-grid"
                                    data={cartItems}
                                    keyExtractor={(item) => item.product._id}
                                    numColumns={2}
                                    columnWrapperStyle={styles.productRow}
                                    contentContainerStyle={styles.listContent}
                                    renderItem={({ item }) =>
                                        renderGridProduct(item.product, "cart")
                                    }
                                />

                                <View style={styles.cartFooter}>
                                    <View style={styles.totalRow}>
                                        <Text style={styles.totalLabel}>
                                            Total Amount
                                        </Text>

                                        <Text style={styles.totalPrice}>
                                            ₹{cartTotal.toLocaleString("en-IN")}
                                        </Text>
                                    </View>

                                    <TouchableOpacity
                                        style={styles.checkoutButton}
                                        onPress={() => {
                                            if (cartItems.length === 0) return;

                                            setCartVisible(false);

                                            router.push({
                                                pathname: "/checkout",
                                                params: {
                                                    items: JSON.stringify(
                                                        cartItems.map((item) => ({
                                                            productId: item.product._id,
                                                            quantity: item.quantity,
                                                        }))
                                                    ),
                                                },
                                            });
                                        }}
                                    >
                                        <Text style={styles.checkoutButtonText}>
                                            Proceed to Checkout
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                            </>
                        )}
                    </SafeAreaView>
                </Modal>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#F5F7FB",
    },
    container: {
        flex: 1,
        backgroundColor: "#F5F7FB",
    },
    pageHeading: {
        paddingHorizontal: 14,
        paddingTop: 16,
        paddingBottom: 4,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    headingTextContainer: {
        flex: 1,
        paddingRight: 8,
    },
    title: {
        fontSize: 21,
        fontWeight: "700",
        color: "#172554",
    },
    subtitle: {
        fontSize: 12,
        color: "#64748B",
        marginTop: 3,
    },
    categoryButton: {
        backgroundColor: "#E8EEFF",
        borderRadius: 8,
        paddingVertical: 9,
        paddingHorizontal: 10,
    },
    categoryButtonText: {
        fontSize: 11,
        color: "#1E3A8A",
        fontWeight: "700",
    },
    listContent: {
        paddingHorizontal: 12,
        paddingTop: 12,
        paddingBottom: 28,
        flexGrow: 1,
    },
    productRow: {
        justifyContent: "space-between",
    },
    productCard: {
        width: "48.5%",
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        marginBottom: 14,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: "#E2E8F0",
    },
    productImageContainer: {
        width: "100%",
        height: 140,
        position: "relative",
        backgroundColor: "#F1F5F9",
    },
    productImageTapArea: {
        ...StyleSheet.absoluteFillObject,
    },
    productImage: {
        width: "100%",
        height: "100%",
    },
    imagePlaceholder: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#E2E8F0",
    },
    placeholderText: {
        fontSize: 12,
        color: "#64748B",
    },
    imageActions: {
        position: "absolute",
        top: 7,
        right: 7,
        flexDirection: "row",
        gap: 5,
    },
    imageActionButton: {
        width: 27,
        height: 27,
        borderRadius: 7,
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        justifyContent: "center",
        elevation: 2,
    },
    smallHeartIcon: {
        fontSize: 17,
        color: "#64748B",
        lineHeight: 21,
    },
    smallCartIcon: {
        fontSize: 13,
    },
    likedButton: {
        backgroundColor: "#FEF2F2",
    },
    likedHeart: {
        color: "#DC2626",
    },
    productInfo: {
        paddingHorizontal: 9,
        paddingTop: 6,
        paddingBottom: 8,
    },
    productName: {
        fontSize: 13,
        fontWeight: "600",
        color: "#1E293B",
    },
    price: {
        fontSize: 13,
        fontWeight: "700",
        color: "#1E3A8A",
        marginTop: 2,
    },
    centerContainer: {
        flex: 1,
        backgroundColor: "#F5F7FB",
        justifyContent: "center",
        alignItems: "center",
        padding: 24,
    },
    messageText: {
        color: "#64748B",
        marginTop: 12,
        fontSize: 14,
    },
    errorText: {
        color: "#B91C1C",
        fontSize: 15,
        textAlign: "center",
        marginBottom: 16,
    },
    warningText: {
        color: "#B91C1C",
        backgroundColor: "#FEF2F2",
        padding: 10,
        fontSize: 13,
    },
    retryButton: {
        backgroundColor: "#1E3A8A",
        paddingHorizontal: 22,
        paddingVertical: 11,
        borderRadius: 8,
        marginTop: 14,
    },
    retryText: {
        color: "#FFFFFF",
        fontWeight: "600",
    },
    emptyContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 30,
        marginTop: 45,
    },
    emptyTitle: {
        fontSize: 19,
        fontWeight: "700",
        color: "#1E293B",
        marginBottom: 8,
        textAlign: "center",
    },
    emptySubtitle: {
        fontSize: 14,
        color: "#64748B",
        textAlign: "center",
        lineHeight: 21,
    },
    modalContainer: {
        flex: 1,
        backgroundColor: "#F8FAFC",
    },
    modalHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 18,
        paddingVertical: 17,
        backgroundColor: "#FFFFFF",
        borderBottomWidth: 1,
        borderBottomColor: "#E2E8F0",
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: "700",
        color: "#172554",
        flex: 1,
    },
    closeButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#F1F5F9",
    },
    closeButtonText: {
        fontSize: 26,
        color: "#334155",
        lineHeight: 30,
    },
    emptyCart: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 24,
    },
    emptyCartIcon: {
        fontSize: 40,
        marginBottom: 12,
    },
    continueButton: {
        marginTop: 20,
        backgroundColor: "#1E3A8A",
        paddingVertical: 13,
        paddingHorizontal: 22,
        borderRadius: 9,
    },
    continueButtonText: {
        color: "#FFFFFF",
        fontWeight: "600",
        fontSize: 14,
    },
    cartFooter: {
        padding: 18,
        backgroundColor: "#FFFFFF",
        borderTopWidth: 1,
        borderTopColor: "#E2E8F0",
    },
    totalRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 16,
    },
    totalLabel: {
        fontSize: 15,
        color: "#475569",
        fontWeight: "500",
    },
    totalPrice: {
        fontSize: 22,
        fontWeight: "700",
        color: "#172554",
    },
    checkoutButton: {
        backgroundColor: "#1E3A8A",
        paddingVertical: 15,
        borderRadius: 10,
        alignItems: "center",
    },
    checkoutButtonText: {
        color: "#FFFFFF",
        fontSize: 15,
        fontWeight: "700",
    },
    cartProductControls: {
        paddingHorizontal: 9,
        paddingBottom: 10,
    },
    cartQuantityRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        marginTop: 2,
    },
    quantityButton: {
        width: 27,
        height: 27,
        borderRadius: 7,
        borderWidth: 1,
        borderColor: "#CBD5E1",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#F8FAFC",
    },
    quantityButtonText: {
        fontSize: 18,
        color: "#1E293B",
        lineHeight: 22,
    },
    quantityText: {
        fontSize: 12,
        fontWeight: "600",
        color: "#1E293B",
    },
    cartSubtotal: {
        fontSize: 12,
        fontWeight: "600",
        color: "#475569",
        marginTop: 7,
    },
    removeIcon: {
        fontSize: 22,
        color: "#DC2626",
        lineHeight: 25,
    },
    toastContainer: {
        position: "absolute",
        bottom: 90,
        left: 16,
        right: 16,
        alignSelf: "center",
        backgroundColor: "#1E293B",
        paddingHorizontal: 18,
        paddingVertical: 12,
        borderRadius: 10,
        zIndex: 9999,
        elevation: 20,
        maxWidth: 420,
        alignItems: "center",
    },
    toastText: {
        color: "#FFFFFF",
        fontSize: 13,
        fontWeight: "600",
        textAlign: "center",
    },
});