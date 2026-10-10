

// import { useEffect, useMemo, useState } from "react";
// import {
//     ActivityIndicator,
//     Alert,
//     Image,
//     ScrollView,
//     StyleSheet,
//     Text,
//     TextInput,
//     TouchableOpacity,
//     View,
// } from "react-native";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { useLocalSearchParams, useRouter } from "expo-router";
// import API_URL from "../constants/api";

// type Address = {
//     fullName: string;
//     phone: string;
//     addressLine: string;
//     city: string;
//     state: string;
//     postalCode: string;
// };

// type CartItem = {
//     productId: string;
//     quantity: number;
//     name?: string;
//     price?: number;
//     image?: string;
// };

// type Product = {
//     _id: string;
//     name: string;
//     price: number;
//     image?: string;
//     description?: string;
// };

// const emptyAddress: Address = {
//     fullName: "",
//     phone: "",
//     addressLine: "",
//     city: "",
//     state: "",
//     postalCode: "",
// };

// export default function Checkout() {
//     const router = useRouter();

//     const params = useLocalSearchParams<{
//         items?: string;
//     }>();

//     const [address, setAddress] = useState<Address>(emptyAddress);
//     const [products, setProducts] = useState<Product[]>([]);
//     const [showConfirmation, setShowConfirmation] = useState(false);
//     const [placingOrder, setPlacingOrder] = useState(false);
//     const [orderId, setOrderId] = useState("");

//     const cart = useMemo<CartItem[]>(() => {
//         try {
//             if (!params.items || Array.isArray(params.items)) {
//                 return [];
//             }

//             const parsed = JSON.parse(params.items);

//             if (!Array.isArray(parsed)) {
//                 return [];
//             }

//             return parsed;
//         } catch {
//             return [];
//         }
//     }, [params.items]);

//     // Load product details so the confirmation screen can show
//     // product names, images and prices.
//     useEffect(() => {
//         let cancelled = false;

//         const loadProducts = async () => {
//             try {
//                 const response = await fetch(
//                     `${API_URL.trim()}/api/products`
//                 );

//                 if (!response.ok) {
//                     return;
//                 }

//                 const data = await response.json();

//                 const list = Array.isArray(data)
//                     ? data
//                     : Array.isArray(data.products)
//                         ? data.products
//                         : Array.isArray(data.data)
//                             ? data.data
//                             : [];

//                 if (!cancelled) {
//                     setProducts(list);
//                 }
//             } catch (error) {
//                 console.log("Unable to load product details:", error);
//             }
//         };

//         loadProducts();

//         return () => {
//             cancelled = true;
//         };
//     }, []);

//     const displayItems = useMemo(() => {
//         return cart.map((item) => {
//             const product = products.find(
//                 (entry) => entry._id === item.productId
//             );

//             return {
//                 ...item,
//                 name: item.name || product?.name || "Product",
//                 price:
//                     typeof item.price === "number"
//                         ? item.price
//                         : product?.price,
//                 image: item.image || product?.image,
//             };
//         });
//     }, [cart, products]);

//     const totalAmount = displayItems.reduce(
//         (total, item) =>
//             total +
//             (typeof item.price === "number"
//                 ? item.price * item.quantity
//                 : 0),
//         0
//     );

//     const allPricesAvailable = displayItems.every(
//         (item) => typeof item.price === "number"
//     );

//     const formatPrice = (price: number) =>
//         `₹${price.toLocaleString("en-IN")}`;

//     const updateAddress = (field: keyof Address, value: string) => {
//         setAddress((previous) => ({
//             ...previous,
//             [field]: value,
//         }));
//     };

//     const validateCheckout = () => {
//         const allFieldsFilled = Object.values(address).every(
//             (value) => value.trim().length > 0
//         );

//         if (!allFieldsFilled) {
//             Alert.alert(
//                 "Missing details",
//                 "Please complete all delivery address fields."
//             );
//             return false;
//         }

//         if (!/^\d{10}$/.test(address.phone.trim())) {
//             Alert.alert(
//                 "Invalid phone number",
//                 "Enter a 10-digit phone number."
//             );
//             return false;
//         }

//         if (!/^\d{6}$/.test(address.postalCode.trim())) {
//             Alert.alert(
//                 "Invalid postal code",
//                 "Enter a 6-digit postal code."
//             );
//             return false;
//         }

//         if (
//             cart.length === 0 ||
//             cart.some(
//                 (item) =>
//                     typeof item.productId !== "string" ||
//                     !Number.isSafeInteger(item.quantity) ||
//                     item.quantity < 1
//             )
//         ) {
//             Alert.alert(
//                 "Empty cart",
//                 "Return to your products and select a product before checkout."
//             );
//             return false;
//         }

//         return true;
//     };

//     // First button: validate the form and show the confirmation screen.
//     // It does not create an order.
//     const reviewOrder = () => {
//         if (validateCheckout()) {
//             setShowConfirmation(true);
//         }
//     };

//     // The order is saved only when the buyer confirms it.
//     const confirmOrder = async () => {
//         if (placingOrder) {
//             return;
//         }

//         if (!validateCheckout()) {
//             setShowConfirmation(false);
//             return;
//         }

//         setPlacingOrder(true);

//         try {
//             const token = await AsyncStorage.getItem("token");

//             if (!token) {
//                 Alert.alert(
//                     "Login required",
//                     "Please log in again to place your order."
//                 );
//                 router.replace("/auth/login");
//                 return;
//             }

//             const response = await fetch(
//                 `${API_URL.trim()}/api/orders`,
//                 {
//                     method: "POST",
//                     headers: {
//                         "Content-Type": "application/json",
//                         Authorization: `Bearer ${token}`,
//                     },
//                     body: JSON.stringify({
//                         items: cart.map((item) => ({
//                             productId: item.productId,
//                             quantity: item.quantity,
//                         })),
//                         deliveryAddress: {
//                             ...address,
//                             fullName: address.fullName.trim(),
//                             phone: address.phone.trim(),
//                             addressLine: address.addressLine.trim(),
//                             city: address.city.trim(),
//                             state: address.state.trim(),
//                             postalCode: address.postalCode.trim(),
//                         },
//                     }),
//                 }
//             );

//             const responseText = await response.text();

//             let data: any;

//             try {
//                 data = JSON.parse(responseText);
//             } catch {
//                 throw new Error("Invalid response from the server.");
//             }

//             if (!response.ok) {
//                 throw new Error(
//                     data.message || "Unable to place your order."
//                 );
//             }

//             const newOrderId = data.order?.orderId;

//             if (!newOrderId) {
//                 throw new Error(
//                     "The server did not return an order ID. Please check your orders before trying again."
//                 );
//             }

//             setOrderId(newOrderId);
//         } catch (error) {
//             Alert.alert(
//                 "Order failed",
//                 error instanceof Error
//                     ? error.message
//                     : "Unable to place your order. Please try again."
//             );
//         } finally {
//             setPlacingOrder(false);
//         }
//     };

//     // Success screen
//     if (orderId) {
//         return (
//             <View style={styles.successContainer}>
//                 <View style={styles.successIcon}>
//                     <Text style={styles.successCheck}>✓</Text>
//                 </View>

//                 <Text style={styles.successTitle}>
//                     Order Placed Successfully!
//                 </Text>

//                 <Text style={styles.successMessage}>
//                     Your Cash on Delivery order has been saved.
//                 </Text>

//                 <Text style={styles.orderIdLabel}>Order ID</Text>
//                 <Text style={styles.orderId}>{orderId}</Text>

//                 <Text style={styles.paymentText}>
//                     Payment method: Cash on Delivery
//                 </Text>

//                 <TouchableOpacity
//                     style={styles.primaryButton}
//                     onPress={() =>
//                         router.replace({
//                             pathname: "/home",
//                             params: { orderPlaced: orderId },
//                         })
//                     }
//                     activeOpacity={0.8}
//                 >
//                     <Text style={styles.primaryButtonText}>
//                         Continue Shopping
//                     </Text>
//                 </TouchableOpacity>
//             </View>
//         );
//     }

//     const fields: {
//         key: keyof Address;
//         label: string;
//         placeholder: string;
//         keyboardType?: "default" | "phone-pad" | "number-pad";
//     }[] = [
//             {
//                 key: "fullName",
//                 label: "Full Name",
//                 placeholder: "Enter recipient's full name",
//             },
//             {
//                 key: "phone",
//                 label: "Phone Number",
//                 placeholder: "10-digit phone number",
//                 keyboardType: "phone-pad",
//             },
//             {
//                 key: "addressLine",
//                 label: "Delivery Address",
//                 placeholder: "House number, street, area",
//             },
//             {
//                 key: "city",
//                 label: "City",
//                 placeholder: "Enter city",
//             },
//             {
//                 key: "state",
//                 label: "State",
//                 placeholder: "Enter state",
//             },
//             {
//                 key: "postalCode",
//                 label: "Postal Code",
//                 placeholder: "6-digit postal code",
//                 keyboardType: "number-pad",
//             },
//         ];

//     // Confirmation screen
//     if (showConfirmation) {
//         return (
//             <ScrollView
//                 style={styles.container}
//                 contentContainerStyle={styles.content}
//                 keyboardShouldPersistTaps="handled"
//             >
//                 <TouchableOpacity
//                     onPress={() => setShowConfirmation(false)}
//                     style={styles.backButton}
//                     activeOpacity={0.8}
//                 >
//                     <Text style={styles.backText}>
//                         ‹ Edit Delivery Details
//                     </Text>
//                 </TouchableOpacity>

//                 <Text style={styles.title}>Confirm Your Order</Text>

//                 <Text style={styles.subtitle}>
//                     Check all your details before placing the order.
//                 </Text>

//                 <View style={styles.noticeCard}>
//                     <Text style={styles.noticeTitle}>
//                         Review your order
//                     </Text>
//                     <Text style={styles.noticeText}>
//                         Your order will be placed only after you tap Confirm
//                         Order.
//                     </Text>
//                 </View>

