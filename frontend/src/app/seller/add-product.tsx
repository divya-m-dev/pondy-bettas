

// import { useEffect, useState, useCallback } from "react";
// import * as ImagePicker from "expo-image-picker";
// import { File } from "expo-file-system";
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
// import { router } from "expo-router";
// import { SafeAreaView } from "react-native-safe-area-context";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import API_URL from "../../constants/api";

// type Category = {
//     _id: string;
//     name: string;
//     description?: string;
//     isActive: boolean;
// };

// export default function AddProduct() {
//     const [name, setName] = useState("");
//     const [price, setPrice] = useState("");
//     const [image, setImage] = useState<ImagePicker.ImagePickerAsset | null>(null);
//     const [category, setCategory] = useState("");

//     const [categories, setCategories] = useState<Category[]>([]);
//     const [loadingCategories, setLoadingCategories] = useState(true);
//     const [saving, setSaving] = useState(false);
//     const [refreshing, setRefreshing] = useState(false);

//     const fetchCategories = useCallback(async () => {
//         try {
//             const response = await fetch(`${API_URL}/api/categories`);
//             const responseText = await response.text();

//             let data: any;

//             try {
//                 data = JSON.parse(responseText);
//             } catch {
//                 throw new Error(
//                     `Categories API returned an unexpected response (HTTP ${response.status}). Check the backend URL and server.`
//                 );
//             }

//             if (!response.ok) {
//                 throw new Error(data.message || "Failed to load categories");
//             }

//             const activeCategories: Category[] = (
//                 data.categories || []
//             ).filter((item: Category) => item.isActive !== false);

//             setCategories(activeCategories);
//         } catch (error) {
//             console.error("Fetch categories error:", error);

//             Alert.alert(
//                 "Error",
//                 error instanceof Error
//                     ? error.message
//                     : "Unable to load categories. Please check your backend connection."
//             );
//         } finally {
//             setLoadingCategories(false);
//         }
//     }, []);

//     useEffect(() => {
//         fetchCategories();
//     }, [fetchCategories]);

//     const onRefresh = async () => {
//         setRefreshing(true);
//         try {
//             await fetchCategories();
//         } finally {
//             setRefreshing(false);
//         }
//     };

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

//             const result = await ImagePicker.launchImageLibraryAsync({
//                 mediaTypes: ["images"],
//                 allowsEditing: true,
//                 aspect: [1, 1],
//                 quality: 0.8,
//             });

//             if (!result.canceled && result.assets.length > 0) {
//                 setImage(result.assets[0]);
//             }
//         } catch (error) {
//             console.error("Image picker error:", error);
//             Alert.alert("Error", "Unable to open the photo library.");
//         }
//     };

//     const handleAddProduct = async () => {
//         if (saving) return;

//         if (!name.trim() || !price.trim() || !image || !category) {
//             Alert.alert("Error", "Please fill all fields");
//             return;
//         }

//         const numericPrice = Number(price);

//         if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
//             Alert.alert(
//                 "Invalid Price",
//                 "Please enter a valid price greater than zero."
//             );
//             return;
//         }

//         try {
//             setSaving(true);

//             const token = await AsyncStorage.getItem("token");

//             if (!token) {
//                 Alert.alert(
//                     "Login Required",
//                     "Please log in again before adding a product."
//                 );
//                 router.replace("/auth/login");
//                 return;
//             }

//             const formData = new FormData();

//             formData.append("name", name.trim());
//             formData.append("category", category);
//             formData.append("price", String(numericPrice));

//             if (Platform.OS === "web") {
//                 const imageResponse = await fetch(image.uri);

//                 if (!imageResponse.ok) {
//                     throw new Error("Unable to read the selected image.");
//                 }

//                 const blob = await imageResponse.blob();

//                 formData.append(
//                     "image",
//                     blob,
//                     image.fileName || "product-image.jpg"
//                 );
//             } else {
//                 const selectedFile = new File(image.uri);
//                 formData.append("image", selectedFile as any);
//             }

//             const response = await fetch(`${API_URL}/api/products`, {
//                 method: "POST",
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                 },
//                 body: formData,
//             });

