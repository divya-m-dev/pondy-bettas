

// import { router, useLocalSearchParams } from "expo-router";
// import { useEffect, useState } from "react";
// import * as ImagePicker from "expo-image-picker";
// import { File } from "expo-file-system";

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

// import API_URL from "../../constants/api";

// const categories = [
//     "Fish",
//     "Food",
//     "Plant",
//     "Fish Tank Plant",
//     "Toy",
//     "Accessories",
// ];

// type Product = {
//     _id: string;
//     name: string;
//     category: string;
//     price: number;
//     image: string;
// };

// export default function EditProduct() {
//     const { id } = useLocalSearchParams();

//     const productId = Array.isArray(id) ? id[0] : id;

//     const [name, setName] = useState("");
//     const [price, setPrice] = useState("");
//     const [category, setCategory] = useState("");

//     const [image, setImage] = useState<any>(null);
//     const [existingImage, setExistingImage] = useState("");

//     const [loading, setLoading] = useState(true);
//     const [updating, setUpdating] = useState(false);

//     // --------------------------------
//     // GET PRODUCT
//     // --------------------------------

//     const fetchProduct = async () => {
//         if (!productId) {
//             Alert.alert("Error", "Product ID is missing.");
//             setLoading(false);
//             return;
//         }

//         try {
//             setLoading(true);

//             console.log("API URL:", API_URL);
//             console.log("Fetching product:", productId);

//             const response = await fetch(
//                 `${API_URL}/api/products/${productId}`
//             );

//             const data = await response.json();

//             console.log("GET PRODUCT STATUS:", response.status);
//             console.log("GET PRODUCT RESPONSE:", data);

//             if (!response.ok) {
//                 Alert.alert(
//                     "Error",
//                     data.message || "Failed to load product"
//                 );
//                 return;
//             }

//             /*
//              * Your backend may return:
//              *
//              * { product: {...} }
//              *
//              * so we use data.product.
//              */
//             const product: Product = data.product;

//             if (!product) {
//                 Alert.alert(
//                     "Error",
//                     "Product data was not found."
//                 );
//                 return;
//             }

//             setName(product.name || "");
//             setPrice(String(product.price ?? ""));
//             setCategory(product.category || "");
//             setExistingImage(product.image || "");
//         } catch (error) {
//             console.error("Get product error:", error);

//             Alert.alert(
//                 "Connection Error",
//                 "Unable to connect to the backend server."
//             );
//         } finally {
//             setLoading(false);
//         }
//     };

//     useEffect(() => {
//         fetchProduct();
//     }, [productId]);

//     // --------------------------------
//     // PICK NEW IMAGE
//     // --------------------------------

//     const pickImage = async () => {
//         try {
//             const permission =
//                 await ImagePicker.requestMediaLibraryPermissionsAsync();

//             if (!permission.granted) {
//                 Alert.alert(
//                     "Permission Required",
//                     "Please allow access to your photos."
//                 );
//                 return;
//             }

//             const result =
//                 await ImagePicker.launchImageLibraryAsync({
//                     mediaTypes: ["images"],
//                     allowsEditing: true,
//                     aspect: [1, 1],
//                     quality: 0.8,
//                 });

//             if (!result.canceled) {
//                 const selectedImage = result.assets[0];

//                 console.log(
//                     "Selected image:",
//                     selectedImage.uri
//                 );

//                 setImage(selectedImage);
//             }
//         } catch (error) {
//             console.error("Image picker error:", error);

//             Alert.alert(
//                 "Error",
//                 "Unable to select image."
//             );
//         }
//     };

//     // --------------------------------
//     // UPDATE PRODUCT
//     // --------------------------------

//     const handleUpdateProduct = async () => {
//         if (!productId) {
//             Alert.alert(
//                 "Error",
//                 "Product ID is missing."
//             );
//             return;
//         }

//         if (
//             !name.trim() ||
//             !price.trim() ||
//             !category
//         ) {
//             Alert.alert(
//                 "Error",
//                 "Please fill all fields."
//             );
//             return;
//         }

//         const numericPrice = Number(price);

//         if (
//             Number.isNaN(numericPrice) ||
//             numericPrice < 0
//         ) {
//             Alert.alert(
//                 "Error",
//                 "Please enter a valid price."
//             );
//             return;
//         }

//         try {
//             setUpdating(true);

//             console.log("==============================");
//             console.log("UPDATING PRODUCT");
//             console.log("==============================");
//             console.log("API URL:", API_URL);
//             console.log("Product ID:", productId);
//             console.log("Name:", name);
//             console.log("Price:", numericPrice);
//             console.log("Category:", category);
//             console.log("New image:", image ? "YES" : "NO");

//             const formData = new FormData();

//             formData.append(
//                 "name",
//                 name.trim()
//             );

//             formData.append(
//                 "category",
//                 category
//             );

//             formData.append(
//                 "price",
//                 String(numericPrice)
//             );

//             // --------------------------------
//             // ADD IMAGE ONLY IF CHANGED
//             // --------------------------------

//             if (image) {
//                 console.log(
//                     "Preparing new image:",
//                     image.uri
//                 );

//                 /*
//                  * Expo SDK 57:
//                  * Use File instead of the old
//                  * { uri, name, type } object.
//                  */
//                 const selectedFile = new File(
//                     image.uri
//                 );

//                 formData.append(
//                     "image",
//                     selectedFile as any
//                 );

//                 console.log(
//                     "Image added to FormData"
//                 );
//             }

//             console.log(
//                 "Sending PUT request..."
//             );

//             const response = await fetch(
//                 `${API_URL}/api/products/${productId}`,
//                 {
//                     method: "PUT",
//                     body: formData,
//                 }
//             );

//             const data = await response.json();

//             console.log(
//                 "UPDATE STATUS:",
//                 response.status
//             );

//             console.log(
//                 "UPDATE RESPONSE:",
//                 data
//             );

//             if (!response.ok) {
//                 Alert.alert(
//                     "Update Failed",
//                     data.message ||
//                     "Failed to update product"
//                 );
//                 return;
//             }

//             console.log(
//                 "Product updated successfully"
//             );

