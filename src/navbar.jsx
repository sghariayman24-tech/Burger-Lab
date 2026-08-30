import MenuIcon from "@mui/icons-material/Menu";
import IconButton from "@mui/material/IconButton";
import Drawer from "@mui/material/Drawer";
import { useState } from "react";
import "./App.css";

import Box from "@mui/material/Box";

import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
//import PhoneIcon from "@mui/icons-material/Phone";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import LocationOnIcon from "@mui/icons-material/LocationOn";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const socialLinks = [
    { text: "Facebook", icon: <FacebookIcon sx={{ color: "#1877F2" }} /> },
    { text: "Instagram", icon: <InstagramIcon sx={{ color: "#E4405F" }} /> },
    { text: "WhatsApp", icon: <WhatsAppIcon sx={{ color: "#25D366" }} /> },
    { text: "Google Maps", icon: <LocationOnIcon sx={{ color: "#EA4335" }} /> },
  ];

  const DrawerList = (
    <Box sx={{ width: 250 }} role="presentation" onClick={handleClose}>
      <List>
        {socialLinks.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton>
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
     

      {/*  
        <List>
            {["All mail", "Trash", "Spam"].map((text, index) => (
            <ListItem key={text} disablePadding>
                <ListItemButton>
                <ListItemIcon>
                    {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                </ListItemIcon>
                <ListItemText primary={text} />
                </ListItemButton>
            </ListItem>
            ))}
        </List>
        */}
    </Box>
  );

  function handleOpen() {
    setOpen(true);
  }
  function handleClose() {
    setOpen(false);
  }
  return (
    <>
      {/*CONTAINER */}

      <div className="w-full  bg-transparent grid grid-cols-1 md:grid-cols-3 p-4   fixed  top-0 z-50">
        {/*logo */}

        <div className="flex items-center gap-0 ">
          <img src="public/logo.png" alt="" className="h-20 rounded-full" />
          <div className="restaurant-desc">
            <h2>Premium Burgers</h2>
            <span></span>
            <p>Crafted Daily</p>
          </div>
        </div>

        {/*==logo ==*/}

        {/* Navbar content */}
        <div className="nav-links  mt-10 md:mt-0 grid grid-cols-5    ">
          <a href="#home">Home</a>

          <a href="#about">About</a>

          <a href="#gallery">Gallery</a>

          <a href="#menu">Menu</a>
          <a href="#contact">
            <button onClick={handleOpen}>Contact</button>
          </a>
        </div>
        {/*=== Navbar content ===*/}

        {/*CONTACT BUTTON */}

        <IconButton
          size="large"
          edge="start"
          color="inherit"
          aria-label="open drawer"
          sx={{ color: "white" }}
          onClick={handleOpen}
        >
          <div className="hidden md:block">
            <MenuIcon sx={{ fontSize: 40 }} />
          </div>
        </IconButton>

        {/*===CONTACT BUTTON ===*/}
      </div>
      <Drawer open={open} onClose={handleClose}>
        {DrawerList}
      </Drawer>

      {/*===CONTAINER ===*/}
    </>
  );
}
