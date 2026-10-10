
// const API_URL =
//     process.env.EXPO_PUBLIC_API_URL || "http://localhost:5000";

// export default API_URL;

const API_URL = (
    process.env.EXPO_PUBLIC_API_URL || "http://192.168.10.84:5000"
).trim().replace(/\/+$/, "");

export default API_URL;