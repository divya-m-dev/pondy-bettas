
// import { useMemo } from "react";
// import { useLocalSearchParams, useRouter } from "expo-router";
// import {
//     Image,
//     ScrollView,
//     StyleSheet,
//     Text,
//     TouchableOpacity,
//     View,
// } from "react-native";

// type OrderItem = {
//     productId: string;
//     name: string;
//     image?: string;
//     price: number;
//     quantity: number;
// };

// type DeliveryAddress = {
//     fullName: string;
//     phone: string;
//     addressLine: string;
//     city: string;
//     state: string;
//     postalCode: string;
// };

// export default function OrderConfirmation() {
//     const router = useRouter();

//     const params = useLocalSearchParams<{
//         items?: string;
//         deliveryAddress?: string;
//         paymentMethod?: string;
//     }>();

//     const items = useMemo<OrderItem[]>(() => {
//         try {
//             if (!params.items || Array.isArray(params.items)) {
//                 return [];
//             }

//             const parsed = JSON.parse(params.items);

//             if (!Array.isArray(parsed)) {
//                 return [];
//             }

//             return parsed
//                 .filter(
//                     (item) =>
//                         item &&
//                         typeof item.productId === "string" &&
//                         typeof item.name === "string" &&
//                         Number.isFinite(Number(item.price)) &&
//                         Number(item.quantity) > 0
//                 )
//                 .map((item) => ({
//                     productId: item.productId,
//                     name: item.name,
//                     image: item.image,
//                     price: Number(item.price),
//                     quantity: Number(item.quantity),
//                 }));
//         } catch {
//             return [];
//         }
//     }, [params.items]);

//     const deliveryAddress = useMemo<DeliveryAddress | null>(() => {
//         try {
//             if (
//                 !params.deliveryAddress ||
//                 Array.isArray(params.deliveryAddress)
//             ) {
//                 return null;
//             }

//             const parsed = JSON.parse(params.deliveryAddress);

//             if (
//                 !parsed ||
//                 typeof parsed.fullName !== "string" ||
//                 typeof parsed.phone !== "string" ||
//                 typeof parsed.addressLine !== "string" ||
//                 typeof parsed.city !== "string" ||
//                 typeof parsed.state !== "string" ||
//                 typeof parsed.postalCode !== "string"
//             ) {
//                 return null;
//             }

//             return parsed as DeliveryAddress;
//         } catch {
//             return null;
//         }
//     }, [params.deliveryAddress]);

//     const paymentMethod =
//         typeof params.paymentMethod === "string"
//             ? params.paymentMethod
//             : "Cash on Delivery";

//     const totalAmount = items.reduce(
//         (total, item) => total + item.price * item.quantity,
//         0
//     );

//     const formatPrice = (price: number) =>
//         `₹${price.toLocaleString("en-IN")}`;

//     if (items.length === 0 || !deliveryAddress) {
//         return (
//             <View style={styles.errorContainer}>
//                 <Text style={styles.errorTitle}>
//                     Confirmation details unavailable
//                 </Text>

//                 <Text style={styles.mutedText}>
//                     Please return to checkout and enter your delivery details
//                     again.
//                 </Text>

//                 <TouchableOpacity
//                     style={styles.primaryButton}
//                     onPress={() => router.replace("/home")}
//                 >
//                     <Text style={styles.primaryButtonText}>
//                         Return to Home
//                     </Text>
//                 </TouchableOpacity>
//             </View>
//         );
//     }

//     return (
//         <View style={styles.screen}>
//             <ScrollView
//                 contentContainerStyle={styles.content}
//                 showsVerticalScrollIndicator={false}
//             >
//                 <TouchableOpacity
//                     style={styles.backButton}
//                     onPress={() => router.back()}
//                 >
//                     <Text style={styles.backText}>‹  Back to Checkout</Text>
//                 </TouchableOpacity>

//                 <Text style={styles.pageTitle}>Confirm Your Order</Text>

//                 <Text style={styles.subtitle}>
//                     Review your order and delivery details before placing it.
//                 </Text>

//                 <View style={styles.notice}>
//                     <Text style={styles.noticeTitle}>
//                         Please check your details
//                     </Text>
//                     <Text style={styles.noticeText}>
//                         Your order will only be placed after you confirm it.
//                     </Text>
//                 </View>

//                 <View style={styles.card}>
//                     <Text style={styles.sectionTitle}>
//                         Order Items ({items.length})
//                     </Text>

