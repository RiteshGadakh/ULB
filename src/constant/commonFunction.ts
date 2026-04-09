export const generateBgColor = (input?: string | null): string => {
    if (!input?.trim()) {
        return "hsl(0, 0%, 75%)";
    }
    const normalized = input.trim().toLowerCase();
    const hash = [...normalized].reduce(
        (acc, char, i) => acc + char.charCodeAt(0) * (i + 1),
        0
    );
    const hue = hash % 360;
    const saturation = 70 + (hash % 20);
    const lightness = 55 + (hash % 10);
    return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
};

export const phoneRegex = /^(?:(?:\+91|91|0)[-\s]?)?[6-9]\d{9}$/;
export const PANRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
export const GSTRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
export const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export const CommonUnderDevelopement: string = "This feature is under development and will be available soon.";


// --- Common Premium Styles ---
export const MasterTextFieldStyles = {
    "& .MuiOutlinedInput-root": {
        fontFamily: "'Inter', 'Roboto', sans-serif",
        fontSize: "14px",
        fontWeight: 500,
        borderRadius: "8px",
        backgroundColor: "#ffffff",
        transition: "all 0.25s ease",

        "& fieldset": {
            borderColor: "#cbd5e1", // default border (gray-300)
            borderWidth: "1px",
        },

        "&:hover fieldset": {
            borderColor: "#94a3b8", // hover (gray-400)
        },

        "&.Mui-focused fieldset": {
            borderColor: "#6366f1", // primary (indigo)
            borderWidth: "2px",
        },

        "&.Mui-error fieldset": {
            borderColor: "#ef4444", // red for error
        },

        "&.Mui-disabled": {
            backgroundColor: "#f1f5f9",
            color: "#94a3b8",
        },

        "& input": {
            padding: "10px 12px",
            fontFamily: "'Inter', 'Roboto', sans-serif",
        },
    },

    "& .MuiInputLabel-root": {
        fontFamily: "'Inter', 'Roboto', sans-serif",
        fontSize: "13px",
        fontWeight: 500,
        color: "#475569",

        "&.Mui-focused": {
            color: "#6366f1",
        },

        "&.Mui-error": {
            color: "#ef4444",
        },
    },

    "& .MuiFormHelperText-root": {
        fontFamily: "'Inter', 'Roboto', sans-serif",
        fontSize: "11px",
        fontWeight: 500,
        marginLeft: "4px",
        marginTop: "4px",
        color: "#64748b",

        "&.Mui-error": {
            color: "#ef4444",
        },
    },
};
export const labelStyles = {
    fontSize: "12px",
    fontWeight: 700,
    letterSpacing: "0.08rem",
    color: "#334155",
    ml: 0.5,
    mb: 0.5,
    display: "block",
    textTransform: "uppercase",
    transition: "all 0.3s ease",
};