import * as React from 'react';
import Snackbar from '@mui/material/Snackbar';
import {  Alert } from "@mui/material";

import "./App.css";

export default function Snackbarf({openSnack, Message}) {

  return (

<Snackbar open={openSnack} autoHideDuration={6000} style={{display:"flex",justifyContent:"center",alignItems:"center"}}>
  <Alert severity="success" sx={{ width: "100%",backgroundColor:"#d20b0b",color:"white", }}>
    {Message}
  </Alert>
</Snackbar>
  );
}