//                 {/* Product summary */}
//                 <View style={styles.card}>
//                     <Text style={styles.sectionTitle}>
//                         Order Items ({displayItems.length})
//                     </Text>

//                     {displayItems.map((item, index) => (
//                         <View
//                             key={`${item.productId}-${index}`}
//                             style={styles.productRow}
//                         >
//                             {item.image ? (
//                                 <Image
//                                     source={{ uri: item.image }}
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
//                                     {item.name}
//                                 </Text>

//                                 <Text style={styles.detailText}>
//                                     Product ID: {item.productId}
//                                 </Text>

//                                 <Text style={styles.detailText}>
//                                     Unit price:{" "}
//                                     {typeof item.price === "number"
//                                         ? formatPrice(item.price)
//                                         : "Loading price..."}
//                                 </Text>

//                                 <Text style={styles.detailText}>
//                                     Quantity: {item.quantity}
//                                 </Text>

//                                 <Text style={styles.itemSubtotal}>
//                                     Subtotal:{" "}
//                                     {typeof item.price === "number"
//                                         ? formatPrice(
//                                             item.price * item.quantity
//                                         )
//                                         : "Unavailable"}
//                                 </Text>
//                             </View>
//                         </View>
//                     ))}

//                     <View style={styles.divider} />

//                     <View style={styles.totalRow}>
//                         <Text style={styles.totalLabel}>Order Total</Text>
//                         <Text style={styles.totalAmount}>
//                             {allPricesAvailable
//                                 ? formatPrice(totalAmount)
//                                 : "Price unavailable"}
//                         </Text>
//                     </View>

//                     {!allPricesAvailable && (
//                         <Text style={styles.warningText}>
//                             Some product prices could not be loaded. The
//                             backend will calculate the actual order total.
//                         </Text>
//                     )}
//                 </View>

//                 {/* Delivery address */}
//                 <View style={styles.card}>
//                     <Text style={styles.sectionTitle}>
//                         Delivery Information
//                     </Text>

//                     <Detail label="Full Name" value={address.fullName} />
//                     <Detail label="Phone Number" value={address.phone} />
//                     <Detail
//                         label="Delivery Address"
//                         value={address.addressLine}
//                     />
//                     <Detail label="City" value={address.city} />
//                     <Detail label="State" value={address.state} />
//                     <Detail
//                         label="Postal Code"
//                         value={address.postalCode}
//                     />
//                 </View>

//                 {/* Payment information */}
//                 <View style={styles.card}>
//                     <Text style={styles.sectionTitle}>
//                         Payment Information
//                     </Text>

//                     <Detail
//                         label="Payment Method"
//                         value="Cash on Delivery (COD)"
//                     />

//                     <Text style={styles.paymentDescription}>
//                         Pay when your order is delivered.
//                     </Text>

//                     <View style={styles.totalRow}>
//                         <Text style={styles.totalLabel}>
//                             Amount to Pay
//                         </Text>
//                         <Text style={styles.totalAmount}>
//                             {allPricesAvailable
//                                 ? formatPrice(totalAmount)
//                                 : "Calculated by server"}
//                         </Text>
//                     </View>
//                 </View>

//                 <TouchableOpacity
//                     style={styles.secondaryButton}
//                     onPress={() => setShowConfirmation(false)}
//                     activeOpacity={0.8}
//                 >
//                     <Text style={styles.secondaryButtonText}>
//                         Edit Delivery Details
//                     </Text>
//                 </TouchableOpacity>

//                 <TouchableOpacity
//                     style={[
//                         styles.primaryButton,
//                         placingOrder && styles.disabledButton,
//                     ]}
//                     onPress={confirmOrder}
//                     disabled={placingOrder}
//                     activeOpacity={0.8}
//                 >
//                     {placingOrder ? (
//                         <ActivityIndicator color="#FFFFFF" />
//                     ) : (
//                         <Text style={styles.primaryButtonText}>
//                             Confirm Order
//                         </Text>
//                     )}
//                 </TouchableOpacity>
//             </ScrollView>
//         );
//     }

//     // Checkout form
//     return (
//         <ScrollView
//             style={styles.container}
//             contentContainerStyle={styles.content}
//             keyboardShouldPersistTaps="handled"
//         >
//             <TouchableOpacity
//                 onPress={() => router.back()}
//                 style={styles.backButton}
//             >
//                 <Text style={styles.backText}>‹ Back</Text>
//             </TouchableOpacity>

//             <Text style={styles.title}>Delivery Address</Text>

//             <Text style={styles.subtitle}>
//                 Enter where you want your order delivered.
//             </Text>

//             {fields.map((field) => (
//                 <View key={field.key} style={styles.fieldContainer}>
//                     <Text style={styles.label}>{field.label}</Text>

//                     <TextInput
//                         style={styles.input}
//                         value={address[field.key]}
//                         onChangeText={(value) =>
//                             updateAddress(field.key, value)
//                         }
//                         placeholder={field.placeholder}
//                         placeholderTextColor="#94A3B8"
//                         keyboardType={field.keyboardType ?? "default"}
//                         autoCapitalize={
//                             field.key === "phone" ||
//                                 field.key === "postalCode"
//                                 ? "none"
//                                 : "words"
//                         }
//                         maxLength={
//                             field.key === "phone"
//                                 ? 10
//                                 : field.key === "postalCode"
//                                     ? 6
//                                     : undefined
//                         }
//                     />
//                 </View>
//             ))}

//             <View style={styles.paymentCard}>
//                 <Text style={styles.paymentTitle}>Payment Method</Text>

//                 <Text style={styles.paymentOption}>
//                     Cash on Delivery (COD)
//                 </Text>

//                 <Text style={styles.paymentDescription}>
//                     Pay when your order is delivered.
//                 </Text>
//             </View>

//             <TouchableOpacity
//                 style={styles.primaryButton}
//                 onPress={reviewOrder}
//                 activeOpacity={0.8}
//             >
//                 <Text style={styles.primaryButtonText}>
//                     Review Order
//                 </Text>
//             </TouchableOpacity>
//         </ScrollView>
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
//         <View style={styles.detailRow}>
//             <Text style={styles.detailLabel}>{label}</Text>
//             <Text style={styles.detailValue}>{value}</Text>
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: "#F5F7FB",
//     },
//     content: {
//         padding: 20,
//         paddingBottom: 40,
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
//     title: {
//         fontSize: 24,
//         fontWeight: "700",
//         color: "#172554",
//     },
//     subtitle: {
//         fontSize: 14,
//         color: "#64748B",
//         marginTop: 6,
//         marginBottom: 22,
//         lineHeight: 21,
//     },
//     fieldContainer: {
//         marginBottom: 15,
//     },
//     label: {
//         fontSize: 14,
//         fontWeight: "600",
//         color: "#334155",
//         marginBottom: 7,
//     },
//     input: {
//         backgroundColor: "#FFFFFF",
//         borderWidth: 1,
//         borderColor: "#CBD5E1",
//         borderRadius: 9,
//         paddingHorizontal: 13,
//         paddingVertical: 12,
//         fontSize: 15,
//         color: "#0F172A",
//     },
//     paymentCard: {
//         backgroundColor: "#FFFFFF",
//         borderWidth: 1,
//         borderColor: "#CBD5E1",
//         borderRadius: 10,
//         padding: 16,
//         marginTop: 6,
//         marginBottom: 20,
//     },
//     paymentTitle: {
//         fontSize: 16,
//         fontWeight: "700",
//         color: "#172554",
//         marginBottom: 8,
//     },
//     paymentOption: {
//         fontSize: 15,
//         fontWeight: "600",
//         color: "#1E3A8A",
//     },
//     paymentDescription: {
//         fontSize: 13,
//         color: "#64748B",
//         marginTop: 5,
//         lineHeight: 19,
//     },
//     primaryButton: {
//         backgroundColor: "#1E3A8A",
//         paddingVertical: 15,
//         paddingHorizontal: 14,
//         borderRadius: 10,
//         alignItems: "center",
//         justifyContent: "center",
//         marginTop: 5,
//     },
//     primaryButtonText: {
//         fontSize: 15,
//         fontWeight: "700",
//         color: "#FFFFFF",
//         textAlign: "center",
//     },
//     secondaryButton: {
//         backgroundColor: "#FFFFFF",
//         borderWidth: 1,
//         borderColor: "#1E3A8A",
//         paddingVertical: 15,
//         paddingHorizontal: 14,
//         borderRadius: 10,
//         alignItems: "center",
//         justifyContent: "center",
//         marginBottom: 12,
//     },
//     secondaryButtonText: {
//         fontSize: 15,
//         fontWeight: "700",
//         color: "#1E3A8A",
//     },
//     disabledButton: {
//         opacity: 0.65,
//     },
//     noticeCard: {
//         backgroundColor: "#FFFFFF",
//         borderWidth: 1,
//         borderColor: "#CBD5E1",
//         borderRadius: 10,
//         padding: 15,
//         marginBottom: 16,
//     },
//     noticeTitle: {
//         fontSize: 15,
//         fontWeight: "700",
//         color: "#172554",
//         marginBottom: 6,
//     },
//     noticeText: {
//         fontSize: 13,
//         lineHeight: 20,
//         color: "#64748B",
//     },
//     card: {
//         backgroundColor: "#FFFFFF",
//         borderRadius: 10,
//         padding: 16,
//         marginBottom: 16,
//         borderWidth: 1,
//         borderColor: "#E2E8F0",
//     },
//     sectionTitle: {
//         fontSize: 17,
//         fontWeight: "700",
//         color: "#172554",
//         marginBottom: 16,
//     },
//     productRow: {
//         flexDirection: "row",
//         alignItems: "flex-start",
//         marginBottom: 16,
//     },
//     productImage: {
//         width: 90,
//         height: 100,
//         borderRadius: 8,
//         backgroundColor: "#FFFFFF",
//     },
//     imagePlaceholder: {
//         width: 90,
//         height: 100,
//         borderRadius: 8,
//         backgroundColor: "#F1F5F9",
//         alignItems: "center",
//         justifyContent: "center",
//     },
//     placeholderText: {
//         fontSize: 11,
//         color: "#64748B",
//     },
//     productInfo: {
//         flex: 1,
//         marginLeft: 12,
//         paddingTop: 4,
//     },
//     productName: {
//         fontSize: 15,
//         fontWeight: "700",
//         color: "#172554",
//         marginBottom: 8,
//     },
//     detailText: {
//         fontSize: 12,
//         color: "#64748B",
//         marginBottom: 5,
//     },
//     itemSubtotal: {
//         fontSize: 14,
//         fontWeight: "700",
//         color: "#172554",
//         marginTop: 4,
//     },
//     divider: {
//         height: 1,
//         backgroundColor: "#E2E8F0",
//         marginVertical: 14,
//     },
//     totalRow: {
//         flexDirection: "row",
//         alignItems: "center",
//         justifyContent: "space-between",
//         marginTop: 8,
//         gap: 12,
//     },
//     totalLabel: {
//         flex: 1,
//         fontSize: 15,
//         fontWeight: "600",
//         color: "#172554",
//     },
//     totalAmount: {
//         fontSize: 19,
//         fontWeight: "700",
//         color: "#1E3A8A",
//         textAlign: "right",
//     },
//     warningText: {
//         fontSize: 12,
//         lineHeight: 18,
//         color: "#92400E",
//         marginTop: 12,
//     },
//     detailRow: {
//         paddingVertical: 10,
//         borderBottomWidth: 1,
//         borderBottomColor: "#F1F5F9",
//     },
//     detailLabel: {
//         fontSize: 12,
//         color: "#64748B",
//         marginBottom: 5,
//     },
//     detailValue: {
//         fontSize: 15,
//         lineHeight: 21,
//         color: "#172554",
//         fontWeight: "500",
//     },
//     successContainer: {
//         flex: 1,
//         justifyContent: "center",
//         alignItems: "center",
//         padding: 24,
//         backgroundColor: "#F5F7FB",
//     },
//     successIcon: {
//         width: 66,
//         height: 66,
//         borderRadius: 33,
//         backgroundColor: "#DCFCE7",
//         alignItems: "center",
//         justifyContent: "center",
//         marginBottom: 20,
//     },
//     successCheck: {
//         fontSize: 36,
//         fontWeight: "700",
//         color: "#166534",
//     },
//     successTitle: {
//         fontSize: 23,
//         fontWeight: "700",
//         color: "#172554",
//         textAlign: "center",
//     },
//     successMessage: {
//         fontSize: 14,
//         lineHeight: 21,
//         color: "#64748B",
//         textAlign: "center",
//         marginTop: 12,
//     },
//     orderIdLabel: {
//         fontSize: 13,
//         color: "#64748B",
//         marginTop: 24,
//     },
//     orderId: {
//         fontSize: 16,
//         fontWeight: "700",
//         color: "#1E3A8A",
//         marginTop: 6,
//     },
//     paymentText: {
//         fontSize: 14,
//         color: "#334155",
//         marginTop: 12,
//     },
// });
// import { useCallback, useEffect, useMemo, useRef, useState } from "react";
// import {
//     ActivityIndicator,
//     Alert,
//     Image,
//     KeyboardAvoidingView,
//     Platform,
//     ScrollView,
//     StyleSheet,
//     Text,
//     TextInput,
//     TouchableOpacity,
//     View,
// } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { useLocalSearchParams, useRouter } from "expo-router";
// import API_URL from "../constants/api";