//             Alert.alert(
//                 "Success",
//                 "Product updated successfully.",
//                 [
//                     {
//                         text: "OK",
//                         onPress: () => {
//                             /*
//                              * Replace the edit page with
//                              * the products page.
//                              *
//                              * Products page fetches products
//                              * again, so the changed product
//                              * appears immediately.
//                              */
//                             router.replace(
//                                 "/seller/products"
//                             );
//                         },
//                     },
//                 ]
//             );
//         } catch (error) {
//             console.error(
//                 "Update product error:",
//                 error
//             );

//             Alert.alert(
//                 "Connection Error",
//                 "Unable to connect to the backend server."
//             );
//         } finally {
//             setUpdating(false);
//         }
//     };

//     // --------------------------------
//     // LOADING
//     // --------------------------------

//     if (loading) {
//         return (
//             <View
//                 style={
//                     styles.loadingContainer
//                 }
//             >
//                 <ActivityIndicator
//                     size="large"
//                     color="#111111"
//                 />

//                 <Text
//                     style={
//                         styles.loadingText
//                     }
//                 >
//                     Loading product...
//                 </Text>
//             </View>
//         );
//     }

//     // --------------------------------
//     // UI
//     // --------------------------------

//     return (
//         <ScrollView
//             contentContainerStyle={
//                 styles.container
//             }
//             showsVerticalScrollIndicator={false}
//             keyboardShouldPersistTaps="handled"
//         >
//             <View style={styles.form}>

//                 {/* BACK */}

//                 {/* <TouchableOpacity
//                     style={styles.backButton}
//                     onPress={() =>
//                         router.back()
//                     }
//                     disabled={updating}
//                 >
//                     <Text
//                         style={styles.backText}
//                     >
//                         ← Back
//                     </Text>
//                 </TouchableOpacity> */}

//                 {/* TITLE */}

//                 <Text style={styles.title}>
//                     Edit Product
//                 </Text>

//                 <Text
//                     style={styles.subtitle}
//                 >
//                     Update your product details
//                 </Text>

//                 {/* PRODUCT NAME */}

//                 <Text style={styles.label}>
//                     Product Name
//                 </Text>

//                 <TextInput
//                     style={styles.input}
//                     placeholder="Enter product name"
//                     placeholderTextColor="#999999"
//                     value={name}
//                     onChangeText={setName}
//                     editable={!updating}
//                 />

//                 {/* PRICE */}

//                 <Text style={styles.label}>
//                     Price
//                 </Text>

//                 <TextInput
//                     style={styles.input}
//                     placeholder="Enter price"
//                     placeholderTextColor="#999999"
//                     keyboardType="numeric"
//                     value={price}
//                     onChangeText={setPrice}
//                     editable={!updating}
//                 />

//                 {/* IMAGE */}

//                 <Text style={styles.label}>
//                     Product Image
//                 </Text>

//                 <TouchableOpacity
//                     style={styles.uploadButton}
//                     onPress={pickImage}
//                     disabled={updating}
//                     activeOpacity={0.8}
//                 >
//                     <Text
//                         style={
//                             styles.uploadButtonText
//                         }
//                     >
//                         {image
//                             ? "Change Image"
//                             : "Change Product Image"}
//                     </Text>
//                 </TouchableOpacity>

//                 {/* NEW IMAGE */}

//                 {image ? (
//                     <Image
//                         source={{
//                             uri: image.uri,
//                         }}
//                         style={
//                             styles.previewImage
//                         }
//                         resizeMode="cover"
//                     />
//                 ) : existingImage ? (
//                     <Image
//                         source={{
//                             uri: existingImage,
//                         }}
//                         style={
//                             styles.previewImage
//                         }
//                         resizeMode="cover"
//                     />
//                 ) : null}

//                 {/* CATEGORY */}

//                 <Text style={styles.label}>
//                     Category
//                 </Text>

//                 <View
//                     style={
//                         styles.categoryContainer
//                     }
//                 >
//                     {categories.map(
//                         (item) => (
//                             <TouchableOpacity
//                                 key={item}
//                                 style={[
//                                     styles.categoryButton,
//                                     category === item &&
//                                     styles.selectedCategory,
//                                 ]}
//                                 onPress={() =>
//                                     setCategory(item)
//                                 }
//                                 disabled={updating}
//                                 activeOpacity={0.8}
//                             >
//                                 <Text
//                                     style={[
//                                         styles.categoryText,
//                                         category === item &&
//                                         styles.selectedCategoryText,
//                                     ]}
//                                 >
//                                     {item}
//                                 </Text>
//                             </TouchableOpacity>
//                         )
//                     )}
//                 </View>

//                 {/* UPDATE */}

//                 <TouchableOpacity
//                     style={[
//                         styles.updateButton,
//                         updating &&
//                         styles.disabledButton,
//                     ]}
//                     onPress={
//                         handleUpdateProduct
//                     }
//                     disabled={updating}
//                     activeOpacity={0.8}
//                 >
//                     {updating ? (
//                         <>
//                             <ActivityIndicator
//                                 color="#ffffff"
//                                 size="small"
//                             />

//                             <Text
//                                 style={
//                                     styles.updatingText
//                                 }
//                             >
//                                 Updating...
//                             </Text>
//                         </>
//                     ) : (
//                         <Text
//                             style={
//                                 styles.updateButtonText
//                             }
//                         >
//                             Update Product
//                         </Text>
//                     )}
//                 </TouchableOpacity>
//             </View>
//         </ScrollView>
//     );
// }

// // --------------------------------
// // STYLES
// // --------------------------------

// const styles = StyleSheet.create({
//     container: {
//         flexGrow: 1,
//         backgroundColor: "#f8f8f8",
//         padding: 24,
//     },

//     form: {
//         width: "100%",
//         maxWidth: 600,
//         alignSelf: "center",
//         backgroundColor: "#ffffff",
//         borderRadius: 16,
//         padding: 30,
//         borderWidth: 1,
//         borderColor: "#e5e5e5",
//     },

//     backButton: {
//         alignSelf: "flex-start",
//         marginBottom: 20,
//     },

//     backText: {
//         fontSize: 15,
//         fontWeight: "600",
//         color: "#555555",
//     },

//     title: {
//         fontSize: 30,
//         fontWeight: "700",
//         color: "#111111",
//         marginBottom: 6,
//     },

//     subtitle: {
//         fontSize: 15,
//         color: "#666666",
//         marginBottom: 30,
//     },

