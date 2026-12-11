import axios from "axios";

let BASE_URL="http://localhost:8181";

let API=axios.create({
    baseURL:BASE_URL,
    headers:{
        "Content-Type":"application/json"
    }
})

export default API;