import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import { Navbar, Nav, Image, Container } from "react-bootstrap";
import { PersonFillAdd, PersonFillDash } from "react-bootstrap-icons";
import { CLIENT_ID, REDIRECT_URI, SCOPES } from "@/constants/constants";
import { buildAuthUrl } from "@/utils/api";

const MainNav = () => {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    setIsLoggedIn(localStorage.getItem("accessToken") !== null);
  }, [router.pathname]);

  const handleNavbarLogin = async () => {
    const url = await buildAuthUrl(CLIENT_ID, REDIRECT_URI, SCOPES);
    window.location = url;
  };

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    router.push("/login");
  };

  return (
    <Navbar
      className="fixed-top navbar-dark"
      style={{ backgroundColor: "#1DB954" }}>
      <Container>
        <Navbar.Brand>
          <Image
            src="spotify_logo.svg"
            width="35"
            height="35"
            className="d-inline-block align-top"
            alt="spotify"
          />
        </Navbar.Brand>
        <Nav className="me-auto">
          <Nav.Link active={router.pathname === "/dashboard"} href="/dashboard">
            Dashboard
          </Nav.Link>
          <Nav.Link active={router.pathname === "/demo"} href="/demo">
            Demo
          </Nav.Link>
        </Nav>
        {!isLoggedIn ? (
          <PersonFillAdd
            onClick={handleNavbarLogin}
            style={{ color: "#FAF9F6", cursor: "pointer" }}
            size={23}
          />
        ) : (
          <PersonFillDash
            onClick={handleLogout}
            style={{ color: "#FAF9F6", cursor: "pointer" }}
            size={23}
          />
        )}
      </Container>
    </Navbar>
  );
};

export default MainNav;
