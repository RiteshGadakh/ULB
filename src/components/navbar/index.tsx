import { useState, Fragment } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

import { type Theme } from '@mui/material/styles';
import { Box, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, useMediaQuery, Collapse } from '@mui/material';

import { ExpandLess, ExpandMore } from '@mui/icons-material';
import { type RootState } from '@redux/store';
import MiniDrawerStyled from './components/MiniDrawerStyled';
import { useSettings } from '@providers/SettingsProvider';
import { Icons } from './components/CommonIconMapping';
import { Menu } from '@utils/dto/module/roles.permission.type';

export const handleIcons = (iconName: keyof typeof Icons) => {
	if (!iconName || !(iconName in Icons)) return null;
	const IconComponent = Icons[iconName];
	return <IconComponent sx={{ fontSize: '24px' }} />;
};
const RenderNavs = () => {
	const location = useLocation();
	const [openDropdowns, setOpenDropdowns] = useState<Record<string, boolean>>({});

	const permissions = useSelector((state: RootState) => state.permission.sidemenu);

	const handleShowSubMenus = (menuSlug: number) => {
		setOpenDropdowns((prevState) => {
			const isCurrentlyOpen = prevState[menuSlug];
			return { [menuSlug]: !isCurrentlyOpen };
		});
	};

	const isMenuActive = (menu: Menu): boolean => {
		return location.pathname.startsWith(menu.url);
	};

	const isMasterActive = (menu: Menu): boolean => {
		return !!menu.sub_menus?.some((subMenu: Menu) => isMenuActive(subMenu));
	};

	const renderMenuItems = (menu: Menu, depth: number = 0.3) => {
		const hasSubMenus = menu?.sub_menus && menu?.sub_menus.length > 0;
		const IconComponent = handleIcons(menu.icon as keyof typeof Icons)
		return (
			<Fragment key={menu.id}>
				<ListItem disablePadding sx={{ mb: 0.4 }} >
					<NavLink to={!hasSubMenus ? menu.url || "" : ""}
						className={() => {
							if (hasSubMenus) {
								return isMasterActive(menu) ? "menu-bar-item-active" : "menu-bar-item-inactive";
							}
							return isMenuActive(menu) ? "menu-bar-item-active" : "menu-bar-item-inactive";
						}}
						onClick={(e) => {
							if (hasSubMenus) {
								e.preventDefault()
								handleShowSubMenus(menu.id);
							}
						}}
						style={{ width: "100%" }}
					>
						<ListItemButton
							sx={{
								"&:hover": { backgroundColor: "transparent" },
								position: "relative",
								overflow: "hidden",
								borderRadius: "12px",
								pl: depth * 2.2,
							}}
						>
							<ListItemIcon sx={{ minWidth: "30px" }}>
								{IconComponent}
							</ListItemIcon>
							<ListItemText primary={menu?.name} />
							{hasSubMenus && (
								<ListItemIcon sx={{ minWidth: "20px" }}>
									{openDropdowns[menu.id] ? (
										<ExpandLess sx={{ fontSize: "25px" }} />
									) : (
										<ExpandMore sx={{ fontSize: "25px" }} />
									)}
								</ListItemIcon>
							)}
						</ListItemButton>
					</NavLink>
				</ListItem>
				{hasSubMenus && (
					<Collapse in={openDropdowns[menu.id] ?? false} timeout="auto" unmountOnExit>
						<List component="div" disablePadding>
							{menu?.sub_menus?.map((subMenu) => renderMenuItems(subMenu, depth + 1))}
						</List>
					</Collapse>
				)}
			</Fragment>
		);
	};

	return (
		<List component="nav" sx={{ pt: 0, ml: 1, mr: 1, mt: 9 }}>
			{permissions && permissions.map((menu: Menu, index: any) => renderMenuItems(menu))}
		</List>
	);
}

const AdminNavBar = ({ window }: { window?: () => Window }) => {
	const { isDashboardDrawerOpened, setIsDashboardDrawerOpened } = useSettings();
	const container = window !== undefined ? () => window().document.body : undefined;
	const matchDownMD = useMediaQuery((theme: Theme) => theme.breakpoints.down('lg'));

	return (
		<Box component="nav" sx={{ flexShrink: { md: 0 }, zIndex: 100, mt: '59px' }} aria-label="mailbox folders" >
			{!matchDownMD ? (
				<MiniDrawerStyled variant="permanent" open={isDashboardDrawerOpened}>
					<RenderNavs />
				</MiniDrawerStyled>
			) : (
				<Drawer
					container={container}
					variant="temporary"
					open={isDashboardDrawerOpened}
					onClose={setIsDashboardDrawerOpened}
					ModalProps={{ keepMounted: true }}
					sx={{
						zIndex: 100,
						display: { xs: 'block', lg: 'none' },
						'& .MuiDrawer-paper': {
							boxSizing: 'border-box',
							width: 250,
							borderRight: '1px solid',
							borderRightColor: 'divider',
							backgroundColor: '#fff',
							boxShadow: 'inherit'
						}
					}}
				>
					<RenderNavs />
				</Drawer>
			)}
		</Box>
	);
};

export default AdminNavBar;