//             const responseText = await response.text();

//             let data: any;

//             try {
//                 data = JSON.parse(responseText);
//             } catch {
//                 console.error(
//                     "Add product response was not JSON:",
//                     response.status,
//                     responseText.slice(0, 500)
//                 );

//                 throw new Error(
//                     `The server returned an unexpected response (HTTP ${response.status}). Check the backend terminal for details.`
//                 );
//             }

//             if (!response.ok) {
//                 if (response.status === 401) {
//                     Alert.alert(
//                         "Login Required",
//                         data.message ||
//                         "Your session may have expired. Please log in again."
//                     );
//                     router.replace("/auth/login");
//                     return;
//                 }

//                 throw new Error(data.message || "Failed to add product");
//             }

//             Alert.alert("Success", "Product added successfully");

//             setName("");
//             setPrice("");
//             setImage(null);
//             setCategory("");

//             router.replace("/seller/products");
//         } catch (error) {
//             console.error("Add product error:", error);

//             Alert.alert(
//                 "Add Product Failed",
//                 error instanceof Error
//                     ? error.message
//                     : "Unable to connect to the backend server."
//             );
//         } finally {
//             setSaving(false);
//         }
//     };

//     return (
//         <SafeAreaView style={styles.safeArea}>
//             <KeyboardAvoidingView
//                 style={styles.keyboardContainer}
//                 behavior={Platform.OS === "ios" ? "padding" : "height"}
//             >
//                 <ScrollView
//                     contentContainerStyle={styles.container}
//                     keyboardShouldPersistTaps="handled"
//                     showsVerticalScrollIndicator={false}
//                     refreshControl={
//                         <RefreshControl
//                             refreshing={refreshing}
//                             onRefresh={onRefresh}
//                         />
//                     }
//                 >
//                     <View style={styles.form}>
//                         <Text style={styles.title}>Add Product</Text>

//                         <Text style={styles.subtitle}>
//                             Add a new product to your store
//                         </Text>

//                         <Text style={styles.label}>Product Name</Text>
//                         <TextInput
//                             style={styles.input}
//                             placeholder="Enter product name"
//                             value={name}
//                             onChangeText={setName}
//                             returnKeyType="next"
//                         />

//                         <Text style={styles.label}>Price</Text>
//                         <TextInput
//                             style={styles.input}
//                             placeholder="Enter price"
//                             keyboardType="decimal-pad"
//                             value={price}
//                             onChangeText={setPrice}
//                             returnKeyType="done"
//                         />

//                         <Text style={styles.label}>Product Image</Text>
//                         <TouchableOpacity
//                             style={styles.uploadButton}
//                             onPress={pickImage}
//                         >
//                             <Text style={styles.uploadButtonText}>
//                                 {image ? "Change Image" : "Upload Image"}
//                             </Text>
//                         </TouchableOpacity>

//                         {image && (
//                             <Image
//                                 source={{ uri: image.uri }}
//                                 style={styles.previewImage}
//                             />
//                         )}

//                         <Text style={styles.label}>Category</Text>

//                         {loadingCategories ? (
//                             <View style={styles.categoryMessage}>
//                                 <ActivityIndicator size="small" color="#111" />
//                                 <Text style={styles.messageText}>
//                                     Loading categories...
//                                 </Text>
//                             </View>
//                         ) : categories.length === 0 ? (
//                             <View style={styles.categoryMessage}>
//                                 <Text style={styles.messageText}>
//                                     No active categories found. Add a category first.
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
//                                         onPress={() => setCategory(item.name)}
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
//                             </View>
//                         )}

