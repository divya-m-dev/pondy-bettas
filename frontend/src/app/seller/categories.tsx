

// import { useCallback, useEffect, useState } from "react";
// import { router } from "expo-router";
// import {
//     ActivityIndicator,
//     Alert,
//     KeyboardAvoidingView,
//     Modal,
//     Platform,
//     RefreshControl,
//     ScrollView,
//     StyleSheet,
//     Text,
//     TextInput,
//     TouchableOpacity,
//     View,
// } from "react-native";

// import API_URL from "../../constants/api";

// type Category = {
//     _id: string;
//     name: string;
//     description?: string;
//     isActive: boolean;
// };

// export default function SellerCategories() {
//     const [categories, setCategories] = useState<Category[]>([]);
//     const [name, setName] = useState("");
//     const [description, setDescription] = useState("");
//     const [searchQuery, setSearchQuery] = useState("");
//     const [editingId, setEditingId] = useState<string | null>(null);
//     const [loading, setLoading] = useState(true);
//     const [refreshing, setRefreshing] = useState(false);
//     const [saving, setSaving] = useState(false);
//     const [deactivatingId, setDeactivatingId] = useState<string | null>(null);
//     const [categoryToDeactivate, setCategoryToDeactivate] =
//         useState<Category | null>(null);

//     const fetchCategories = useCallback(async () => {
//         try {
//             const response = await fetch(`${API_URL}/api/categories`);
//             const data = await response.json();

//             if (!response.ok) {
//                 throw new Error(data.message || "Failed to load categories");
//             }

//             setCategories(data.categories || []);
//         } catch (error) {
//             console.error("Fetch categories error:", error);
//             Alert.alert(
//                 "Error",
//                 error instanceof Error
//                     ? error.message
//                     : "Failed to load categories"
//             );
//         } finally {
//             setLoading(false);
//         }
//     }, []);

//     useEffect(() => {
//         void fetchCategories();
//     }, [fetchCategories]);

//     const filteredCategories = categories.filter((category) =>
//         category.name
//             .toLowerCase()
//             .includes(searchQuery.trim().toLowerCase())
//     );

//     const onRefresh = async () => {
//         setRefreshing(true);
//         try {
//             await fetchCategories();
//         } finally {
//             setRefreshing(false);
//         }
//     };

//     const resetForm = () => {
//         setName("");
//         setDescription("");
//         setEditingId(null);
//     };

//     const handleSaveCategory = async () => {
//         if (!name.trim()) {
//             Alert.alert("Validation", "Please enter a category name.");
//             return;
//         }

//         try {
//             setSaving(true);

//             const isEditing = editingId !== null;
//             const url = isEditing
//                 ? `${API_URL}/api/categories/${editingId}`
//                 : `${API_URL}/api/categories`;

//             const response = await fetch(url, {
//                 method: isEditing ? "PUT" : "POST",
//                 headers: {
//                     "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify({
//                     name: name.trim(),
//                     description: description.trim(),
//                 }),
//             });

//             const data = await response.json();

//             if (!response.ok) {
//                 Alert.alert(
//                     "Save Failed",
//                     data.message || "Could not save category."
//                 );
//                 return;
//             }

//             resetForm();
//             await fetchCategories();

//             if (!isEditing) {
//                 router.push("/seller/add-product");
//             } else {
//                 Alert.alert("Success", "Category updated successfully.");
//             }
//         } catch (error) {
//             console.error("Save category error:", error);
//             Alert.alert(
//                 "Connection Error",
//                 "Could not connect to the backend."
//             );
//         } finally {
//             setSaving(false);
//         }
//     };

//     const handleEditCategory = (category: Category) => {
//         setEditingId(category._id);
//         setName(category.name);
//         setDescription(category.description || "");
//     };

//     const deactivateCategory = async (categoryId: string) => {
//         try {
//             setDeactivatingId(categoryId);

//             const response = await fetch(
//                 `${API_URL}/api/categories/${categoryId}/deactivate`,
//                 { method: "PATCH" }
//             );

//             const data = await response.json();

//             console.log("Deactivate API status:", response.status);
//             console.log("Deactivate API response:", data);

//             if (!response.ok) {
//                 Alert.alert(
//                     "Deactivation Failed",
//                     data.message ||
//                     `Server returned status ${response.status}.`
//                 );
//                 return;
//             }

//             setCategories((current) =>
//                 current.filter((category) => category._id !== categoryId)
//             );

//             if (editingId === categoryId) {
//                 resetForm();
//             }
//         } catch (error) {
//             console.error("Deactivate request failed:", error);
//             Alert.alert(
//                 "Connection Error",
//                 "Could not reach the backend. Check your server and API URL."
//             );
//         } finally {
//             setDeactivatingId(null);
//         }
//     };

//     const confirmDeactivation = async () => {
//         if (!categoryToDeactivate || deactivatingId !== null) return;

//         const selectedCategory = categoryToDeactivate;

//         setCategoryToDeactivate(null);
//         await deactivateCategory(selectedCategory._id);
//     };

//     return (
//         <>
//             <KeyboardAvoidingView
//                 style={styles.keyboardContainer}
//                 behavior={Platform.OS === "ios" ? "padding" : "height"}
//                 keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0}
//             >
//                 <ScrollView
//                     contentContainerStyle={styles.container}
//                     keyboardShouldPersistTaps="handled"
//                     keyboardDismissMode="on-drag"
//                     showsVerticalScrollIndicator={false}
//                     refreshControl={
//                         <RefreshControl
//                             refreshing={refreshing}
//                             onRefresh={onRefresh}
//                         />
//                     }
//                 >
//                     <View style={styles.content}>
//                         <Text style={styles.title}>Category Management</Text>
//                         <Text style={styles.subtitle}>
//                             Add, edit, and manage your store categories.
//                         </Text>

//                         <View style={styles.formCard}>
//                             <Text style={styles.sectionTitle}>
//                                 {editingId ? "Edit Category" : "Add New Category"}
//                             </Text>

//                             <Text style={styles.label}>Category Name *</Text>
//                             <TextInput
//                                 style={styles.input}
//                                 placeholder="Enter category name"
//                                 placeholderTextColor="#888"
//                                 value={name}
//                                 onChangeText={setName}
//                                 maxLength={80}
//                                 returnKeyType="next"
//                             />

//                             <Text style={styles.label}>
//                                 Description (Optional)
//                             </Text>
//                             <TextInput
//                                 style={[
//                                     styles.input,
//                                     styles.descriptionInput,
//                                 ]}
//                                 placeholder="Enter category description"
//                                 placeholderTextColor="#888"
//                                 value={description}
//                                 onChangeText={setDescription}
//                                 multiline
//                                 textAlignVertical="top"
//                             />

//                             <TouchableOpacity
//                                 style={[
//                                     styles.primaryButton,
//                                     saving && styles.disabledButton,
//                                 ]}
//                                 onPress={() => void handleSaveCategory()}
//                                 disabled={saving}
//                             >
//                                 {saving ? (
//                                     <ActivityIndicator color="#fff" />
//                                 ) : (
//                                     <Text style={styles.primaryButtonText}>
//                                         {editingId
//                                             ? "Save Changes"
//                                             : "Add Category"}
//                                     </Text>
//                                 )}
//                             </TouchableOpacity>

//                             {editingId !== null && (
//                                 <TouchableOpacity
//                                     style={styles.cancelButton}
//                                     onPress={resetForm}
//                                     disabled={saving}
//                                 >
//                                     <Text style={styles.cancelButtonText}>
//                                         Cancel Editing
//                                     </Text>
//                                 </TouchableOpacity>
//                             )}
//                         </View>

//                         <View style={styles.listHeader}>
//                             <Text style={styles.sectionTitle}>
//                                 Active Categories
//                             </Text>

