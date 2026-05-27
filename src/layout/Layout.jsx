import React, { useState } from "react";
import {
    Box,
    CssBaseline,
    Drawer,
    AppBar,
    Toolbar,
    Typography,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    IconButton,
} from "@mui/material";

import { Outlet, useNavigate } from "react-router-dom";

import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import SettingsIcon from "@mui/icons-material/Settings";

const drawerWidth = 240;

const menuItems = [
    { text: "Home", path: "/", icon: <HomeIcon /> },
    { text: "Analytics", path: "/analytics", icon: <AnalyticsIcon /> },
    { text: "Services", path: "/services", icon: <SettingsIcon /> },
];

export default function NewFile() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const navigate = useNavigate();

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const drawer = (
        <Box>
            <Toolbar />
            <List>
                {menuItems.map((item, index) => (
                    <ListItemButton
                        key={index}
                        onClick={() => {
                            navigate(item.path);
                            setMobileOpen(false);
                        }}
                    >
                        <ListItemIcon>{item.icon}</ListItemIcon>
                        <ListItemText primary={item.text} />
                    </ListItemButton>
                ))}
            </List>
        </Box>
    );

    return (
        <Box sx={{ display: "flex" }}>
            <CssBaseline />

            {/* APP BAR */}
            <AppBar position="fixed">
                <Toolbar>
                    <IconButton
                        onClick={handleDrawerToggle}
                        sx={{ display: { sm: "none" }, color: "#fff" }}
                    >
                        <MenuIcon />
                    </IconButton>

                    <Typography>Dashboard</Typography>
                </Toolbar>
            </AppBar>

            {/* SIDEBAR */}
            <Drawer
                variant="permanent"
                sx={{
                    display: { xs: "none", sm: "block" },
                    "& .MuiDrawer-paper": { width: drawerWidth },
                    zIndex: '2',

                }}
                open
            >
                {drawer}
            </Drawer>

            {/* MOBILE */}
            <Drawer
                variant="temporary"
                open={mobileOpen}
                onClose={handleDrawerToggle}
                sx={{ display: { xs: "block", sm: "none" } }}
            >
                {drawer}
            </Drawer>

            {/* MAIN AREA  */}
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 3,
                    mt: 8,
                    width: "100%",
                    width: `calc(100% - ${drawerWidth}px)`,
                    width: '100%',
                    ml: `${drawerWidth}px`,
                    background: "#f5f6fa",
                    minHeight: "100vh",
                }}
            >
                {/*  THIS IS WHERE PAGES LOAD */}
                <Outlet />
            </Box>
        </Box>
    );
}