//                     {items.map((item, index) => (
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
//                                     Unit price: {formatPrice(item.price)}
//                                 </Text>

//                                 <Text style={styles.detailText}>
//                                     Quantity: {item.quantity}
//                                 </Text>

//                                 <Text style={styles.itemSubtotal}>
//                                     Subtotal:{" "}
//                                     {formatPrice(item.price * item.quantity)}
//                                 </Text>
//                             </View>
//                         </View>
//                     ))}

//                     <View style={styles.divider} />

//                     <View style={styles.totalRow}>
//                         <Text style={styles.totalLabel}>Order Total</Text>
//                         <Text style={styles.totalAmount}>
//                             {formatPrice(totalAmount)}
//                         </Text>
//                     </View>
//                 </View>

//                 <View style={styles.card}>
//                     <Text style={styles.sectionTitle}>
//                         Delivery Information
//                     </Text>

//                     <Detail label="Full Name" value={deliveryAddress.fullName} />
//                     <Detail label="Phone Number" value={deliveryAddress.phone} />
//                     <Detail
//                         label="Address"
//                         value={deliveryAddress.addressLine}
//                     />
//                     <Detail label="City" value={deliveryAddress.city} />
//                     <Detail label="State" value={deliveryAddress.state} />
//                     <Detail
//                         label="Postal Code"
//                         value={deliveryAddress.postalCode}
//                     />
//                 </View>

//                 <View style={styles.card}>
//                     <Text style={styles.sectionTitle}>
//                         Payment Information
//                     </Text>

//                     <Detail label="Payment Method" value={paymentMethod} />

//                     <View style={styles.totalRow}>
//                         <Text style={styles.totalLabel}>Amount to Pay</Text>
//                         <Text style={styles.totalAmount}>
//                             {formatPrice(totalAmount)}
//                         </Text>
//                     </View>
//                 </View>

//                 <TouchableOpacity
//                     style={styles.secondaryButton}
//                     onPress={() => router.back()}
//                     activeOpacity={0.8}
//                 >
//                     <Text style={styles.secondaryButtonText}>
//                         Edit Delivery Details
//                     </Text>
//                 </TouchableOpacity>

//                 <TouchableOpacity
//                     style={styles.primaryButton}
//                     onPress={() => {
//                         router.push({
//                             pathname: "/checkout",
//                             params: {
//                                 items: params.items,
//                                 deliveryAddress: params.deliveryAddress,
//                                 paymentMethod,
//                                 confirm: "true",
//                             },
//                         });
//                     }}
//                     activeOpacity={0.8}
//                 >
//                     <Text style={styles.primaryButtonText}>
//                         Confirm Order · {formatPrice(totalAmount)}
//                     </Text>
//                 </TouchableOpacity>

//                 <Text style={styles.footerNote}>
//                     Please confirm that your product selection and delivery
//                     information are correct.
//                 </Text>
//             </ScrollView>
//         </View>
//     );
// }

