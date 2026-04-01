/**
 * LoginPage.tsx
 * Theme   : Deep purple + cyan on nature/landscape background
 * Fonts   : 'Outfit' (display headings) + 'DM Sans' (body/inputs)
 * Layout  : Full-screen bg image → centred frosted-glass card
 * BG img  : Unsplash nature landscape (swap URL for your own asset)
 */

import { useState } from "react";
import { useDispatch } from "react-redux";
import {
    Box,
    Typography,
    TextField,
    Button,
    InputAdornment,
    Divider,
    Avatar,
    FormLabel,
    IconButton,
    Fade,
    Slide,
} from "@mui/material";
import {
    LockPersonOutlined,
    PersonOutlineOutlined,
    PasswordOutlined,
    Visibility,
    VisibilityOff,
    HowToRegOutlined,
} from "@mui/icons-material";
import { loginService } from "@utils/services/auth.service";
import { emailRegex, phoneRegex } from "@constant/commonFunction";
import { setAuthUser } from "@redux/reducer/authUserSlice";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { encryptText, filterNavigableMenus } from "@utils/utils";
import { PermissionUsingRole } from "@utils/permission/Permission";
import useResponsive from "@hooks/useResponsive";
import { setPermission } from "@redux/reducer/permissionSlice";

/* ─────────────────────────────────────────────
   Design tokens  — edit here to retheme the page
───────────────────────────────────────────── */
const T = {
    /* Background — swap to your own asset path */
    bgImage:
        "url('https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=1920&q')",

    /* Purple palette */
    purple900: "#1a0533",
    purple700: "#3b0764",
    purple500: "#7c3aed",
    purple400: "#a855f7",

    /* Cyan accent */
    cyan400: "#22d3ee",
    cyan300: "#67e8f9",
    cyan200: "#a5f3fc",

    /* Glass card */
    glassBg: "rgba(20, 4, 46, 0.58)",
    glassBorder: "rgba(103, 232, 249, 0.18)",

    /* Text */
    textPrimary: "#f0f9ff",
    textMuted: "rgba(240,249,255,0.48)",

    /* Fonts */
    fontDisplay: "'Outfit', sans-serif",
    fontBody: "'DM Sans', sans-serif",
};

/* ─────────────────────────────────────────────
   Shared input styles
───────────────────────────────────────────── */
const fieldSx = {
    "& .MuiOutlinedInput-root": {
        borderRadius: "12px",
        backgroundColor: "transparent",         
        color: T.textPrimary,
        fontSize: "0.9rem",
        fontFamily: T.fontBody,
        transition: "background 0.2s, box-shadow 0.2s",
        "&:hover": { backgroundColor: "rgba(255,255,255,0.04)" },
        "&.Mui-focused": {
            backgroundColor: "rgba(34,211,238,0.05)",
            boxShadow: `0 0 0 2.5px ${T.cyan400}40`,
        },
        "& fieldset": {
            borderColor: "rgba(103,232,249,0.2)",
            legend: { display: "none" },          
        },
        "&:hover fieldset": { borderColor: `${T.cyan400}70` },
        "&.Mui-focused fieldset": { borderColor: T.cyan400, borderWidth: "1.5px" },
    },
    "& input": {
        color: T.textPrimary,
        fontFamily: T.fontBody,
        "&::placeholder": { color: T.textMuted, opacity: 1 },
    },
};

