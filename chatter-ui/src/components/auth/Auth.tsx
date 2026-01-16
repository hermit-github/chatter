import { Chat } from "@mui/icons-material";
import {
  Box,
  Button,
  Stack,
  TextField,
  Typography,
  keyframes,
} from "@mui/material";
import React, { useState } from "react";

type AuthProps = {
  submitLabel: string;
  onSubmit: (formData: { email: string; password: string }) => Promise<void>;
  children: React.ReactNode;
};

// Animation keyframes for the chat icon - combines pulse and bounce
const chatAnimation = keyframes`
  0%, 100% {
    transform: scale(1) translateY(0);
  }
  25% {
    transform: scale(1.1) translateY(-5px);
  }
  50% {
    transform: scale(1.15) translateY(-10px);
  }
  75% {
    transform: scale(1.1) translateY(-5px);
  }
`;

const Auth = (authProps: AuthProps) => {

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    await authProps.onSubmit(formData);
    // Add your login logic here
    setFormData({
      email: "",
      password: "",
    });
  };

  return (
    <Stack
      component="form"
      onSubmit={handleSubmit}
      spacing={3}
      sx={{
        height: "100vh",
        maxWidth: { xs: "70%", md: "30%" },
        justifyContent: "center",
        margin: "auto",
      }}
    >
      <Typography
        variant="h4"
        align="center"
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 1,
          color: "#4ade80", 
          fontWeight: "bold",
        }}
      >
        Chatter
        <Box
          component="span"
          sx={{
            display: "inline-flex",
            animation: `${chatAnimation} 2s ease-in-out infinite`,
          }}
        >
          <Chat />
        </Box>
      </Typography>
      <TextField
        label="Email"
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        variant="outlined"
      />
      <TextField
        label="Password"
        type="password"
        name="password"
        value={formData.password}
        onChange={handleChange}
        variant="outlined"
      />
      <Button type="submit" variant="contained">
        {authProps.submitLabel}
      </Button>
      {authProps.children}
    </Stack>
  );
};

export default Auth;
