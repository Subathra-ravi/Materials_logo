import { Button, Stack } from '@mui/material'
import React from 'react'

function Demo() {
  return (
    <div>
        <h2>Material UI components</h2>
        {/* Sample button */}
      <Button variant='text'>Submit</Button>
      <Button variant='contained'>Submit</Button>
      <Button variant='outlined'>Submit</Button>

      {/* Disabled button */}
      <Button variant='contained'disabled>Submit</Button>
      <br />
      <hr />

      {/* Link button */}
      <Button variant='contained' href='#contact_us'>Contact</Button>
      <br />
      <hr />

      {/* Button alert */}
      <Button variant='outlined'onClick={() => {alert('WELCOME To MUI')}}>Submit</Button>

      <br />
      <hr />

      {/* Button colors */}
      <Button variant='contained' color='primary'>Submit</Button>
      <Button variant='contained' color='secondary'>Submit</Button>
      <Button variant='contained' color='error'>Submit</Button>
      <Button variant='contained' color='info'>Submit</Button>
      <Button variant='contained' color='success'>Submit</Button>
      <Button variant='contained' color='warning'>Submit</Button>
      <br />
      <hr />

      <Button variant='outlined' color='primary'>Submit</Button>
      <Button variant='outlined' color='secondary'>Submit</Button>
      <Button variant='outlined' color='error'>Submit</Button>
      <Button variant='outlined' color='info'>Submit</Button>
      <Button variant='outlined' color='success'>Submit</Button>
      <Button variant='outlined' color='warning'>Submit</Button>
      <br />
      <hr />

      {/* Button sizes */}
      <Stack direction="row">
        <Button variant='contained' color='success' size='small'>Submit</Button>
        <Button variant='contained' color='success' size='medium'>Submit</Button>
        <Button variant='contained' color='success' size='large'>Submit</Button>
      </Stack>
      

      <br />
      <hr />


    </div>
  )
}

export default Demo