//                             <TouchableOpacity
//                                 onPress={() => {
//                                     setLoading(true);
//                                     void fetchCategories();
//                                 }}
//                             >
//                                 <Text style={styles.refreshText}>Refresh</Text>
//                             </TouchableOpacity>
//                         </View>

//                         <TextInput
//                             style={styles.searchInput}
//                             placeholder="Search categories by name..."
//                             placeholderTextColor="#888"
//                             value={searchQuery}
//                             onChangeText={setSearchQuery}
//                             autoCapitalize="none"
//                             autoCorrect={false}
//                             clearButtonMode="while-editing"
//                             returnKeyType="search"
//                         />

//                         {loading ? (
//                             <ActivityIndicator
//                                 size="large"
//                                 style={styles.loader}
//                             />
//                         ) : categories.length === 0 ? (
//                             <View style={styles.emptyCard}>
//                                 <Text style={styles.emptyTitle}>
//                                     No active categories
//                                 </Text>
//                                 <Text style={styles.emptyText}>
//                                     Add a category using the form above.
//                                 </Text>
//                             </View>
//                         ) : filteredCategories.length === 0 ? (
//                             <View style={styles.emptyCard}>
//                                 <Text style={styles.emptyTitle}>
//                                     No matching categories
//                                 </Text>
//                                 <Text style={styles.emptyText}>
//                                     Try another category name.
//                                 </Text>
//                             </View>
//                         ) : (
//                             filteredCategories.map((category) => (
//                                 <View
//                                     key={category._id}
//                                     style={styles.categoryCard}
//                                 >
//                                     <View style={styles.categoryIcon}>
//                                         <Text style={styles.categoryIconText}>
//                                             {category.name
//                                                 .charAt(0)
//                                                 .toUpperCase()}
//                                         </Text>
//                                     </View>

//                                     <View style={styles.categoryInfo}>
//                                         <Text style={styles.categoryName}>
//                                             {category.name}
//                                         </Text>

//                                         {!!category.description && (
//                                             <Text
//                                                 style={
//                                                     styles.categoryDescription
//                                                 }
//                                             >
//                                                 {category.description}
//                                             </Text>
//                                         )}

//                                         <Text style={styles.activeLabel}>
//                                             Active
//                                         </Text>
//                                     </View>

//                                     <View style={styles.actions}>
//                                         <TouchableOpacity
//                                             style={styles.editButton}
//                                             onPress={() =>
//                                                 handleEditCategory(category)
//                                             }
//                                             disabled={
//                                                 deactivatingId !== null
//                                             }
//                                         >
//                                             <Text
//                                                 style={styles.editButtonText}
//                                             >
//                                                 Edit
//                                             </Text>
//                                         </TouchableOpacity>

//                                         <TouchableOpacity
//                                             style={[
//                                                 styles.deactivateButton,
//                                                 deactivatingId ===
//                                                 category._id &&
//                                                 styles.disabledButton,
//                                             ]}
//                                             onPress={() =>
//                                                 setCategoryToDeactivate(
//                                                     category
//                                                 )
//                                             }
//                                             disabled={
//                                                 deactivatingId !== null
//                                             }
//                                         >
//                                             {deactivatingId ===
//                                                 category._id ? (
//                                                 <ActivityIndicator
//                                                     size="small"
//                                                     color="#991b1b"
//                                                 />
//                                             ) : (
//                                                 <Text
//                                                     style={
//                                                         styles.deactivateButtonText
//                                                     }
//                                                 >
//                                                     Deactivate
//                                                 </Text>
//                                             )}
//                                         </TouchableOpacity>
//                                     </View>
//                                 </View>
//                             ))
//                         )}
//                     </View>
//                 </ScrollView>
//             </KeyboardAvoidingView>

//             <Modal
//                 visible={categoryToDeactivate !== null}
//                 transparent
//                 animationType="fade"
//                 onRequestClose={() => setCategoryToDeactivate(null)}
//                 statusBarTranslucent
//             >
//                 <View style={styles.modalOverlay}>
//                     <View style={styles.modalCard}>
//                         <View style={styles.modalIcon}>
//                             <Text style={styles.modalIconText}>!</Text>
//                         </View>

//                         <Text style={styles.modalTitle}>
//                             Deactivate Category?
//                         </Text>

//                         <Text style={styles.modalMessage}>
//                             Are you sure you want to deactivate{" "}
//                             <Text style={styles.modalCategoryName}>
//                                 {categoryToDeactivate?.name}
//                             </Text>
//                             ? This category will no longer appear in the active
//                             category list.
//                         </Text>

//                         <View style={styles.modalActions}>
//                             <TouchableOpacity
//                                 style={styles.modalCancelButton}
//                                 onPress={() => setCategoryToDeactivate(null)}
//                                 disabled={deactivatingId !== null}
//                             >
//                                 <Text style={styles.modalCancelText}>
//                                     Cancel
//                                 </Text>
//                             </TouchableOpacity>

//                             <TouchableOpacity
//                                 style={[
//                                     styles.modalConfirmButton,
//                                     deactivatingId !== null &&
//                                     styles.disabledButton,
//                                 ]}
//                                 onPress={() =>
//                                     void confirmDeactivation()
//                                 }
//                                 disabled={deactivatingId !== null}
//                             >
//                                 {deactivatingId ===
//                                     categoryToDeactivate?._id ? (
//                                     <ActivityIndicator color="#fff" />
//                                 ) : (
//                                     <Text style={styles.modalConfirmText}>
//                                         Deactivate
//                                     </Text>
//                                 )}
//                             </TouchableOpacity>
//                         </View>
//                     </View>
//                 </View>
//             </Modal>
//         </>
//     );
// }

