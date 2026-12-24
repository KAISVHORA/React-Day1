import { useSearchParams } from "react-router-dom"


function UseListParams() {
    const [searchParams, setSearchParams] = useSearchParams();

    const params = {
        search: searchParams.get("search") ?? "",
        category: searchParams.get("category") ?? "",
        sort: searchParams.get("sort") ?? "",
        page: Number(searchParams.get("page")) || 1
    };

    function updateParams(changes, {resetPage = true} = {}){

        const next = new URLSearchParams(searchParams);

        Object.entries(changes).forEach(([key, value]) => {
            if(value === "" || value === null || value === undefined) next.delete(key);
            else next.set(key, String(value));
        });

        if(resetPage && !("page" in changes)) next.delete("page");

        setSearchParams(next);
    }

    return [params, updateParams];
}

export default UseListParams