
// import { useLocalSearchParams, useRouter } from "expo-router";
// import { useMemo } from "react";
// import {
//     ActivityIndicator,
//     Image,
//     ScrollView,
//     StyleSheet,
//     Text,
//     TouchableOpacity,
//     View,
// } from "react-native";

// type Product = {
//     _id: string;
//     name: string;
//     category: string;
//     price: number;
//     image?: string;
//     description?: string;
// };

// export default function ProductDetails() {
//     const router = useRouter();
//     const params = useLocalSearchParams<{ product?: string }>();

//     const product = useMemo<Product | null>(() => {
//         if (!params.product || Array.isArray(params.product)) {
//             return null;
//         }

//         try {
//             const parsed = JSON.parse(params.product);

//             if (
//                 !parsed ||
//                 typeof parsed._id !== "string" ||
//                 typeof parsed.name !== "string" ||
//                 typeof parsed.price !== "number"
//             ) {
//                 return null;
//             }

//             return parsed as Product;
//         } catch {
//             return null;
//         }
//     }, [params.product]);

//     if (!product) {
//         return (
//             <View style={styles.center}>
//                 <Text style={styles.errorTitle}>
//                     Product details unavailable
//                 </Text>

//                 <Text style={styles.errorText}>
//                     Please return to Home and select a product again.
//                 </Text>

//                 <TouchableOpacity
//                     style={styles.primaryButton}
//                     onPress={() => router.replace("/home")}
//                 >
//                     <Text style={styles.primaryButtonText}>
//                         Back to Home
//                     </Text>
//                 </TouchableOpacity>
//             </View>
//         );
//     }

//     return (
//         <View style={styles.screen}>
//             <ScrollView
//                 contentContainerStyle={styles.container}
//                 showsVerticalScrollIndicator={false}
//             >
//                 <TouchableOpacity
//                     style={styles.backButton}
//                     onPress={() => router.back()}
//                     activeOpacity={0.8}
//                 >
//                     <Text style={styles.backButtonText}>
//                         ‹  Back
//                     </Text>
//                 </TouchableOpacity>

//                 <View style={styles.productCard}>
//                     {product.image ? (
//                         <Image
//                             source={{ uri: product.image }}
//                             style={styles.productImage}
//                             resizeMode="contain"
//                         />
//                     ) : (
//                         <View style={styles.imagePlaceholder}>
//                             <Text style={styles.placeholderText}>
//                                 No Image Available
//                             </Text>
//                         </View>
//                     )}

//                     <View style={styles.productInfo}>
//                         <Text style={styles.category}>
//                             {product.category || "Product"}
//                         </Text>

//                         <Text style={styles.productName}>
//                             {product.name}
//                         </Text>

//                         <Text style={styles.price}>
//                             ₹{product.price.toLocaleString("en-IN")}
//                         </Text>

//                         <View style={styles.divider} />

//                         <Text style={styles.sectionTitle}>
//                             Product Description
//                         </Text>

//                         <Text style={styles.description}>
//                             {product.description?.trim() ||
//                                 "No description available for this product."}
//                         </Text>

//                         <Text style={styles.deliveryNote}>
//                             Review your product before proceeding to checkout.
//                         </Text>