// function Detail({ label, value }: { label: string; value: string }) {
//     return (
//         <View style={styles.detailRow}>
//             <Text style={styles.detailLabel}>{label}</Text>
//             <Text style={styles.detailValue}>{value}</Text>
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     screen: {
//         flex: 1,
//         backgroundColor: "#F8F8F8",
//     },
//     content: {
//         padding: 16,
//         paddingBottom: 36,
//     },
//     backButton: {
//         alignSelf: "flex-start",
//         paddingVertical: 10,
//         marginBottom: 10,
//     },
//     backText: {
//         fontSize: 15,
//         fontWeight: "600",
//         color: "#111111",
//     },
//     pageTitle: {
//         fontSize: 26,
//         fontWeight: "700",
//         color: "#111111",
//         marginBottom: 8,
//     },
//     subtitle: {
//         fontSize: 14,
//         lineHeight: 21,
//         color: "#666666",
//         marginBottom: 18,
//     },
//     notice: {
//         backgroundColor: "#FFFFFF",
//         borderWidth: 1,
//         borderColor: "#D1D5DB",
//         borderRadius: 12,
//         padding: 15,
//         marginBottom: 16,
//     },
//     noticeTitle: {
//         fontSize: 15,
//         fontWeight: "700",
//         color: "#111111",
//         marginBottom: 5,
//     },
//     noticeText: {
//         fontSize: 13,
//         lineHeight: 19,
//         color: "#555555",
//     },
//     card: {
//         backgroundColor: "#FFFFFF",
//         borderRadius: 12,
//         padding: 16,
//         marginBottom: 16,
//         borderWidth: 1,
//         borderColor: "#EEEEEE",
//     },
//     sectionTitle: {
//         fontSize: 17,
//         fontWeight: "700",
//         color: "#111111",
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
//         backgroundColor: "#F0F0F0",
//         alignItems: "center",
//         justifyContent: "center",
//     },
//     placeholderText: {
//         fontSize: 11,
//         color: "#777777",
//     },
//     productInfo: {
//         flex: 1,
//         marginLeft: 12,
//         paddingTop: 4,
//     },
//     productName: {
//         fontSize: 15,
//         fontWeight: "700",
//         color: "#111111",
//         marginBottom: 8,
//     },
//     detailText: {
//         fontSize: 13,
//         color: "#666666",
//         marginBottom: 5,
//     },
//     itemSubtotal: {
//         fontSize: 14,
//         fontWeight: "700",
//         color: "#111111",
//         marginTop: 4,
//     },
//     divider: {
//         height: 1,
//         backgroundColor: "#EEEEEE",
//         marginVertical: 14,
//     },
//     totalRow: {
//         flexDirection: "row",
//         alignItems: "center",
//         justifyContent: "space-between",
//         marginTop: 6,
//     },
//     totalLabel: {
//         fontSize: 15,
//         fontWeight: "600",
//         color: "#111111",
//     },
//     totalAmount: {
//         fontSize: 20,
//         fontWeight: "700",
//         color: "#111111",
//     },
//     detailRow: {
//         paddingVertical: 10,
//         borderBottomWidth: 1,
//         borderBottomColor: "#F0F0F0",
//     },
//     detailLabel: {
//         fontSize: 12,
//         color: "#777777",
//         marginBottom: 5,
//     },
//     detailValue: {
//         fontSize: 15,
//         lineHeight: 21,
//         color: "#111111",
//         fontWeight: "500",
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
//         paddingVertical: 16,
//         paddingHorizontal: 12,
//         alignItems: "center",
//         justifyContent: "center",
//     },
//     primaryButtonText: {
//         color: "#FFFFFF",
//         fontSize: 15,
//         fontWeight: "700",
//         textAlign: "center",
//     },
//     footerNote: {
//         fontSize: 12,
//         lineHeight: 18,
//         color: "#777777",
//         textAlign: "center",
//         marginTop: 14,
//     },
//     errorContainer: {
//         flex: 1,
//         padding: 24,
//         justifyContent: "center",
//         alignItems: "center",
//         backgroundColor: "#F8F8F8",
//     },
//     errorTitle: {
//         fontSize: 20,
//         fontWeight: "700",
//         color: "#111111",
//         textAlign: "center",
//         marginBottom: 10,
//     },
//     mutedText: {
//         fontSize: 14,
//         lineHeight: 21,
//         color: "#666666",
//         textAlign: "center",
//         marginBottom: 24,
//     },
// });

import { useMemo } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

type OrderItem = {
    productId: string;
    name: string;
    image?: string;
    price: number;
    quantity: number;
};

type DeliveryAddress = {
    fullName: string;
    phone: string;
    addressLine: string;
    city: string;
    state: string;
    postalCode: string;
};

export default function OrderConfirmation() {
    const router = useRouter();

    const params = useLocalSearchParams<{
        items?: string | string[];
        deliveryAddress?: string | string[];
        paymentMethod?: string | string[];
    }>();

    const items = useMemo<OrderItem[]>(() => {
        try {
            if (!params.items || Array.isArray(params.items)) {
                return [];
            }

            const parsed: unknown = JSON.parse(params.items);

            if (!Array.isArray(parsed)) {
                return [];
            }

            return parsed
                .filter((item: any) => {
                    return (
                        item &&
                        typeof item.productId === "string" &&
                        typeof item.name === "string" &&
                        Number.isFinite(Number(item.price)) &&
                        Number(item.price) >= 0 &&
                        Number.isInteger(Number(item.quantity)) &&
                        Number(item.quantity) > 0
                    );
                })
                .map((item: any) => ({
                    productId: item.productId,
                    name: item.name,
                    image:
                        typeof item.image === "string"
                            ? item.image
                            : undefined,
                    price: Number(item.price),
                    quantity: Number(item.quantity),
                }));
        } catch {
            return [];
        }
    }, [params.items]);

    const deliveryAddress = useMemo<DeliveryAddress | null>(() => {
        try {
            if (
                !params.deliveryAddress ||
                Array.isArray(params.deliveryAddress)
            ) {
                return null;
            }

            const parsed = JSON.parse(params.deliveryAddress);

            if (
                !parsed ||
                typeof parsed.fullName !== "string" ||
                typeof parsed.phone !== "string" ||
                typeof parsed.addressLine !== "string" ||
                typeof parsed.city !== "string" ||
                typeof parsed.state !== "string" ||
                typeof parsed.postalCode !== "string"
            ) {
                return null;
            }

            const address: DeliveryAddress = {
                fullName: parsed.fullName.trim(),
                phone: parsed.phone.trim(),
                addressLine: parsed.addressLine.trim(),
                city: parsed.city.trim(),
                state: parsed.state.trim(),
                postalCode: parsed.postalCode.trim(),
            };

            if (
                !address.fullName ||
                !address.phone ||
                !address.addressLine ||
                !address.city ||
                !address.state ||
                !address.postalCode
            ) {
                return null;
            }

            return address;
        } catch {
            return null;
        }
    }, [params.deliveryAddress]);

    const paymentMethod =
        typeof params.paymentMethod === "string" &&
            params.paymentMethod.trim()
            ? params.paymentMethod.trim()
            : "COD";

    const totalAmount = items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const formatPrice = (price: number) =>
        `₹${price.toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        })}`;

    const goToCheckout = () => {
        if (!params.items || Array.isArray(params.items)) {
            router.replace("/checkout");
            return;
        }

        router.push({
            pathname: "/checkout",
            params: {
                items: params.items,
                deliveryAddress: params.deliveryAddress,
                paymentMethod,
                confirm: "true",
            },
        });
    };

    if (items.length === 0 || !deliveryAddress) {
        return (
            <View style={styles.errorContainer}>
                <Text style={styles.errorTitle}>
                    Confirmation details unavailable
                </Text>

                <Text style={styles.mutedText}>
                    Your order or delivery information is missing. Return to
                    checkout and enter your details again.
                </Text>

                <TouchableOpacity
                    style={styles.primaryButton}
                    onPress={() => router.replace("/checkout")}
                    activeOpacity={0.8}
                >
                    <Text style={styles.primaryButtonText}>
                        Return to Checkout
                    </Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.screen}>
            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => router.back()}
                    activeOpacity={0.8}
                >
                    <Text style={styles.backText}>
                        {"‹  Back to Checkout"}
                    </Text>
                </TouchableOpacity>

                <Text style={styles.pageTitle}>Confirm Your Order</Text>

                <Text style={styles.subtitle}>
                    Review your products, delivery details, and payment
                    information before placing your order.
                </Text>

                <View style={styles.notice}>
                    <Text style={styles.noticeTitle}>
                        Please check your details
                    </Text>
                    <Text style={styles.noticeText}>
                        Your order will only be placed after you confirm it.
                    </Text>
                </View>

                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>
                        Order Items ({items.length})
                    </Text>

                    {items.map((item, index) => (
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
                                    Unit price: {formatPrice(item.price)}
                                </Text>

                                <Text style={styles.detailText}>
                                    Quantity: {item.quantity}
                                </Text>

                                <Text style={styles.itemSubtotal}>
                                    Subtotal:{" "}
                                    {formatPrice(item.price * item.quantity)}
                                </Text>
                            </View>
                        </View>
                    ))}

                    <View style={styles.divider} />

                    <View style={styles.totalRow}>
                        <Text style={styles.totalLabel}>Order Total</Text>
                        <Text style={styles.totalAmount}>
                            {formatPrice(totalAmount)}
                        </Text>
                    </View>
                </View>

                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>
                        Delivery Information
                    </Text>

                    <Detail
                        label="Full Name"
                        value={deliveryAddress.fullName}
                    />
                    <Detail
                        label="Phone Number"
                        value={deliveryAddress.phone}
                    />
                    <Detail
                        label="Address"
                        value={deliveryAddress.addressLine}
                    />
                    <Detail label="City" value={deliveryAddress.city} />
                    <Detail label="State" value={deliveryAddress.state} />
                    <Detail
                        label="Postal Code"
                        value={deliveryAddress.postalCode}
                    />
                </View>

                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>
                        Payment Information
                    </Text>

                    <Detail
                        label="Payment Method"
                        value={
                            paymentMethod === "COD"
                                ? "Cash on Delivery"
                                : paymentMethod
                        }
                    />

                    <View style={styles.totalRow}>
                        <Text style={styles.totalLabel}>Amount to Pay</Text>
                        <Text style={styles.totalAmount}>
                            {formatPrice(totalAmount)}
                        </Text>
                    </View>
                </View>

                <TouchableOpacity
                    style={styles.secondaryButton}
                    onPress={() => router.back()}
                    activeOpacity={0.8}
                >
                    <Text style={styles.secondaryButtonText}>
                        Edit Delivery Details
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.primaryButton}
                    onPress={goToCheckout}
                    activeOpacity={0.8}
                >
                    <Text style={styles.primaryButtonText}>
                        Confirm Order · {formatPrice(totalAmount)}
                    </Text>
                </TouchableOpacity>

                <Text style={styles.footerNote}>
                    Please confirm that your product selection and delivery
                    information are correct.
                </Text>
            </ScrollView>
        </View>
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
    screen: {
        flex: 1,
        backgroundColor: "#F8F8F8",
    },
    content: {
        padding: 16,
        paddingBottom: 36,
    },
    backButton: {
        alignSelf: "flex-start",
        paddingVertical: 10,
        marginBottom: 10,
    },
    backText: {
        fontSize: 15,
        fontWeight: "600",
        color: "#111111",
    },
    pageTitle: {
        fontSize: 26,
        fontWeight: "700",
        color: "#111111",
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 14,
        lineHeight: 21,
        color: "#666666",
        marginBottom: 18,
    },
    notice: {
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#D1D5DB",
        borderRadius: 12,
        padding: 15,
        marginBottom: 16,
    },
    noticeTitle: {
        fontSize: 15,
        fontWeight: "700",
        color: "#111111",
        marginBottom: 5,
    },
    noticeText: {
        fontSize: 13,
        lineHeight: 19,
        color: "#555555",
    },
    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: "#EEEEEE",
    },
    sectionTitle: {
        fontSize: 17,
        fontWeight: "700",
        color: "#111111",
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
        backgroundColor: "#F0F0F0",
        alignItems: "center",
        justifyContent: "center",
    },
    placeholderText: {
        fontSize: 11,
        color: "#777777",
    },
    productInfo: {
        flex: 1,
        marginLeft: 12,
        paddingTop: 4,
    },
    productName: {
        fontSize: 15,
        fontWeight: "700",
        color: "#111111",
        marginBottom: 8,
    },
    detailText: {
        fontSize: 13,
        color: "#666666",
        marginBottom: 5,
    },
    itemSubtotal: {
        fontSize: 14,
        fontWeight: "700",
        color: "#111111",
        marginTop: 4,
    },
    divider: {
        height: 1,
        backgroundColor: "#EEEEEE",
        marginVertical: 14,
    },
    totalRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 6,
    },
    totalLabel: {
        fontSize: 15,
        fontWeight: "600",
        color: "#111111",
    },
    totalAmount: {
        fontSize: 20,
        fontWeight: "700",
        color: "#111111",
    },
    detailRow: {
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: "#F0F0F0",
    },
    detailLabel: {
        fontSize: 12,
        color: "#777777",
        marginBottom: 5,
    },
    detailValue: {
        fontSize: 15,
        lineHeight: 21,
        color: "#111111",
        fontWeight: "500",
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
        paddingVertical: 16,
        paddingHorizontal: 12,
        alignItems: "center",
        justifyContent: "center",
    },
    primaryButtonText: {
        color: "#FFFFFF",
        fontSize: 15,
        fontWeight: "700",
        textAlign: "center",
    },
    footerNote: {
        fontSize: 12,
        lineHeight: 18,
        color: "#777777",
        textAlign: "center",
        marginTop: 14,
    },
    errorContainer: {
        flex: 1,
        padding: 24,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#F8F8F8",
    },
    errorTitle: {
        fontSize: 20,
        fontWeight: "700",
        color: "#111111",
        textAlign: "center",
        marginBottom: 10,
    },
    mutedText: {
        fontSize: 14,
        lineHeight: 21,
        color: "#666666",
        textAlign: "center",
        marginBottom: 24,
    },
});
