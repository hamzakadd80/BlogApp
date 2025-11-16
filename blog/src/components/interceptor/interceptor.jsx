import axios from "axios";


//creer un instance

const api = axios.create({
    baseURL: "/api",
    withCredentials: true
})


api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config;
    },
    (error) => Promise.reject(error)

);

api.interceptors.response.use(
    (response)=>{
        return response ;
    },

    async (error)=>{
        const originalRequest = error.config;

        if(error.response?.status === 401 && !originalRequest._retry){
            originalRequest._retry=true;

            try{
                const res =await api.post("/auth/refresh");
                const newAccessToken = res.data.token;
                localStorage.setItem("token",newAccessToken);

                originalRequest.headers.Authorization=`Bearer ${newAccessToken}`

                return api(originalRequest);
            }catch(err){
                console.log("impossible de refraichir le token",err);
                window.location.href="/login"
            }
        }
        return Promise.reject(error);
    }

);

export default api;