//                         <TouchableOpacity
//                             style={[
//                                 styles.button,
//                                 (loadingCategories ||
//                                     categories.length === 0 ||
//                                     saving) &&
//                                 styles.disabledButton,
//                             ]}
//                             onPress={handleAddProduct}
//                             disabled={
//                                 loadingCategories ||
//                                 categories.length === 0 ||
//                                 saving
//                             }
//                         >
//                             {saving ? (
//                                 <ActivityIndicator color="#fff" />
//                             ) : (
//                                 <Text style={styles.buttonText}>
//                                     Add Product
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
//         backgroundColor: "#fff",
//     },
//     keyboardContainer: {
//         flex: 1,
//     },
//     container: {
//         flexGrow: 1,
//         justifyContent: "center",
//         alignItems: "center",
//         padding: 24,
//         paddingTop: 0,
//         paddingBottom: 40,
//     },
//     form: {
//         width: "100%",
//         maxWidth: 500,
//     },
//     title: {
//         fontSize: 32,
//         fontWeight: "700",
//         // textAlign: "center",
//         marginBottom: 8,
//     },
//     subtitle: {
//         fontSize: 16,
//         color: "#666",
//         // textAlign: "center",
//         marginBottom: 15,
//     },
//     label: {
//         fontSize: 15,
//         fontWeight: "600",
//         marginBottom: 8,
//     },
//     input: {
//         width: "100%",
//         height: 52,
//         borderWidth: 1,
//         borderColor: "#ddd",
//         borderRadius: 10,
//         paddingHorizontal: 16,
//         marginBottom: 20,
//     },
//     uploadButton: {
//         width: "100%",
//         height: 52,
//         borderWidth: 1,
//         borderColor: "#111",
//         borderRadius: 10,
//         justifyContent: "center",
//         alignItems: "center",
//         marginBottom: 16,
//     },
//     uploadButtonText: {
//         fontSize: 16,
//         fontWeight: "600",
//     },
//     previewImage: {
//         width: "100%",
//         height: 250,
//         borderRadius: 10,
//         marginBottom: 20,
//         resizeMode: "cover",
//     },
//     categoryContainer: {
//         flexDirection: "row",
//         flexWrap: "wrap",
//         gap: 10,
//         marginBottom: 24,
//     },
//     categoryButton: {
//         borderWidth: 1,
//         borderColor: "#ddd",
//         borderRadius: 10,
//         paddingHorizontal: 16,
//         paddingVertical: 12,
//     },
//     selectedCategory: {
//         backgroundColor: "#111",
//         borderColor: "#111",
//     },
//     categoryText: {
//         fontSize: 14,
//     },
//     selectedCategoryText: {
//         color: "#fff",
//     },
//     categoryMessage: {
//         flexDirection: "row",
//         alignItems: "center",
//         gap: 10,
//         marginBottom: 24,
//         paddingVertical: 12,
//     },
//     messageText: {
//         fontSize: 14,
//         color: "#666",
//     },
//     button: {
//         width: "100%",
//         minHeight: 52,
//         borderRadius: 10,
//         backgroundColor: "#111",
//         justifyContent: "center",
//         alignItems: "center",
//         padding: 12,
//     },
//     disabledButton: {
//         opacity: 0.5,
//     },
//     buttonText: {
//         color: "#fff",
//         fontSize: 16,
//         fontWeight: "600",
//     },
// });


// import { useEffect, useState, useCallback } from "react";
// import * as ImagePicker from "expo-image-picker";
// import { File } from "expo-file-system";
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
// import { router } from "expo-router";
// import { SafeAreaView } from "react-native-safe-area-context";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import API_URL from "../../constants/api";

// type Category = {
//     _id: string;
//     name: string;
//     description?: string;
//     isActive: boolean;
// };

// export default function AddProduct() {
//     const [name, setName] = useState("");
//     const [price, setPrice] = useState("");
//     const [image, setImage] =
//         useState<ImagePicker.ImagePickerAsset | null>(null);
//     const [category, setCategory] = useState("");

//     const [categories, setCategories] = useState<Category[]>([]);
//     const [loadingCategories, setLoadingCategories] = useState(true);
//     const [saving, setSaving] = useState(false);
//     const [refreshing, setRefreshing] = useState(false);

//     const fetchCategories = useCallback(async () => {
//         try {
//             const baseUrl = API_URL.trim().replace(/\/+$/, "");

//             if (!baseUrl) {
//                 throw new Error("Backend URL is not configured.");
//             }

//             const response = await fetch(`${baseUrl}/api/categories`);
//             const responseText = await response.text();

//             let data: any;

