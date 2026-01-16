import { Button, Stack, Typography } from "@mui/material";
import React from "react";
import { useNavigate } from "react-router-dom";

type Props = {};

const NotFound = (props: Props) => {
  const navigate = useNavigate();

  return (
    <Stack
      spacing={3}
      sx={{
        height: "100vh",
        maxWidth: { xs: "70%", md: "30%" },
        justifyContent: "center",
        margin: "auto",
        alignItems: "center",
      }}
    >
      <Typography variant="h1" align="center" color="lightgreen">
        404
      </Typography>
      <Typography variant="h5" align="center" color="text.secondary">
        Page Not Found
      </Typography>
      <Typography variant="body1" align="center" color="text.secondary">
        The page you're looking for doesn't exist or has been moved.
      </Typography>
      <Button
        variant="contained"
        onClick={() => navigate("/login")}
        sx={{ mt: 2 }}
      >
        Go to Login
      </Button>
    </Stack>
  );
};

export default NotFound;