// const styles = StyleSheet.create({
//     keyboardContainer: {
//         flex: 1,
//     },
//     container: {
//         flexGrow: 1,
//         backgroundColor: "#f8f8f8",
//         padding: 24,
//     },
//     content: {
//         width: "100%",
//         maxWidth: 800,
//         alignSelf: "center",
//     },
//     backButton: {
//         alignSelf: "flex-start",
//         marginBottom: 20,
//     },
//     backText: {
//         fontSize: 15,
//         color: "#555",
//         fontWeight: "600",
//     },
//     title: {
//         fontSize: 30,
//         fontWeight: "700",
//         color: "#111",
//     },
//     subtitle: {
//         fontSize: 15,
//         color: "#666",
//         marginTop: 8,
//         marginBottom: 24,
//     },
//     formCard: {
//         backgroundColor: "#fff",
//         borderWidth: 1,
//         borderColor: "#e5e5e5",
//         borderRadius: 14,
//         padding: 22,
//         marginBottom: 28,
//     },
//     sectionTitle: {
//         fontSize: 19,
//         fontWeight: "700",
//         color: "#111",
//     },
//     label: {
//         fontSize: 14,
//         fontWeight: "600",
//         color: "#333",
//         marginTop: 18,
//         marginBottom: 8,
//     },
//     input: {
//         width: "100%",
//         minHeight: 48,
//         borderWidth: 1,
//         borderColor: "#d4d4d4",
//         borderRadius: 8,
//         paddingHorizontal: 13,
//         paddingVertical: 12,
//         fontSize: 15,
//         color: "#111",
//         backgroundColor: "#fff",
//     },
//     descriptionInput: {
//         minHeight: 90,
//     },
//     primaryButton: {
//         minHeight: 50,
//         backgroundColor: "#111",
//         borderRadius: 9,
//         justifyContent: "center",
//         alignItems: "center",
//         marginTop: 22,
//     },
//     primaryButtonText: {
//         color: "#fff",
//         fontSize: 15,
//         fontWeight: "600",
//     },
//     disabledButton: {
//         opacity: 0.6,
//     },
//     cancelButton: {
//         alignItems: "center",
//         padding: 12,
//         marginTop: 8,
//     },
//     cancelButtonText: {
//         fontSize: 14,
//         color: "#555",
//         fontWeight: "600",
//     },
//     listHeader: {
//         flexDirection: "row",
//         justifyContent: "space-between",
//         alignItems: "center",
//         marginBottom: 14,
//     },
//     refreshText: {
//         color: "#2563eb",
//         fontWeight: "600",
//     },
//     searchInput: {
//         width: "100%",
//         minHeight: 46,
//         borderWidth: 1,
//         borderColor: "#d4d4d4",
//         borderRadius: 8,
//         paddingHorizontal: 14,
//         fontSize: 15,
//         color: "#111",
//         backgroundColor: "#fff",
//         marginBottom: 16,
//     },
//     loader: {
//         marginTop: 30,
//     },
//     emptyCard: {
//         backgroundColor: "#fff",
//         borderRadius: 12,
//         borderWidth: 1,
//         borderColor: "#e5e5e5",
//         padding: 24,
//         alignItems: "center",
//     },
//     emptyTitle: {
//         fontSize: 17,
//         fontWeight: "600",
//         color: "#222",
//     },
//     emptyText: {
//         fontSize: 14,
//         color: "#666",
//         marginTop: 8,
//         textAlign: "center",
//     },
//     categoryCard: {
//         flexDirection: "row",
//         flexWrap: "wrap",
//         alignItems: "center",
//         backgroundColor: "#fff",
//         borderWidth: 1,
//         borderColor: "#e5e5e5",
//         borderRadius: 12,
//         padding: 15,
//         marginBottom: 10,
//         gap: 10,
//     },
//     categoryIcon: {
//         width: 42,
//         height: 42,
//         borderRadius: 10,
//         backgroundColor: "#f0f0f0",
//         justifyContent: "center",
//         alignItems: "center",
//     },
//     categoryIconText: {
//         fontSize: 18,
//         fontWeight: "700",
//         color: "#222",
//     },
//     categoryInfo: {
//         flex: 1,
//         minWidth: 120,
//     },
//     categoryName: {
//         fontSize: 15,
//         fontWeight: "600",
//         color: "#222",
//     },
//     categoryDescription: {
//         fontSize: 13,
//         color: "#666",
//         marginTop: 4,
//     },
//     activeLabel: {
//         color: "#166534",
//         fontSize: 12,
//         marginTop: 5,
//     },
//     actions: {
//         flexDirection: "row",
//         flexWrap: "wrap",
//         alignItems: "center",
//         gap: 8,
//     },
//     editButton: {
//         paddingHorizontal: 12,
//         paddingVertical: 8,
//         borderWidth: 1,
//         borderColor: "#d4d4d4",
//         borderRadius: 7,
//     },
//     editButtonText: {
//         color: "#222",
//         fontSize: 13,
//         fontWeight: "600",
//     },
//     deactivateButton: {
//         minWidth: 90,
//         alignItems: "center",
//         paddingHorizontal: 12,
//         paddingVertical: 8,
//         backgroundColor: "#fee2e2",
//         borderRadius: 7,
//     },
//     deactivateButtonText: {
//         color: "#991b1b",
//         fontSize: 12,
//         fontWeight: "600",
//     },
//     modalOverlay: {
//         flex: 1,
//         backgroundColor: "rgba(0, 0, 0, 0.5)",
//         justifyContent: "center",
//         alignItems: "center",
//         padding: 20,
//     },
//     modalCard: {
//         width: "100%",
//         maxWidth: 420,
//         backgroundColor: "#fff",
//         borderRadius: 16,
//         padding: 24,
//         alignItems: "center",
//         elevation: 8,
//         shadowColor: "#000",
//         shadowOffset: { width: 0, height: 4 },
//         shadowOpacity: 0.18,
//         shadowRadius: 12,
//     },
//     modalIcon: {
//         width: 48,
//         height: 48,
//         borderRadius: 24,
//         backgroundColor: "#fee2e2",
//         justifyContent: "center",
//         alignItems: "center",
//         marginBottom: 16,
//     },
//     modalIconText: {
//         color: "#b91c1c",
//         fontSize: 26,
//         fontWeight: "700",
//     },
//     modalTitle: {
//         fontSize: 20,
//         fontWeight: "700",
//         color: "#111827",
//     },
//     modalMessage: {
//         fontSize: 14,
//         lineHeight: 22,
//         color: "#6b7280",
//         textAlign: "center",
//         marginTop: 12,
//     },
//     modalCategoryName: {
//         fontWeight: "700",
//         color: "#111827",
//     },
//     modalActions: {
//         flexDirection: "row",
//         width: "100%",
//         gap: 12,
//         marginTop: 24,
//     },
//     modalCancelButton: {
//         flex: 1,
//         minHeight: 44,
//         borderWidth: 1,
//         borderColor: "#d1d5db",
//         borderRadius: 8,
//         justifyContent: "center",
//         alignItems: "center",
//     },
//     modalCancelText: {
//         fontSize: 14,
//         fontWeight: "600",
//         color: "#374151",
//     },
//     modalConfirmButton: {
//         flex: 1,
//         minHeight: 44,
//         backgroundColor: "#dc2626",
//         borderRadius: 8,
//         justifyContent: "center",
//         alignItems: "center",
//     },
//     modalConfirmText: {
//         fontSize: 14,
//         fontWeight: "600",
//         color: "#fff",
//     },
// });

// import { useCallback, useEffect, useState } from "react";
// import { router } from "expo-router";
// import {
//     ActivityIndicator,
//     Alert,
//     KeyboardAvoidingView,
//     Modal,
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

// export default function SellerCategories() {
//     const [categories, setCategories] = useState<Category[]>([]);
//     const [name, setName] = useState("");
//     const [description, setDescription] = useState("");
//     const [searchQuery, setSearchQuery] = useState("");
//     const [editingId, setEditingId] = useState<string | null>(null);

//     const [loading, setLoading] = useState(true);
//     const [refreshing, setRefreshing] = useState(false);
//     const [saving, setSaving] = useState(false);
//     const [deactivatingId, setDeactivatingId] = useState<string | null>(null);
//     const [categoryToDeactivate, setCategoryToDeactivate] =
//         useState<Category | null>(null);

//     const baseUrl = API_URL.trim().replace(/\/+$/, "");

//     const readResponse = async (response: Response) => {
//         const responseText = await response.text();

//         if (!responseText.trim()) {
//             return {};
//         }

//         try {
//             return JSON.parse(responseText);
//         } catch {
//             throw new Error(
//                 `Unexpected server response (HTTP ${response.status}).`
//             );
//         }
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

//             setCategoryToDeactivate((current) =>
//                 current
//                     ? activeCategories.find(
//                         (item) => item._id === current._id
//                     ) || null
//                     : null
//             );

//             setEditingId((currentId) =>
//                 currentId &&
//                     !activeCategories.some((item) => item._id === currentId)
//                     ? null
//                     : currentId
//             );
//         } catch (error) {
//             console.error("Fetch categories error:", error);

//             Alert.alert(
//                 "Error",
//                 error instanceof Error
//                     ? error.message
//                     : "Failed to load categories."
//             );
//         } finally {
//             setLoading(false);
//         }
//     }, [baseUrl]);

//     useEffect(() => {
//         void fetchCategories();
//     }, [fetchCategories]);

//     const filteredCategories = categories.filter((item) =>
//         item.name
//             .toLowerCase()
//             .includes(searchQuery.trim().toLowerCase())
//     );

//     const onRefresh = async () => {
//         setRefreshing(true);

//         try {
//             await fetchCategories();
//         } finally {
//             setRefreshing(false);
//         }
//     };

//     const resetForm = () => {
//         setName("");
//         setDescription("");
//         setEditingId(null);
//     };

//     const handleSaveCategory = async () => {
//         if (saving) return;