//             try {
//                 data = JSON.parse(responseText);
//             } catch {
//                 throw new Error(
//                     `Unexpected categories response (HTTP ${response.status}).`
//                 );
//             }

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

//             setCategory((currentCategory) =>
//                 activeCategories.some(
//                     (item) => item.name === currentCategory
//                 )
//                     ? currentCategory
//                     : ""
//             );
//         } catch (error) {
//             console.error("Fetch categories error:", error);

//             Alert.alert(
//                 "Error",
//                 error instanceof Error
//                     ? error.message
//                     : "Unable to load categories. Check your backend connection."
//             );
//         } finally {
//             setLoadingCategories(false);
//         }
//     }, []);

//     useEffect(() => {
//         fetchCategories();
//     }, [fetchCategories]);

//     const onRefresh = async () => {
//         setRefreshing(true);

//         try {
//             await fetchCategories();
//         } finally {
//             setRefreshing(false);
//         }
//     };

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

//             Alert.alert("Error", "Unable to open the photo library.");
//         }
//     };

//     const handleAddProduct = async () => {
//         if (saving) return;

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
//             Alert.alert("Validation Error", "Please enter a product price.");
//             return;
//         }

//         // Allow normal decimal prices, but reject signs, commas,
//         // multiple decimal points, and other unexpected characters.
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

//         if (!image) {
//             Alert.alert(
//                 "Validation Error",
//                 "Please select a product image."
//             );
//             return;
//         }

//         if (!category) {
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
//                 "This category is no longer active. Refresh the categories and select another."
//             );

//             await fetchCategories();
//             return;
//         }

//         try {
//             setSaving(true);

//             const token = (await AsyncStorage.getItem("token"))?.trim();

//             if (!token) {
//                 Alert.alert(
//                     "Login Required",
//                     "Please log in again before adding a product."
//                 );

//                 router.replace("/auth/login");
//                 return;
//             }

//             const baseUrl = API_URL.trim().replace(/\/+$/, "");

//             if (!baseUrl) {
//                 throw new Error("Backend URL is not configured.");
//             }

//             const formData = new FormData();

//             formData.append("name", trimmedName);
//             formData.append("category", selectedCategory.name);
//             formData.append("price", String(numericPrice));

//             if (Platform.OS === "web") {
//                 const imageResponse = await fetch(image.uri);

//                 if (!imageResponse.ok) {
//                     throw new Error("Unable to read the selected image.");
//                 }

//                 const blob = await imageResponse.blob();

//                 formData.append(
//                     "image",
//                     blob,
//                     image.fileName || "product-image.jpg"
//                 );
//             } else {
//                 const selectedFile = new File(image.uri);

//                 formData.append("image", selectedFile as any);
//             }

//             const response = await fetch(`${baseUrl}/api/products`, {
//                 method: "POST",
//                 headers: {
//                     Authorization: `Bearer ${token}`,
//                 },
//                 body: formData,
//             });

//             const responseText = await response.text();

//             let data: any;

//             try {
//                 data = JSON.parse(responseText);
//             } catch {
//                 console.error(
//                     "Add product response was not JSON:",
//                     response.status,
//                     responseText.slice(0, 500)
//                 );

//                 throw new Error(
//                     `Unexpected server response (HTTP ${response.status}). Check the backend terminal.`
//                 );
//             }

//             if (response.status === 401 || response.status === 403) {
//                 await AsyncStorage.multiRemove(["token", "role"]);

//                 Alert.alert(
//                     "Session Expired",
//                     data.message ||
//                     "Your session is no longer valid. Please log in again.",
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
//                     data.message || "Failed to add the product."
//                 );
//             }

//             setName("");
//             setPrice("");
//             setImage(null);
//             setCategory("");

//             Alert.alert("Success", "Product added successfully.", [
//                 {
//                     text: "OK",
//                     onPress: () => router.replace("/seller/products"),
//                 },
//             ]);
//         } catch (error) {
//             console.error("Add product error:", error);

//             Alert.alert(
//                 "Add Product Failed",
//                 error instanceof Error
//                     ? error.message
//                     : "Unable to connect to the backend server."
//             );
//         } finally {
//             setSaving(false);
//         }
//     };

