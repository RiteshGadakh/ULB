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
        borderRadius: "12px",
        fontSize: "14px",
        fontWeight: 500,
        backgroundColor: "#f8fafc",
        transition: "all 0.25s ease",

        "& fieldset": {
            borderColor: "#e2e8f0",
        },

        "&:hover": {
            backgroundColor: "#ffffff",
            boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
        },

        "&.Mui-focused": {
            backgroundColor: "#ffffff",
            boxShadow: "0 8px 20px rgba(79, 70, 229, 0.12)",
        },

        "&.Mui-focused fieldset": {
            border: "2px solid #6366f1",
        },

        "& input": {
            padding: "10px 12px",
        },
    },

    "& .MuiFormHelperText-root": {
        fontSize: "11px",
        fontWeight: 500,
        marginLeft: "4px",
        marginTop: "4px",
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