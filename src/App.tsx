import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CssBaseline, Container } from '@mui/material';
import TransactionGrid from './components/TransactionGrid';
import AddTransaction from './components/AddTransaction';

function App() {
  return (
    <Router>
      <CssBaseline />
      <Container>
        <Routes>
          <Route path="/" element={<TransactionGrid />} />
          <Route path="/add" element={<AddTransaction />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;