//     return (
//         <SafeAreaView style={styles.safeArea}>
//             <KeyboardAvoidingView
//                 style={styles.keyboardContainer}
//                 behavior={Platform.OS === "ios" ? "padding" : "height"}
//             >
//                 <ScrollView
//                     contentContainerStyle={styles.container}
//                     keyboardShouldPersistTaps="handled"
//                     showsVerticalScrollIndicator={false}
//                     refreshControl={
//                         <RefreshControl
//                             refreshing={refreshing}
//                             onRefresh={onRefresh}
//                         />
//                     }
//                 >
//                     <View style={styles.form}>
//                         <Text style={styles.title}>Add Product</Text>

//                         <Text style={styles.subtitle}>
//                             Add a new product to your store
//                         </Text>

//                         <Text style={styles.label}>Product Name</Text>
//                         <TextInput
//                             style={styles.input}
//                             placeholder="Enter product name"
//                             value={name}
//                             onChangeText={setName}
//                             returnKeyType="next"
//                             maxLength={100}
//                             editable={!saving}
//                         />

//                         <Text style={styles.label}>Price</Text>
//                         <TextInput
//                             style={styles.input}
//                             placeholder="Enter price"
//                             keyboardType="decimal-pad"
//                             value={price}
//                             onChangeText={setPrice}
//                             returnKeyType="done"
//                             editable={!saving}
//                         />

//                         <Text style={styles.label}>Product Image</Text>
//                         <TouchableOpacity
//                             style={[
//                                 styles.uploadButton,
//                                 saving && styles.disabledButton,
//                             ]}
//                             onPress={pickImage}
//                             disabled={saving}
//                         >
//                             <Text style={styles.uploadButtonText}>
//                                 {image ? "Change Image" : "Upload Image"}
//                             </Text>
//                         </TouchableOpacity>

//                         {image && (
//                             <Image
//                                 source={{ uri: image.uri }}
//                                 style={styles.previewImage}
//                             />
//                         )}

//                         <Text style={styles.label}>Category</Text>

//                         {loadingCategories ? (
//                             <View style={styles.categoryMessage}>
//                                 <ActivityIndicator
//                                     size="small"
//                                     color="#111"
//                                 />
//                                 <Text style={styles.messageText}>
//                                     Loading categories...
//                                 </Text>
//                             </View>
//                         ) : categories.length === 0 ? (
//                             <View style={styles.categoryMessage}>
//                                 <Text style={styles.messageText}>
//                                     No active categories found. Add a category first.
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
//                                         disabled={saving}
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
//                             </View>
//                         )}

