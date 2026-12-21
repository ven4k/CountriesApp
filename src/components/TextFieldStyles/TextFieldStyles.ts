export const TextfieldStyles = {
    width: "100%",
    color: "#172033",
    "& .MuiOutlinedInput-root": {
        borderRadius: "12px",
        backgroundColor: "#fff",
        boxShadow: "0 8px 28px rgba(23, 32, 51, 0.06)",
        "& fieldset": {
            borderColor: "#dde3ea",
        }
    },
    "& .MuiOutlinedInput-root:hover": {
        "& > fieldset": {
            borderColor: "#aab5c3",
        }
    },
    "& .MuiOutlinedInput-root.Mui-focused": {
        "& > fieldset": {
            borderColor: "#316bf6",
            borderWidth: "1px",
        }
    },
    "& .MuiFormLabel-root": {
        color: "#718096"
    },
    "& .MuiInputBase-root": {
        "& input": {
            color: "#172033"
        }
    }
}

