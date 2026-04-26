import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { AuthContext } from "./AuthContext";

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    try {
      login(name);
      navigate("/");
    } catch (err) {
      setError(err.message || "Unable to login");
    }
  };

  return (
    <Box
      sx={{ display: "grid", placeItems: "center", minHeight: "60vh", px: 2 }}
    >
      <Paper
        elevation={4}
        sx={{ p: 4, borderRadius: 3, width: "100%", maxWidth: 420 }}
      >
        <Typography variant="h5" mb={1} fontWeight={700}>
          Welcome Back
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={3}>
          Enter your name to save your streak locally.
        </Typography>

        <Stack component="form" spacing={2} onSubmit={handleSubmit}>
          <TextField
            label="Name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) {
                setError("");
              }
            }}
            fullWidth
            required
          />

          {error && <Alert severity="error">{error}</Alert>}

          <Button type="submit" variant="contained" size="large">
            Login
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
};

export default Login;
