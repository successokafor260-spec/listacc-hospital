import "./Button.css";

const Button = ({ name, onClick, className = "" }) => {
    return (
        <button
            onClick={onClick}
            className={`bg-amber-200 px-4 py-2 rounded ${className}`}
        >
            {name}
        </button>
    );
};

export default Button;
