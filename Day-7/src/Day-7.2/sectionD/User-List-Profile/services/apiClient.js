const BASE_URL = import.meta.env.VITE_API_URL;

export async function request(path, option = {}){
    
    const response = await fetch(`${BASE_URL}${path}`, option);

    if(!response.ok){
        throw new Error(`Request Failed (${response.status})`)
    }

    return response.json();
}