//         const trimmedName = name.trim();
//         const trimmedDescription = description.trim();

//         if (!trimmedName) {
//             Alert.alert("Validation", "Please enter a category name.");
//             return;
//         }

//         if (trimmedName.length < 2 || trimmedName.length > 80) {
//             Alert.alert(
//                 "Validation",
//                 "Category name must be between 2 and 80 characters."
//             );
//             return;
//         }

//         if (trimmedDescription.length > 500) {
//             Alert.alert(
//                 "Validation",
//                 "Description cannot exceed 500 characters."
//             );
//             return;
//         }

//         const duplicateCategory = categories.some(
//             (item) =>
//                 item.name.trim().toLowerCase() ===
//                 trimmedName.toLowerCase() &&
//                 item._id !== editingId
//         );

//         if (duplicateCategory) {
//             Alert.alert(
//                 "Duplicate Category",
//                 "A category with this name already exists."
//             );
//             return;
//         }

//         try {
//             setSaving(true);

//             if (!baseUrl) {
//                 throw new Error("Backend URL is not configured.");
//             }

//             const isEditing = editingId !== null;

//             const url = isEditing
//                 ? `${baseUrl}/api/categories/${editingId}`
//                 : `${baseUrl}/api/categories`;

//             const response = await fetch(url, {
//                 method: isEditing ? "PUT" : "POST",
//                 headers: {
//                     "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify({
//                     name: trimmedName,
//                     description: trimmedDescription,
//                 }),
//             });

//             const data = await readResponse(response);

//             if (!response.ok) {
//                 throw new Error(
//                     data.message || "Could not save category."
//                 );
//             }

//             const savedCategory: Category | undefined =
//                 data.category &&
//                     typeof data.category._id === "string" &&
//                     typeof data.category.name === "string"
//                     ? data.category
//                     : undefined;

//             if (savedCategory) {
//                 setCategories((current) => {
//                     const exists = current.some(
//                         (item) => item._id === savedCategory._id
//                     );

//                     if (exists) {
//                         return current.map((item) =>
//                             item._id === savedCategory._id
//                                 ? savedCategory
//                                 : item
//                         );
//                     }

//                     return savedCategory.isActive === false
//                         ? current
//                         : [...current, savedCategory];
//                 });
//             }

//             resetForm();

//             // Refresh from the database to keep the list authoritative.
//             await fetchCategories();

//             if (!isEditing) {
//                 Alert.alert(
//                     "Success",
//                     "Category added successfully.",
//                     [
//                         {
//                             text: "OK",
//                             onPress: () =>
//                                 router.push("/seller/add-product"),
//                         },
//                     ]
//                 );
//             } else {
//                 Alert.alert(
//                     "Success",
//                     "Category updated successfully."
//                 );
//             }
//         } catch (error) {
//             console.error("Save category error:", error);

//             Alert.alert(
//                 "Save Failed",
//                 error instanceof Error
//                     ? error.message
//                     : "Could not connect to the backend."
//             );
//         } finally {
//             setSaving(false);
//         }
//     };

//     const handleEditCategory = (item: Category) => {
//         setEditingId(item._id);
//         setName(item.name);
//         setDescription(item.description || "");
//     };

//     const deactivateCategory = async (categoryId: string) => {
//         try {
//             setDeactivatingId(categoryId);

//             if (!baseUrl) {
//                 throw new Error("Backend URL is not configured.");
//             }

//             const response = await fetch(
//                 `${baseUrl}/api/categories/${categoryId}/deactivate`,
//                 { method: "PATCH" }
//             );

//             const data = await readResponse(response);

//             if (!response.ok) {
//                 throw new Error(
//                     data.message ||
//                     `Server returned status ${response.status}.`
//                 );
//             }

//             setCategories((current) =>
//                 current.filter((item) => item._id !== categoryId)
//             );

//             if (editingId === categoryId) {
//                 resetForm();
//             }

//             Alert.alert(
//                 "Success",
//                 "Category deactivated successfully."
//             );
//         } catch (error) {
//             console.error("Deactivate category error:", error);

//             Alert.alert(
//                 "Deactivation Failed",
//                 error instanceof Error
//                     ? error.message
//                     : "Could not reach the backend."
//             );
//         } finally {
//             setDeactivatingId(null);
//         }
//     };

//     const confirmDeactivation = async () => {
//         if (!categoryToDeactivate || deactivatingId !== null) return;

//         const selectedCategory = categoryToDeactivate;

//         setCategoryToDeactivate(null);
//         await deactivateCategory(selectedCategory._id);
//     };

//     const handleRefreshButton = async () => {
//         setLoading(true);
//         await fetchCategories();
//     };

//     return (
//         <SafeAreaView style={styles.safeArea}>
//             <KeyboardAvoidingView
//                 style={styles.keyboardContainer}
//                 behavior={Platform.OS === "ios" ? "padding" : "height"}
//                 keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0}
//             >
//                 <ScrollView
//                     contentContainerStyle={styles.container}
//                     keyboardShouldPersistTaps="handled"
//                     keyboardDismissMode="on-drag"
//                     showsVerticalScrollIndicator={false}
//                     refreshControl={
//                         <RefreshControl
//                             refreshing={refreshing}
//                             onRefresh={onRefresh}
//                         />
//                     }
//                 >
//                     <View style={styles.content}>
//                         <Text style={styles.title}>
//                             Category Management
//                         </Text>

//                         <Text style={styles.subtitle}>
//                             Add, edit, and manage your store categories.
//                         </Text>

//                         <View style={styles.formCard}>
//                             <Text style={styles.sectionTitle}>
//                                 {editingId
//                                     ? "Edit Category"
//                                     : "Add New Category"}
//                             </Text>

//                             <Text style={styles.label}>
//                                 Category Name *
//                             </Text>

//                             <TextInput
//                                 style={styles.input}
//                                 placeholder="Enter category name"
//                                 placeholderTextColor="#888"
//                                 value={name}
//                                 onChangeText={setName}
//                                 maxLength={80}
//                                 returnKeyType="next"
//                                 editable={!saving}
//                             />

//                             <Text style={styles.label}>
//                                 Description (Optional)
//                             </Text>

//                             <TextInput
//                                 style={[
//                                     styles.input,
//                                     styles.descriptionInput,
//                                 ]}
//                                 placeholder="Enter category description"
//                                 placeholderTextColor="#888"
//                                 value={description}
//                                 onChangeText={setDescription}
//                                 multiline
//                                 maxLength={500}
//                                 textAlignVertical="top"
//                                 editable={!saving}
//                             />

//                             <TouchableOpacity
//                                 style={[
//                                     styles.primaryButton,
//                                     saving && styles.disabledButton,
//                                 ]}
//                                 onPress={() => void handleSaveCategory()}
//                                 disabled={saving}
//                             >
//                                 {saving ? (
//                                     <ActivityIndicator color="#fff" />
//                                 ) : (
//                                     <Text style={styles.primaryButtonText}>
//                                         {editingId
//                                             ? "Save Changes"
//                                             : "Add Category"}
//                                     </Text>
//                                 )}
//                             </TouchableOpacity>

//                             {editingId !== null && (
//                                 <TouchableOpacity
//                                     style={styles.cancelButton}
//                                     onPress={resetForm}
//                                     disabled={saving}
//                                 >
//                                     <Text style={styles.cancelButtonText}>
//                                         Cancel Editing
//                                     </Text>
//                                 </TouchableOpacity>
//                             )}
//                         </View>

//                         <View style={styles.listHeader}>
//                             <Text style={styles.sectionTitle}>
//                                 Active Categories
//                             </Text>

//                             <TouchableOpacity
//                                 onPress={() => void handleRefreshButton()}
//                                 disabled={loading}
//                             >
//                                 <Text style={styles.refreshText}>
//                                     Refresh
//                                 </Text>
//                             </TouchableOpacity>
//                         </View>

