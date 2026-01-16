import React from 'react'
import Auth from './Auth'
import { Typography } from '@mui/material'
import { Link } from 'react-router-dom'

type Props = {}

const Signup = (props: Props) => {
  const handleSignup = async (formData: { email: string; password: string }) => {
    console.log("Signup form data:", formData);
  }
  return <Auth submitLabel="Signup" onSubmit={handleSignup} >
    <Typography variant="body1" align="center" color="text.secondary">
      Already have an account? <Link to="/login">Login</Link>
    </Typography>
  </Auth>
}

export default Signup