// type Address = {
//     fullName: string;
//     phone: string;
//     addressLine: string;
//     city: string;
//     state: string;
//     postalCode: string;
// };

// type CartItem = {
//     productId: string;
//     quantity: number;
//     name?: string;
//     price?: number;
//     image?: string;
// };

// type Product = {
//     _id: string;
//     name: string;
//     price: number;
//     image?: string;
//     description?: string;
// };

// const emptyAddress: Address = {
//     fullName: "",
//     phone: "",
//     addressLine: "",
//     city: "",
//     state: "",
//     postalCode: "",
// };

// const normalizeAddress = (address: Address): Address => ({
//     fullName: address.fullName.trim().replace(/\s+/g, " "),
//     phone: address.phone.trim(),
//     addressLine: address.addressLine.trim().replace(/\s+/g, " "),
//     city: address.city.trim().replace(/\s+/g, " "),
//     state: address.state.trim().replace(/\s+/g, " "),
//     postalCode: address.postalCode.trim(),
// });

// export default function Checkout() {
//     const router = useRouter();

//     const params = useLocalSearchParams<{
//         items?: string;
//     }>();

//     const [address, setAddress] = useState<Address>(emptyAddress);
//     const [products, setProducts] = useState<Product[]>([]);
//     const [productsLoading, setProductsLoading] = useState(true);
//     const [showConfirmation, setShowConfirmation] = useState(false);
//     const [placingOrder, setPlacingOrder] = useState(false);
//     const [orderId, setOrderId] = useState("");

//     // Prevents multiple order requests from rapid taps.
//     const orderRequestLock = useRef(false);

//     const cart = useMemo<CartItem[]>(() => {
//         try {
//             if (!params.items || Array.isArray(params.items)) {
//                 return [];
//             }

//             const parsed: unknown = JSON.parse(params.items);

//             if (!Array.isArray(parsed)) {
//                 return [];
//             }

//             return parsed as CartItem[];
//         } catch {
//             return [];
//         }
//     }, [params.items]);

//     // Load products for display only. The backend must calculate
//     // the final prices and verify product availability.
//     const loadProducts = useCallback(async () => {
//         setProductsLoading(true);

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
//                     data.message || "Unable to load product details."
//                 );
//             }

//             const list: unknown = Array.isArray(data)
//                 ? data
//                 : Array.isArray(data.products)
//                     ? data.products
//                     : Array.isArray(data.data)
//                         ? data.data
//                         : [];

//             const validProducts = (list as any[]).filter(
//                 (product) =>
//                     product &&
//                     typeof product._id === "string" &&
//                     product._id.trim() !== "" &&
//                     typeof product.name === "string" &&
//                     Number.isFinite(Number(product.price)) &&
//                     Number(product.price) >= 0
//             ) as Product[];

//             setProducts(validProducts);
//         } catch (error) {
//             console.warn("Unable to load product details:", error);
//         } finally {
//             setProductsLoading(false);
//         }
//     }, []);

//     useEffect(() => {
//         loadProducts();
//     }, [loadProducts]);

//     const displayItems = useMemo(() => {
//         return cart.map((item) => {
//             const product =
//                 products.find(
//                     (entry) => entry._id === item?.productId
//                 );

//             const itemPrice = Number(item?.price);

//             return {
//                 ...item,
//                 name:
//                     product?.name ||
//                     (typeof item?.name === "string" &&
//                         item.name.trim()
//                         ? item.name.trim()
//                         : "Product"),
//                 price:
//                     Number.isFinite(itemPrice) && itemPrice >= 0
//                         ? itemPrice
//                         : product?.price,
//                 image:
//                     product?.image ||
//                     item?.image,
//             };
//         });
//     }, [cart, products]);

//     const totalAmount = displayItems.reduce(
//         (total, item) =>
//             total +
//             (typeof item.price === "number" &&
//                 Number.isFinite(item.price) &&
//                 Number.isSafeInteger(item.quantity)
//                 ? item.price * item.quantity
//                 : 0),
//         0
//     );

//     const allPricesAvailable = displayItems.every(
//         (item) =>
//             typeof item.price === "number" &&
//             Number.isFinite(item.price) &&
//             item.price >= 0
//     );

//     const formatPrice = (price: number) =>
//         `₹${price.toLocaleString("en-IN", {
//             maximumFractionDigits: 2,
//         })}`;

//     const updateAddress = (
//         field: keyof Address,
//         value: string
//     ) => {
//         setAddress((previous) => ({
//             ...previous,
//             [field]:
//                 field === "phone" || field === "postalCode"
//                     ? value.replace(/\D/g, "")
//                     : value,
//         }));
//     };

//     const validateCheckout = (): boolean => {
//         const cleanAddress = normalizeAddress(address);

//         if (cleanAddress.fullName.length < 2) {
//             Alert.alert(
//                 "Invalid name",
//                 "Enter the recipient's full name."
//             );
//             return false;
//         }

//         if (cleanAddress.fullName.length > 100) {
//             Alert.alert(
//                 "Invalid name",
//                 "The recipient's name must be 100 characters or fewer."
//             );
//             return false;
//         }

//         // Indian mobile number: 10 digits, beginning with 6–9.
//         if (!/^[6-9]\d{9}$/.test(cleanAddress.phone)) {
//             Alert.alert(
//                 "Invalid phone number",
//                 "Enter a valid 10-digit Indian mobile number."
//             );
//             return false;
//         }

//         if (
//             cleanAddress.addressLine.length < 5 ||
//             cleanAddress.addressLine.length > 200
//         ) {
//             Alert.alert(
//                 "Invalid address",
//                 "Enter a delivery address between 5 and 200 characters."
//             );
//             return false;
//         }

//         if (
//             cleanAddress.city.length < 2 ||
//             cleanAddress.city.length > 80
//         ) {
//             Alert.alert(
//                 "Invalid city",
//                 "Enter a valid city name."
//             );
//             return false;
//         }

//         if (
//             cleanAddress.state.length < 2 ||
//             cleanAddress.state.length > 80
//         ) {
//             Alert.alert(
//                 "Invalid state",
//                 "Enter a valid state name."
//             );
//             return false;
//         }

