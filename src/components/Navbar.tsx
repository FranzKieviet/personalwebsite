"use client";

import { AppBar, Toolbar, Typography, Box, Button} from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import { RESUME_URL } from "@/lib/links";
import CatPeek, { catHost } from "./CatPeek";
import DayNightToggle from "./DayNightToggle";

const navButtonStyle = {
  color: "var(--nav-text)",
  fontWeight: "bold",
  fontFamily: "Univers, sans-serif",
  transition: "all 0.3s ease",
  "&:hover": {
    color: "#0099D8",
    backgroundColor: "transparent",
  },

  "&::after": {
    content: '""',
    position: "absolute",
    width: "0%",
    height: "2px",
    bottom: 0,
    left: "50%",
    backgroundColor: "#0099D8",
    transition: "all 0.3s ease",
    transform: "translateX(-50%)",
  },

  "&:hover::after": {
    width: "70%",
  },
};

// Section links (About / Experience / Projects) are hidden on phones to keep the bar from crowding;
// visitors scroll through those sections anyway. Resume and Contact always show.
const sectionLinkStyle = {
  ...navButtonStyle,
  display: { xs: "none", sm: "inline-flex" },
};

// Contact is the main call to action: a thin blue outline makes it stand out a little
const contactButtonStyle = {
  ...navButtonStyle,
  ml: 0.5,
  px: 1.75,
  color: "#0099D8",
  border: "1.5px solid #0099D8",
  borderRadius: 999,
  "&:hover": {
    color: "#ffffff",
    backgroundColor: "#0099D8",
  },
  // No underline animation on the outlined button
  "&::after": { display: "none" },
};

export default function Navbar() {
  return (
    <AppBar
      position="fixed"
      color="transparent"
      elevation={0}
      sx={{ top: 0, zIndex: (theme) => theme.zIndex.appBar, backdropFilter: "blur(4px)" }}
    >
      <Toolbar>
        {/* LEFT SIDE (logo): takes you back to the top of the home page */}
        <Link
          href="/#top"
          className="navLogo" // gets a white tile in night mode (globals.css) so the black logo stays visible
          aria-label="Franz Kieviet, home"
          title="Home"
          style={{ display: "flex", borderRadius: 8 }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.06)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "")}
        >
          <Image
              src="/franz-logo-bart-theme.png"
              alt=""
              width={40}
              height={40}
              style={{ borderRadius: 8 }}
          />
        </Link>

        {/* RIGHT SIDE (navigation links) */}
        <Box sx={{ flexGrow: 1 }} /> {/* This is a spacer that pushes the links to the right */}
            <DayNightToggle />
            {/* On hover a cat paw, tail or head hangs down from under each link */}
            <Button className={catHost} sx={sectionLinkStyle} component="a" href="/#about">
              About
              <CatPeek pose="tail" side="center" direction="down" />
            </Button>
            <Button className={catHost} sx={sectionLinkStyle} component="a" href="/#experience">
              Experience
              <CatPeek pose="head" side="center" direction="down" />
            </Button>
            <Button className={catHost} sx={sectionLinkStyle} component="a" href="/#projects">
              Projects
              <CatPeek pose="paw" side="center" direction="down" />
            </Button>
            <Button
              className={catHost}
              sx={navButtonStyle}
              component="a"
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
              <CatPeek pose="tail" side="center" direction="down" />
            </Button>
            {/* "#contact" (not "/#contact"): every page now ends with the contact footer */}
            <Button className={catHost} sx={contactButtonStyle} component="a" href="#contact">
              Contact
              <CatPeek pose="paw" side="center" direction="down" />
            </Button>

      </Toolbar>
    </AppBar>
  );
}