//                         <TouchableOpacity
//                             style={[
//                                 styles.button,
//                                 (loadingCategories ||
//                                     categories.length === 0 ||
//                                     saving) &&
//                                 styles.disabledButton,
//                             ]}
//                             onPress={handleAddProduct}
//                             disabled={
//                                 loadingCategories ||
//                                 categories.length === 0 ||
//                                 saving
//                             }
//                         >
//                             {saving ? (
//                                 <ActivityIndicator color="#fff" />
//                             ) : (
//                                 <Text style={styles.buttonText}>
//                                     Add Product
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
//         backgroundColor: "#fff",
//     },
//     keyboardContainer: {
//         flex: 1,
//     },
//     container: {
//         flexGrow: 1,
//         justifyContent: "center",
//         alignItems: "center",
//         padding: 24,
//         paddingTop: 0,
//         paddingBottom: 40,
//     },
//     form: {
//         width: "100%",
//         maxWidth: 500,
//     },
//     title: {
//         fontSize: 32,
//         fontWeight: "700",
//         marginBottom: 8,
//     },
//     subtitle: {
//         fontSize: 16,
//         color: "#666",
//         marginBottom: 15,
//     },
//     label: {
//         fontSize: 15,
//         fontWeight: "600",
//         marginBottom: 8,
//     },
//     input: {
//         width: "100%",
//         height: 52,
//         borderWidth: 1,
//         borderColor: "#ddd",
//         borderRadius: 10,
//         paddingHorizontal: 16,
//         marginBottom: 20,
//     },
//     uploadButton: {
//         width: "100%",
//         height: 52,
//         borderWidth: 1,
//         borderColor: "#111",
//         borderRadius: 10,
//         justifyContent: "center",
//         alignItems: "center",
//         marginBottom: 16,
//     },
//     uploadButtonText: {
//         fontSize: 16,
//         fontWeight: "600",
//     },
//     previewImage: {
//         width: "100%",
//         height: 250,
//         borderRadius: 10,
//         marginBottom: 20,
//         resizeMode: "cover",
//     },
//     categoryContainer: {
//         flexDirection: "row",
//         flexWrap: "wrap",
//         gap: 10,
//         marginBottom: 24,
//     },
//     categoryButton: {
//         borderWidth: 1,
//         borderColor: "#ddd",
//         borderRadius: 10,
//         paddingHorizontal: 16,
//         paddingVertical: 12,
//     },
//     selectedCategory: {
//         backgroundColor: "#111",
//         borderColor: "#111",
//     },
//     categoryText: {
//         fontSize: 14,
//     },
//     selectedCategoryText: {
//         color: "#fff",
//     },
//     categoryMessage: {
//         flexDirection: "row",
//         alignItems: "center",
//         gap: 10,
//         marginBottom: 24,
//         paddingVertical: 12,
//     },
//     messageText: {
//         fontSize: 14,
//         color: "#666",
//     },
//     button: {
//         width: "100%",
//         minHeight: 52,
//         borderRadius: 10,
//         backgroundColor: "#111",
//         justifyContent: "center",
//         alignItems: "center",
//         padding: 12,
//     },
//     disabledButton: {
//         opacity: 0.5,
//     },
//     buttonText: {
//         color: "#fff",
//         fontSize: 16,
//         fontWeight: "600",
//     },
// });

import { useEffect, useState, useCallback } from "react";
import * as ImagePicker from "expo-image-picker";
import { File } from "expo-file-system";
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
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import API_URL from "../../constants/api";

type Category = {
    _id: string;
    name: string;
    description?: string;
    isActive: boolean;
};