//         // Indian PIN code: six digits, first digit 1–9.
//         if (!/^[1-9]\d{5}$/.test(cleanAddress.postalCode)) {
//             Alert.alert(
//                 "Invalid postal code",
//                 "Enter a valid 6-digit Indian PIN code."
//             );
//             return false;
//         }

//         if (cart.length === 0) {
//             Alert.alert(
//                 "Empty cart",
//                 "Return to your products and select a product before checkout."
//             );
//             return false;
//         }

//         const seenProductIds = new Set<string>();

//         for (const item of cart) {
//             if (
//                 !item ||
//                 typeof item.productId !== "string" ||
//                 item.productId.trim() === ""
//             ) {
//                 Alert.alert(
//                     "Invalid product",
//                     "A product in your cart is invalid. Return to the home page and try again."
//                 );
//                 return false;
//             }

//             if (
//                 !Number.isSafeInteger(item.quantity) ||
//                 item.quantity < 1 ||
//                 item.quantity > 99
//             ) {
//                 Alert.alert(
//                     "Invalid quantity",
//                     "Each product quantity must be between 1 and 99."
//                 );
//                 return false;
//             }

//             if (seenProductIds.has(item.productId)) {
//                 Alert.alert(
//                     "Duplicate product",
//                     "Your cart contains a duplicate product. Return to your cart and try again."
//                 );
//                 return false;
//             }

//             seenProductIds.add(item.productId);
//         }

//         return true;
//     };

//     // First step: validate details and show the order review.
//     const reviewOrder = () => {
//         if (placingOrder) {
//             return;
//         }

//         if (!validateCheckout()) {
//             return;
//         }

//         setAddress((previous) => normalizeAddress(previous));
//         setShowConfirmation(true);
//     };

//     // Second step: create the order only after confirmation.
//     const confirmOrder = async () => {
//         if (orderRequestLock.current || placingOrder) {
//             return;
//         }

//         if (!validateCheckout()) {
//             setShowConfirmation(false);
//             return;
//         }

//         orderRequestLock.current = true;
//         setPlacingOrder(true);

//         try {
//             const token = await AsyncStorage.getItem("token");

//             if (!token?.trim()) {
//                 Alert.alert(
//                     "Login required",
//                     "Please log in again to place your order.",
//                     [
//                         {
//                             text: "Log in",
//                             onPress: () => router.replace("/auth/login"),
//                         },
//                     ]
//                 );
//                 return;
//             }

//             const cleanAddress = normalizeAddress(address);

//             const response = await fetch(
//                 `${API_URL.trim()}/api/orders`,
//                 {
//                     method: "POST",
//                     headers: {
//                         "Content-Type": "application/json",
//                         Authorization: `Bearer ${token.trim()}`,
//                     },
//                     body: JSON.stringify({
//                         items: cart.map((item) => ({
//                             productId: item.productId.trim(),
//                             quantity: item.quantity,
//                         })),
//                         deliveryAddress: cleanAddress,
//                     }),
//                 }
//             );

//             const responseText = await response.text();

//             let data: any;

//             try {
//                 data = JSON.parse(responseText);
//             } catch {
//                 throw new Error(
//                     response.ok
//                         ? "The server returned an invalid response. Check your orders before trying again."
//                         : "Unable to process your order. Please try again."
//                 );
//             }

//             if (!response.ok) {
//                 if (response.status === 401 || response.status === 403) {
//                     Alert.alert(
//                         "Session expired",
//                         "Please log in again to place your order.",
//                         [
//                             {
//                                 text: "Log in",
//                                 onPress: async () => {
//                                     await AsyncStorage.multiRemove([
//                                         "token",
//                                         "role",
//                                     ]);
//                                     router.replace("/auth/login");
//                                 },
//                             },
//                             {
//                                 text: "Cancel",
//                                 style: "cancel",
//                             },
//                         ]
//                     );
//                     return;
//                 }

//                 throw new Error(
//                     data.message || "Unable to place your order."
//                 );
//             }

//             const newOrderId =
//                 data?.order?.orderId ??
//                 data?.order?.orderNumber ??
//                 data?.order?._id ??
//                 data?.orderId;

//             if (
//                 typeof newOrderId !== "string" &&
//                 typeof newOrderId !== "number"
//             ) {
//                 throw new Error(
//                     "The server did not return an order ID. Check your orders before trying again to avoid creating a duplicate."
//                 );
//             }

//             setOrderId(String(newOrderId));
//         } catch (error) {
//             Alert.alert(
//                 "Order failed",
//                 error instanceof Error
//                     ? error.message
//                     : "Unable to place your order. Check your connection and try again."
//             );
//         } finally {
//             orderRequestLock.current = false;
//             setPlacingOrder(false);
//         }
//     };

//     const fields: {
//         key: keyof Address;
//         label: string;
//         placeholder: string;
//         keyboardType?: "default" | "phone-pad" | "number-pad";
//         maxLength?: number;
//     }[] = [
//             {
//                 key: "fullName",
//                 label: "Full Name",
//                 placeholder: "Enter recipient's full name",
//                 maxLength: 100,
//             },
//             {
//                 key: "phone",
//                 label: "Phone Number",
//                 placeholder: "10-digit phone number",
//                 keyboardType: "phone-pad",
//                 maxLength: 10,
//             },
//             {
//                 key: "addressLine",
//                 label: "Delivery Address",
//                 placeholder: "House number, street, area",
//                 maxLength: 200,
//             },
//             {
//                 key: "city",
//                 label: "City",
//                 placeholder: "Enter city",
//                 maxLength: 80,
//             },
//             {
//                 key: "state",
//                 label: "State",
//                 placeholder: "Enter state",
//                 maxLength: 80,
//             },
//             {
//                 key: "postalCode",
//                 label: "Postal Code",
//                 placeholder: "6-digit postal code",
//                 keyboardType: "number-pad",
//                 maxLength: 6,
//             },
//         ];

//     // Order success screen.
//     if (orderId) {
//         return (
//             <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
//                 <View style={styles.successContainer}>
//                     <View style={styles.successIcon}>
//                         <Text style={styles.successCheck}>✓</Text>
//                     </View>

//                     <Text style={styles.successTitle}>
//                         Order Placed Successfully!
//                     </Text>

//                     <Text style={styles.successMessage}>
//                         Your Cash on Delivery order has been saved.
//                     </Text>

//                     <Text style={styles.orderIdLabel}>Order ID</Text>
//                     <Text style={styles.orderId}>{orderId}</Text>

//                     <Text style={styles.paymentText}>
//                         Payment method: Cash on Delivery
//                     </Text>

//                     <TouchableOpacity
//                         style={styles.primaryButton}
//                         onPress={() =>
//                             router.replace({
//                                 pathname: "/home",
//                                 params: { orderPlaced: orderId },
//                             })
//                         }
//                         activeOpacity={0.8}
//                     >
//                         <Text style={styles.primaryButtonText}>
//                             Continue Shopping
//                         </Text>
//                     </TouchableOpacity>
//                 </View>
//             </SafeAreaView>
//         );
//     }

//     // Order review and confirmation screen.
//     if (showConfirmation) {
//         return (
//             <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
//                 <KeyboardAvoidingView
//                     style={styles.flex}
//                     behavior={Platform.OS === "ios" ? "padding" : undefined}
//                 >
//                     <ScrollView
//                         style={styles.container}
//                         contentContainerStyle={styles.content}
//                         keyboardShouldPersistTaps="handled"
//                     >
//                         <TouchableOpacity
//                             onPress={() => setShowConfirmation(false)}
//                             style={styles.backButton}
//                             activeOpacity={0.8}
//                             disabled={placingOrder}
//                         >
//                             <Text style={styles.backText}>
//                                 ‹ Edit Delivery Details
//                             </Text>
//                         </TouchableOpacity>

//                         <Text style={styles.title}>Confirm Your Order</Text>

//                         <Text style={styles.subtitle}>
//                             Check all your details before placing the order.
//                         </Text>

//                         <View style={styles.noticeCard}>
//                             <Text style={styles.noticeTitle}>
//                                 Review your order
//                             </Text>
//                             <Text style={styles.noticeText}>
//                                 Your order will be placed only after you tap
//                                 Confirm Order.
//                             </Text>
//                         </View>

//                         <View style={styles.card}>
//                             <Text style={styles.sectionTitle}>
//                                 Order Items ({displayItems.length})
//                             </Text>

//                             {displayItems.map((item, index) => (
//                                 <View
//                                     key={`${item.productId}-${index}`}
//                                     style={styles.productRow}
//                                 >
//                                     {item.image ? (
//                                         <Image
//                                             source={{ uri: item.image }}
//                                             style={styles.productImage}
//                                             resizeMode="contain"
//                                         />
//                                     ) : (
//                                         <View style={styles.imagePlaceholder}>
//                                             <Text style={styles.placeholderText}>
//                                                 No image
//                                             </Text>
//                                         </View>
//                                     )}

//                                     <View style={styles.productInfo}>
//                                         <Text style={styles.productName}>
//                                             {item.name}
//                                         </Text>

//                                         <Text style={styles.detailText}>
//                                             Quantity: {item.quantity}
//                                         </Text>

//                                         <Text style={styles.detailText}>
//                                             Unit price:{" "}
//                                             {typeof item.price === "number"
//                                                 ? formatPrice(item.price)
//                                                 : productsLoading
//                                                     ? "Loading price..."
//                                                     : "Unavailable"}
//                                         </Text>

//                                         <Text style={styles.itemSubtotal}>
//                                             Subtotal:{" "}
//                                             {typeof item.price === "number"
//                                                 ? formatPrice(
//                                                     item.price * item.quantity
//                                                 )
//                                                 : "Unavailable"}
//                                         </Text>
//                                     </View>
//                                 </View>
//                             ))}

//                             <View style={styles.divider} />

//                             <View style={styles.totalRow}>
//                                 <Text style={styles.totalLabel}>
//                                     Order Total
//                                 </Text>
//                                 <Text style={styles.totalAmount}>
//                                     {allPricesAvailable
//                                         ? formatPrice(totalAmount)
//                                         : "Price unavailable"}
//                                 </Text>
//                             </View>

