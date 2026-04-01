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
export const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export const CommonUnderDevelopement: string = "This feature is under development and will be available soon.";


