import axios from "axios";

const configuredBaseUrl = import.meta.env.VITE_API_BASE_URL;
const BASE_URL = (
    configuredBaseUrl ||
    (import.meta.env.DEV ? "http://localhost:5000/api" : "/api")
).replace(/\/+$/, "");
const API_URL = `${BASE_URL}/students`;

const toFormData = (student) => {
    const formData = new FormData();
    Object.entries(student).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
            formData.append(key === "file" ? "file" : key, value);
        }
    });
    return formData;
};

//GET-get all students
export const getStudents = async () => {
        const response = await axios.get(API_URL, { withCredentials: true });
        return response.data;
};

//POST-Add new student
export const createStudent = async (student) => {
    const response = await axios.post(API_URL, toFormData(student), {
        withCredentials: true
    });
    return response.data;
};

//PUT-Update student
export const updateStudent = async (id, student) => {
    const response = await axios.put(`${API_URL}/${id}`, toFormData(student), {
        withCredentials: true
    });
    return response.data;
};

//DELETE-Delete student
export const deleteStudent = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`, {
        withCredentials: true
    });
    return response.data;
};

export const registerStudent= async (student) => {
    const response = await axios.post(`${API_URL}/register`,student , { withCredentials : true} );
    return response.data;
}

export const loginStudent =async (student) =>{
    const response =await axios.post(
        `${API_URL}/login`,student,
        { withCredentials: true }
    );
    return response.data;
};

export const logoutStudent = async () => {
    const response = await axios.post(`${API_URL}/logout`, {}, {
        withCredentials: true
    });
    return response.data;
};

//get student profile
export const getProfile = async () => {
    const response = await axios.get(`${API_URL}/profile`,
        {withCredentials:true});
        return response.data;
}