//     label: {
//         fontSize: 15,
//         fontWeight: "600",
//         color: "#222222",
//         marginBottom: 8,
//         marginTop: 18,
//     },

//     input: {
//         width: "100%",
//         height: 50,
//         borderWidth: 1,
//         borderColor: "#d4d4d4",
//         borderRadius: 9,
//         paddingHorizontal: 14,
//         fontSize: 15,
//         color: "#111111",
//         backgroundColor: "#ffffff",
//     },

//     uploadButton: {
//         width: "100%",
//         height: 50,
//         borderWidth: 1,
//         borderColor: "#111111",
//         borderRadius: 9,
//         justifyContent: "center",
//         alignItems: "center",
//     },

//     uploadButtonText: {
//         color: "#111111",
//         fontSize: 15,
//         fontWeight: "600",
//     },

//     previewImage: {
//         width: "100%",
//         height: 300,
//         borderRadius: 12,
//         marginTop: 14,
//         backgroundColor: "#eeeeee",
//     },

//     categoryContainer: {
//         flexDirection: "row",
//         flexWrap: "wrap",
//         gap: 10,
//     },

//     categoryButton: {
//         borderWidth: 1,
//         borderColor: "#d4d4d4",
//         borderRadius: 20,
//         paddingHorizontal: 15,
//         paddingVertical: 9,
//         backgroundColor: "#ffffff",
//     },

//     selectedCategory: {
//         backgroundColor: "#111111",
//         borderColor: "#111111",
//     },

//     categoryText: {
//         fontSize: 14,
//         color: "#444444",
//         fontWeight: "500",
//     },

//     selectedCategoryText: {
//         color: "#ffffff",
//     },

//     updateButton: {
//         width: "100%",
//         minHeight: 52,
//         backgroundColor: "#111111",
//         borderRadius: 10,
//         justifyContent: "center",
//         alignItems: "center",
//         flexDirection: "row",
//         gap: 10,
//         marginTop: 30,
//     },

//     updateButtonText: {
//         color: "#ffffff",
//         fontSize: 16,
//         fontWeight: "600",
//     },

//     updatingText: {
//         color: "#ffffff",
//         fontSize: 15,
//         fontWeight: "600",
//     },

//     disabledButton: {
//         opacity: 0.6,
//     },

//     loadingContainer: {
//         flex: 1,
//         justifyContent: "center",
//         alignItems: "center",
//         backgroundColor: "#f8f8f8",
//     },

//     loadingText: {
//         marginTop: 12,
//         color: "#666666",
//     },
// });

// import { router, useLocalSearchParams } from "expo-router";
// import { useCallback, useEffect, useState } from "react";
// import * as ImagePicker from "expo-image-picker";
// import { File } from "expo-file-system";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import {
//     ActivityIndicator,
//     Alert,
//     Image,
//     KeyboardAvoidingView,
//     Platform,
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

// type Category = {
//     _id: string;
//     name: string;
//     description?: string;
//     isActive: boolean;
// };

// type Product = {
//     _id: string;
//     name: string;
//     category: string;
//     price: number;
//     image: string;
// };

// export default function EditProduct() {
//     const { id } = useLocalSearchParams<{ id: string | string[] }>();
//     const productId = Array.isArray(id) ? id[0] : id;

//     const [name, setName] = useState("");
//     const [price, setPrice] = useState("");
//     const [category, setCategory] = useState("");

//     const [image, setImage] =
//         useState<ImagePicker.ImagePickerAsset | null>(null);
//     const [existingImage, setExistingImage] = useState("");

//     const [categories, setCategories] = useState<Category[]>([]);
//     const [loading, setLoading] = useState(true);
//     const [loadingCategories, setLoadingCategories] = useState(true);
//     const [refreshing, setRefreshing] = useState(false);
//     const [updating, setUpdating] = useState(false);

//     const baseUrl = API_URL.trim().replace(/\/+$/, "");

//     const readResponse = async (response: Response) => {
//         const text = await response.text();

//         if (!text.trim()) {
//             return {};
//         }

//         try {
//             return JSON.parse(text);
//         } catch {
//             throw new Error(
//                 `Unexpected server response (HTTP ${response.status}).`
//             );
//         }
//     };

//     const handleSessionExpired = () => {
//         void AsyncStorage.multiRemove(["token", "role"]);
//         Alert.alert(
//             "Login Required",
//             "Your session has expired. Please log in again.",
//             [
//                 {
//                     text: "OK",
//                     onPress: () => router.replace("/auth/login"),
//                 },
//             ]
//         );
//     };

//     const fetchCategories = useCallback(async () => {
//         try {
//             if (!baseUrl) {
//                 throw new Error("Backend URL is not configured.");
//             }

//             const response = await fetch(`${baseUrl}/api/categories`);
//             const data = await readResponse(response);

//             if (!response.ok) {
//                 throw new Error(
//                     data.message || "Failed to load categories."
//                 );
//             }

//             const receivedCategories = Array.isArray(data.categories)
//                 ? data.categories
//                 : [];

//             const activeCategories: Category[] = receivedCategories.filter(
//                 (item: any) =>
//                     item &&
//                     typeof item._id === "string" &&
//                     typeof item.name === "string" &&
//                     item.name.trim().length > 0 &&
//                     item.isActive !== false
//             );

//             setCategories(activeCategories);

//             // Keep the product's existing category available even if
//             // it was deactivated, so an unrelated edit won't erase it.
//             setCategory((current) => {
//                 if (
//                     current &&
//                     !activeCategories.some(
//                         (item) => item.name === current
//                     )
//                 ) {
//                     return current;
//                 }

//                 return current;
//             });
//         } catch (error) {
//             console.error("Fetch categories error:", error);

//             Alert.alert(
//                 "Category Loading Error",
//                 error instanceof Error
//                     ? error.message
//                     : "Unable to load categories."
//             );
//         } finally {
//             setLoadingCategories(false);
//         }
//     }, [baseUrl]);

//     const fetchProduct = useCallback(async () => {
//         if (!productId) {
//             setLoading(false);
//             Alert.alert("Error", "Product ID is missing.");
//             return;
//         }

//         try {
//             setLoading(true);

//             if (!baseUrl) {
//                 throw new Error("Backend URL is not configured.");
//             }

//             const response = await fetch(
//                 `${baseUrl}/api/products/${encodeURIComponent(productId)}`
//             );

//             const data = await readResponse(response);

