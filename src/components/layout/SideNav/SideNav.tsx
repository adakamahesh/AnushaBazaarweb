import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, AccountCircle, Logout } from '@mui/icons-material';
import { Box, IconButton, Tooltip, Menu, MenuItem, Divider, Avatar } from '@mui/material';
import { useAppDispatch } from '@app/hooks';
import { logoutUser } from '@features/auth/authSlice';
import { Logo } from '@assets/index';
import styles from '@components/layout/SideNav/SideNav.module.scss';
import { useSelector } from 'react-redux';
import { useLogoutMutation } from '@api/endpoints/logoutApi';
import { RouteLinks } from '@routes/utils';

const SideNav: React.FC = () => {
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [logout] = useLogoutMutation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const user: any = useSelector((state: any) => state.auth.user);
  const handleLogout = () => {
    logout().unwrap();
    dispatch(logoutUser());
    handleMenuClose();
    navigate('/login');
  };

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => setAnchorEl(null);
  // const handleNotifOpen = (event: React.MouseEvent<HTMLElement>) =>
  //     setNotifAnchorEl(event.currentTarget);
  // const handleNotifClose = () => setNotifAnchorEl(null);

  return (
    <Box className={`${styles.sideNav} ${isCollapsed ? styles.collapsed : styles.expanded}`}
      sx={{
        height: "100vh",          // full screen height
        display: "flex",
        flexDirection: "column",
      }}>
      <Box className={`${styles.header} ${isCollapsed ? styles.collapsed : styles.expanded}`}>
        {!isCollapsed && (
          <Box className={styles.logoContainer}>
            <Box className={styles.logoIcon}>
              <img src={Logo} alt="Company Logo" />
            </Box>
            <Box className={styles.logoText}>Anusha Bazaar</Box>
          </Box>
        )}
        {isCollapsed && (
          <Box className={styles.logoIconCollapsed}>
            <img src={Logo} alt="Company Logo" />
          </Box>
        )}
      </Box>

      {/* Toggle Button */}
      <IconButton onClick={() => setIsCollapsed(!isCollapsed)} className={styles.toggleButton}>
        {isCollapsed ? (
          <ChevronRight sx={{ fontSize: 20 }} />
        ) : (
          <ChevronLeft sx={{ fontSize: 20 }} />
        )}
      </IconButton>

      {/* Navigation Links */}
      <Box
        component="nav"
        className={styles.nav}
        sx={{
          flex: 1,                 // take remaining space
          overflowY: "auto",       // 🔥 enable scroll
          overflowX: "hidden",
        }}
      >

        {RouteLinks.map((group, groupIndex) => (
          <Box key={group.section}>

            {/* Section Title */}
            {!isCollapsed && (
              <Box
                sx={{
                  padding: '10px 16px',
                  fontSize: '12px',
                  fontWeight: 600,
                  color: '#aaa',
                  textTransform: 'uppercase',
                  marginTop: groupIndex !== 0 ? '10px' : '0px',
                }}
              >
                {group.section}
              </Box>
            )}

            {/* Links */}
            {group.links.map(({ path, name, Icon }, index) => {
              const isActive = location.pathname === path;
              const isHovered = hoveredItem === name;

              return (
                <Tooltip key={name} title={isCollapsed ? name : ''} placement="right" arrow>
                  <Link
                    to={path}
                    className={styles.navLink}
                    onMouseEnter={() => setHoveredItem(name)}
                    onMouseLeave={() => setHoveredItem(null)}
                  >
                    <Box
                      className={`${styles.navItem} ${isCollapsed ? styles.collapsed : styles.expanded
                        } ${isActive ? styles.active : ''} ${isHovered ? styles.hovered : ''}`}
                    >
                      <Box className={styles.navIcon}>
                        <Icon />
                      </Box>

                      {!isCollapsed && (
                        <Box className={styles.navText}>{name}</Box>
                      )}
                    </Box>
                  </Link>
                </Tooltip>
              );
            })}
          </Box>
        ))}

      </Box>

      {/* User Profile Section */}
      <Box className={styles.userSection}
        sx={{
          borderTop: "1px solid rgba(255,255,255,0.1)",
        }}>
        <Box
          className={`${styles.userProfile} ${isCollapsed ? styles.collapsed : styles.expanded}`}
          onClick={handleMenuOpen}
        >
          <AccountCircle sx={{ fontSize: 32, color: 'white' }} />
          {!isCollapsed && (
            <Box className={styles.userInfo}>
              <Box className={styles.userName}>John Doe</Box>
              <Box className={styles.userEmail}>john.doe@example.com</Box>
            </Box>
          )}
        </Box>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          anchorOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'left',
          }}
        >
          <MenuItem disabled className="flex items-center gap-2">
            <Avatar />{' '}
            <Box className="">
              {user?.user_name} ({user?.role_id})
            </Box>
          </MenuItem>
          <Divider />
          <MenuItem disabled className="flex items-center gap-2">
            <Box className="">{user?.email_id}</Box>
          </MenuItem>
          <Divider />
          <MenuItem
            onClick={() => {
              handleMenuClose();
              handleLogout();
            }}
          >
            <Logout fontSize="small" sx={{ mr: 1, color: 'red' }} />
            <span className="text-red-500">Logout</span>
          </MenuItem>
        </Menu>
      </Box>
    </Box>
  );
};

export default SideNav;
