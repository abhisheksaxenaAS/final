// //Node API
// import axios from "axios";

// const BASE_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:8000";
// export const submitContactForm = async (formData: any) => {
//   try {
//     const response = await axios.post(`${BASE_URL}/api/contacts`, formData, {
//       headers: {
//         "Content-Type": "application/json",
//       },
//     });
//     return response.data;
//   } catch (error: any) {
//     console.error("Error submitting contact form:", error.message);
//     throw error;
//   }
// };

//-------------------------------------------------------------------------------------------------------//

//supbase API
import { supabase } from "../components/supabaseClient";

export const submitContactForm = async (formData: {
    name: string;
    email: string;
    phone: string;
    company?: string;
    service?: string;
    message: string;
}) => {
    const { data, error } = await supabase
        .from("contact_messages")
        .insert([formData]);

    if (error) throw error;

    return data;
};





