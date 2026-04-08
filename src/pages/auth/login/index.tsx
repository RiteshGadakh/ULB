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
    Paper,
    useTheme,
    Container,
} from "@mui/material";
import {
    LockPersonOutlined,
    PersonOutlineOutlined,
    PasswordOutlined,
    Visibility,
    VisibilityOff,
    HowToRegOutlined,
    EmailOutlined,
    LockOutlined,
    ArrowForward,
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
    const theme = useTheme();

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
        <Box sx={{ width: "100vw", height: "100vh", display: "flex", justifyContent: "center", alignItems: "center", backgroundImage: `linear-gradient(rgba(226, 212, 212, 0.4), rgba(231, 218, 218, 0.4)), url(${'/images/labour-bg9.jpg'})`, backgroundSize: "contain", backgroundPosition: "center", }} >
            <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', filter: 'drop-shadow(0 25px 50px rgba(0, 0, 0, 0.25))', }} >
                <Paper sx={{ width: '100%', maxWidth: '1150px', display: 'flex', gap: { xs: 0, md: 5 }, alignItems: 'center', borderRadius: '12px' }} >
                    {!isMobile && (
                        <Box
                            sx={{
                                
                                flex: 1,
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: 2,
                                maxWidth: '600px',
                            }}
                        >
                            <Box sx={{ position: 'relative', width: '100%', height: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center', py: 4, }} >
                                <Box
                                    component="img"
                                    src={'/images/labour-bg9.jpg'}
                                    alt="Project Management Illustration"
                                    loading="eager"
                                    sx={{
                                        position: 'relative',
                                        width: '100%',
                                        maxWidth: '300px',
                                        height: 'auto',
                                        objectFit: 'contain',
                                        filter: 'drop-shadow(0 25px 50px rgba(0, 0, 0, 0.25))',
                                        borderRadius: '20px',

                                    }}
                                />
                            </Box>

                            {/* Welcome Text */}
                            <Box
                                sx={{
                                    textAlign: 'center',
                                    maxWidth: '500px',
                                }}
                            >
                                <Typography
                                    sx={{
                                        color: 'rgba(0, 0, 0, 0.95)',
                                        fontSize: '1.15rem',
                                        fontWeight: 400,
                                        lineHeight: 1.6,
                                    }}
                                >
                                    Patna Urban Local Body (ULB)
                                </Typography>
                            </Box>
                        </Box>
                    )}
                    <Paper
                        elevation={0}
                        sx={{
                            width: { xs: '100%', md: '480px' },
                            flexShrink: 0,
                            borderRadius: '28px',
                            p: { xs: 2, sm: 3 },
                        }}
                    >
                        {/* Logo */}
                        <Box
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                mb: 1,
                            }}
                        >
                            <Avatar
                                sx={{
                                    width: 55,
                                    height: 55,
                                    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                                    fontSize: '1.9rem',
                                    fontWeight: 800,
                                }}
                            >
                                {/* DMS */}
                            </Avatar>
                        </Box>

                        <Typography
                            sx={{
                                fontSize: '1.2rem',
                                fontWeight: 700,
                                textAlign: 'center',
                                color: '#2d3748',
                            }}
                        >
                            Sign In
                        </Typography>

                        <Typography
                            sx={{
                                fontSize: '0.8rem',
                                textAlign: 'center',
                                color: '#718096',
                                mb: 2,
                                fontWeight: 500,
                            }}
                        >
                            ULB PATNA
                        </Typography>

                        {/* Form */}
                        <form onSubmit={handleLogin}>
                            <Box sx={{ mb: 2.5 }}>
                                <Typography
                                    variant="body2"
                                    sx={{
                                        fontWeight: 600,
                                        color: '#4a5568',
                                        mb: 1,
                                        fontSize: '0.9rem',
                                    }}
                                >
                                    Email Address
                                </Typography>
                                <TextField
                                    fullWidth
                                    placeholder="Enter your email"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '14px',
                                            backgroundColor: '#f7fafc',
                                            height: '45px',
                                            transition: 'all 0.3s',
                                            // '& fieldset': {
                                            //     borderColor: 'transparent',
                                            // },
                                            '&:hover': {
                                                backgroundColor: '#edf2f7',
                                                '& fieldset': {
                                                    borderColor: '#cbd5e0',
                                                },
                                            },
                                            '&.Mui-focused': {
                                                backgroundColor: '#fff',
                                                boxShadow: `0 0 0 3px ${theme.palette.primary.main}20`,
                                                '& fieldset': {
                                                    borderColor: theme.palette.primary.main,
                                                    borderWidth: '2px',
                                                },
                                            },
                                        },
                                    }}
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="end">
                                                <EmailOutlined
                                                    sx={{
                                                        // color: '#a0a ec0',
                                                        fontSize: '1.4rem',
                                                    }}
                                                />
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                            </Box>

                            <Box sx={{ mb: 1 }}>
                                <Typography
                                    variant="body2"
                                    sx={{
                                        fontWeight: 600,
                                        color: '#4a5568',
                                        mb: 1,
                                        fontSize: '0.9rem',
                                    }}
                                >
                                    Password
                                </Typography>
                                <TextField
                                    fullWidth
                                    placeholder="Enter your password"
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '14px',
                                            backgroundColor: '#f7fafc',
                                            height: '45px',
                                            transition: 'all 0.3s',
                                            // '& fieldset': {
                                            //     borderColor: 'transparent',
                                            // },
                                            '&:hover': {
                                                backgroundColor: '#edf2f7',
                                                '& fieldset': {
                                                    borderColor: '#cbd5e0',
                                                },
                                            },
                                            '&.Mui-focused': {
                                                backgroundColor: '#fff',
                                                boxShadow: `0 0 0 3px ${theme.palette.primary.main}20`,
                                                '& fieldset': {
                                                    borderColor: theme.palette.primary.main,
                                                    borderWidth: '2px',
                                                },
                                            },
                                        },
                                    }}
                                    InputProps={{
                                        startAdornment: (
                                            <InputAdornment position="end">
                                                <LockOutlined
                                                    sx={{
                                                        // color: '#a0aec0',
                                                        fontSize: '1.4rem',
                                                    }}
                                                />
                                            </InputAdornment>
                                        ),
                                        endAdornment: (
                                            <InputAdornment position="start">
                                                <IconButton
                                                    onClick={() => setShowPassword(!showPassword)}
                                                    edge="end"
                                                    sx={{
                                                        // color: '#a0aec0',
                                                        '&:hover': {
                                                            color: '#718096',
                                                        },
                                                    }}
                                                >
                                                    {showPassword ? <VisibilityOff /> : <Visibility />}
                                                </IconButton>
                                            </InputAdornment>
                                        ),
                                    }}
                                />
                            </Box>

                            {errorMessage && (
                                <Typography
                                    sx={{
                                        color: '#f56565',
                                        fontSize: '0.9rem',
                                        mb: 2,
                                        mt: 2,
                                        fontWeight: 500,
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 0.5,
                                    }}
                                >
                                    ⚠️ {errorMessage}
                                </Typography>
                            )}

                            <Typography
                                onClick={() => console.log('Forgot password')}
                                sx={{
                                    textAlign: 'right',
                                    mt: 2,
                                    mb: 3,
                                    color: theme.palette.primary.main,
                                    fontSize: '0.9rem',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    transition: 'all 0.3s',
                                    '&:hover': {
                                        color: theme.palette.primary.dark,
                                        textDecoration: 'underline'
                                    },
                                }}
                            >
                                Forgot Password?
                            </Typography>

                            <Button
                                fullWidth
                                type="submit"
                                onClick={handleLogin}
                                disabled={loading}
                                endIcon={!loading && <ArrowForward />}
                                sx={{
                                    py: 1.8,
                                    borderRadius: '14px',
                                    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                                    color: '#fff',
                                    fontSize: '1.05rem',
                                    fontWeight: 600,
                                    textTransform: 'none',
                                    boxShadow: `0 8px 24px ${theme.palette.primary.main}40`,
                                    transition: 'all 0.3s',
                                    '&:hover': {
                                        background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`,
                                        transform: 'translateY(-2px)',
                                        boxShadow: `0 12px 32px ${theme.palette.primary.main}50`,
                                    },
                                    '&:active': {
                                        transform: 'translateY(0)',
                                    },
                                    '&:disabled': {
                                        background: '#cbd5e0',
                                        color: '#718096',
                                        boxShadow: 'none',
                                    },
                                }}
                            >
                                {loading ? 'Signing In...' : 'Sign In'}
                            </Button>
                        </form>

                        <Typography
                            sx={{
                                textAlign: 'center',
                                mt: 4,
                                color: '#a0aec0',
                                fontSize: '0.85rem',
                            }}
                        >
                            © {new Date().getFullYear()} ULB. All Rights Reserved.
                        </Typography>
                    </Paper>
                </Paper>
            </Container>
        </Box>
    );
};

export default LoginPage;