//             if (response.status === 401 || response.status === 403) {
//                 handleSessionExpired();
//                 return;
//             }

//             if (!response.ok) {
//                 throw new Error(
//                     data.message || "Failed to load product."
//                 );
//             }

//             const product: Product | undefined =
//                 data.product || data;

//             if (
//                 !product ||
//                 typeof product.name !== "string" ||
//                 typeof product.category !== "string"
//             ) {
//                 throw new Error("Product data was not found.");
//             }

//             setName(product.name);
//             setPrice(String(product.price ?? ""));
//             setCategory(product.category);
//             setExistingImage(
//                 typeof product.image === "string" ? product.image : ""
//             );
//             setImage(null);
//         } catch (error) {
//             console.error("Get product error:", error);

//             Alert.alert(
//                 "Error",
//                 error instanceof Error
//                     ? error.message
//                     : "Unable to load product."
//             );
//         } finally {
//             setLoading(false);
//         }
//     }, [baseUrl, productId]);

//     useEffect(() => {
//         void fetchProduct();
//         void fetchCategories();
//     }, [fetchProduct, fetchCategories]);

//     const onRefresh = async () => {
//         setRefreshing(true);

//         try {
//             await Promise.all([fetchProduct(), fetchCategories()]);
//         } finally {
//             setRefreshing(false);
//         }
//     };

//     const pickImage = async () => {
//         if (updating) return;

//         try {
//             const permission =
//                 await ImagePicker.requestMediaLibraryPermissionsAsync();

//             if (!permission.granted) {
//                 Alert.alert(
//                     "Permission Required",
//                     "Please allow access to your photos."
//                 );
//                 return;
//             }

//             const result = await ImagePicker.launchImageLibraryAsync({
//                 mediaTypes: ["images"],
//                 allowsEditing: true,
//                 aspect: [1, 1],
//                 quality: 0.8,
//             });

//             if (!result.canceled && result.assets.length > 0) {
//                 const selectedImage = result.assets[0];

//                 if (
//                     selectedImage.fileSize != null &&
//                     selectedImage.fileSize > 10 * 1024 * 1024
//                 ) {
//                     Alert.alert(
//                         "Image Too Large",
//                         "Please select an image smaller than 10 MB."
//                     );
//                     return;
//                 }

//                 setImage(selectedImage);
//             }
//         } catch (error) {
//             console.error("Image picker error:", error);

//             Alert.alert("Error", "Unable to select image.");
//         }
//     };

//     const handleUpdateProduct = async () => {
//         if (updating) return;

//         if (!productId) {
//             Alert.alert("Error", "Product ID is missing.");
//             return;
//         }

//         const trimmedName = name.trim();
//         const trimmedPrice = price.trim();

//         if (!trimmedName) {
//             Alert.alert("Validation Error", "Please enter a product name.");
//             return;
//         }

//         if (trimmedName.length < 2 || trimmedName.length > 100) {
//             Alert.alert(
//                 "Invalid Product Name",
//                 "The product name must be between 2 and 100 characters."
//             );
//             return;
//         }

//         if (!trimmedPrice) {
//             Alert.alert("Validation Error", "Please enter a price.");
//             return;
//         }

//         if (!/^\d+(\.\d{1,2})?$/.test(trimmedPrice)) {
//             Alert.alert(
//                 "Invalid Price",
//                 "Enter a valid price with up to two decimal places."
//             );
//             return;
//         }

//         const numericPrice = Number(trimmedPrice);

//         if (
//             !Number.isFinite(numericPrice) ||
//             numericPrice <= 0 ||
//             numericPrice > 1_000_000_000
//         ) {
//             Alert.alert(
//                 "Invalid Price",
//                 "Enter a price greater than zero and within the allowed limit."
//             );
//             return;
//         }

//         if (!category.trim()) {
//             Alert.alert(
//                 "Validation Error",
//                 "Please select a product category."
//             );
//             return;
//         }

//         const selectedCategory = categories.find(
//             (item) => item.name === category && item.isActive !== false
//         );

//         if (!selectedCategory) {
//             Alert.alert(
//                 "Category Unavailable",
//                 "Please select an active category."
//             );
//             return;
//         }

//         try {
//             setUpdating(true);

//             const token = (await AsyncStorage.getItem("token"))?.trim();

//             if (!token) {
//                 handleSessionExpired();
//                 return;
//             }

//             if (!baseUrl) {
//                 throw new Error("Backend URL is not configured.");
//             }

//             const formData = new FormData();

//             formData.append("name", trimmedName);
//             formData.append("category", selectedCategory.name);
//             formData.append("price", String(numericPrice));

//             if (image) {
//                 if (Platform.OS === "web") {
//                     const imageResponse = await fetch(image.uri);

//                     if (!imageResponse.ok) {
//                         throw new Error("Unable to read the selected image.");
//                     }

//                     const blob = await imageResponse.blob();

//                     formData.append(
//                         "image",
//                         blob,
//                         image.fileName || "product-image.jpg"
//                     );
//                 } else {
//                     const selectedFile = new File(image.uri);
//                     formData.append("image", selectedFile as any);
//                 }
//             }

//             const response = await fetch(
//                 `${baseUrl}/api/products/${encodeURIComponent(productId)}`,
//                 {
//                     method: "PUT",
//                     headers: {
//                         Authorization: `Bearer ${token}`,
//                     },
//                     body: formData,
//                 }
//             );

//             const data = await readResponse(response);

//             if (response.status === 401 || response.status === 403) {
//                 handleSessionExpired();
//                 return;
//             }

//             if (!response.ok) {
//                 throw new Error(
//                     data.message || "Failed to update product."
//                 );
//             }

//             Alert.alert(
//                 "Success",
//                 "Product updated successfully.",
//                 [
//                     {
//                         text: "OK",
//                         onPress: () =>
//                             router.replace("/seller/products"),
//                     },
//                 ]
//             );
//         } catch (error) {
//             console.error("Update product error:", error);

//             Alert.alert(
//                 "Update Failed",
//                 error instanceof Error
//                     ? error.message
//                     : "Unable to connect to the backend server."
//             );
//         } finally {
//             setUpdating(false);
//         }
//     };