//                             {!allPricesAvailable && (
//                                 <Text style={styles.warningText}>
//                                     Some product prices could not be loaded.
//                                     The server must verify product availability
//                                     and calculate the final total.
//                                 </Text>
//                             )}
//                         </View>

//                         <View style={styles.card}>
//                             <Text style={styles.sectionTitle}>
//                                 Delivery Information
//                             </Text>

//                             <Detail
//                                 label="Full Name"
//                                 value={address.fullName}
//                             />
//                             <Detail
//                                 label="Phone Number"
//                                 value={address.phone}
//                             />
//                             <Detail
//                                 label="Delivery Address"
//                                 value={address.addressLine}
//                             />
//                             <Detail label="City" value={address.city} />
//                             <Detail label="State" value={address.state} />
//                             <Detail
//                                 label="Postal Code"
//                                 value={address.postalCode}
//                             />
//                         </View>

//                         <View style={styles.card}>
//                             <Text style={styles.sectionTitle}>
//                                 Payment Information
//                             </Text>

//                             <Detail
//                                 label="Payment Method"
//                                 value="Cash on Delivery (COD)"
//                             />

//                             <Text style={styles.paymentDescription}>
//                                 Pay when your order is delivered.
//                             </Text>

//                             <View style={styles.totalRow}>
//                                 <Text style={styles.totalLabel}>
//                                     Amount to Pay
//                                 </Text>
//                                 <Text style={styles.totalAmount}>
//                                     {allPricesAvailable
//                                         ? formatPrice(totalAmount)
//                                         : "Calculated by server"}
//                                 </Text>
//                             </View>
//                         </View>

//                         <TouchableOpacity
//                             style={styles.secondaryButton}
//                             onPress={() => setShowConfirmation(false)}
//                             activeOpacity={0.8}
//                             disabled={placingOrder}
//                         >
//                             <Text style={styles.secondaryButtonText}>
//                                 Edit Delivery Details
//                             </Text>
//                         </TouchableOpacity>

//                         <TouchableOpacity
//                             style={[
//                                 styles.primaryButton,
//                                 placingOrder && styles.disabledButton,
//                             ]}
//                             onPress={confirmOrder}
//                             disabled={placingOrder}
//                             activeOpacity={0.8}
//                         >
//                             {placingOrder ? (
//                                 <ActivityIndicator color="#FFFFFF" />
//                             ) : (
//                                 <Text style={styles.primaryButtonText}>
//                                     Confirm Order
//                                 </Text>
//                             )}
//                         </TouchableOpacity>
//                     </ScrollView>
//                 </KeyboardAvoidingView>
//             </SafeAreaView>
//         );
//     }

//     // Delivery address form.
//     return (
//         <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
//             <KeyboardAvoidingView
//                 style={styles.flex}
//                 behavior={Platform.OS === "ios" ? "padding" : undefined}
//             >
//                 <ScrollView
//                     style={styles.container}
//                     contentContainerStyle={styles.content}
//                     keyboardShouldPersistTaps="handled"
//                 >
//                     <TouchableOpacity
//                         onPress={() => router.back()}
//                         style={styles.backButton}
//                         activeOpacity={0.8}
//                     >
//                         <Text style={styles.backText}>‹ Back</Text>
//                     </TouchableOpacity>

//                     <Text style={styles.title}>Delivery Address</Text>

//                     <Text style={styles.subtitle}>
//                         Enter where you want your order delivered.
//                     </Text>

//                     {fields.map((field) => (
//                         <View key={field.key} style={styles.fieldContainer}>
//                             <Text style={styles.label}>{field.label}</Text>

//                             <TextInput
//                                 style={styles.input}
//                                 value={address[field.key]}
//                                 onChangeText={(value) =>
//                                     updateAddress(field.key, value)
//                                 }
//                                 placeholder={field.placeholder}
//                                 placeholderTextColor="#94A3B8"
//                                 keyboardType={field.keyboardType ?? "default"}
//                                 autoCapitalize={
//                                     field.key === "phone" ||
//                                         field.key === "postalCode"
//                                         ? "none"
//                                         : "words"
//                                 }
//                                 autoCorrect={
//                                     field.key !== "phone" &&
//                                     field.key !== "postalCode"
//                                 }
//                                 maxLength={field.maxLength}
//                                 editable={!placingOrder}
//                                 accessibilityLabel={field.label}
//                             />
//                         </View>
//                     ))}

//                     <View style={styles.paymentCard}>
//                         <Text style={styles.paymentTitle}>
//                             Payment Method
//                         </Text>

//                         <Text style={styles.paymentOption}>
//                             Cash on Delivery (COD)
//                         </Text>

//                         <Text style={styles.paymentDescription}>
//                             Pay when your order is delivered.
//                         </Text>
//                     </View>

//                     <TouchableOpacity
//                         style={styles.primaryButton}
//                         onPress={reviewOrder}
//                         activeOpacity={0.8}
//                     >
//                         <Text style={styles.primaryButtonText}>
//                             Review Order
//                         </Text>
//                     </TouchableOpacity>
//                 </ScrollView>
//             </KeyboardAvoidingView>
//         </SafeAreaView>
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
//         <View style={styles.detailRow}>
//             <Text style={styles.detailLabel}>{label}</Text>
//             <Text style={styles.detailValue}>{value}</Text>
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     safeArea: {
//         flex: 1,
//         backgroundColor: "#F5F7FB",
//     },
//     flex: {
//         flex: 1,
//     },
//     container: {
//         flex: 1,
//         backgroundColor: "#F5F7FB",
//     },
//     content: {
//         padding: 20,
//         paddingBottom: 40,
//         flexGrow: 1,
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
//     title: {
//         fontSize: 24,
//         fontWeight: "700",
//         color: "#172554",
//     },
//     subtitle: {
//         fontSize: 14,
//         color: "#64748B",
//         marginTop: 6,
//         marginBottom: 22,
//         lineHeight: 21,
//     },
//     fieldContainer: {
//         marginBottom: 15,
//     },
//     label: {
//         fontSize: 14,
//         fontWeight: "600",
//         color: "#334155",
//         marginBottom: 7,
//     },
//     input: {
//         backgroundColor: "#FFFFFF",
//         borderWidth: 1,
//         borderColor: "#CBD5E1",
//         borderRadius: 9,
//         paddingHorizontal: 13,
//         paddingVertical: 12,
//         fontSize: 15,
//         color: "#0F172A",
//     },
//     paymentCard: {
//         backgroundColor: "#FFFFFF",
//         borderWidth: 1,
//         borderColor: "#CBD5E1",
//         borderRadius: 10,
//         padding: 16,
//         marginTop: 6,
//         marginBottom: 20,
//     },
//     paymentTitle: {
//         fontSize: 16,
//         fontWeight: "700",
//         color: "#172554",
//         marginBottom: 8,
//     },
//     paymentOption: {
//         fontSize: 15,
//         fontWeight: "600",
//         color: "#1E3A8A",
//     },
//     paymentDescription: {
//         fontSize: 13,
//         color: "#64748B",
//         marginTop: 5,
//         lineHeight: 19,
//     },
//     primaryButton: {
//         backgroundColor: "#1E3A8A",
//         paddingVertical: 15,
//         paddingHorizontal: 14,
//         borderRadius: 10,
//         alignItems: "center",
//         justifyContent: "center",
//         marginTop: 5,
//         minHeight: 50,
//     },
//     primaryButtonText: {
//         fontSize: 15,
//         fontWeight: "700",
//         color: "#FFFFFF",
//         textAlign: "center",
//     },
//     secondaryButton: {
//         backgroundColor: "#FFFFFF",
//         borderWidth: 1,
//         borderColor: "#1E3A8A",
//         paddingVertical: 15,
//         paddingHorizontal: 14,
//         borderRadius: 10,
//         alignItems: "center",
//         justifyContent: "center",
//         marginBottom: 12,
//     },
//     secondaryButtonText: {
//         fontSize: 15,
//         fontWeight: "700",
//         color: "#1E3A8A",
//     },
//     disabledButton: {
//         opacity: 0.65,
//     },
//     noticeCard: {
//         backgroundColor: "#FFFFFF",
//         borderWidth: 1,
//         borderColor: "#CBD5E1",
//         borderRadius: 10,
//         padding: 15,
//         marginBottom: 16,
//     },
//     noticeTitle: {
//         fontSize: 15,
//         fontWeight: "700",
//         color: "#172554",
//         marginBottom: 6,
//     },
//     noticeText: {
//         fontSize: 13,
//         lineHeight: 20,
//         color: "#64748B",
//     },
//     card: {
//         backgroundColor: "#FFFFFF",
//         borderRadius: 10,
//         padding: 16,
//         marginBottom: 16,
//         borderWidth: 1,
//         borderColor: "#E2E8F0",
//     },
//     sectionTitle: {
//         fontSize: 17,
//         fontWeight: "700",
//         color: "#172554",
//         marginBottom: 16,
//     },
//     productRow: {
//         flexDirection: "row",
//         alignItems: "flex-start",
//         marginBottom: 16,
//     },
//     productImage: {
//         width: 90,
//         height: 100,
//         borderRadius: 8,
//         backgroundColor: "#FFFFFF",
//     },
//     imagePlaceholder: {
//         width: 90,
//         height: 100,
//         borderRadius: 8,
//         backgroundColor: "#F1F5F9",
//         alignItems: "center",
//         justifyContent: "center",
//     },
//     placeholderText: {
//         fontSize: 11,
//         color: "#64748B",
//     },
//     productInfo: {
//         flex: 1,
//         marginLeft: 12,
//         paddingTop: 4,
//     },
//     productName: {
//         fontSize: 15,
//         fontWeight: "700",
//         color: "#172554",
//         marginBottom: 8,
//     },
//     detailText: {
//         fontSize: 12,
//         color: "#64748B",
//         marginBottom: 5,
//     },
//     itemSubtotal: {
//         fontSize: 14,
//         fontWeight: "700",
//         color: "#172554",
//         marginTop: 4,
//     },
//     divider: {
//         height: 1,
//         backgroundColor: "#E2E8F0",
//         marginVertical: 14,
//     },
//     totalRow: {
//         flexDirection: "row",
//         alignItems: "center",
//         justifyContent: "space-between",
//         marginTop: 8,
//         gap: 12,
//     },
//     totalLabel: {
//         flex: 1,
//         fontSize: 15,
//         fontWeight: "600",
//         color: "#172554",
//     },
//     totalAmount: {
//         fontSize: 19,
//         fontWeight: "700",
//         color: "#1E3A8A",
//         textAlign: "right",
//     },
//     warningText: {
//         fontSize: 12,
//         lineHeight: 18,
//         color: "#92400E",
//         marginTop: 12,
//     },
//     detailRow: {
//         paddingVertical: 10,
//         borderBottomWidth: 1,
//         borderBottomColor: "#F1F5F9",
//     },
//     detailLabel: {
//         fontSize: 12,
//         color: "#64748B",
//         marginBottom: 5,
//     },
//     detailValue: {
//         fontSize: 15,
//         lineHeight: 21,
//         color: "#172554",
//         fontWeight: "500",
//     },
//     successContainer: {
//         flex: 1,
//         justifyContent: "center",
//         alignItems: "center",
//         padding: 24,
//         backgroundColor: "#F5F7FB",
//     },
//     successIcon: {
//         width: 66,
//         height: 66,
//         borderRadius: 33,
//         backgroundColor: "#DCFCE7",
//         alignItems: "center",
//         justifyContent: "center",
//         marginBottom: 20,
//     },
//     successCheck: {
//         fontSize: 36,
//         fontWeight: "700",
//         color: "#166534",
//     },
//     successTitle: {
//         fontSize: 23,
//         fontWeight: "700",
//         color: "#172554",
//         textAlign: "center",
//     },
//     successMessage: {
//         fontSize: 14,
//         lineHeight: 21,
//         color: "#64748B",
//         textAlign: "center",
//         marginTop: 12,
//     },
//     orderIdLabel: {
//         fontSize: 13,
//         color: "#64748B",
//         marginTop: 24,
//     },
//     orderId: {
//         fontSize: 16,
//         fontWeight: "700",
//         color: "#1E3A8A",
//         marginTop: 6,
//     },
//     paymentText: {
//         fontSize: 14,
//         color: "#334155",
//         marginTop: 12,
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
    Image,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams, useRouter } from "expo-router";
