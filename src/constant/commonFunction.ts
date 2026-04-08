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
        borderRadius: "8px",
        transition: "all 0.2s ease-in-out",
        "&:hover": {
            backgroundColor: "#ffffff",
            boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
        },
        "&.Mui-focused": {
            backgroundColor: "#ffffff",
            boxShadow: "0 6px 15px rgba(79, 70, 229, 0.08)",
            "& fieldset": {
                border: "2px solid #4F46E5 !important",
            },
        },
    },
    "& .MuiFormHelperText-root": {
        fontSize: "10px",
        fontWeight: 500,
        mx: 1,
    },
};

export const labelStyles = {
    fontSize: "14px",
    fontWeight: 800,
    // textTransform: "uppercase",
    letterSpacing: "0.10rem",
    color: "#475569",
    ml: 0.5,
    mb: 0.5,
    display: "block",
    transition: "all 0.3s ease",
    "&.Mui-focused": {
        color: "#4F46E5",
        letterSpacing: "0.2rem",
    },
};