//     if (loading) {
//         return (
//             <SafeAreaView style={styles.safeArea}>
//                 <View style={styles.loadingContainer}>
//                     <ActivityIndicator size="large" color="#111111" />
//                     <Text style={styles.loadingText}>
//                         Loading product...
//                     </Text>
//                 </View>
//             </SafeAreaView>
//         );
//     }

//     return (
//         <SafeAreaView style={styles.safeArea}>
//             <KeyboardAvoidingView
//                 style={styles.keyboardContainer}
//                 behavior={Platform.OS === "ios" ? "padding" : "height"}
//             >
//                 <ScrollView
//                     contentContainerStyle={styles.container}
//                     showsVerticalScrollIndicator={false}
//                     keyboardShouldPersistTaps="handled"
//                     refreshControl={
//                         <RefreshControl
//                             refreshing={refreshing}
//                             onRefresh={onRefresh}
//                         />
//                     }
//                 >
//                     <View style={styles.form}>
//                         <Text style={styles.title}>Edit Product</Text>

//                         <Text style={styles.subtitle}>
//                             Update your product details
//                         </Text>

//                         <Text style={styles.label}>Product Name</Text>
//                         <TextInput
//                             style={styles.input}
//                             placeholder="Enter product name"
//                             placeholderTextColor="#999999"
//                             value={name}
//                             onChangeText={setName}
//                             maxLength={100}
//                             editable={!updating}
//                             returnKeyType="next"
//                         />

//                         <Text style={styles.label}>Price</Text>
//                         <TextInput
//                             style={styles.input}
//                             placeholder="Enter price"
//                             placeholderTextColor="#999999"
//                             keyboardType="decimal-pad"
//                             value={price}
//                             onChangeText={setPrice}
//                             editable={!updating}
//                             returnKeyType="done"
//                         />

//                         <Text style={styles.label}>Product Image</Text>
//                         <TouchableOpacity
//                             style={[
//                                 styles.uploadButton,
//                                 updating && styles.disabledButton,
//                             ]}
//                             onPress={pickImage}
//                             disabled={updating}
//                             activeOpacity={0.8}
//                         >
//                             <Text style={styles.uploadButtonText}>
//                                 {image
//                                     ? "Change Image"
//                                     : "Change Product Image"}
//                             </Text>
//                         </TouchableOpacity>

//                         {image ? (
//                             <Image
//                                 source={{ uri: image.uri }}
//                                 style={styles.previewImage}
//                                 resizeMode="cover"
//                             />
//                         ) : existingImage ? (
//                             <Image
//                                 source={{ uri: existingImage }}
//                                 style={styles.previewImage}
//                                 resizeMode="cover"
//                             />
//                         ) : null}

//                         <Text style={styles.label}>Category</Text>

//                         {loadingCategories ? (
//                             <View style={styles.categoryMessage}>
//                                 <ActivityIndicator
//                                     size="small"
//                                     color="#111111"
//                                 />
//                                 <Text style={styles.categoryMessageText}>
//                                     Loading categories...
//                                 </Text>
//                             </View>
//                         ) : (
//                             <View style={styles.categoryContainer}>
//                                 {categories.map((item) => (
//                                     <TouchableOpacity
//                                         key={item._id}
//                                         style={[
//                                             styles.categoryButton,
//                                             category === item.name &&
//                                             styles.selectedCategory,
//                                         ]}
//                                         onPress={() =>
//                                             setCategory(item.name)
//                                         }
//                                         disabled={updating}
//                                         activeOpacity={0.8}
//                                     >
//                                         <Text
//                                             style={[
//                                                 styles.categoryText,
//                                                 category === item.name &&
//                                                 styles.selectedCategoryText,
//                                             ]}
//                                         >
//                                             {item.name}
//                                         </Text>
//                                     </TouchableOpacity>
//                                 ))}

//                                 {categories.length === 0 && (
//                                     <Text style={styles.categoryMessageText}>
//                                         No active categories found. Add or
//                                         activate a category first.
//                                     </Text>
//                                 )}
//                             </View>
//                         )}

//                         <TouchableOpacity
//                             style={[
//                                 styles.updateButton,
//                                 (updating ||
//                                     loadingCategories ||
//                                     categories.length === 0) &&
//                                 styles.disabledButton,
//                             ]}
//                             onPress={() => void handleUpdateProduct()}
//                             disabled={
//                                 updating ||
//                                 loadingCategories ||
//                                 categories.length === 0
//                             }
//                             activeOpacity={0.8}
//                         >
//                             {updating ? (
//                                 <>
//                                     <ActivityIndicator
//                                         color="#ffffff"
//                                         size="small"
//                                     />
//                                     <Text style={styles.updatingText}>
//                                         Updating...
//                                     </Text>
//                                 </>
//                             ) : (
//                                 <Text style={styles.updateButtonText}>
//                                     Update Product
//                                 </Text>
//                             )}
//                         </TouchableOpacity>
//                     </View>
//                 </ScrollView>
//             </KeyboardAvoidingView>
//         </SafeAreaView>
//     );
// }