//                         <TouchableOpacity
//                             style={styles.primaryButton}
//                             onPress={() => router.back()}
//                             activeOpacity={0.8}
//                         >
//                             <Text style={styles.primaryButtonText}>
//                                 Continue Shopping
//                             </Text>
//                         </TouchableOpacity>
//                     </View>
//                 </View>
//             </ScrollView>
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     screen: {
//         flex: 1,
//         backgroundColor: "#f8f8f8",
//     },
//     container: {
//         flexGrow: 1,
//         width: "100%",
//         maxWidth: 900,
//         alignSelf: "center",
//         padding: 16,
//         paddingBottom: 32,
//     },
//     backButton: {
//         alignSelf: "flex-start",
//         paddingVertical: 10,
//         paddingHorizontal: 4,
//         marginBottom: 12,
//     },
//     backButtonText: {
//         color: "#111111",
//         fontSize: 16,
//         fontWeight: "600",
//     },
//     productCard: {
//         backgroundColor: "#ffffff",
//         borderRadius: 16,
//         borderWidth: 1,
//         borderColor: "#e5e5e5",
//         overflow: "hidden",
//     },
//     productImage: {
//         width: "100%",
//         height: 340,
//         backgroundColor: "#ffffff",
//     },
//     imagePlaceholder: {
//         width: "100%",
//         height: 300,
//         backgroundColor: "#eeeeee",
//         justifyContent: "center",
//         alignItems: "center",
//     },
//     placeholderText: {
//         color: "#777777",
//         fontSize: 14,
//     },
//     productInfo: {
//         padding: 20,
//     },
//     category: {
//         color: "#666666",
//         fontSize: 14,
//         marginBottom: 8,
//         textTransform: "capitalize",
//     },
//     productName: {
//         color: "#111111",
//         fontSize: 25,
//         fontWeight: "700",
//         lineHeight: 33,
//     },
//     price: {
//         color: "#111111",
//         fontSize: 25,
//         fontWeight: "700",
//         marginTop: 12,
//     },
//     divider: {
//         height: 1,
//         backgroundColor: "#e5e5e5",
//         marginVertical: 22,
//     },
//     sectionTitle: {
//         color: "#111111",
//         fontSize: 17,
//         fontWeight: "700",
//         marginBottom: 10,
//     },
//     description: {
//         color: "#555555",
//         fontSize: 15,
//         lineHeight: 23,
//     },
//     deliveryNote: {
//         color: "#666666",
//         fontSize: 13,
//         lineHeight: 20,
//         marginTop: 20,
//         marginBottom: 18,
//     },
//     primaryButton: {
//         backgroundColor: "#111111",
//         borderRadius: 10,
//         paddingVertical: 15,
//         alignItems: "center",
//         justifyContent: "center",
//     },
//     primaryButtonText: {
//         color: "#ffffff",
//         fontSize: 15,
//         fontWeight: "600",
//     },
//     center: {
//         flex: 1,
//         backgroundColor: "#f8f8f8",
//         alignItems: "center",
//         justifyContent: "center",
//         padding: 24,
//     },
//     errorTitle: {
//         color: "#111111",
//         fontSize: 20,
//         fontWeight: "700",
//         textAlign: "center",
//     },
//     errorText: {
//         color: "#666666",
//         fontSize: 14,
//         textAlign: "center",
//         marginTop: 10,
//         marginBottom: 20,
//         lineHeight: 21,
//     },
// });

// import { useMemo, useState } from "react";
// import { useLocalSearchParams, useRouter } from "expo-router";
// import {
//     Image,
//     ScrollView,
//     StyleSheet,
//     Text,
//     TouchableOpacity,
//     View,
// } from "react-native";

// type Product = {
//     _id: string;
//     name: string;
//     price: number;
//     image?: string;
//     category?: string | { _id?: string; name?: string };
//     description?: string;
// };

// export default function ProductDetails() {
//     const router = useRouter();
//     const params = useLocalSearchParams<{ product?: string }>();

//     const [quantity, setQuantity] = useState(1);

//     const product = useMemo<Product | null>(() => {
//         if (!params.product || Array.isArray(params.product)) {
//             return null;
//         }

//         try {
//             const parsed = JSON.parse(params.product);

//             if (
//                 !parsed ||
//                 typeof parsed._id !== "string" ||
//                 typeof parsed.name !== "string" ||
//                 !Number.isFinite(Number(parsed.price))
//             ) {
//                 return null;
//             }

//             return {
//                 ...parsed,
//                 price: Number(parsed.price),
//             } as Product;
//         } catch {
//             return null;
//         }
//     }, [params.product]);

//     const categoryName =
//         typeof product?.category === "string"
//             ? product.category
//             : product?.category?.name || "General";

//     if (!product) {
//         return (
//             <View style={styles.errorContainer}>
//                 <Text style={styles.errorTitle}>
//                     Product details unavailable
//                 </Text>

//                 <Text style={styles.errorMessage}>
//                     We could not load this product. Please return to the home
//                     page and select a product again.
//                 </Text>

//                 <TouchableOpacity
//                     style={styles.primaryButton}
//                     onPress={() => router.replace("/home")}
//                     activeOpacity={0.8}
//                 >
//                     <Text style={styles.primaryButtonText}>Back to Home</Text>
//                 </TouchableOpacity>
//             </View>
//         );
//     }

//     const totalPrice = product.price * quantity;

//     return (
//         <View style={styles.screen}>
//             <ScrollView
//                 style={styles.scrollView}
//                 contentContainerStyle={styles.scrollContent}
//                 showsVerticalScrollIndicator={false}
//             >
//                 <TouchableOpacity
//                     style={styles.backButton}
//                     onPress={() => router.back()}
//                     activeOpacity={0.7}
//                 >
//                     <Text style={styles.backButtonText}>‹  Back</Text>
//                 </TouchableOpacity>

//                 <View style={styles.productCard}>
//                     {product.image ? (
//                         <Image
//                             source={{ uri: product.image }}
//                             style={styles.productImage}
//                             resizeMode="contain"
//                         />
//                     ) : (
//                         <View style={styles.imagePlaceholder}>
//                             <Text style={styles.placeholderText}>
//                                 No image available
//                             </Text>
//                         </View>
//                     )}

//                     <View style={styles.productInfo}>
//                         <Text style={styles.category}>{categoryName}</Text>

//                         <Text style={styles.productName}>
//                             {product.name}
//                         </Text>

//                         <Text style={styles.productPrice}>
//                             ₹{product.price.toLocaleString("en-IN")}
//                         </Text>

//                         <View style={styles.divider} />

//                         <Text style={styles.sectionTitle}>
//                             Product Description
//                         </Text>

//                         <Text style={styles.description}>
//                             {product.description?.trim() ||
//                                 "No description available for this product."}
//                         </Text>
//                     </View>
//                 </View>

//                 <View style={styles.purchaseCard}>
//                     <Text style={styles.sectionTitle}>
//                         Select Quantity
//                     </Text>

//                     <View style={styles.quantityRow}>
//                         <Text style={styles.quantityLabel}>Quantity</Text>

//                         <View style={styles.quantityControls}>
//                             <TouchableOpacity
//                                 style={[
//                                     styles.quantityButton,
//                                     quantity === 1 && styles.disabledButton,
//                                 ]}
//                                 onPress={() =>
//                                     setQuantity((current) =>
//                                         Math.max(1, current - 1)
//                                     )
//                                 }
//                                 disabled={quantity === 1}
//                                 activeOpacity={0.7}
//                             >
//                                 <Text style={styles.quantityButtonText}>
//                                     −
//                                 </Text>
//                             </TouchableOpacity>

//                             <Text style={styles.quantityValue}>
//                                 {quantity}
//                             </Text>

//                             <TouchableOpacity
//                                 style={styles.quantityButton}
//                                 onPress={() =>
//                                     setQuantity((current) => current + 1)
//                                 }
//                                 activeOpacity={0.7}
//                             >
//                                 <Text style={styles.quantityButtonText}>
//                                     +
//                                 </Text>
//                             </TouchableOpacity>
//                         </View>
//                     </View>

//                     <View style={styles.totalRow}>
//                         <Text style={styles.totalLabel}>Total Price</Text>

//                         <Text style={styles.totalPrice}>
//                             ₹{totalPrice.toLocaleString("en-IN")}
//                         </Text>
//                     </View>

//                     <Text style={styles.deliveryNote}>
//                         Review your product and quantity before proceeding to
//                         checkout.
//                     </Text>

//                     <TouchableOpacity
//                         style={styles.secondaryButton}
//                         onPress={() => router.replace("/home")}
//                         activeOpacity={0.8}
//                     >
//                         <Text style={styles.secondaryButtonText}>
//                             Continue Shopping
//                         </Text>
//                     </TouchableOpacity>

//                     <TouchableOpacity
//                         style={styles.primaryButton}
//                         onPress={() =>
//                             router.push({
//                                 pathname: "/checkout",
//                                 params: {
//                                     items: JSON.stringify([
//                                         {
//                                             productId: product._id,
//                                             quantity,
//                                         },
//                                     ]),
//                                 },
//                             })
//                         }
//                         activeOpacity={0.8}
//                     >
//                         <Text style={styles.primaryButtonText}>
//                             Proceed to Payment
//                         </Text>
//                     </TouchableOpacity>
//                 </View>
//             </ScrollView>
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     screen: {
//         flex: 1,
//         backgroundColor: "#F8F8F8",
//     },
//     scrollView: {
//         flex: 1,
//     },
//     scrollContent: {
//         padding: 16,
//         paddingBottom: 32,
//     },
//     backButton: {
//         alignSelf: "flex-start",
//         paddingVertical: 10,
//         paddingHorizontal: 4,
//         marginBottom: 12,
//     },
//     backButtonText: {
//         fontSize: 16,
//         fontWeight: "600",
//         color: "#111111",
//     },
//     productCard: {
//         backgroundColor: "#FFFFFF",
//         borderRadius: 14,
//         overflow: "hidden",
//         marginBottom: 16,
//         borderWidth: 1,
//         borderColor: "#EEEEEE",
//     },
//     productImage: {
//         width: "100%",
//         height: 320,
//         backgroundColor: "#FFFFFF",
//     },
//     imagePlaceholder: {
//         width: "100%",
//         height: 320,
//         alignItems: "center",
//         justifyContent: "center",
//         backgroundColor: "#EEEEEE",
//     },
//     placeholderText: {
//         fontSize: 14,
//         color: "#666666",
//     },
//     productInfo: {
//         padding: 18,
//     },
//     category: {
//         fontSize: 13,
//         color: "#666666",
//         marginBottom: 8,
//     },
//     productName: {
//         fontSize: 24,
//         fontWeight: "700",
//         color: "#111111",
//         marginBottom: 10,
//     },
//     productPrice: {
//         fontSize: 23,
//         fontWeight: "700",
//         color: "#111111",
//         marginBottom: 16,
//     },
//     divider: {
//         height: 1,
//         backgroundColor: "#EEEEEE",
//         marginBottom: 16,
//     },
//     sectionTitle: {
//         fontSize: 16,
//         fontWeight: "700",
//         color: "#111111",
//         marginBottom: 10,
//     },
//     description: {
//         fontSize: 14,
//         lineHeight: 22,
//         color: "#555555",
//     },
//     purchaseCard: {
//         backgroundColor: "#FFFFFF",
//         borderRadius: 14,
//         padding: 18,
//         borderWidth: 1,
//         borderColor: "#EEEEEE",
//     },
//     quantityRow: {
//         flexDirection: "row",
//         alignItems: "center",
//         justifyContent: "space-between",
//         marginBottom: 18,
//     },
//     quantityLabel: {
//         color: "#111111",
//         fontSize: 15,
//         fontWeight: "600",
//     },
//     quantityControls: {
//         flexDirection: "row",
//         alignItems: "center",
//         gap: 14,
//     },
//     quantityButton: {
//         width: 36,
//         height: 36,
//         borderRadius: 8,
//         borderWidth: 1,
//         borderColor: "#D1D5DB",
//         alignItems: "center",
//         justifyContent: "center",
//         backgroundColor: "#FFFFFF",
//     },
//     disabledButton: {
//         backgroundColor: "#F3F4F6",
//         borderColor: "#E5E7EB",
//     },
//     quantityButtonText: {
//         fontSize: 22,
//         color: "#111111",
//     },
//     quantityValue: {
//         minWidth: 20,
//         textAlign: "center",
//         fontSize: 16,
//         fontWeight: "600",
//         color: "#111111",
//     },
//     totalRow: {
//         flexDirection: "row",
//         alignItems: "center",
//         justifyContent: "space-between",
//         borderTopWidth: 1,
//         borderTopColor: "#EEEEEE",
//         paddingTop: 16,
//         marginBottom: 12,
//     },
//     totalLabel: {
//         fontSize: 16,
//         fontWeight: "600",
//         color: "#111111",
//     },
//     totalPrice: {
//         fontSize: 21,
//         fontWeight: "700",
//         color: "#111111",
//     },
//     deliveryNote: {
//         fontSize: 13,
//         lineHeight: 19,
//         color: "#666666",
//         marginBottom: 18,
//     },
//     secondaryButton: {
//         borderWidth: 1,
//         borderColor: "#111111",
//         borderRadius: 10,
//         paddingVertical: 15,
//         alignItems: "center",
//         justifyContent: "center",
//         marginBottom: 12,
//     },
//     secondaryButtonText: {
//         color: "#111111",
//         fontSize: 15,
//         fontWeight: "600",
//     },
//     primaryButton: {
//         backgroundColor: "#111111",
//         borderRadius: 10,
//         paddingVertical: 15,
//         paddingHorizontal: 16,
//         alignItems: "center",
//         justifyContent: "center",
//     },
//     primaryButtonText: {
//         color: "#FFFFFF",
//         fontSize: 15,
//         fontWeight: "600",
//     },
//     errorContainer: {
//         flex: 1,
//         backgroundColor: "#F8F8F8",
//         padding: 24,
//         alignItems: "center",
//         justifyContent: "center",
//     },
//     errorTitle: {
//         fontSize: 20,
//         fontWeight: "700",
//         color: "#111111",
//         textAlign: "center",
//         marginBottom: 10,
//     },
//     errorMessage: {
//         fontSize: 14,
//         lineHeight: 21,
//         color: "#666666",
//         textAlign: "center",
//         marginBottom: 24,
//     },
// });

import { useMemo, useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

type Product = {
    _id: string;
    name: string;
    price: number;
    image?: string;
    category?: string | { _id?: string; name?: string };
    description?: string;
};

export default function ProductDetails() {
    const router = useRouter();

    const params = useLocalSearchParams<{
        product?: string | string[];
    }>();

    const [quantity, setQuantity] = useState(1);

    const product = useMemo<Product | null>(() => {
        if (!params.product || Array.isArray(params.product)) {
            return null;
        }

        try {
            const parsed = JSON.parse(params.product);

            if (
                !parsed ||
                typeof parsed._id !== "string" ||
                typeof parsed.name !== "string" ||
                !Number.isFinite(Number(parsed.price)) ||
                Number(parsed.price) < 0
            ) {
                return null;
            }

            return {
                _id: parsed._id,
                name: parsed.name,
                price: Number(parsed.price),
                image:
                    typeof parsed.image === "string"
                        ? parsed.image
                        : undefined,
                category: parsed.category,
                description:
                    typeof parsed.description === "string"
                        ? parsed.description
                        : undefined,
            };
        } catch {
            return null;
        }
    }, [params.product]);

    const categoryName =
        typeof product?.category === "string"
            ? product.category
            : product?.category?.name || "General";

    const formatPrice = (price: number) =>
        `₹${price.toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        })}`;

    if (!product) {
        return (
            <View style={styles.errorContainer}>
                <Text style={styles.errorTitle}>
                    Product details unavailable
                </Text>

                <Text style={styles.errorMessage}>
                    We could not load this product. Please return to the home
                    page and select a product again.
                </Text>

                <TouchableOpacity
                    style={styles.primaryButton}
                    onPress={() => router.replace("/home")}
                    activeOpacity={0.8}
                >
                    <Text style={styles.primaryButtonText}>
                        Back to Home
                    </Text>
                </TouchableOpacity>
            </View>
        );
    }

    const totalPrice = product.price * quantity;

    const proceedToCheckout = () => {
        router.push({
            pathname: "/checkout",
            params: {
                items: JSON.stringify([
                    {
                        productId: product._id,
                        quantity,
                    },
                ]),
            },
        });
    };

    return (
        <View style={styles.screen}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => router.back()}
                    activeOpacity={0.7}
                >
                    <Text style={styles.backButtonText}>{"‹  Back"}</Text>
                </TouchableOpacity>

                <View style={styles.productCard}>
                    {product.image ? (
                        <Image
                            source={{ uri: product.image }}
                            style={styles.productImage}
                            resizeMode="contain"
                        />
                    ) : (
                        <View style={styles.imagePlaceholder}>
                            <Text style={styles.placeholderText}>
                                No image available
                            </Text>
                        </View>
                    )}

                    <View style={styles.productInfo}>
                        <Text style={styles.category}>{categoryName}</Text>

                        <Text style={styles.productName}>
                            {product.name}
                        </Text>

                        <Text style={styles.productPrice}>
                            {formatPrice(product.price)}
                        </Text>

                        <View style={styles.divider} />

                        <Text style={styles.sectionTitle}>
                            Product Description
                        </Text>

                        <Text style={styles.description}>
                            {product.description?.trim() ||
                                "No description available for this product."}
                        </Text>
                    </View>
                </View>

                <View style={styles.purchaseCard}>
                    <Text style={styles.sectionTitle}>
                        Select Quantity
                    </Text>

                    <View style={styles.quantityRow}>
                        <Text style={styles.quantityLabel}>Quantity</Text>

                        <View style={styles.quantityControls}>
                            <TouchableOpacity
                                style={[
                                    styles.quantityButton,
                                    quantity === 1 && styles.disabledButton,
                                ]}
                                onPress={() =>
                                    setQuantity((current) =>
                                        Math.max(1, current - 1)
                                    )
                                }
                                disabled={quantity === 1}
                                activeOpacity={0.7}
                            >
                                <Text style={styles.quantityButtonText}>
                                    −
                                </Text>
                            </TouchableOpacity>

                            <Text style={styles.quantityValue}>
                                {quantity}
                            </Text>

                            <TouchableOpacity
                                style={[
                                    styles.quantityButton,
                                    quantity >= 99 && styles.disabledButton,
                                ]}
                                onPress={() =>
                                    setQuantity((current) =>
                                        Math.min(99, current + 1)
                                    )
                                }
                                disabled={quantity >= 99}
                                activeOpacity={0.7}
                            >
                                <Text style={styles.quantityButtonText}>
                                    +
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={styles.totalRow}>
                        <Text style={styles.totalLabel}>Total Price</Text>

                        <Text style={styles.totalPrice}>
                            {formatPrice(totalPrice)}
                        </Text>
                    </View>

                    <Text style={styles.deliveryNote}>
                        Review your product and quantity before proceeding to
                        checkout.
                    </Text>

                    <TouchableOpacity
                        style={styles.secondaryButton}
                        onPress={() => router.replace("/home")}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.secondaryButtonText}>
                            Continue Shopping
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.primaryButton}
                        onPress={proceedToCheckout}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.primaryButtonText}>
                            Proceed to Checkout
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: "#F8F8F8",
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: 16,
        paddingBottom: 32,
    },
    backButton: {
        alignSelf: "flex-start",
        paddingVertical: 10,
        paddingHorizontal: 4,
        marginBottom: 12,
    },
    backButtonText: {
        fontSize: 16,
        fontWeight: "600",
        color: "#111111",
    },
    productCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        overflow: "hidden",
        marginBottom: 16,
        borderWidth: 1,
        borderColor: "#EEEEEE",
    },
    productImage: {
        width: "100%",
        height: 320,
        backgroundColor: "#FFFFFF",
    },
    imagePlaceholder: {
        width: "100%",
        height: 320,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#EEEEEE",
    },
    placeholderText: {
        fontSize: 14,
        color: "#666666",
    },
    productInfo: {
        padding: 18,
    },
    category: {
        fontSize: 13,
        color: "#666666",
        marginBottom: 8,
    },
    productName: {
        fontSize: 24,
        fontWeight: "700",
        color: "#111111",
        marginBottom: 10,
    },
    productPrice: {
        fontSize: 23,
        fontWeight: "700",
        color: "#111111",
        marginBottom: 16,
    },
    divider: {
        height: 1,
        backgroundColor: "#EEEEEE",
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: "#111111",
        marginBottom: 10,
    },
    description: {
        fontSize: 14,
        lineHeight: 22,
        color: "#555555",
    },
    purchaseCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        padding: 18,
        borderWidth: 1,
        borderColor: "#EEEEEE",
    },
    quantityRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 18,
    },
    quantityLabel: {
        color: "#111111",
        fontSize: 15,
        fontWeight: "600",
    },
    quantityControls: {
        flexDirection: "row",
        alignItems: "center",
        gap: 14,
    },
    quantityButton: {
        width: 36,
        height: 36,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "#D1D5DB",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#FFFFFF",
    },
    disabledButton: {
        backgroundColor: "#F3F4F6",
        borderColor: "#E5E7EB",
    },
    quantityButtonText: {
        fontSize: 22,
        color: "#111111",
    },
    quantityValue: {
        minWidth: 20,
        textAlign: "center",
        fontSize: 16,
        fontWeight: "600",
        color: "#111111",
    },
    totalRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        borderTopWidth: 1,
        borderTopColor: "#EEEEEE",
        paddingTop: 16,
        marginBottom: 12,
    },
    totalLabel: {
        fontSize: 16,
        fontWeight: "600",
        color: "#111111",
    },
    totalPrice: {
        fontSize: 21,
        fontWeight: "700",
        color: "#111111",
    },
    deliveryNote: {
        fontSize: 13,
        lineHeight: 19,
        color: "#666666",
        marginBottom: 18,
    },
    secondaryButton: {
        borderWidth: 1,
        borderColor: "#111111",
        borderRadius: 10,
        paddingVertical: 15,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 12,
    },
    secondaryButtonText: {
        color: "#111111",
        fontSize: 15,
        fontWeight: "600",
    },
    primaryButton: {
        backgroundColor: "#111111",
        borderRadius: 10,
        paddingVertical: 15,
        paddingHorizontal: 16,
        alignItems: "center",
        justifyContent: "center",
    },
    primaryButtonText: {
        color: "#FFFFFF",
        fontSize: 15,
        fontWeight: "600",
    },
    errorContainer: {
        flex: 1,
        backgroundColor: "#F8F8F8",
        padding: 24,
        alignItems: "center",
        justifyContent: "center",
    },
    errorTitle: {
        fontSize: 20,
        fontWeight: "700",
        color: "#111111",
        textAlign: "center",
        marginBottom: 10,
    },
    errorMessage: {
        fontSize: 14,
        lineHeight: 21,
        color: "#666666",
        textAlign: "center",
        marginBottom: 24,
    },
});
