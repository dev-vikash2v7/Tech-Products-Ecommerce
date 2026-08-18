import React, { useState } from 'react';
import { TextField, Button, Typography, Grid, Paper, Box } from '@mui/material';
import { BASE_URL } from '../../config';
import axios from 'axios';
import Header from '../../components/Header';

const CalculatorScreen = () => {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [c, setC] = useState('');
  const [d, setD] = useState('');
  const [e, setE] = useState('');
  const [f, setF] = useState('');

  const handleCalculate = () => {
    if (isNaN(a) || isNaN(b) || isNaN(c) || isNaN(d) || isNaN(e) || isNaN(f)) {
        alert('All values must be numbers');
        return;
      }
    
      // Send PUT request to update formula
      axios.put(BASE_URL + '/updateFormula', { a, b, c, d, e, f })
        .then(response => {
          alert('Values saved successfully');
        })
        .catch(error => {
          console.error('Error updating formula:', error);
          alert('Failed to update values');
        });
  };

  return (
    <Box m="20px">
      <Header title="Commission Percentage Algorithm " subtitle="Please fill the required parameters" />
      <Typography variant="h5">Calculator</Typography>
      <Grid container spacing={2} alignItems="cener">
        <Grid item xs={3}>
          <TextField
            label="Enter value for a"
            variant="outlined"
            value={a}
            onChange={(e) => setA(e.target.value)}
            inputProps={{
              inputMode: 'numeric', // Restrict input to numeric
              pattern: '[0-9]*', // Only allow numeric characters
            }}
            fullWidth
          />
        </Grid>
        <Grid item xs={3}>
          <TextField
            label="Enter value for b"
            variant="outlined"
            value={b}
            onChange={(e) => setB(e.target.value)}
            inputProps={{
              inputMode: 'numeric', // Restrict input to numeric
              pattern: '[0-9]*', // Only allow numeric characters
            }}
            fullWidth
          />
        </Grid>
        <Grid item xs={3}>
          <TextField
            label="Enter value for c"
            variant="outlined"
            value={c}
            onChange={(e) => setC(e.target.value)}
            inputProps={{
              inputMode: 'numeric', // Restrict input to numeric
              pattern: '[0-9]*', // Only allow numeric characters
            }}
            fullWidth
          />
        </Grid>
        <Grid item xs={3}>
          <TextField
            label="Enter value for d"
            variant="outlined"
            value={d}
            onChange={(e) => setD(e.target.value)}
            inputProps={{
              inputMode: 'numeric', // Restrict input to numeric
              pattern: '[0-9]*', // Only allow numeric characters
            }}
            fullWidth
          />
        </Grid>
        <Grid item xs={3}>
          <TextField
            label="Enter value for e"
            variant="outlined"
            value={d}
            onChange={(e) => setE(e.target.value)}
            inputProps={{
              inputMode: 'numeric', // Restrict input to numeric
              pattern: '[0-9]*', // Only allow numeric characters
            }}
            fullWidth
          />
        </Grid>
        <Grid item xs={3}>
          <TextField
            label="Enter value for f"
            variant="outlined"
            value={d}
            onChange={(e) => setF(e.target.value)}
            inputProps={{
              inputMode: 'numeric', // Restrict input to numeric
              pattern: '[0-9]*', // Only allow numeric characters
            }}
            fullWidth
          />
        </Grid>
        <Grid item xs={12}>
          <Button variant="contained" color="primary" onClick={handleCalculate}>
            Save
          </Button>
        </Grid>
        
      </Grid>
      <Paper style={{ padding: 20, marginTop: 20 }}>
        <Typography variant="body1">
          Formula: ([item price]*(a/b))+([item price]/((c*d)/(e)))^f
        </Typography>
      </Paper>
    </Box>
  );
};

export default CalculatorScreen;
