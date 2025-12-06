import { AppBar, Button,Toolbar} from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
          <AppBar>
              <Toolbar>
                  <h2>Student</h2>&nbsp;&nbsp;
                  <Link to="/add">
                      <Button variant='contained'>Add</Button></Link>
                  <Link to="/view">
                      <Button variant='contained'>View</Button></Link>
              </Toolbar>
          </AppBar>
          <br /><br />
    </div>
  )
}

export default Navbar