import API_URL from "../constants/api";

type Address = {
    fullName: string;
    phone: string;
    addressLine: string;
    city: string;
    state: string;
    postalCode: string;
};

type CartItem = {
    productId: string;
    quantity: number;
    name?: string;
    price?: number;
    image?: string;
};

type Product = {
    _id: string;
    name: string;
    price: number;
    image?: string;
    description?: string;
};

type ApiResponse = {
    message?: string;
    products?: unknown;
    data?: unknown;
    order?: {
        orderId?: string | number;
        orderNumber?: string | number;
        _id?: string;
    };
    orderId?: string | number;
};

const API_BASE_URL = API_URL.trim().replace(/\/+$/, "");

const emptyAddress: Address = {
    fullName: "",
    phone: "",
    addressLine: "",
    city: "",
    state: "",
    postalCode: "",
};

const normalizeAddress = (address: Address): Address => ({
    fullName: address.fullName.trim().replace(/\s+/g, " "),
    phone: address.phone.trim(),
    addressLine: address.addressLine.trim().replace(/\s+/g, " "),
    city: address.city.trim().replace(/\s+/g, " "),
    state: address.state.trim().replace(/\s+/g, " "),
    postalCode: address.postalCode.trim(),
});

async function readResponse(response: Response): Promise<ApiResponse | unknown> {
    const text = await response.text();

    if (!text.trim()) {
        return {};
    }

    try {
        return JSON.parse(text) as unknown;
    } catch {
        throw new Error(
            response.ok
                ? "The server returned an invalid response."
                : "Unable to process your request. Please try again."
        );
    }
}

