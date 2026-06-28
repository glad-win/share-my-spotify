import { Card, Button, Image } from "react-bootstrap";
import { useEffect, useState } from "react";
import Head from "next/head";
import { CLIENT_ID, REDIRECT_URI, SCOPES } from "@/constants/constants";
import { buildAuthUrl, exchangeCodeForToken } from "@/utils/api";
import { useRouter } from "next/router";

const Login = () => {
  const router = useRouter();
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!router.isReady) return;

    const { code, error: authError } = router.query;

    if (authError) {
      setError("Spotify login was denied or failed.");
      return;
    }

    if (!code) return;

    exchangeCodeForToken(code, CLIENT_ID, REDIRECT_URI)
      .then(({ access_token }) => {
        localStorage.setItem("accessToken", access_token);
        router.replace("/dashboard");
      })
      .catch((err) => {
        setError(err.message);
      });
  }, [router]);

  const handleLogin = async () => {
    const url = await buildAuthUrl(CLIENT_ID, REDIRECT_URI, SCOPES);
    window.location = url;
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}>
      <Head>
        <title>login</title>
      </Head>
      <Card>
        <Card.Header>
          <Image
            src={"/spotify_logo.svg"}
            alt="Spotify logo"
            width={35}
            height={35}
          />
        </Card.Header>
        <Card.Body>
          <Card.Title>Explore your top tracks and artists!</Card.Title>
          <Card.Text>Please login to your Spotify account to begin.</Card.Text>
          {error && <p style={{ color: "red", fontSize: "0.9rem" }}>{error}</p>}
          <Button
            variant="primary"
            onClick={handleLogin}
            style={{ backgroundColor: "#1DB954", borderColor: "#1DB954" }}>
            Login to Spotify
          </Button>
        </Card.Body>
      </Card>
    </div>
  );
};

export default Login;
