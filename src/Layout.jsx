import React from "react";
import { Box, Drawer, List, ListItemButton, ListItemText } from "@mui/material";
import { Outlet, useNavigate } from "react-router-dom";

const drawerWidth = 240;

export default function Layout() {
    const navigate = useNavigate();

    return (
        <Box sx={{ display: "flex" }}>

            {/* SIDEBAR */}
            <Drawer
                variant="permanent"
                sx={{
                    width: drawerWidth,
                    "& .MuiDrawer-paper": { width: drawerWidth },
                }}
            >
                <List>
                    <ListItemButton onClick={() => navigate("/")}>
                        <ListItemText primary="Home" />
                    </ListItemButton>

                    <ListItemButton onClick={() => navigate("/analytics")}>
                        <ListItemText primary="Analytics" />
                    </ListItemButton>

                    <ListItemButton onClick={() => navigate("/services")}>
                        <ListItemText primary="Services" />
                    </ListItemButton>
                </List>
            </Drawer>

            {/* MAIN AREA */}
            <Box sx={{ flex: 1, p: 3 }}>
                <Outlet />   {/* 👈 yahi pages render honge */}
            </Box>

        </Box>
    );
}