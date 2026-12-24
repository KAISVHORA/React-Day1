import { useNavigate } from "react-router-dom"

function AddProductForm() {
    const navigate = useNavigate();

    async function handleSubmit(event) {
        event.preventDefault();
        navigate("/products");
    }

    return (
        <form onSubmit={handleSubmit}>
            <button type="submit">Save</button>
            <button type="button" onClick={() => navigate(-1)}>Back</button>
        </form>
    );
}

export default AddProductForm