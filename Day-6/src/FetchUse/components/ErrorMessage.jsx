
function ErrorMessage({ message, onRetry }) {
    console.log(message);
    return (
        <div role="alert" className="error-box">
            <p>{message}</p>
            {onRetry &&
                <button onClick={onRetry}>Try Again</button>
            }
        </div>
    )
}

export default ErrorMessage