// const styles = StyleSheet.create({
//     safeArea: {
//         flex: 1,
//         backgroundColor: "#f8f8f8",
//     },
//     keyboardContainer: {
//         flex: 1,
//     },
//     container: {
//         flexGrow: 1,
//         backgroundColor: "#f8f8f8",
//         padding: 24,
//     },
//     form: {
//         width: "100%",
//         maxWidth: 600,
//         alignSelf: "center",
//         backgroundColor: "#ffffff",
//         borderRadius: 16,
//         padding: 30,
//         borderWidth: 1,
//         borderColor: "#e5e5e5",
//     },
//     title: {
//         fontSize: 30,
//         fontWeight: "700",
//         color: "#111111",
//         marginBottom: 6,
//     },
//     subtitle: {
//         fontSize: 15,
//         color: "#666666",
//         marginBottom: 30,
//     },
//     label: {
//         fontSize: 15,
//         fontWeight: "600",
//         color: "#222222",
//         marginBottom: 8,
//         marginTop: 18,
//     },
//     input: {
//         width: "100%",
//         height: 50,
//         borderWidth: 1,
//         borderColor: "#d4d4d4",
//         borderRadius: 9,
//         paddingHorizontal: 14,
//         fontSize: 15,
//         color: "#111111",
//         backgroundColor: "#ffffff",
//     },
//     uploadButton: {
//         width: "100%",
//         height: 50,
//         borderWidth: 1,
//         borderColor: "#111111",
//         borderRadius: 9,
//         justifyContent: "center",
//         alignItems: "center",
//     },
//     uploadButtonText: {
//         color: "#111111",
//         fontSize: 15,
//         fontWeight: "600",
//     },
//     previewImage: {
//         width: "100%",
//         height: 300,
//         borderRadius: 12,
//         marginTop: 14,
//         backgroundColor: "#eeeeee",
//     },
//     categoryContainer: {
//         flexDirection: "row",
//         flexWrap: "wrap",
//         gap: 10,
//     },
//     categoryButton: {
//         borderWidth: 1,
//         borderColor: "#d4d4d4",
//         borderRadius: 20,
//         paddingHorizontal: 15,
//         paddingVertical: 9,
//         backgroundColor: "#ffffff",
//     },
//     selectedCategory: {
//         backgroundColor: "#111111",
//         borderColor: "#111111",
//     },
//     categoryText: {
//         fontSize: 14,
//         color: "#444444",
//         fontWeight: "500",
//     },
//     selectedCategoryText: {
//         color: "#ffffff",
//     },
//     categoryMessage: {
//         flexDirection: "row",
//         alignItems: "center",
//         gap: 10,
//         paddingVertical: 12,
//     },
//     categoryMessageText: {
//         fontSize: 14,
//         color: "#666666",
//     },
//     updateButton: {
//         width: "100%",
//         minHeight: 52,
//         backgroundColor: "#111111",
//         borderRadius: 10,
//         justifyContent: "center",
//         alignItems: "center",
//         flexDirection: "row",
//         gap: 10,
//         marginTop: 30,
//     },
//     updateButtonText: {
//         color: "#ffffff",
//         fontSize: 16,
//         fontWeight: "600",
//     },
//     updatingText: {
//         color: "#ffffff",
//         fontSize: 15,
//         fontWeight: "600",
//     },
//     disabledButton: {
//         opacity: 0.6,
//     },
//     loadingContainer: {
//         flex: 1,
//         justifyContent: "center",
//         alignItems: "center",
//         backgroundColor: "#f8f8f8",
//     },
//     loadingText: {
//         marginTop: 12,
//         color: "#666666",
//     },
// });

