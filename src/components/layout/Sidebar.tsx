
import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import MessageIcon from "@mui/icons-material/Message";
import SettingsIcon from "@mui/icons-material/Settings";

import { NavLink } from "react-router-dom";

const drawerWidth = 250;

function Sidebar() {
  const menuItems = [
    {
      title: "Dashboard",
      path: "/",
      icon: <DashboardIcon />,
    },
    {
      title: "Messages",
      path: "/messages",
      icon: <MessageIcon />,
    },
    {
      title: "Settings",
      path: "/settings",
      icon: <SettingsIcon />,
    },
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          borderRight: "1px solid #E2E8F0",
          backgroundColor: "#FFFFFF",
        },
      }}
    >
      <Box sx={{ p: 3 }}>
        <Typography variant="h6" color="primary">
          Integration Hub
        </Typography>

        <Typography variant="caption" color="text.secondary">
          Healthcare Middleware
        </Typography>
      </Box>

      <Divider />

      <List sx={{ px: 2, pt: 2 }}>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.path}
            component={NavLink}
            to={item.path}
            end={item.path === "/"}
            sx={{
              borderRadius: 2,
              mb: 1,
              color: "text.secondary",
              "&.active": {
                backgroundColor: "#EFF6FF",
                color: "#2563EB",
                "& .MuiListItemIcon-root": {
                  color: "#2563EB",
                },
              },
            }}
          >
            <ListItemIcon sx={{ color: "inherit", minWidth: 40 }}>
              {item.icon}
            </ListItemIcon>

            <ListItemText primary={item.title} />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );
}

export default Sidebar;