export default function AddProduct() {
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [image, setImage] =
        useState<ImagePicker.ImagePickerAsset | null>(null);
    const [category, setCategory] = useState("");

    const [categories, setCategories] = useState<Category[]>([]);
    const [loadingCategories, setLoadingCategories] = useState(true);
    const [categoryError, setCategoryError] = useState("");
    const [saving, setSaving] = useState(false);
    const [refreshing, setRefreshing] = useState(false);

    const fetchCategories = useCallback(async () => {
        setCategoryError("");

        try {
            const baseUrl = API_URL.trim().replace(/\/+$/, "");

            if (!baseUrl) {
                throw new Error("Backend URL is not configured.");
            }

            const response = await fetch(`${baseUrl}/api/categories`);
            const responseText = await response.text();

            let data: any;

            try {
                data = JSON.parse(responseText);
            } catch {
                throw new Error(
                    `Unexpected categories response (HTTP ${response.status}).`
                );
            }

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

            setCategory((currentCategory) =>
                activeCategories.some(
                    (item) => item.name === currentCategory
                )
                    ? currentCategory
                    : ""
            );
        } catch (error) {
            console.error("Fetch categories error:", error);

            setCategoryError(
                error instanceof Error
                    ? error.message
                    : "Unable to load categories. Check your backend connection."
            );
        } finally {
            setLoadingCategories(false);
        }
    }, []);

    useEffect(() => {
        fetchCategories();
    }, [fetchCategories]);

    const onRefresh = async () => {
        setRefreshing(true);

        try {
            await fetchCategories();
        } finally {
            setRefreshing(false);
        }
    };

    const pickImage = async () => {
        if (saving) return;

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

            Alert.alert("Error", "Unable to open the photo library.");
        }
    };

    const handleAddProduct = async () => {
        if (saving) return;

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
            Alert.alert("Validation Error", "Please enter a product price.");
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

        if (!image) {
            Alert.alert(
                "Validation Error",
                "Please select a product image."
            );
            return;
        }

        if (!category) {
            Alert.alert(
                "Validation Error",
                "Please select a product category."
            );
            return;
        }

        const selectedCategory = categories.find(
            (item) => item.name === category && item.isActive !== false
        );

        if (!selectedCategory) {
            Alert.alert(
                "Category Unavailable",
                "This category is no longer active. Refresh the categories and select another."
            );

            await fetchCategories();
            return;
        }

        setSaving(true);
        Keyboard.dismiss();

        try {
            const token = (await AsyncStorage.getItem("token"))?.trim();

            if (!token) {
                Alert.alert(
                    "Login Required",
                    "Please log in again before adding a product.",
                    [
                        {
                            text: "OK",
                            onPress: () => router.replace("/auth/login"),
                        },
                    ]
                );
                return;
            }

            const baseUrl = API_URL.trim().replace(/\/+$/, "");

            if (!baseUrl) {
                throw new Error("Backend URL is not configured.");
            }

            const formData = new FormData();

            formData.append("name", trimmedName);
            formData.append("category", selectedCategory.name);
            formData.append("price", String(numericPrice));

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

            const response = await fetch(`${baseUrl}/api/products`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: formData,
            });

            const responseText = await response.text();

            let data: any;

            try {
                data = JSON.parse(responseText);
            } catch {
                console.error(
                    "Add product response was not JSON:",
                    response.status,
                    responseText.slice(0, 500)
                );

                throw new Error(
                    `Unexpected server response (HTTP ${response.status}). Check the backend terminal.`
                );
            }

            if (response.status === 401 || response.status === 403) {
                await AsyncStorage.multiRemove(["token", "role"]);

                Alert.alert(
                    "Session Expired",
                    data.message ||
                    "Your session is no longer valid. Please log in again.",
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
                    data.message || "Failed to add the product."
                );
            }

            setName("");
            setPrice("");
            setImage(null);
            setCategory("");

            router.replace("/seller/products");
        } catch (error) {
            console.error("Add product error:", error);

            Alert.alert(
                "Add Product Failed",
                error instanceof Error
                    ? error.message
                    : "Unable to connect to the backend server."
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <KeyboardAvoidingView
                style={styles.keyboardContainer}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                keyboardVerticalOffset={0}
            >
                <ScrollView
                    contentContainerStyle={styles.container}
                    keyboardShouldPersistTaps="handled"
                    keyboardDismissMode={
                        Platform.OS === "ios" ? "interactive" : "on-drag"
                    }
                    showsVerticalScrollIndicator={false}
                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={onRefresh}
                        />
                    }
                >
                    <View style={styles.form}>
                        <Text style={styles.title}>Add Product</Text>

                        <Text style={styles.subtitle}>
                            Add a new product to your store
                        </Text>

                        <Text style={styles.label}>Product Name</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Enter product name"
                            value={name}
                            onChangeText={setName}
                            returnKeyType="next"
                            maxLength={100}
                            editable={!saving}
                            accessibilityLabel="Product name"
                        />

                        <Text style={styles.label}>Price</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Enter price"
                            keyboardType="decimal-pad"
                            value={price}
                            onChangeText={setPrice}
                            returnKeyType="done"
                            editable={!saving}
                            accessibilityLabel="Product price"
                        />

                        <Text style={styles.label}>Product Image</Text>
                        <TouchableOpacity
                            style={[
                                styles.uploadButton,
                                saving && styles.disabledButton,
                            ]}
                            onPress={pickImage}
                            disabled={saving}
                            accessibilityRole="button"
                        >
                            <Text style={styles.uploadButtonText}>
                                {image ? "Change Image" : "Upload Image"}
                            </Text>
                        </TouchableOpacity>

                        {image && (
                            <Image
                                source={{ uri: image.uri }}
                                style={styles.previewImage}
                                accessibilityLabel="Selected product image preview"
                            />
                        )}

                        <Text style={styles.label}>Category</Text>

                        {loadingCategories ? (
                            <View style={styles.categoryMessage}>
                                <ActivityIndicator
                                    size="small"
                                    color="#111"
                                />
                                <Text style={styles.messageText}>
                                    Loading categories...
                                </Text>
                            </View>
                        ) : categoryError ? (
                            <View style={styles.categoryMessage}>
                                <Text style={styles.errorText}>
                                    {categoryError}
                                </Text>
                                <TouchableOpacity
                                    onPress={fetchCategories}
                                    disabled={saving}
                                    style={styles.retryButton}
                                >
                                    <Text style={styles.retryButtonText}>
                                        Retry
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        ) : categories.length === 0 ? (
                            <View style={styles.categoryMessage}>
                                <Text style={styles.messageText}>
                                    No active categories found. Add a category first.
                                </Text>
                                <TouchableOpacity
                                    onPress={fetchCategories}
                                    disabled={saving}
                                    style={styles.retryButton}
                                >
                                    <Text style={styles.retryButtonText}>
                                        Refresh Categories
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        ) : (
                            <View style={styles.categoryContainer}>
                                {categories.map((item) => (
                                    <TouchableOpacity
                                        key={item._id}
                                        style={[
                                            styles.categoryButton,
                                            category === item.name &&
                                            styles.selectedCategory,
                                        ]}
                                        onPress={() => setCategory(item.name)}
                                        disabled={saving}
                                        accessibilityRole="button"
                                        accessibilityState={{
                                            selected: category === item.name,
                                        }}
                                    >
                                        <Text
                                            style={[
                                                styles.categoryText,
                                                category === item.name &&
                                                styles.selectedCategoryText,
                                            ]}
                                        >
                                            {item.name}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        )}

                        <TouchableOpacity
                            style={[
                                styles.button,
                                (loadingCategories ||
                                    categories.length === 0 ||
                                    !!categoryError ||
                                    saving) &&
                                styles.disabledButton,
                            ]}
                            onPress={handleAddProduct}
                            disabled={
                                loadingCategories ||
                                categories.length === 0 ||
                                !!categoryError ||
                                saving
                            }
                            accessibilityRole="button"
                        >
                            {saving ? (
                                <ActivityIndicator color="#fff" />
                            ) : (
                                <Text style={styles.buttonText}>
                                    Add Product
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
        backgroundColor: "#fff",
    },
    keyboardContainer: {
        flex: 1,
    },
    container: {
        flexGrow: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 24,
        paddingTop: 12,
        paddingBottom: 40,
    },
    form: {
        width: "100%",
        maxWidth: 500,
    },
    title: {
        fontSize: 32,
        fontWeight: "700",
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: "#666",
        marginBottom: 15,
    },
    label: {
        fontSize: 15,
        fontWeight: "600",
        marginBottom: 8,
    },
    input: {
        width: "100%",
        height: 52,
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 10,
        paddingHorizontal: 16,
        marginBottom: 20,
    },
    uploadButton: {
        width: "100%",
        height: 52,
        borderWidth: 1,
        borderColor: "#111",
        borderRadius: 10,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 16,
    },
    uploadButtonText: {
        fontSize: 16,
        fontWeight: "600",
    },
    previewImage: {
        width: "100%",
        height: 250,
        borderRadius: 10,
        marginBottom: 20,
        resizeMode: "cover",
    },
    categoryContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10,
        marginBottom: 24,
    },
    categoryButton: {
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 10,
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    selectedCategory: {
        backgroundColor: "#111",
        borderColor: "#111",
    },
    categoryText: {
        fontSize: 14,
    },
    selectedCategoryText: {
        color: "#fff",
    },
    categoryMessage: {
        alignItems: "flex-start",
        gap: 10,
        marginBottom: 24,
        paddingVertical: 12,
        width: "100%",
    },
    messageText: {
        fontSize: 14,
        color: "#666",
    },
    errorText: {
        fontSize: 14,
        color: "#B91C1C",
    },
    retryButton: {
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
    },
    retryButtonText: {
        fontSize: 14,
        fontWeight: "600",
        color: "#111",
    },
    button: {
        width: "100%",
        minHeight: 52,
        borderRadius: 10,
        backgroundColor: "#111",
        justifyContent: "center",
        alignItems: "center",
        padding: 12,
    },
    disabledButton: {
        opacity: 0.5,
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
});