/* ─────────────────────────────────────────────
   Component
───────────────────────────────────────────── */
const LoginPage: React.FC = () => {
    const dispatch = useDispatch();
    const { isMobile } = useResponsive();

    const [loading, setLoading] = useState<boolean>(false);
    const [errorMessage, setErrorMessage] = useState<string>("");
    const [username, setUsername] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [showPassword, setShowPassword] = useState<boolean>(false);

    const clearError = () => setErrorMessage("");

    const handleLogin = async () => {
        setLoading(true);
        clearError();

        if (!emailRegex.test(username) && !phoneRegex.test(username)) {
            setErrorMessage("Please enter a valid email address or mobile number");
            setLoading(false);
            return;
        }
        if (!password) {
            setErrorMessage("Please enter your password");
            setLoading(false);
            return;
        }

        const { code, data, message } = await loginService({ username, password });

        if (code === 200 && data?.User) {
            const _data = { ExpiresAt: data.ExpiresAt, Token: data.Token, User: data.User };
            localStorage.setItem("__auth_session", encryptText(JSON.stringify(_data)));
            dispatch(setAuthUser(_data));

            const Permissions = PermissionUsingRole[data.User.user_type];
            const rec = {
                roles: Permissions.roles,
                menus: Permissions.menus,
                sidemenu: filterNavigableMenus(Permissions.menus),
            };
            localStorage.setItem("roles_permissions", encryptText(JSON.stringify(rec)));
            dispatch(setPermission(rec));

            dispatch(
                showSnackbar({
                    message: `🎉 Welcome, ${data.User.name}! You've successfully logged in.`,
                    type: "success",
                })
            );
        } else {
            setErrorMessage("Invalid credentials. Please try again.");
        }

        setLoading(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && username && password && !loading) handleLogin();
    };

    /* ── Render ── */
    return (
        <>
            {/* Google Fonts + keyframes */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800&family=DM+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap');
                @keyframes bgPan {
                    0%   { transform: scale(1.08) translateX(0px);   }
                    50%  { transform: scale(1.08) translateX(-18px);  }
                    100% { transform: scale(1.08) translateX(0px);   }
                }
                @keyframes floatOrb {
                    0%,100% { transform: translateY(0px)   scale(1);    }
                    50%     { transform: translateY(-22px) scale(1.04); }
                }
                @keyframes shimmerLine {
                    0%   { opacity: 0.4; }
                    50%  { opacity: 1;   }
                    100% { opacity: 0.4; }
                }
                @keyframes rotateConic {
                    from { transform: rotate(0deg);   }
                    to   { transform: rotate(360deg); }
                }
            `}</style>

            {/* ── Full-screen root ── */}
            <Box
                sx={{
                    position: "fixed",
                    inset: 0,
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: T.fontBody,
                }}
            >
                {/* 1. Nature landscape */}
                <Box
                    sx={{
                        position: "absolute",
                        inset: 0,
                        backgroundImage: T.bgImage,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        animation: "bgPan 30s ease-in-out infinite",
                        zIndex: 0,
                    }}
                />

                {/* 2. Deep-purple colour overlay */}
                <Box
                    sx={{
                        position: "absolute",
                        inset: 0,
                        background: `linear-gradient(
                            160deg,
                            rgba(26,5,51,0.84)   0%,
                            rgba(59,7,100,0.72)  45%,
                            rgba(8,25,45,0.82)  100%
                        )`,
                        zIndex: 1,
                    }}
                />

                {/* 3. Floating cyan orb – top right */}
                <Box
                    sx={{
                        position: "absolute",
                        width: 560, height: 560,
                        borderRadius: "50%",
                        background: `radial-gradient(circle, ${T.cyan400}1f 0%, transparent 68%)`,
                        top: "-14%", right: "-8%",
                        zIndex: 2,
                        animation: "floatOrb 10s ease-in-out infinite",
                    }}
                />

                {/* 4. Floating purple orb – bottom left */}
                <Box
                    sx={{
                        position: "absolute",
                        width: 420, height: 420,
                        borderRadius: "50%",
                        background: `radial-gradient(circle, ${T.purple400}2e 0%, transparent 68%)`,
                        bottom: "-12%", left: "-6%",
                        zIndex: 2,
                        animation: "floatOrb 14s ease-in-out infinite reverse",
                    }}
                />

                {/* ── Glass card ── */}
                <Fade in timeout={800}>
                    <Box
                        onKeyDown={handleKeyDown}
                        sx={{
                            position: "relative",
                            zIndex: 10,
                            width: isMobile ? "92vw" : 440,
                            maxWidth: "100%",

                            /* Frosted glass */
                            background: T.glassBg,
                            backdropFilter: "blur(30px) saturate(1.7)",
                            WebkitBackdropFilter: "blur(30px) saturate(1.7)",
                            border: `1px solid ${T.glassBorder}`,
                            borderRadius: "24px",
                            boxShadow: `
                                0 32px 80px rgba(0,0,0,0.55),
                                0 0 0 0.5px rgba(103,232,249,0.1) inset,
                                0 1px 0 rgba(255,255,255,0.07) inset
                            `,

                            px: isMobile ? 3 : 4.5,
                            py: isMobile ? 4 : 5,
                        }}
                    >
                        {/* Cyan shimmer line at top of card */}
                        <Box
                            sx={{
                                position: "absolute",
                                top: 0, left: "18%", right: "18%",
                                height: "2px",
                                background: `linear-gradient(90deg, transparent, ${T.cyan400}, transparent)`,
                                borderRadius: "0 0 4px 4px",
                                animation: "shimmerLine 3.5s ease-in-out infinite",
                            }}
                        />

                        {/* ── Avatar section ── */}
                        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", mb: 3.5 }}>

                            {/* Spinning conic ring */}
                            <Box sx={{ position: "relative", mb: 2.2 }}>
                                <Box
                                    sx={{
                                        position: "absolute",
                                        inset: -5,
                                        borderRadius: "50%",
                                        background: `conic-gradient(${T.cyan400}, ${T.purple400}, ${T.cyan400})`,
                                        opacity: 0.55,
                                        animation: "rotateConic 6s linear infinite",
                                    }}
                                />
                                {/* Inner mask to give ring appearance */}
                                <Box
                                    sx={{
                                        position: "absolute",
                                        inset: -1,
                                        borderRadius: "50%",
                                        background: T.glassBg,
                                        zIndex: 0,
                                    }}
                                />
                                <Avatar
                                    sx={{
                                        position: "relative",
                                        zIndex: 1,
                                        width: 68, height: 68,
                                        background: `linear-gradient(145deg, ${T.purple700}, ${T.purple900})`,
                                        border: `2px solid ${T.cyan400}55`,
                                        boxShadow: `0 0 28px ${T.cyan400}44`,
                                    }}
                                >
                                    <LockPersonOutlined sx={{ fontSize: 30, color: T.cyan300 }} />
                                </Avatar>
                            </Box>

                            <Typography
                                variant="h5"
                                sx={{
                                    fontFamily: T.fontDisplay,
                                    fontWeight: 800,
                                    fontSize: "1.65rem",
                                    color: T.textPrimary,
                                    letterSpacing: "-0.4px",
                                    lineHeight: 1.15,
                                }}
                            >
                                Welcome Back
                            </Typography>
                            <Typography
                                variant="body2"
                                sx={{
                                    fontFamily: T.fontBody,
                                    color: T.textMuted,
                                    mt: 0.6,
                                    fontSize: "0.85rem",
                                    letterSpacing: "0.2px",
                                }}
                            >
                                Sign in to ULB account
                            </Typography>
                        </Box>

                        {/* ── Username field ── */}
                        <TextField
                            variant="outlined"
                            required
                            fullWidth
                            placeholder="Email or mobile number"
                            value={username}
                            autoComplete="username"
                            onChange={(e) => { setUsername(e.target.value); clearError(); }}
                            InputProps={{
                                notched: false,                           // ← stops MUI cutting the notch
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <PersonOutlineOutlined
                                            fontSize="small"
                                            sx={{ color: T.cyan400, ml: 0.5, mr: 1 }}
                                        />
                                        <Divider
                                            orientation="vertical"
                                            sx={{ height: 20, borderColor: T.glassBorder }}
                                        />
                                    </InputAdornment>
                                ),
                            }}
                            sx={fieldSx}
                        />

                        {/* ── Password field ── */}
                        <TextField
                            variant="outlined"
                            required
                            fullWidth
                            type={showPassword ? "text" : "password"}
                            placeholder="Password"
                            value={password}
                            autoComplete="current-password"
                            onChange={(e) => { setPassword(e.target.value); clearError(); }}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <PasswordOutlined
                                            fontSize="small"
                                            sx={{ color: T.cyan400, ml: 0.5, mr: 1 }}
                                        />
                                        <Divider
                                            orientation="vertical"
                                            sx={{ height: 20, borderColor: T.glassBorder }}
                                        />
                                    </InputAdornment>
                                ),
                                endAdornment: (
                                    <InputAdornment position="end" sx={{ mr: 0.5 }}>
                                        <IconButton
                                            onClick={() => setShowPassword((p) => !p)}
                                            edge="end"
                                            size="small"
                                            sx={{
                                                color: T.textMuted,
                                                "&:hover": { color: T.cyan300 },
                                            }}
                                        >
                                            {showPassword
                                                ? <VisibilityOff fontSize="small" />
                                                : <Visibility fontSize="small" />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                            sx={{ ...fieldSx, mt: 1.5 }}
                        />

                        {/* ── Error message ── */}
                        {errorMessage && (
                            <Slide in direction="down" timeout={250}>
                                <FormLabel
                                    error
                                    sx={{
                                        display: "block",
                                        fontFamily: T.fontBody,
                                        fontSize: "0.8rem",
                                        fontWeight: 500,
                                        mt: 1,
                                        mb: 0.5,
                                        pl: 0.5,
                                        color: "#f87171 !important",
                                    }}
                                >
                                    ⚠&nbsp;{errorMessage}
                                </FormLabel>
                            </Slide>
                        )}

                        {/* ── Sign In button ── */}
                        <Button
                            onClick={handleLogin}
                            fullWidth
                            variant="contained"
                            disabled={loading || !username || !password}
                            sx={{
                                mt: 2.5,
                                py: 1.55,
                                borderRadius: "12px",
                                fontFamily: T.fontDisplay,
                                fontWeight: 700,
                                fontSize: "1rem",
                                letterSpacing: "0.5px",
                                textTransform: "none",
                                background: `linear-gradient(135deg, ${T.purple500} 0%, ${T.cyan400} 100%)`,
                                boxShadow: `0 8px 24px ${T.purple500}55`,
                                transition: "all 0.25s ease",
                                "&:hover": {
                                    background: `linear-gradient(135deg, ${T.purple400} 0%, ${T.cyan300} 100%)`,
                                    boxShadow: `0 12px 32px ${T.cyan400}44`,
                                    transform: "translateY(-2px)",
                                },
                                "&:active": { transform: "translateY(0)" },
                                "&.Mui-disabled": {
                                    background: "rgba(255,255,255,0.08)",
                                    color: "rgba(255,255,255,0.25)",
                                    boxShadow: "none",
                                },
                            }}
                        >
                            {loading ? "Signing In…" : "Sign In"}
                        </Button>

                        {/* ── Divider ── */}
                        <Divider
                            sx={{
                                my: 3,
                                "&::before, &::after": { borderColor: T.glassBorder },
                            }}
                        >
                            <Typography
                                variant="caption"
                                sx={{
                                    fontFamily: T.fontBody,
                                    color: T.textMuted,
                                    px: 1.5,
                                    fontSize: "0.7rem",
                                    letterSpacing: "1.8px",
                                    textTransform: "uppercase",
                                }}
                            >
                                New here?
                            </Typography>
                        </Divider>

                        {/* ── Register button ── */}
                        <Button
                            fullWidth
                            variant="outlined"
                            endIcon={<HowToRegOutlined />}
                            sx={{
                                borderRadius: "12px",
                                fontFamily: T.fontDisplay,
                                fontWeight: 600,
                                fontSize: "0.9rem",
                                textTransform: "none",
                                color: T.cyan300,
                                borderColor: `${T.cyan400}50`,
                                py: 1.3,
                                letterSpacing: "0.3px",
                                transition: "all 0.22s ease",
                                "&:hover": {
                                    borderColor: T.cyan400,
                                    background: `${T.cyan400}0f`,
                                    boxShadow: `0 0 20px ${T.cyan400}22`,
                                    transform: "translateY(-1px)",
                                },
                            }}
                        >
                            Create an Account
                        </Button>

                        {/* ── Footer note ── */}
                        <Typography
                            variant="caption"
                            sx={{
                                display: "block",
                                textAlign: "center",
                                mt: 2.5,
                                fontFamily: T.fontBody,
                                color: T.textMuted,
                                fontSize: "0.72rem",
                            }}
                        >
                            By signing in, you agree to our{" "}
                            <Box
                                component="span"
                                sx={{
                                    color: T.cyan400,
                                    cursor: "pointer",
                                    "&:hover": { textDecoration: "underline" },
                                }}
                            >
                                Terms &amp; Privacy Policy
                            </Box>
                        </Typography>
                    </Box>
                </Fade>
            </Box>
        </>
    );
};

export default LoginPage;