//                         <TextInput
//                             style={styles.searchInput}
//                             placeholder="Search categories by name..."
//                             placeholderTextColor="#888"
//                             value={searchQuery}
//                             onChangeText={setSearchQuery}
//                             autoCapitalize="none"
//                             autoCorrect={false}
//                             clearButtonMode="while-editing"
//                             returnKeyType="search"
//                         />

//                         {loading ? (
//                             <ActivityIndicator
//                                 size="large"
//                                 style={styles.loader}
//                             />
//                         ) : categories.length === 0 ? (
//                             <View style={styles.emptyCard}>
//                                 <Text style={styles.emptyTitle}>
//                                     No active categories
//                                 </Text>

//                                 <Text style={styles.emptyText}>
//                                     Add a category using the form above.
//                                 </Text>
//                             </View>
//                         ) : filteredCategories.length === 0 ? (
//                             <View style={styles.emptyCard}>
//                                 <Text style={styles.emptyTitle}>
//                                     No matching categories
//                                 </Text>

//                                 <Text style={styles.emptyText}>
//                                     Try another category name.
//                                 </Text>
//                             </View>
//                         ) : (
//                             filteredCategories.map((item) => (
//                                 <View
//                                     key={item._id}
//                                     style={styles.categoryCard}
//                                 >
//                                     <View style={styles.categoryIcon}>
//                                         <Text
//                                             style={styles.categoryIconText}
//                                         >
//                                             {item.name
//                                                 .charAt(0)
//                                                 .toUpperCase()}
//                                         </Text>
//                                     </View>

//                                     <View style={styles.categoryInfo}>
//                                         <Text style={styles.categoryName}>
//                                             {item.name}
//                                         </Text>

//                                         {!!item.description && (
//                                             <Text
//                                                 style={
//                                                     styles.categoryDescription
//                                                 }
//                                             >
//                                                 {item.description}
//                                             </Text>
//                                         )}

//                                         <Text style={styles.activeLabel}>
//                                             Active
//                                         </Text>
//                                     </View>

//                                     <View style={styles.actions}>
//                                         <TouchableOpacity
//                                             style={styles.editButton}
//                                             onPress={() =>
//                                                 handleEditCategory(item)
//                                             }
//                                             disabled={
//                                                 deactivatingId !== null ||
//                                                 saving
//                                             }
//                                         >
//                                             <Text
//                                                 style={styles.editButtonText}
//                                             >
//                                                 Edit
//                                             </Text>
//                                         </TouchableOpacity>

//                                         <TouchableOpacity
//                                             style={[
//                                                 styles.deactivateButton,
//                                                 deactivatingId === item._id &&
//                                                 styles.disabledButton,
//                                             ]}
//                                             onPress={() =>
//                                                 setCategoryToDeactivate(item)
//                                             }
//                                             disabled={
//                                                 deactivatingId !== null ||
//                                                 saving
//                                             }
//                                         >
//                                             {deactivatingId === item._id ? (
//                                                 <ActivityIndicator
//                                                     size="small"
//                                                     color="#991b1b"
//                                                 />
//                                             ) : (
//                                                 <Text
//                                                     style={
//                                                         styles.deactivateButtonText
//                                                     }
//                                                 >
//                                                     Deactivate
//                                                 </Text>
//                                             )}
//                                         </TouchableOpacity>
//                                     </View>
//                                 </View>
//                             ))
//                         )}
//                     </View>
//                 </ScrollView>
//             </KeyboardAvoidingView>

//             <Modal
//                 visible={categoryToDeactivate !== null}
//                 transparent
//                 animationType="fade"
//                 onRequestClose={() =>
//                     deactivatingId === null &&
//                     setCategoryToDeactivate(null)
//                 }
//                 statusBarTranslucent
//             >
//                 <View style={styles.modalOverlay}>
//                     <View style={styles.modalCard}>
//                         <View style={styles.modalIcon}>
//                             <Text style={styles.modalIconText}>!</Text>
//                         </View>

//                         <Text style={styles.modalTitle}>
//                             Deactivate Category?
//                         </Text>

//                         <Text style={styles.modalMessage}>
//                             Are you sure you want to deactivate{" "}
//                             <Text style={styles.modalCategoryName}>
//                                 {categoryToDeactivate?.name}
//                             </Text>
//                             ? This category will no longer appear in the
//                             active category list.
//                         </Text>

//                         <View style={styles.modalActions}>
//                             <TouchableOpacity
//                                 style={styles.modalCancelButton}
//                                 onPress={() =>
//                                     setCategoryToDeactivate(null)
//                                 }
//                                 disabled={deactivatingId !== null}
//                             >
//                                 <Text style={styles.modalCancelText}>
//                                     Cancel
//                                 </Text>
//                             </TouchableOpacity>

