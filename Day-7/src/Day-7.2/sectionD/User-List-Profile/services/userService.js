import { request } from "./apiClient";

export function getUser({ limit = 12, signal } = {}) {
    return request(`/users?limit=${limit}`, { signal });
}

export function getUserBybt({id, signal} = {}){
    return request(`/users?id=${id}`, (signal));
}