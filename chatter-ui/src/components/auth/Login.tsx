import React from 'react'
import Auth from './Auth'
import { Typography } from '@mui/material'
import { Link } from 'react-router-dom'

type Props = {}

const Login = (props: Props) => {
  const handleLogin = async (formData: { email: string; password: string }) => {
    console.log("Login form data:", formData);
  }
  return <Auth submitLabel="Login" onSubmit={handleLogin} >
    <Typography variant="body1" align="center" color="text.secondary">
      Don't have an account? <Link to="/signup">Sign up</Link>
    </Typography>
  </Auth>
}

export default Login