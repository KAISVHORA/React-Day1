import { request } from "./apiClient";

export function getUser({limit = 10, signal} = {}){
    return request(`/user?limit=${limit}`,  {signal});
}