import { router, useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import * as ImagePicker from "expo-image-picker";
import { File } from "expo-file-system";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
    ActivityIndicator,
    Alert,
    Image,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import API_URL from "../../constants/api";

type Category = {
    _id: string;
    name: string;
    description?: string;
    isActive: boolean;
};

type Product = {
    _id: string;
    name: string;
    category: string;
    price: number;
    image?: string;
};

export default function EditProduct() {
    const { id } = useLocalSearchParams<{ id: string | string[] }>();
    const productId = Array.isArray(id) ? id[0] : id;

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("");
    const [originalCategory, setOriginalCategory] = useState("");

    const [image, setImage] =
        useState<ImagePicker.ImagePickerAsset | null>(null);
    const [existingImage, setExistingImage] = useState("");

    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [loadingCategories, setLoadingCategories] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [updating, setUpdating] = useState(false);
    const [productError, setProductError] = useState("");
    const [categoryError, setCategoryError] = useState("");

    const baseUrl = API_URL.trim().replace(/\/+$/, "");

    const readResponse = async (response: Response): Promise<any> => {
        const text = await response.text();

        if (!text.trim()) {
            return {};
        }

        try {
            return JSON.parse(text);
        } catch {
            throw new Error(
                `Unexpected server response (HTTP ${response.status}).`
            );
        }
    };

    const handleSessionExpired = useCallback(() => {
        void AsyncStorage.multiRemove(["token", "role"]);

        Alert.alert(
            "Login Required",
            "Your session has expired. Please log in again.",
            [
                {
                    text: "OK",
                    onPress: () => router.replace("/auth/login"),
                },
            ]
        );
    }, []);

    const fetchCategories = useCallback(async () => {
        setLoadingCategories(true);
        setCategoryError("");

        try {
            if (!baseUrl) {
                throw new Error("Backend URL is not configured.");
            }

            const response = await fetch(`${baseUrl}/api/categories`);
            const data = await readResponse(response);

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to load categories."
                );
            }

            const receivedCategories = Array.isArray(data.categories)
                ? data.categories
                : [];

            const activeCategories: Category[] = receivedCategories.filter(
                (item: any) =>
                    item &&
                    typeof item._id === "string" &&
                    typeof item.name === "string" &&
                    item.name.trim().length > 0 &&
                    item.isActive !== false
            );

            setCategories(activeCategories);
        } catch (error) {
            console.error("Fetch categories error:", error);
            setCategoryError(
                error instanceof Error
                    ? error.message
                    : "Unable to load categories."
            );
        } finally {
            setLoadingCategories(false);
        }
    }, [baseUrl]);

    const fetchProduct = useCallback(async () => {
        if (!productId) {
            setProductError("Product ID is missing.");
            setLoading(false);
            return;
        }

        setLoading(true);
        setProductError("");

        try {
            if (!baseUrl) {
                throw new Error("Backend URL is not configured.");
            }

            const response = await fetch(
                `${baseUrl}/api/products/${encodeURIComponent(productId)}`
            );

            const data = await readResponse(response);

            if (response.status === 401 || response.status === 403) {
                handleSessionExpired();
                return;
            }

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to load product."
                );
            }

            const product: Product | undefined = data.product || data;

            if (
                !product ||
                typeof product.name !== "string" ||
                typeof product.category !== "string"
            ) {
                throw new Error("Product data was not found.");
            }

            setName(product.name);
            setPrice(String(product.price ?? ""));
            setCategory(product.category);
            setOriginalCategory(product.category);
            setExistingImage(
                typeof product.image === "string" ? product.image : ""
            );
            setImage(null);
        } catch (error) {
            console.error("Get product error:", error);
            setProductError(
                error instanceof Error
                    ? error.message
                    : "Unable to load product."
            );
        } finally {
            setLoading(false);
        }
    }, [baseUrl, productId, handleSessionExpired]);

    useEffect(() => {
        void fetchProduct();
        void fetchCategories();
    }, [fetchProduct, fetchCategories]);

    const onRefresh = async () => {
        setRefreshing(true);

        try {
            await Promise.all([fetchProduct(), fetchCategories()]);
        } finally {
            setRefreshing(false);
        }
    };

    const pickImage = async () => {
        if (updating) return;

        try {
            const permission =
                await ImagePicker.requestMediaLibraryPermissionsAsync();

            if (!permission.granted) {
                Alert.alert(
                    "Permission Required",
                    "Please allow access to your photos."
                );
                return;
            }

            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ["images"],
                allowsEditing: true,
                aspect: [1, 1],
                quality: 0.8,
            });

            if (!result.canceled && result.assets.length > 0) {
                const selectedImage = result.assets[0];

                if (
                    selectedImage.fileSize != null &&
                    selectedImage.fileSize > 10 * 1024 * 1024
                ) {
                    Alert.alert(
                        "Image Too Large",
                        "Please select an image smaller than 10 MB."
                    );
                    return;
                }

                setImage(selectedImage);
            }
        } catch (error) {
            console.error("Image picker error:", error);
            Alert.alert("Error", "Unable to select image.");
        }
    };

    const handleUpdateProduct = async () => {
        if (updating) return;

        if (!productId) {
            Alert.alert("Error", "Product ID is missing.");
            return;
        }

        const trimmedName = name.trim();
        const trimmedPrice = price.trim();

        if (!trimmedName) {
            Alert.alert("Validation Error", "Please enter a product name.");
            return;
        }

        if (trimmedName.length < 2 || trimmedName.length > 100) {
            Alert.alert(
                "Invalid Product Name",
                "The product name must be between 2 and 100 characters."
            );
            return;
        }

        if (!trimmedPrice) {
            Alert.alert("Validation Error", "Please enter a price.");
            return;
        }

        if (!/^\d+(\.\d{1,2})?$/.test(trimmedPrice)) {
            Alert.alert(
                "Invalid Price",
                "Enter a valid price with up to two decimal places."
            );
            return;
        }

        const numericPrice = Number(trimmedPrice);

        if (
            !Number.isFinite(numericPrice) ||
            numericPrice <= 0 ||
            numericPrice > 1_000_000_000
        ) {
            Alert.alert(
                "Invalid Price",
                "Enter a price greater than zero and within the allowed limit."
            );
            return;
        }

        if (!category.trim()) {
            Alert.alert(
                "Validation Error",
                "Please select a product category."
            );
            return;
        }

        const selectedCategory = categories.find(
            (item) => item.name === category && item.isActive !== false
        );

        // Allow the original category if it has since been deactivated.
        // A different category must be active.
        const keepingOriginalInactiveCategory =
            category === originalCategory &&
            !categories.some((item) => item.name === originalCategory);

        if (!selectedCategory && !keepingOriginalInactiveCategory) {
            Alert.alert(
                "Category Unavailable",
                "Please select an active category."
            );
            return;
        }

        Keyboard.dismiss();

        try {
            setUpdating(true);

            const token = (await AsyncStorage.getItem("token"))?.trim();

            if (!token) {
                handleSessionExpired();
                return;
            }

            if (!baseUrl) {
                throw new Error("Backend URL is not configured.");
            }

            const formData = new FormData();

            formData.append("name", trimmedName);
            formData.append("category", category);
            formData.append("price", String(numericPrice));

            if (image) {
                if (Platform.OS === "web") {
                    const imageResponse = await fetch(image.uri);

                    if (!imageResponse.ok) {
                        throw new Error("Unable to read the selected image.");
                    }

                    const blob = await imageResponse.blob();

                    formData.append(
                        "image",
                        blob,
                        image.fileName || "product-image.jpg"
                    );
                } else {
                    const selectedFile = new File(image.uri);
                    formData.append("image", selectedFile as any);
                }
            }

            const response = await fetch(
                `${baseUrl}/api/products/${encodeURIComponent(productId)}`,
                {
                    method: "PUT",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                    body: formData,
                }
            );

            const data = await readResponse(response);

            if (response.status === 401 || response.status === 403) {
                handleSessionExpired();
                return;
            }

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to update product."
                );
            }

            router.replace("/seller/products");
        } catch (error) {
            console.error("Update product error:", error);

            Alert.alert(
                "Update Failed",
                error instanceof Error
                    ? error.message
                    : "Unable to connect to the backend server."
            );
        } finally {
            setUpdating(false);
        }
    };

    if (loading) {
        return (
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#111111" />
                    <Text style={styles.loadingText}>
                        Loading product...
                    </Text>
                </View>
            </SafeAreaView>
        );
    }

    if (productError) {
        return (
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.loadingContainer}>
                    <Text style={styles.errorText}>{productError}</Text>
                    <TouchableOpacity
                        style={styles.updateButton}
                        onPress={() => void fetchProduct()}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.updateButtonText}>
                            Try Again
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => router.replace("/seller/products")}
                    >
                        <Text style={styles.backButtonText}>
                            Back to Products
                        </Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
    }

    // Include the existing category if it is no longer active.
    // This lets the seller keep it while editing other product details.
    const displayedCategories: Category[] = [...categories];

    if (
        originalCategory &&
        !categories.some((item) => item.name === originalCategory)
    ) {
        displayedCategories.push({
            _id: `existing-${originalCategory}`,
            name: originalCategory,
            isActive: false,
        });
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            <KeyboardAvoidingView
                style={styles.keyboardContainer}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
            >
                <ScrollView
                    contentContainerStyle={styles.container}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                    keyboardDismissMode={
                        Platform.OS === "ios" ? "interactive" : "on-drag"
                    }
                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={onRefresh}
                        />
                    }
                >
                    <View style={styles.form}>
                        <Text style={styles.title}>Edit Product</Text>

                        <Text style={styles.subtitle}>
                            Update your product details
                        </Text>

                        <Text style={styles.label}>Product Name</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Enter product name"
                            placeholderTextColor="#999999"
                            value={name}
                            onChangeText={setName}
                            maxLength={100}
                            editable={!updating}
                            returnKeyType="next"
                        />

                        <Text style={styles.label}>Price</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Enter price"
                            placeholderTextColor="#999999"
                            keyboardType="decimal-pad"
                            value={price}
                            onChangeText={setPrice}
                            editable={!updating}
                            returnKeyType="done"
                        />

                        <Text style={styles.label}>Product Image</Text>
                        <TouchableOpacity
                            style={[
                                styles.uploadButton,
                                updating && styles.disabledButton,
                            ]}
                            onPress={() => void pickImage()}
                            disabled={updating}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.uploadButtonText}>
                                {image
                                    ? "Change Image"
                                    : "Change Product Image"}
                            </Text>
                        </TouchableOpacity>

                        {image ? (
                            <Image
                                source={{ uri: image.uri }}
                                style={styles.previewImage}
                                resizeMode="cover"
                            />
                        ) : existingImage ? (
                            <Image
                                source={{ uri: existingImage }}
                                style={styles.previewImage}
                                resizeMode="cover"
                            />
                        ) : null}

                        <Text style={styles.label}>Category</Text>

                        {loadingCategories ? (
                            <View style={styles.categoryMessage}>
                                <ActivityIndicator
                                    size="small"
                                    color="#111111"
                                />
                                <Text style={styles.categoryMessageText}>
                                    Loading categories...
                                </Text>
                            </View>
                        ) : categoryError ? (
                            <View style={styles.categoryErrorContainer}>
                                <Text style={styles.errorText}>
                                    {categoryError}
                                </Text>
                                <TouchableOpacity
                                    onPress={() => void fetchCategories()}
                                    disabled={updating}
                                >
                                    <Text style={styles.retryText}>
                                        Retry loading categories
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        ) : (
                            <View style={styles.categoryContainer}>
                                {displayedCategories.map((item) => (
                                    <TouchableOpacity
                                        key={item._id}
                                        style={[
                                            styles.categoryButton,
                                            category === item.name &&
                                            styles.selectedCategory,
                                        ]}
                                        onPress={() => setCategory(item.name)}
                                        disabled={updating}
                                        activeOpacity={0.8}
                                    >
                                        <Text
                                            style={[
                                                styles.categoryText,
                                                category === item.name &&
                                                styles.selectedCategoryText,
                                            ]}
                                        >
                                            {item.name}
                                            {!item.isActive
                                                ? " (Current)"
                                                : ""}
                                        </Text>
                                    </TouchableOpacity>
                                ))}

                                {displayedCategories.length === 0 && (
                                    <Text style={styles.categoryMessageText}>
                                        No active categories found. Add or
                                        activate a category first.
                                    </Text>
                                )}
                            </View>
                        )}

                        <TouchableOpacity
                            style={[
                                styles.updateButton,
                                (updating ||
                                    loadingCategories ||
                                    Boolean(categoryError) ||
                                    displayedCategories.length === 0) &&
                                styles.disabledButton,
                            ]}
                            onPress={() => void handleUpdateProduct()}
                            disabled={
                                updating ||
                                loadingCategories ||
                                Boolean(categoryError) ||
                                displayedCategories.length === 0
                            }
                            activeOpacity={0.8}
                        >
                            {updating ? (
                                <>
                                    <ActivityIndicator
                                        color="#ffffff"
                                        size="small"
                                    />
                                    <Text style={styles.updatingText}>
                                        Updating...
                                    </Text>
                                </>
                            ) : (
                                <Text style={styles.updateButtonText}>
                                    Update Product
                                </Text>
                            )}
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#f8f8f8",
    },
    keyboardContainer: {
        flex: 1,
    },
    container: {
        flexGrow: 1,
        backgroundColor: "#f8f8f8",
        padding: 24,
    },
    form: {
        width: "100%",
        maxWidth: 600,
        alignSelf: "center",
        backgroundColor: "#ffffff",
        borderRadius: 16,
        padding: 30,
        borderWidth: 1,
        borderColor: "#e5e5e5",
    },
    title: {
        fontSize: 30,
        fontWeight: "700",
        color: "#111111",
        marginBottom: 6,
    },
    subtitle: {
        fontSize: 15,
        color: "#666666",
        marginBottom: 30,
    },
    label: {
        fontSize: 15,
        fontWeight: "600",
        color: "#222222",
        marginBottom: 8,
        marginTop: 18,
    },
    input: {
        width: "100%",
        height: 50,
        borderWidth: 1,
        borderColor: "#d4d4d4",
        borderRadius: 9,
        paddingHorizontal: 14,
        fontSize: 15,
        color: "#111111",
        backgroundColor: "#ffffff",
    },
    uploadButton: {
        width: "100%",
        height: 50,
        borderWidth: 1,
        borderColor: "#111111",
        borderRadius: 9,
        justifyContent: "center",
        alignItems: "center",
    },
    uploadButtonText: {
        color: "#111111",
        fontSize: 15,
        fontWeight: "600",
    },
    previewImage: {
        width: "100%",
        height: 300,
        borderRadius: 12,
        marginTop: 14,
        backgroundColor: "#eeeeee",
    },
    categoryContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10,
    },
    categoryButton: {
        borderWidth: 1,
        borderColor: "#d4d4d4",
        borderRadius: 20,
        paddingHorizontal: 15,
        paddingVertical: 9,
        backgroundColor: "#ffffff",
    },
    selectedCategory: {
        backgroundColor: "#111111",
        borderColor: "#111111",
    },
    categoryText: {
        fontSize: 14,
        color: "#444444",
        fontWeight: "500",
    },
    selectedCategoryText: {
        color: "#ffffff",
    },
    categoryMessage: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        paddingVertical: 12,
    },
    categoryMessageText: {
        fontSize: 14,
        color: "#666666",
    },
    categoryErrorContainer: {
        gap: 10,
        paddingVertical: 12,
    },
    retryText: {
        color: "#111111",
        fontSize: 14,
        fontWeight: "600",
        textDecorationLine: "underline",
    },
    updateButton: {
        width: "100%",
        minHeight: 52,
        backgroundColor: "#111111",
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "row",
        gap: 10,
        marginTop: 30,
    },
    updateButtonText: {
        color: "#ffffff",
        fontSize: 16,
        fontWeight: "600",
    },
    updatingText: {
        color: "#ffffff",
        fontSize: 15,
        fontWeight: "600",
    },
    disabledButton: {
        opacity: 0.6,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 24,
        backgroundColor: "#f8f8f8",
    },
    loadingText: {
        marginTop: 12,
        color: "#666666",
    },
    errorText: {
        color: "#b42318",
        fontSize: 14,
        textAlign: "center",
    },
    backButton: {
        padding: 12,
        marginTop: 8,
    },
    backButtonText: {
        color: "#111111",
        fontSize: 15,
        fontWeight: "600",
    },
});
