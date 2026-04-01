import { useDispatch, useSelector } from 'react-redux';
import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { AppBar, Box, Toolbar, IconButton, Typography, MenuItem, Menu, Tooltip, Avatar, Divider, useTheme, } from '@mui/material';
import { Logout, Password } from '@mui/icons-material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import FullscreenIcon from "@mui/icons-material/Fullscreen";
import FullscreenExitIcon from "@mui/icons-material/FullscreenExit";
import ContactPhoneOutlinedIcon from '@mui/icons-material/ContactPhoneOutlined';
import MenuIcon from '@mui/icons-material/Menu';

import { useSettings } from '@providers/SettingsProvider';
import { NAVIGATE_AUTH } from '@constant/urls.config';
import useResponsive from '@hooks/useResponsive';
import { showSnackbar } from '@redux/reducer/snackbarMessageSlice';
import { formatUserType } from '@utils/utils';
import { RootState } from '@redux/store';
import { LoginResponse } from '@utils/dto/module/user.type';
import logo from '@assets/images/Seal_of_Maharashtra.svg'
import { openDialog } from '@redux/reducer/dialogSlice';
export default function AdminTopBar() {
    const navigate = useNavigate();
    const { isTablet, isDesktop, isMobile } = useResponsive();
    const [isFullscreen, setIsFullscreen] = useState(false);
    const theme = useTheme();
    const dispatch = useDispatch();
    const authUser: LoginResponse = useSelector((state: RootState) => state.authUser);

    const { setIsDashboardDrawerOpened } = useSettings();

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [mobileMoreAnchorEl, setMobileMoreAnchorEl] = useState<null | HTMLElement>(null);

    const isMenuOpen = Boolean(anchorEl);
    const isMobileMenuOpen = Boolean(mobileMoreAnchorEl);

    const handleProfileMenuOpen = (event: any) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMobileMenuClose = () => {
        setMobileMoreAnchorEl(null);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
        handleMobileMenuClose();
    };

    const handleProfileNavigate = () => {
        setAnchorEl(null);
        handleMobileMenuClose();
    }
    const handleMobileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
        setMobileMoreAnchorEl(event.currentTarget);
    };

    const handleLogout = useCallback(() => {
        navigate(NAVIGATE_AUTH.LOGOUT_PAGE);
    }, [dispatch, navigate]);

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
            setIsFullscreen(true);
        } else if (document.exitFullscreen) {
            document.exitFullscreen();
            setIsFullscreen(false);
        }
    };

    const handleuserdevelopment = () => {
        dispatch(showSnackbar({ type: 'warning', message: 'Feature coming soon. Stay tuned!' }));
    }

    const handleChangePassword = () => {
        dispatch(openDialog({ dialogType: "ChangePasswordDialog", title: `Change Password`, size: "xs", payload: '' }));
    }

    const menuId = 'primary-search-account-menu';
    const renderMenu = (<Menu anchorEl={anchorEl} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} id={menuId} keepMounted transformOrigin={{ vertical: 'top', horizontal: 'right' }} open={isMenuOpen} onClose={handleMenuClose}>
        <MenuItem onClick={handleProfileNavigate}>
            <Avatar sx={{ width: 25, height: 25, mr: 1, bgcolor: 'primary.light' }} />
            <Box>
                <Typography variant='body1' sx={{ lineHeight: 1 }}>{authUser.User ? authUser.User.name : ''}</Typography>
                <Typography variant='caption' sx={{ fontSize: '0.7rem' }}>{formatUserType(authUser?.User?.user_type) || 'NA'}</Typography>
            </Box>
        </MenuItem>
        <Divider />
        <MenuItem onClick={handleChangePassword}><Avatar sx={{ width: 22, height: 22, mr: 1, bgcolor: '#fff' }}><Password sx={{ color: '#000', fontSize: 18 }} /></Avatar>Change Password</MenuItem>
        <Divider />
        <MenuItem onClick={handleLogout}><Avatar sx={{ width: 22, height: 22, mr: 1, bgcolor: '#fff' }}><Logout sx={{ color: '#000', fontSize: 18 }} /></Avatar>Logout</MenuItem>
    </Menu>);

    const mobileMenuId = 'primary-search-account-menu-mobile';
    const renderMobileMenu = (
        <Menu anchorEl={mobileMoreAnchorEl} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} id={mobileMenuId} keepMounted transformOrigin={{ vertical: 'top', horizontal: 'right' }} open={isMobileMenuOpen} onClose={handleMobileMenuClose}>
            <MenuItem onClick={handleProfileNavigate}>
                <Avatar sx={{ width: 25, height: 25, mr: 1, bgcolor: 'primary.light' }} />
                <Box>
                    <Typography variant='body1' sx={{ lineHeight: 1 }}>{authUser.User ? authUser.User.name : ''}</Typography>
                    <Typography variant='caption' sx={{ fontSize: '0.7rem' }}>{formatUserType(authUser?.User?.user_type) || 'NA'}</Typography>
                </Box>
            </MenuItem>
            <Divider />
            <MenuItem onClick={handleuserdevelopment}><Avatar sx={{ width: 22, height: 22, mr: 1, bgcolor: '#fff' }}><ContactPhoneOutlinedIcon sx={{ color: '#000', fontSize: 18 }} /></Avatar>Admin Support </MenuItem>
            <Divider />
            <MenuItem onClick={handleLogout}><Avatar sx={{ width: 22, height: 22, mr: 1, bgcolor: '#fff' }}><Logout sx={{ color: '#000', fontSize: 18 }} /></Avatar>Logout</MenuItem>
        </Menu>
    );

    return (
        <Box sx={{ zIndex: 101 }}>
            <AppBar elevation={5} sx={{ backgroundColor: 'common.white' }}>
                <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', minHeight: '65px !important', padding: 'none !important', px: { xs: 1, sm: 1 } }}>
                    <Box display="flex" alignItems="center" sx={{ flexGrow: 1, cursor: "pointer" }} >
                        <IconButton size='medium' color='primary' onClick={() => setIsDashboardDrawerOpened()}>
                            <MenuIcon fontSize='large' />
                        </IconButton>
                        <img src={'/logo/logo.jpeg'} alt="Banjara Labana Logo" style={{ width: isDesktop ? 60 : 42, height: isDesktop ? 60 : 42, borderRadius:'50%', }} />
                        <Box sx={{ borderRight: { xs: "none", md: `2px solid ${theme.palette.primary.main}` }, height: "35px", mx: 1 }} />
                        <Box sx={{ maxWidth: "500px", flexShrink: 1, p: { xs: 1, md: 1 } }}>
                            <Typography variant="h6" fontWeight="bold" color={theme.palette.primary.main} sx={{ fontSize: { xs: "0.9rem", md: "1.1rem" } }}>संत सेवालाल महाराज बंजारा-लबाना तांडा समृद्धी योजना
</Typography>
                            <Typography variant="body2" color={theme.palette.text.secondary} sx={{ display: { xs: "0.1rem", md: "block" }, fontSize: { xs: "0.6rem", md: "0.8rem" } }}> तांडा विकास, मूलभूत सुविधा आणि लाभार्थी माहिती संकलनासाठी सर्वेक्षण.</Typography>
                        </Box>
                    </Box>
                    <Box display="flex" alignItems="center">
                        {isDesktop && <>
                            <Box sx={{ borderRight: { xs: "none", md: `2px solid ${theme.palette.primary.main}` }, height: "35px", mx: 1 }} />
                            <IconButton color="primary" onClick={toggleFullscreen}>
                                {isFullscreen ? <FullscreenExitIcon /> : <FullscreenIcon />}
                            </IconButton>
                        </>}
                        {isDesktop && <Tooltip title="Profile">
                            <IconButton onClick={handleProfileMenuOpen} size="small" aria-controls={anchorEl ? 'profile-menu' : undefined} aria-haspopup="true" aria-expanded={anchorEl ? 'true' : undefined}>
                                <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.light' }} />
                            </IconButton>
                        </Tooltip>}
                        {(isMobile || isTablet) && <IconButton size="large" aria-label="show more" aria-controls={mobileMenuId} aria-haspopup="true" onClick={handleMobileMenuOpen}><MoreVertIcon /></IconButton>}
                    </Box>
                </Toolbar>
            </AppBar>
            {renderMobileMenu}
            {renderMenu}
        </Box>
    );
}