//                             <TouchableOpacity
//                                 style={[
//                                     styles.modalConfirmButton,
//                                     deactivatingId !== null &&
//                                     styles.disabledButton,
//                                 ]}
//                                 onPress={() =>
//                                     void confirmDeactivation()
//                                 }
//                                 disabled={deactivatingId !== null}
//                             >
//                                 {deactivatingId ===
//                                     categoryToDeactivate?._id ? (
//                                     <ActivityIndicator color="#fff" />
//                                 ) : (
//                                     <Text style={styles.modalConfirmText}>
//                                         Deactivate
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
//     content: {
//         width: "100%",
//         maxWidth: 800,
//         alignSelf: "center",
//     },
//     title: {
//         fontSize: 30,
//         fontWeight: "700",
//         color: "#111",
//     },
//     subtitle: {
//         fontSize: 15,
//         color: "#666",
//         marginTop: 8,
//         marginBottom: 24,
//     },
//     formCard: {
//         backgroundColor: "#fff",
//         borderWidth: 1,
//         borderColor: "#e5e5e5",
//         borderRadius: 14,
//         padding: 22,
//         marginBottom: 28,
//     },
//     sectionTitle: {
//         fontSize: 19,
//         fontWeight: "700",
//         color: "#111",
//     },
//     label: {
//         fontSize: 14,
//         fontWeight: "600",
//         color: "#333",
//         marginTop: 18,
//         marginBottom: 8,
//     },
//     input: {
//         width: "100%",
//         minHeight: 48,
//         borderWidth: 1,
//         borderColor: "#d4d4d4",
//         borderRadius: 8,
//         paddingHorizontal: 13,
//         paddingVertical: 12,
//         fontSize: 15,
//         color: "#111",
//         backgroundColor: "#fff",
//     },
//     descriptionInput: {
//         minHeight: 90,
//     },
//     primaryButton: {
//         minHeight: 50,
//         backgroundColor: "#111",
//         borderRadius: 9,
//         justifyContent: "center",
//         alignItems: "center",
//         marginTop: 22,
//     },
//     primaryButtonText: {
//         color: "#fff",
//         fontSize: 15,
//         fontWeight: "600",
//     },
//     disabledButton: {
//         opacity: 0.6,
//     },
//     cancelButton: {
//         alignItems: "center",
//         padding: 12,
//         marginTop: 8,
//     },
//     cancelButtonText: {
//         fontSize: 14,
//         color: "#555",
//         fontWeight: "600",
//     },
//     listHeader: {
//         flexDirection: "row",
//         justifyContent: "space-between",
//         alignItems: "center",
//         marginBottom: 14,
//     },
//     refreshText: {
//         color: "#2563eb",
//         fontWeight: "600",
//     },
//     searchInput: {
//         width: "100%",
//         minHeight: 46,
//         borderWidth: 1,
//         borderColor: "#d4d4d4",
//         borderRadius: 8,
//         paddingHorizontal: 14,
//         fontSize: 15,
//         color: "#111",
//         backgroundColor: "#fff",
//         marginBottom: 16,
//     },
//     loader: {
//         marginTop: 30,
//     },
//     emptyCard: {
//         backgroundColor: "#fff",
//         borderRadius: 12,
//         borderWidth: 1,
//         borderColor: "#e5e5e5",
//         padding: 24,
//         alignItems: "center",
//     },
//     emptyTitle: {
//         fontSize: 17,
//         fontWeight: "600",
//         color: "#222",
//     },
//     emptyText: {
//         fontSize: 14,
//         color: "#666",
//         marginTop: 8,
//         textAlign: "center",
//     },
//     categoryCard: {
//         flexDirection: "row",
//         flexWrap: "wrap",
//         alignItems: "center",
//         backgroundColor: "#fff",
//         borderWidth: 1,
//         borderColor: "#e5e5e5",
//         borderRadius: 12,
//         padding: 15,
//         marginBottom: 10,
//         gap: 10,
//     },
//     categoryIcon: {
//         width: 42,
//         height: 42,
//         borderRadius: 10,
//         backgroundColor: "#f0f0f0",
//         justifyContent: "center",
//         alignItems: "center",
//     },
//     categoryIconText: {
//         fontSize: 18,
//         fontWeight: "700",
//         color: "#222",
//     },
//     categoryInfo: {
//         flex: 1,
//         minWidth: 120,
//     },
//     categoryName: {
//         fontSize: 15,
//         fontWeight: "600",
//         color: "#222",
//     },
//     categoryDescription: {
//         fontSize: 13,
//         color: "#666",
//         marginTop: 4,
//     },
//     activeLabel: {
//         color: "#166534",
//         fontSize: 12,
//         marginTop: 5,
//     },
//     actions: {
//         flexDirection: "row",
//         flexWrap: "wrap",
//         alignItems: "center",
//         gap: 8,
//     },
//     editButton: {
//         paddingHorizontal: 12,
//         paddingVertical: 8,
//         borderWidth: 1,
//         borderColor: "#d4d4d4",
//         borderRadius: 7,
//     },
//     editButtonText: {
//         color: "#222",
//         fontSize: 13,
//         fontWeight: "600",
//     },
//     deactivateButton: {
//         minWidth: 90,
//         alignItems: "center",
//         paddingHorizontal: 12,
//         paddingVertical: 8,
//         backgroundColor: "#fee2e2",
//         borderRadius: 7,
//     },
//     deactivateButtonText: {
//         color: "#991b1b",
//         fontSize: 12,
//         fontWeight: "600",
//     },
//     modalOverlay: {
//         flex: 1,
//         backgroundColor: "rgba(0, 0, 0, 0.5)",
//         justifyContent: "center",
//         alignItems: "center",
//         padding: 20,
//     },
//     modalCard: {
//         width: "100%",
//         maxWidth: 420,
//         backgroundColor: "#fff",
//         borderRadius: 16,
//         padding: 24,
//         alignItems: "center",
//         elevation: 8,
//         shadowColor: "#000",
//         shadowOffset: { width: 0, height: 4 },
//         shadowOpacity: 0.18,
//         shadowRadius: 12,
//     },
//     modalIcon: {
//         width: 48,
//         height: 48,
//         borderRadius: 24,
//         backgroundColor: "#fee2e2",
//         justifyContent: "center",
//         alignItems: "center",
//         marginBottom: 16,
//     },
//     modalIconText: {
//         color: "#b91c1c",
//         fontSize: 26,
//         fontWeight: "700",
//     },
//     modalTitle: {
//         fontSize: 20,
//         fontWeight: "700",
//         color: "#111827",
//     },
//     modalMessage: {
//         fontSize: 14,
//         lineHeight: 22,
//         color: "#6b7280",
//         textAlign: "center",
//         marginTop: 12,
//     },
//     modalCategoryName: {
//         fontWeight: "700",
//         color: "#111827",
//     },
//     modalActions: {
//         flexDirection: "row",
//         width: "100%",
//         gap: 12,
//         marginTop: 24,
//     },
//     modalCancelButton: {
//         flex: 1,
//         minHeight: 44,
//         borderWidth: 1,
//         borderColor: "#d1d5db",
//         borderRadius: 8,
//         justifyContent: "center",
//         alignItems: "center",
//     },
//     modalCancelText: {
//         fontSize: 14,
//         fontWeight: "600",
//         color: "#374151",
//     },
//     modalConfirmButton: {
//         flex: 1,
//         minHeight: 44,
//         backgroundColor: "#dc2626",
//         borderRadius: 8,
//         justifyContent: "center",
//         alignItems: "center",
//     },
//     modalConfirmText: {
//         fontSize: 14,
//         fontWeight: "600",
//         color: "#fff",
//     },
// });

