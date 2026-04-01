import { useState } from "react";
import { useDispatch } from "react-redux";
import {
    Container,
    Box,
    Typography,
    TextField,
    Button,
    InputAdornment,
    Divider,
    Avatar,
    Grid,
    FormLabel,
    useTheme,
    Fade,
    IconButton,
} from "@mui/material";
import { LockPersonOutlined, PersonOutlineOutlined, PublicOutlined, PasswordOutlined, Visibility, VisibilityOff } from "@mui/icons-material";
import { loginService } from "@utils/services/auth.service";
import { emailRegex, phoneRegex } from "@constant/commonFunction";
import { setAuthUser } from "@redux/reducer/authUserSlice";
import { showSnackbar } from "@redux/reducer/snackbarMessageSlice";
import { encryptText, filterNavigableMenus } from "@utils/utils";
import { PermissionUsingRole } from "@utils/permission/Permission";
import useResponsive from "@hooks/useResponsive";
import { setPermission } from "@redux/reducer/permissionSlice";


const LoginPage: React.FC = () => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState<boolean>(false);
    const [errorMessage, setErrorMessage] = useState<string>('');
    const [username, setUsername] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const { isMobile } = useResponsive();
    const theme = useTheme();

    const handleLogin = async () => {
        setLoading(true);
        setErrorMessage("");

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

        const payload = { username, password };
        const { code, data, message } = await loginService(payload);
        if (code === 200 && data?.User) {
            const _data = { ExpiresAt: data.ExpiresAt, Token: data.Token, User: data.User };
            const encryptedSession = encryptText(JSON.stringify(_data));
            localStorage.setItem("__auth_session", encryptedSession);
            dispatch(setAuthUser(_data));

            const Permissions = PermissionUsingRole[data?.User.user_type];
            const rec = {
                roles: Permissions.roles,
                menus: Permissions.menus,
                sidemenu: filterNavigableMenus(Permissions.menus),
            };
            localStorage.setItem('roles_permissions', encryptText(JSON.stringify(rec)));
            dispatch(setPermission(rec));

            dispatch(showSnackbar({ message: `🎉 Welcome, ${data.User.name}! You’ve successfully logged in.`, type: "success" }));
        } else {
            setErrorMessage(message || "Invalid credentials. Please try again");
        }

        setLoading(false);
    };

    return (
        <Box
            sx={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100vw",
                height: "100dvh",
                backgroundImage: `url(${''})`,
                backgroundSize: {
                    xs: "cover",   // mobile
                    sm: "cover",
                    md: "cover",
                },
                backgroundPosition: {
                    xs: "center top", // 👈 better crop on mobile
                    sm: "center",
                },
                backgroundRepeat: "no-repeat",
                overflow: "hidden",

                "&::before": {
                    content: '""',
                    position: "absolute",
                    inset: 0,
                    // optional overlay
                    // background: "linear-gradient(135deg, #fe8c0a54, #35539073)",
                    zIndex: 0,
                },
            }}
        >
            <Box sx={{ display: "flex", alignItems: "end", justifyContent: "center", height: "100vh", }}>
                <Fade in timeout={1000}>
                    <Container
                        component="main"
                        sx={{
                            width: isMobile ? "100%" : "400px",
                            maxWidth: "100%",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            // backgroundColor: "background.paper",
                            borderRadius: 4,
                            // boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
                            backdropFilter: "blur(1px)",
                            px: isMobile ? 2 : 3,
                            py: isMobile ? 2 : 3,
                            mb:20
                        }}
                    >
                        {/* <Grid size={{ xs: 12, sm: 6 }}>
                            <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", p: isMobile ? 1 : 2 }}>
                                {!isMobile && (
                                    <>
                                        <Avatar
                                            sx={{
                                                width: 72,
                                                height: 72,
                                                background: `linear-gradient(180deg, #FE8E0A, #355390)`,
                                                mb: 1,
                                                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
                                            }}
                                        >
                                            <LockPersonOutlined fontSize="large" />
                                        </Avatar>
                                        <Typography
                                            component="h1"
                                            variant="h4"
                                            fontWeight={700}
                                            color="text.primary"
                                            sx={{ letterSpacing: "-0.5px", mb: 1 }}
                                        >
                                            Sign In
                                        </Typography>
                                    </>
                                )}
                            </Box>
                        </Grid> */}

                        {/* Username */}
                        <TextField
                            variant="outlined"
                            required
                            fullWidth
                            placeholder="Enter email or mobile number"
                            value={username}
                            onChange={(e) => {
                                setUsername(e.target.value);
                                setErrorMessage("");
                            }}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <PersonOutlineOutlined fontSize="small" sx={{ mr: 1, ml: 1, color: theme.palette.primary.main }} />
                                        <Divider orientation="vertical" sx={{ height: 20, borderColor: theme.palette.primary.light }} />
                                    </InputAdornment>
                                ),
                            }}
                            sx={{
                                mb: 1,
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: 3,
                                    backgroundColor: "rgba(255, 255, 255, 0.9)",
                                },
                            }}
                        />

                        {/* Password */}
                        <TextField
                            variant="outlined"
                            required
                            fullWidth
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter Password"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                setErrorMessage("");
                            }}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <PasswordOutlined fontSize="small" sx={{ mr: 1, ml: 1 }} color="primary" />
                                        <Divider orientation="vertical" sx={{ height: 20, borderColor: theme.palette.primary.light }} />
                                    </InputAdornment>
                                ),
                                endAdornment: (
                                    <InputAdornment position="end" sx={{ mr: 1 }}>
                                        <IconButton onClick={() => setShowPassword((prev) => !prev)} edge="end" size="small">
                                            {showPassword ? <VisibilityOff color="primary" /> : <Visibility color="primary" />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                            sx={{
                                mb: 1,
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: 3,
                                    backgroundColor: "rgba(255, 255, 255, 0.9)",
                                },
                            }}
                        />

                        {/* Error */}
                        {errorMessage && (
                            <FormLabel error sx={{ fontSize: "0.9rem", fontWeight: 500, mt: 0.5, mb: 1 }}>
                                {errorMessage}
                            </FormLabel>
                        )}

                        {/* Sign In */}
                        <Button
                            onClick={handleLogin}
                            fullWidth
                            variant="contained"
                            color="primary"
                            disabled={loading || !username || !password}
                            sx={{
                                mt: 1,
                                py: 1.5,
                                fontWeight: 600,
                                borderRadius: 3,
                            }}
                        >
                            {loading ? "Signing In..." : "Sign In"}
                        </Button>

                        {/* Register */}
                        {/* <Box sx={{ mt: 2 }}>
                            <Button
                                variant="text"
                                color="primary"
                                endIcon={<PublicOutlined />}
                                sx={{
                                    fontStyle: "italic",
                                    fontWeight: 500,
                                    textTransform: "none",
                                    "&:hover": { textDecoration: "underline" },
                                }}
                            >
                                Register Now
                            </Button>
                        </Box> */}
                    </Container>
                </Fade>
            </Box>
        </Box>
    );
};

export default LoginPage;