function getMessage(data: unknown, fallback: string): string {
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

function getProductList(data: unknown): unknown[] {
    if (Array.isArray(data)) {
        return data;
    }

    if (!data || typeof data !== "object") {
        return [];
    }

    const response = data as ApiResponse;

    if (Array.isArray(response.products)) {
        return response.products;
    }

    if (Array.isArray(response.data)) {
        return response.data;
    }

    if (
        response.data &&
        typeof response.data === "object" &&
        "products" in response.data &&
        Array.isArray(response.data.products)
    ) {
        return response.data.products;
    }

    return [];
}

export default function Checkout() {
    const router = useRouter();

    const params = useLocalSearchParams<{
        items?: string | string[];
    }>();

    const [address, setAddress] = useState<Address>(emptyAddress);
    const [products, setProducts] = useState<Product[]>([]);
    const [productsLoading, setProductsLoading] = useState(true);
    const [productsError, setProductsError] = useState("");
    const [showConfirmation, setShowConfirmation] = useState(false);
    const [placingOrder, setPlacingOrder] = useState(false);
    const [orderId, setOrderId] = useState("");

    // Stops multiple simultaneous order submissions.
    const orderRequestLock = useRef(false);

    const cart = useMemo<CartItem[]>(() => {
        try {
            if (!params.items || Array.isArray(params.items)) {
                return [];
            }

            const parsed: unknown = JSON.parse(params.items);

            if (!Array.isArray(parsed)) {
                return [];
            }

            return parsed as CartItem[];
        } catch {
            return [];
        }
    }, [params.items]);

    const loadProducts = useCallback(async () => {
        setProductsLoading(true);
        setProductsError("");

        try {
            const response = await fetch(
                `${API_BASE_URL}/api/products`
            );

            const data = await readResponse(response);

            if (!response.ok) {
                throw new Error(
                    getMessage(data, "Unable to load product details.")
                );
            }

            const list = getProductList(data);

            const validProducts = list.filter((item): item is Product => {
                if (!item || typeof item !== "object") {
                    return false;
                }

                const product = item as Partial<Product>;

                return (
                    typeof product._id === "string" &&
                    product._id.trim() !== "" &&
                    typeof product.name === "string" &&
                    Number.isFinite(Number(product.price)) &&
                    Number(product.price) >= 0
                );
            }).map((product) => ({
                ...product,
                price: Number(product.price),
            }));

            setProducts(validProducts);

            if (cart.length > 0 && validProducts.length === 0) {
                setProductsError(
                    "Product details could not be loaded. Please retry before placing your order."
                );
            }
        } catch (error) {
            const message =
                error instanceof Error
                    ? error.message
                    : "Unable to load product details.";

            setProductsError(message);
            console.warn("Unable to load product details:", error);
        } finally {
            setProductsLoading(false);
        }
    }, [cart.length]);

    useEffect(() => {
        loadProducts();
    }, [loadProducts]);

    const displayItems = useMemo(() => {
        return cart.map((item) => {
            const product = products.find(
                (entry) => entry._id === item?.productId
            );

            return {
                ...item,
                name: product?.name || item?.name || "Product",
                price: product?.price,
                image: product?.image || item?.image,
                productFound: Boolean(product),
            };
        });
    }, [cart, products]);

    const allPricesAvailable =
        displayItems.length > 0 &&
        displayItems.every(
            (item) =>
                typeof item.price === "number" &&
                Number.isFinite(item.price) &&
                item.price >= 0
        );

    const totalAmount = displayItems.reduce((total, item) => {
        if (
            typeof item.price !== "number" ||
            !Number.isFinite(item.price) ||
            !Number.isSafeInteger(item.quantity)
        ) {
            return total;
        }

        return total + item.price * item.quantity;
    }, 0);

    const formatPrice = (price: number) =>
        `₹${price.toLocaleString("en-IN", {
            maximumFractionDigits: 2,
        })}`;

    const updateAddress = (field: keyof Address, value: string) => {
        setAddress((previous) => ({
            ...previous,
            [field]:
                field === "phone" || field === "postalCode"
                    ? value.replace(/\D/g, "")
                    : value,
        }));
    };

    const validateCheckout = (): boolean => {
        const cleanAddress = normalizeAddress(address);

        if (cleanAddress.fullName.length < 2) {
            Alert.alert("Invalid name", "Enter the recipient's full name.");
            return false;
        }

        if (cleanAddress.fullName.length > 100) {
            Alert.alert(
                "Invalid name",
                "The recipient's name must be 100 characters or fewer."
            );
            return false;
        }

        if (!/^[6-9]\d{9}$/.test(cleanAddress.phone)) {
            Alert.alert(
                "Invalid phone number",
                "Enter a valid 10-digit Indian mobile number."
            );
            return false;
        }

        if (
            cleanAddress.addressLine.length < 5 ||
            cleanAddress.addressLine.length > 200
        ) {
            Alert.alert(
                "Invalid address",
                "Enter a delivery address between 5 and 200 characters."
            );
            return false;
        }

        if (
            cleanAddress.city.length < 2 ||
            cleanAddress.city.length > 80
        ) {
            Alert.alert("Invalid city", "Enter a valid city name.");
            return false;
        }

        if (
            cleanAddress.state.length < 2 ||
            cleanAddress.state.length > 80
        ) {
            Alert.alert("Invalid state", "Enter a valid state name.");
            return false;
        }

        if (!/^[1-9]\d{5}$/.test(cleanAddress.postalCode)) {
            Alert.alert(
                "Invalid postal code",
                "Enter a valid 6-digit Indian PIN code."
            );
            return false;
        }

        if (cart.length === 0) {
            Alert.alert(
                "Empty cart",
                "Return to your products and select a product before checkout."
            );
            return false;
        }

        const seenProductIds = new Set<string>();

        for (const item of cart) {
            if (
                !item ||
                typeof item.productId !== "string" ||
                item.productId.trim() === ""
            ) {
                Alert.alert(
                    "Invalid product",
                    "A product in your cart is invalid. Return to your cart and try again."
                );
                return false;
            }

            if (
                !Number.isSafeInteger(item.quantity) ||
                item.quantity < 1 ||
                item.quantity > 99
            ) {
                Alert.alert(
                    "Invalid quantity",
                    "Each product quantity must be between 1 and 99."
                );
                return false;
            }

            if (seenProductIds.has(item.productId.trim())) {
                Alert.alert(
                    "Duplicate product",
                    "Your cart contains a duplicate product. Return to your cart and try again."
                );
                return false;
            }

            seenProductIds.add(item.productId.trim());
        }

        if (productsLoading) {
            Alert.alert(
                "Please wait",
                "Product details are still loading."
            );
            return false;
        }

        if (productsError) {
            Alert.alert(
                "Product details unavailable",
                "Retry loading products before placing your order."
            );
            return false;
        }

        const missingProduct = cart.some(
            (item) =>
                !products.some(
                    (product) => product._id === item.productId.trim()
                )
        );

        if (missingProduct) {
            Alert.alert(
                "Product unavailable",
                "One or more products are no longer available. Return to your cart and update it."
            );
            return false;
        }

        return true;
    };

    const reviewOrder = () => {
        if (placingOrder || !validateCheckout()) {
            return;
        }

        setAddress((previous) => normalizeAddress(previous));
        setShowConfirmation(true);
    };

    const confirmOrder = async () => {
        if (orderRequestLock.current || placingOrder) {
            return;
        }

        if (!validateCheckout()) {
            setShowConfirmation(false);
            return;
        }

        orderRequestLock.current = true;
        setPlacingOrder(true);

        try {
            const token = await AsyncStorage.getItem("token");

            if (!token?.trim()) {
                Alert.alert(
                    "Login required",
                    "Please log in again to place your order.",
                    [
                        {
                            text: "Log in",
                            onPress: () => router.replace("/auth/login"),
                        },
                    ]
                );
                return;
            }

            const cleanAddress = normalizeAddress(address);

            const response = await fetch(
                `${API_BASE_URL}/api/orders`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token.trim()}`,
                    },
                    body: JSON.stringify({
                        items: cart.map((item) => ({
                            productId: item.productId.trim(),
                            quantity: item.quantity,
                        })),
                        deliveryAddress: cleanAddress,
                        paymentMethod: "COD",
                    }),
                }
            );

            const data = await readResponse(response);

            if (!response.ok) {
                if (response.status === 401 || response.status === 403) {
                    Alert.alert(
                        "Session expired",
                        "Please log in again to place your order.",
                        [
                            {
                                text: "Log in",
                                onPress: async () => {
                                    await AsyncStorage.multiRemove([
                                        "token",
                                        "role",
                                    ]);
                                    router.replace("/auth/login");
                                },
                            },
                            {
                                text: "Cancel",
                                style: "cancel",
                            },
                        ]
                    );
                    return;
                }

                throw new Error(
                    getMessage(data, "Unable to place your order.")
                );
            }

            const responseData =
                data && typeof data === "object"
                    ? (data as ApiResponse)
                    : {};

            const newOrderId =
                responseData.order?.orderId ??
                responseData.order?.orderNumber ??
                responseData.order?._id ??
                responseData.orderId;

            if (
                (typeof newOrderId !== "string" &&
                    typeof newOrderId !== "number") ||
                String(newOrderId).trim() === ""
            ) {
                throw new Error(
                    "The server did not return an order ID. Check My Orders before attempting another order."
                );
            }

            setShowConfirmation(false);
            setOrderId(String(newOrderId));
        } catch (error) {
            Alert.alert(
                "Order failed",
                error instanceof Error
                    ? error.message
                    : "Unable to place your order. Check your connection and your order history before retrying."
            );
        } finally {
            orderRequestLock.current = false;
            setPlacingOrder(false);
        }
    };

    const fields: {
        key: keyof Address;
        label: string;
        placeholder: string;
        keyboardType?: "default" | "phone-pad" | "number-pad";
        maxLength: number;
    }[] = [
            {
                key: "fullName",
                label: "Full Name",
                placeholder: "Enter recipient's full name",
                maxLength: 100,
            },
            {
                key: "phone",
                label: "Phone Number",
                placeholder: "10-digit phone number",
                keyboardType: "phone-pad",
                maxLength: 10,
            },
            {
                key: "addressLine",
                label: "Delivery Address",
                placeholder: "House number, street, area",
                maxLength: 200,
            },
            {
                key: "city",
                label: "City",
                placeholder: "Enter city",
                maxLength: 80,
            },
            {
                key: "state",
                label: "State",
                placeholder: "Enter state",
                maxLength: 80,
            },
            {
                key: "postalCode",
                label: "Postal Code",
                placeholder: "6-digit postal code",
                keyboardType: "number-pad",
                maxLength: 6,
            },
        ];

    if (orderId) {
        return (
            <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
                <View style={styles.successContainer}>
                    <View style={styles.successIcon}>
                        <Text style={styles.successCheck}>✓</Text>
                    </View>

                    <Text style={styles.successTitle}>
                        Order Placed Successfully!
                    </Text>

                    <Text style={styles.successMessage}>
                        Your Cash on Delivery order has been saved.
                    </Text>

                    <Text style={styles.orderIdLabel}>Order ID</Text>
                    <Text style={styles.orderId}>{orderId}</Text>

                    <Text style={styles.paymentText}>
                        Payment method: Cash on Delivery
                    </Text>

                    <TouchableOpacity
                        style={styles.primaryButton}
                        onPress={() =>
                            router.replace({
                                pathname: "/home",
                                params: { orderPlaced: orderId },
                            })
                        }
                        activeOpacity={0.8}
                    >
                        <Text style={styles.primaryButtonText}>
                            Continue Shopping
                        </Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
    }

    if (showConfirmation) {
        return (
            <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
                <KeyboardAvoidingView
                    style={styles.flex}
                    behavior={Platform.OS === "ios" ? "padding" : undefined}
                >
                    <ScrollView
                        style={styles.container}
                        contentContainerStyle={styles.content}
                        keyboardShouldPersistTaps="handled"
                    >
                        <TouchableOpacity
                            onPress={() => setShowConfirmation(false)}
                            style={styles.backButton}
                            activeOpacity={0.8}
                            disabled={placingOrder}
                        >
                            <Text style={styles.backText}>
                                ‹ Edit Delivery Details
                            </Text>
                        </TouchableOpacity>

                        <Text style={styles.title}>Confirm Your Order</Text>

                        <Text style={styles.subtitle}>
                            Check all your details before placing the order.
                        </Text>

                        <View style={styles.noticeCard}>
                            <Text style={styles.noticeTitle}>
                                Review your order
                            </Text>
                            <Text style={styles.noticeText}>
                                Your order will be placed only after you tap
                                Confirm Order.
                            </Text>
                        </View>

                        <View style={styles.card}>
                            <Text style={styles.sectionTitle}>
                                Order Items ({displayItems.length})
                            </Text>

                            {displayItems.map((item, index) => (
                                <View
                                    key={`${item.productId}-${index}`}
                                    style={styles.productRow}
                                >
                                    {item.image ? (
                                        <Image
                                            source={{ uri: item.image }}
                                            style={styles.productImage}
                                            resizeMode="contain"
                                        />
                                    ) : (
                                        <View style={styles.imagePlaceholder}>
                                            <Text style={styles.placeholderText}>
                                                No image
                                            </Text>
                                        </View>
                                    )}

                                    <View style={styles.productInfo}>
                                        <Text style={styles.productName}>
                                            {item.name}
                                        </Text>

                                        <Text style={styles.detailText}>
                                            Quantity: {item.quantity}
                                        </Text>

                                        <Text style={styles.detailText}>
                                            Unit price:{" "}
                                            {typeof item.price === "number"
                                                ? formatPrice(item.price)
                                                : "Unavailable"}
                                        </Text>

                                        <Text style={styles.itemSubtotal}>
                                            Subtotal:{" "}
                                            {typeof item.price === "number"
                                                ? formatPrice(
                                                    item.price * item.quantity
                                                )
                                                : "Unavailable"}
                                        </Text>
                                    </View>
                                </View>
                            ))}

                            <View style={styles.divider} />

                            <View style={styles.totalRow}>
                                <Text style={styles.totalLabel}>
                                    Order Total
                                </Text>
                                <Text style={styles.totalAmount}>
                                    {allPricesAvailable
                                        ? formatPrice(totalAmount)
                                        : "Price unavailable"}
                                </Text>
                            </View>

                            {!allPricesAvailable && (
                                <Text style={styles.warningText}>
                                    Some product prices could not be loaded.
                                    The server must verify product availability
                                    and calculate the final total.
                                </Text>
                            )}
                        </View>

                        <View style={styles.card}>
                            <Text style={styles.sectionTitle}>
                                Delivery Information
                            </Text>

                            <Detail label="Full Name" value={address.fullName} />
                            <Detail
                                label="Phone Number"
                                value={address.phone}
                            />
                            <Detail
                                label="Delivery Address"
                                value={address.addressLine}
                            />
                            <Detail label="City" value={address.city} />
                            <Detail label="State" value={address.state} />
                            <Detail
                                label="Postal Code"
                                value={address.postalCode}
                            />
                        </View>

                        <View style={styles.card}>
                            <Text style={styles.sectionTitle}>
                                Payment Information
                            </Text>

                            <Detail
                                label="Payment Method"
                                value="Cash on Delivery (COD)"
                            />

                            <Text style={styles.paymentDescription}>
                                Pay when your order is delivered.
                            </Text>

                            <View style={styles.totalRow}>
                                <Text style={styles.totalLabel}>
                                    Amount to Pay
                                </Text>
                                <Text style={styles.totalAmount}>
                                    {allPricesAvailable
                                        ? formatPrice(totalAmount)
                                        : "Calculated by server"}
                                </Text>
                            </View>
                        </View>

                        <TouchableOpacity
                            style={styles.secondaryButton}
                            onPress={() => setShowConfirmation(false)}
                            activeOpacity={0.8}
                            disabled={placingOrder}
                        >
                            <Text style={styles.secondaryButtonText}>
                                Edit Delivery Details
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.primaryButton,
                                placingOrder && styles.disabledButton,
                            ]}
                            onPress={confirmOrder}
                            disabled={placingOrder}
                            activeOpacity={0.8}
                        >
                            {placingOrder ? (
                                <ActivityIndicator color="#FFFFFF" />
                            ) : (
                                <Text style={styles.primaryButtonText}>
                                    Confirm Order
                                </Text>
                            )}
                        </TouchableOpacity>
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
            <KeyboardAvoidingView
                style={styles.flex}
                behavior={Platform.OS === "ios" ? "padding" : undefined}
            >
                <ScrollView
                    style={styles.container}
                    contentContainerStyle={styles.content}
                    keyboardShouldPersistTaps="handled"
                >
                    <TouchableOpacity
                        onPress={() => router.back()}
                        style={styles.backButton}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.backText}>‹ Back</Text>
                    </TouchableOpacity>

                    <Text style={styles.title}>Delivery Address</Text>

                    <Text style={styles.subtitle}>
                        Enter where you want your order delivered.
                    </Text>

                    {fields.map((field) => (
                        <View key={field.key} style={styles.fieldContainer}>
                            <Text style={styles.label}>{field.label}</Text>

                            <TextInput
                                style={styles.input}
                                value={address[field.key]}
                                onChangeText={(value) =>
                                    updateAddress(field.key, value)
                                }
                                placeholder={field.placeholder}
                                placeholderTextColor="#94A3B8"
                                keyboardType={field.keyboardType ?? "default"}
                                autoCapitalize={
                                    field.key === "phone" ||
                                        field.key === "postalCode"
                                        ? "none"
                                        : "words"
                                }
                                autoCorrect={
                                    field.key !== "phone" &&
                                    field.key !== "postalCode"
                                }
                                maxLength={field.maxLength}
                                editable={!placingOrder}
                                accessibilityLabel={field.label}
                            />
                        </View>
                    ))}

                    <View style={styles.paymentCard}>
                        <Text style={styles.paymentTitle}>
                            Payment Method
                        </Text>

                        <Text style={styles.paymentOption}>
                            Cash on Delivery (COD)
                        </Text>

                        <Text style={styles.paymentDescription}>
                            Pay when your order is delivered.
                        </Text>
                    </View>

                    {productsError !== "" && (
                        <View style={styles.errorCard}>
                            <Text style={styles.warningText}>
                                {productsError}
                            </Text>

                            <TouchableOpacity
                                style={styles.retryButton}
                                onPress={loadProducts}
                                disabled={productsLoading}
                            >
                                <Text style={styles.retryButtonText}>
                                    {productsLoading
                                        ? "Loading..."
                                        : "Retry loading products"}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    )}

                    <TouchableOpacity
                        style={[
                            styles.primaryButton,
                            (productsLoading || placingOrder) &&
                            styles.disabledButton,
                        ]}
                        onPress={reviewOrder}
                        activeOpacity={0.8}
                        disabled={productsLoading || placingOrder}
                    >
                        {productsLoading ? (
                            <ActivityIndicator color="#FFFFFF" />
                        ) : (
                            <Text style={styles.primaryButtonText}>
                                Review Order
                            </Text>
                        )}
                    </TouchableOpacity>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

function Detail({
    label,
    value,
}: {
    label: string;
    value: string;
}) {
    return (
        <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>{label}</Text>
            <Text style={styles.detailValue}>{value}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#F5F7FB",
    },
    flex: {
        flex: 1,
    },
    container: {
        flex: 1,
        backgroundColor: "#F5F7FB",
    },
    content: {
        padding: 20,
        paddingBottom: 40,
        flexGrow: 1,
    },
    backButton: {
        alignSelf: "flex-start",
        paddingVertical: 8,
        marginBottom: 14,
    },
    backText: {
        fontSize: 15,
        color: "#1E3A8A",
        fontWeight: "600",
    },
    title: {
        fontSize: 24,
        fontWeight: "700",
        color: "#172554",
    },
    subtitle: {
        fontSize: 14,
        color: "#64748B",
        marginTop: 6,
        marginBottom: 22,
        lineHeight: 21,
    },
    fieldContainer: {
        marginBottom: 15,
    },
    label: {
        fontSize: 14,
        fontWeight: "600",
        color: "#334155",
        marginBottom: 7,
    },
    input: {
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#CBD5E1",
        borderRadius: 9,
        paddingHorizontal: 13,
        paddingVertical: 12,
        fontSize: 15,
        color: "#0F172A",
    },
    paymentCard: {
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#CBD5E1",
        borderRadius: 10,
        padding: 16,
        marginTop: 6,
        marginBottom: 20,
    },
    paymentTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: "#172554",
        marginBottom: 8,
    },
    paymentOption: {
        fontSize: 15,
        fontWeight: "600",
        color: "#1E3A8A",
    },
    paymentDescription: {
        fontSize: 13,
        color: "#64748B",
        marginTop: 5,
        lineHeight: 19,
    },
    primaryButton: {
        backgroundColor: "#1E3A8A",
        paddingVertical: 15,
        paddingHorizontal: 14,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 5,
        minHeight: 50,
    },
    primaryButtonText: {
        fontSize: 15,
        fontWeight: "700",
        color: "#FFFFFF",
        textAlign: "center",
    },
    secondaryButton: {
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#1E3A8A",
        paddingVertical: 15,
        paddingHorizontal: 14,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 12,
    },
    secondaryButtonText: {
        fontSize: 15,
        fontWeight: "700",
        color: "#1E3A8A",
    },
    disabledButton: {
        opacity: 0.65,
    },
    noticeCard: {
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#CBD5E1",
        borderRadius: 10,
        padding: 15,
        marginBottom: 16,
    },
    noticeTitle: {
        fontSize: 15,
        fontWeight: "700",
        color: "#172554",
        marginBottom: 6,
    },
    noticeText: {
        fontSize: 13,
        lineHeight: 20,
        color: "#64748B",
    },
    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: 10,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: "#E2E8F0",
    },
    errorCard: {
        backgroundColor: "#FFFBEB",
        borderWidth: 1,
        borderColor: "#FDE68A",
        borderRadius: 10,
        padding: 14,
        marginBottom: 16,
    },
    retryButton: {
        alignSelf: "flex-start",
        paddingVertical: 8,
        marginTop: 4,
    },
    retryButtonText: {
        color: "#1E3A8A",
        fontSize: 14,
        fontWeight: "700",
    },
    sectionTitle: {
        fontSize: 17,
        fontWeight: "700",
        color: "#172554",
        marginBottom: 16,
    },
    productRow: {
        flexDirection: "row",
        alignItems: "flex-start",
        marginBottom: 16,
    },
    productImage: {
        width: 90,
        height: 100,
        borderRadius: 8,
        backgroundColor: "#FFFFFF",
    },
    imagePlaceholder: {
        width: 90,
        height: 100,
        borderRadius: 8,
        backgroundColor: "#F1F5F9",
        alignItems: "center",
        justifyContent: "center",
    },
    placeholderText: {
        fontSize: 11,
        color: "#64748B",
    },
    productInfo: {
        flex: 1,
        marginLeft: 12,
        paddingTop: 4,
    },
    productName: {
        fontSize: 15,
        fontWeight: "700",
        color: "#172554",
        marginBottom: 8,
    },
    detailText: {
        fontSize: 12,
        color: "#64748B",
        marginBottom: 5,
    },
    itemSubtotal: {
        fontSize: 14,
        fontWeight: "700",
        color: "#172554",
        marginTop: 4,
    },
    divider: {
        height: 1,
        backgroundColor: "#E2E8F0",
        marginVertical: 14,
    },
    totalRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 8,
        gap: 12,
    },
    totalLabel: {
        flex: 1,
        fontSize: 15,
        fontWeight: "600",
        color: "#172554",
    },
    totalAmount: {
        fontSize: 19,
        fontWeight: "700",
        color: "#1E3A8A",
        textAlign: "right",
    },
    warningText: {
        fontSize: 12,
        lineHeight: 18,
        color: "#92400E",
        marginTop: 8,
    },
    detailRow: {
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: "#F1F5F9",
    },
    detailLabel: {
        fontSize: 12,
        color: "#64748B",
        marginBottom: 5,
    },
    detailValue: {
        fontSize: 15,
        lineHeight: 21,
        color: "#172554",
        fontWeight: "500",
    },
    successContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 24,
        backgroundColor: "#F5F7FB",
    },
    successIcon: {
        width: 66,
        height: 66,
        borderRadius: 33,
        backgroundColor: "#DCFCE7",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 20,
    },
    successCheck: {
        fontSize: 36,
        fontWeight: "700",
        color: "#166534",
    },
    successTitle: {
        fontSize: 23,
        fontWeight: "700",
        color: "#172554",
        textAlign: "center",
    },
    successMessage: {
        fontSize: 14,
        lineHeight: 21,
        color: "#64748B",
        textAlign: "center",
        marginTop: 12,
    },
    orderIdLabel: {
        fontSize: 13,
        color: "#64748B",
        marginTop: 24,
    },
    orderId: {
        fontSize: 16,
        fontWeight: "700",
        color: "#1E3A8A",
        marginTop: 6,
    },
    paymentText: {
        fontSize: 14,
        color: "#334155",
        marginTop: 12,
    },
});