import { useCallback, useEffect, useState } from "react";
import { router } from "expo-router";
import {
    ActivityIndicator,
    Alert,
    Keyboard,
    KeyboardAvoidingView,
    Modal,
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

export default function SellerCategories() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [searchQuery, setSearchQuery] = useState("");
    const [editingId, setEditingId] = useState<string | null>(null);

    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [deactivatingId, setDeactivatingId] = useState<string | null>(null);
    const [categoryToDeactivate, setCategoryToDeactivate] =
        useState<Category | null>(null);

    const [loadError, setLoadError] = useState("");

    const baseUrl = API_URL.trim().replace(/\/+$/, "");

    const readResponse = async (response: Response): Promise<any> => {
        const responseText = await response.text();

        if (!responseText.trim()) {
            return {};
        }

        try {
            return JSON.parse(responseText);
        } catch {
            throw new Error(
                `Unexpected server response (HTTP ${response.status}).`
            );
        }
    };

    const fetchCategories = useCallback(async () => {
        try {
            setLoadError("");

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

            setCategoryToDeactivate((current) =>
                current
                    ? activeCategories.find(
                        (item) => item._id === current._id
                    ) || null
                    : null
            );

            setEditingId((currentId) =>
                currentId &&
                    !activeCategories.some((item) => item._id === currentId)
                    ? null
                    : currentId
            );
        } catch (error) {
            console.error("Fetch categories error:", error);

            setLoadError(
                error instanceof Error
                    ? error.message
                    : "Failed to load categories."
            );
        } finally {
            setLoading(false);
        }
    }, [baseUrl]);

    useEffect(() => {
        void fetchCategories();
    }, [fetchCategories]);

    const filteredCategories = categories.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
    );

    const onRefresh = async () => {
        setRefreshing(true);

        try {
            await fetchCategories();
        } finally {
            setRefreshing(false);
        }
    };

    const handleRefreshButton = async () => {
        setLoading(true);
        await fetchCategories();
    };

    const resetForm = () => {
        setName("");
        setDescription("");
        setEditingId(null);
    };

    const handleSaveCategory = async () => {
        if (saving || deactivatingId !== null) return;

        const trimmedName = name.trim();
        const trimmedDescription = description.trim();

        if (!trimmedName) {
            Alert.alert("Validation", "Please enter a category name.");
            return;
        }

        if (trimmedName.length < 2 || trimmedName.length > 80) {
            Alert.alert(
                "Validation",
                "Category name must be between 2 and 80 characters."
            );
            return;
        }

        if (trimmedDescription.length > 500) {
            Alert.alert(
                "Validation",
                "Description cannot exceed 500 characters."
            );
            return;
        }

        const duplicateCategory = categories.some(
            (item) =>
                item.name.trim().toLowerCase() ===
                trimmedName.toLowerCase() &&
                item._id !== editingId
        );

        if (duplicateCategory) {
            Alert.alert(
                "Duplicate Category",
                "A category with this name already exists."
            );
            return;
        }

        try {
            setSaving(true);
            Keyboard.dismiss();

            if (!baseUrl) {
                throw new Error("Backend URL is not configured.");
            }

            const isEditing = editingId !== null;

            const url = isEditing
                ? `${baseUrl}/api/categories/${editingId}`
                : `${baseUrl}/api/categories`;

            const response = await fetch(url, {
                method: isEditing ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: trimmedName,
                    description: trimmedDescription,
                }),
            });

            const data = await readResponse(response);

            if (!response.ok) {
                throw new Error(
                    data.message || "Could not save category."
                );
            }

            const savedCategory: Category | undefined =
                data.category &&
                    typeof data.category._id === "string" &&
                    typeof data.category.name === "string"
                    ? data.category
                    : undefined;

            if (savedCategory) {
                setCategories((current) => {
                    const exists = current.some(
                        (item) => item._id === savedCategory._id
                    );

                    if (exists) {
                        return current.map((item) =>
                            item._id === savedCategory._id
                                ? savedCategory
                                : item
                        );
                    }

                    return savedCategory.isActive === false
                        ? current
                        : [...current, savedCategory];
                });
            }

            resetForm();

            // Reload authoritative category data from the backend.
            await fetchCategories();

            if (!isEditing) {
                router.push("/seller/add-product");
            }
        } catch (error) {
            console.error("Save category error:", error);

            Alert.alert(
                "Save Failed",
                error instanceof Error
                    ? error.message
                    : "Could not connect to the backend."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleEditCategory = (item: Category) => {
        if (saving || deactivatingId !== null) return;

        setEditingId(item._id);
        setName(item.name);
        setDescription(item.description || "");
    };

    const deactivateCategory = async (categoryId: string) => {
        if (deactivatingId !== null || saving) return;

        try {
            setDeactivatingId(categoryId);

            if (!baseUrl) {
                throw new Error("Backend URL is not configured.");
            }

            const response = await fetch(
                `${baseUrl}/api/categories/${categoryId}/deactivate`,
                { method: "PATCH" }
            );

            const data = await readResponse(response);

            if (!response.ok) {
                throw new Error(
                    data.message ||
                    `Server returned status ${response.status}.`
                );
            }

            setCategories((current) =>
                current.filter((item) => item._id !== categoryId)
            );

            if (editingId === categoryId) {
                resetForm();
            }

            setCategoryToDeactivate(null);
        } catch (error) {
            console.error("Deactivate category error:", error);

            Alert.alert(
                "Deactivation Failed",
                error instanceof Error
                    ? error.message
                    : "Could not reach the backend."
            );
        } finally {
            setDeactivatingId(null);
        }
    };

    const confirmDeactivation = async () => {
        if (!categoryToDeactivate || deactivatingId !== null || saving) {
            return;
        }

        const selectedCategory = categoryToDeactivate;

        await deactivateCategory(selectedCategory._id);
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
                    <View style={styles.content}>
                        <Text style={styles.title}>
                            Category Management
                        </Text>

                        <Text style={styles.subtitle}>
                            Add, edit, and manage your store categories.
                        </Text>

                        <View style={styles.formCard}>
                            <Text style={styles.sectionTitle}>
                                {editingId
                                    ? "Edit Category"
                                    : "Add New Category"}
                            </Text>

                            <Text style={styles.label}>
                                Category Name *
                            </Text>

                            <TextInput
                                style={styles.input}
                                placeholder="Enter category name"
                                placeholderTextColor="#888"
                                value={name}
                                onChangeText={setName}
                                maxLength={80}
                                returnKeyType="next"
                                editable={!saving}
                            />

                            <Text style={styles.label}>
                                Description (Optional)
                            </Text>

                            <TextInput
                                style={[
                                    styles.input,
                                    styles.descriptionInput,
                                ]}
                                placeholder="Enter category description"
                                placeholderTextColor="#888"
                                value={description}
                                onChangeText={setDescription}
                                multiline
                                maxLength={500}
                                textAlignVertical="top"
                                editable={!saving}
                            />

                            <TouchableOpacity
                                style={[
                                    styles.primaryButton,
                                    saving && styles.disabledButton,
                                ]}
                                onPress={() => void handleSaveCategory()}
                                disabled={saving || deactivatingId !== null}
                            >
                                {saving ? (
                                    <ActivityIndicator color="#fff" />
                                ) : (
                                    <Text style={styles.primaryButtonText}>
                                        {editingId
                                            ? "Save Changes"
                                            : "Add Category"}
                                    </Text>
                                )}
                            </TouchableOpacity>

                            {editingId !== null && (
                                <TouchableOpacity
                                    style={styles.cancelButton}
                                    onPress={resetForm}
                                    disabled={saving}
                                >
                                    <Text style={styles.cancelButtonText}>
                                        Cancel Editing
                                    </Text>
                                </TouchableOpacity>
                            )}
                        </View>

                        <View style={styles.listHeader}>
                            <Text style={styles.sectionTitle}>
                                Active Categories
                            </Text>

                            <TouchableOpacity
                                onPress={() => void handleRefreshButton()}
                                disabled={loading}
                            >
                                <Text style={styles.refreshText}>
                                    Refresh
                                </Text>
                            </TouchableOpacity>
                        </View>

                        <TextInput
                            style={styles.searchInput}
                            placeholder="Search categories by name..."
                            placeholderTextColor="#888"
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            autoCapitalize="none"
                            autoCorrect={false}
                            clearButtonMode="while-editing"
                            returnKeyType="search"
                        />

                        {loading ? (
                            <ActivityIndicator
                                size="large"
                                style={styles.loader}
                            />
                        ) : loadError ? (
                            <View style={styles.emptyCard}>
                                <Text style={styles.errorText}>
                                    {loadError}
                                </Text>

                                <TouchableOpacity
                                    style={styles.retryButton}
                                    onPress={() =>
                                        void handleRefreshButton()
                                    }
                                >
                                    <Text style={styles.retryButtonText}>
                                        Try Again
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        ) : categories.length === 0 ? (
                            <View style={styles.emptyCard}>
                                <Text style={styles.emptyTitle}>
                                    No active categories
                                </Text>

                                <Text style={styles.emptyText}>
                                    Add a category using the form above.
                                </Text>
                            </View>
                        ) : filteredCategories.length === 0 ? (
                            <View style={styles.emptyCard}>
                                <Text style={styles.emptyTitle}>
                                    No matching categories
                                </Text>

                                <Text style={styles.emptyText}>
                                    Try another category name.
                                </Text>
                            </View>
                        ) : (
                            filteredCategories.map((item) => (
                                <View
                                    key={item._id}
                                    style={styles.categoryCard}
                                >
                                    <View style={styles.categoryIcon}>
                                        <Text style={styles.categoryIconText}>
                                            {item.name
                                                .charAt(0)
                                                .toUpperCase()}
                                        </Text>
                                    </View>

                                    <View style={styles.categoryInfo}>
                                        <Text style={styles.categoryName}>
                                            {item.name}
                                        </Text>

                                        {!!item.description && (
                                            <Text
                                                style={
                                                    styles.categoryDescription
                                                }
                                            >
                                                {item.description}
                                            </Text>
                                        )}

                                        <Text style={styles.activeLabel}>
                                            Active
                                        </Text>
                                    </View>

                                    <View style={styles.actions}>
                                        <TouchableOpacity
                                            style={styles.editButton}
                                            onPress={() =>
                                                handleEditCategory(item)
                                            }
                                            disabled={
                                                deactivatingId !== null ||
                                                saving
                                            }
                                        >
                                            <Text
                                                style={styles.editButtonText}
                                            >
                                                Edit
                                            </Text>
                                        </TouchableOpacity>

                                        <TouchableOpacity
                                            style={[
                                                styles.deactivateButton,
                                                deactivatingId === item._id &&
                                                styles.disabledButton,
                                            ]}
                                            onPress={() =>
                                                setCategoryToDeactivate(item)
                                            }
                                            disabled={
                                                deactivatingId !== null ||
                                                saving
                                            }
                                        >
                                            {deactivatingId === item._id ? (
                                                <ActivityIndicator
                                                    size="small"
                                                    color="#991b1b"
                                                />
                                            ) : (
                                                <Text
                                                    style={
                                                        styles.deactivateButtonText
                                                    }
                                                >
                                                    Deactivate
                                                </Text>
                                            )}
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            ))
                        )}
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>

            <Modal
                visible={categoryToDeactivate !== null}
                transparent
                animationType="fade"
                onRequestClose={() => {
                    if (deactivatingId === null) {
                        setCategoryToDeactivate(null);
                    }
                }}
                statusBarTranslucent
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalCard}>
                        <View style={styles.modalIcon}>
                            <Text style={styles.modalIconText}>!</Text>
                        </View>

                        <Text style={styles.modalTitle}>
                            Deactivate Category?
                        </Text>

                        <Text style={styles.modalMessage}>
                            Are you sure you want to deactivate{" "}
                            <Text style={styles.modalCategoryName}>
                                {categoryToDeactivate?.name}
                            </Text>
                            ? This category will no longer appear in the
                            active category list.
                        </Text>

                        <View style={styles.modalActions}>
                            <TouchableOpacity
                                style={styles.modalCancelButton}
                                onPress={() =>
                                    setCategoryToDeactivate(null)
                                }
                                disabled={deactivatingId !== null}
                            >
                                <Text style={styles.modalCancelText}>
                                    Cancel
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[
                                    styles.modalConfirmButton,
                                    deactivatingId !== null &&
                                    styles.disabledButton,
                                ]}
                                onPress={() =>
                                    void confirmDeactivation()
                                }
                                disabled={
                                    deactivatingId !== null || saving
                                }
                            >
                                {deactivatingId ===
                                    categoryToDeactivate?._id ? (
                                    <ActivityIndicator color="#fff" />
                                ) : (
                                    <Text style={styles.modalConfirmText}>
                                        Deactivate
                                    </Text>
                                )}
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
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
        paddingBottom: 40,
    },
    content: {
        width: "100%",
        maxWidth: 800,
        alignSelf: "center",
    },
    title: {
        fontSize: 30,
        fontWeight: "700",
        color: "#111",
    },
    subtitle: {
        fontSize: 15,
        color: "#666",
        marginTop: 8,
        marginBottom: 24,
    },
    formCard: {
        backgroundColor: "#fff",
        borderWidth: 1,
        borderColor: "#e5e5e5",
        borderRadius: 14,
        padding: 22,
        marginBottom: 28,
    },
    sectionTitle: {
        fontSize: 19,
        fontWeight: "700",
        color: "#111",
    },
    label: {
        fontSize: 14,
        fontWeight: "600",
        color: "#333",
        marginTop: 18,
        marginBottom: 8,
    },
    input: {
        width: "100%",
        minHeight: 48,
        borderWidth: 1,
        borderColor: "#d4d4d4",
        borderRadius: 8,
        paddingHorizontal: 13,
        paddingVertical: 12,
        fontSize: 15,
        color: "#111",
        backgroundColor: "#fff",
    },
    descriptionInput: {
        minHeight: 90,
    },
    primaryButton: {
        minHeight: 50,
        backgroundColor: "#111",
        borderRadius: 9,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 22,
    },
    primaryButtonText: {
        color: "#fff",
        fontSize: 15,
        fontWeight: "600",
    },
    disabledButton: {
        opacity: 0.6,
    },
    cancelButton: {
        alignItems: "center",
        padding: 12,
        marginTop: 8,
    },
    cancelButtonText: {
        fontSize: 14,
        color: "#555",
        fontWeight: "600",
    },
    listHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 14,
    },
    refreshText: {
        color: "#2563eb",
        fontWeight: "600",
    },
    searchInput: {
        width: "100%",
        minHeight: 46,
        borderWidth: 1,
        borderColor: "#d4d4d4",
        borderRadius: 8,
        paddingHorizontal: 14,
        fontSize: 15,
        color: "#111",
        backgroundColor: "#fff",
        marginBottom: 16,
    },
    loader: {
        marginTop: 30,
    },
    emptyCard: {
        backgroundColor: "#fff",
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#e5e5e5",
        padding: 24,
        alignItems: "center",
    },
    emptyTitle: {
        fontSize: 17,
        fontWeight: "600",
        color: "#222",
    },
    emptyText: {
        fontSize: 14,
        color: "#666",
        marginTop: 8,
        textAlign: "center",
    },
    errorText: {
        fontSize: 14,
        color: "#b91c1c",
        textAlign: "center",
    },
    retryButton: {
        marginTop: 14,
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderWidth: 1,
        borderColor: "#d4d4d4",
        borderRadius: 8,
    },
    retryButtonText: {
        fontSize: 14,
        fontWeight: "600",
        color: "#111",
    },
    categoryCard: {
        flexDirection: "row",
        flexWrap: "wrap",
        alignItems: "center",
        backgroundColor: "#fff",
        borderWidth: 1,
        borderColor: "#e5e5e5",
        borderRadius: 12,
        padding: 15,
        marginBottom: 10,
        gap: 10,
    },
    categoryIcon: {
        width: 42,
        height: 42,
        borderRadius: 10,
        backgroundColor: "#f0f0f0",
        justifyContent: "center",
        alignItems: "center",
    },
    categoryIconText: {
        fontSize: 18,
        fontWeight: "700",
        color: "#222",
    },
    categoryInfo: {
        flex: 1,
        minWidth: 120,
    },
    categoryName: {
        fontSize: 15,
        fontWeight: "600",
        color: "#222",
    },
    categoryDescription: {
        fontSize: 13,
        color: "#666",
        marginTop: 4,
    },
    activeLabel: {
        color: "#166534",
        fontSize: 12,
        marginTop: 5,
    },
    actions: {
        flexDirection: "row",
        flexWrap: "wrap",
        alignItems: "center",
        gap: 8,
    },
    editButton: {
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderWidth: 1,
        borderColor: "#d4d4d4",
        borderRadius: 7,
    },
    editButtonText: {
        color: "#222",
        fontSize: 13,
        fontWeight: "600",
    },
    deactivateButton: {
        minWidth: 90,
        alignItems: "center",
        paddingHorizontal: 12,
        paddingVertical: 8,
        backgroundColor: "#fee2e2",
        borderRadius: 7,
    },
    deactivateButtonText: {
        color: "#991b1b",
        fontSize: 12,
        fontWeight: "600",
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },
    modalCard: {
        width: "100%",
        maxWidth: 420,
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 24,
        alignItems: "center",
        elevation: 8,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.18,
        shadowRadius: 12,
    },
    modalIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: "#fee2e2",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 16,
    },
    modalIconText: {
        color: "#b91c1c",
        fontSize: 26,
        fontWeight: "700",
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: "700",
        color: "#111827",
    },
    modalMessage: {
        fontSize: 14,
        lineHeight: 22,
        color: "#6b7280",
        textAlign: "center",
        marginTop: 12,
    },
    modalCategoryName: {
        fontWeight: "700",
        color: "#111827",
    },
    modalActions: {
        flexDirection: "row",
        width: "100%",
        gap: 12,
        marginTop: 24,
    },
    modalCancelButton: {
        flex: 1,
        minHeight: 44,
        borderWidth: 1,
        borderColor: "#d1d5db",
        borderRadius: 8,
        justifyContent: "center",
        alignItems: "center",
    },
    modalCancelText: {
        fontSize: 14,
        fontWeight: "600",
        color: "#374151",
    },
    modalConfirmButton: {
        flex: 1,
        minHeight: 44,
        backgroundColor: "#dc2626",
        borderRadius: 8,
        justifyContent: "center",
        alignItems: "center",
    },
    modalConfirmText: {
        fontSize: 14,
        fontWeight: "600",
        color: "#fff",
    },
});
