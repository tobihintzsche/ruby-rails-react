import React from 'react';
import { AppBar, Toolbar, Typography, IconButton, Box } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SportsIcon from '@mui/icons-material/Sports';

interface HeaderProps {
  title: string;
  showBackButton: boolean;
  onBackToLeagues: () => void;
}

const Header: React.FC<HeaderProps> = ({ title, showBackButton, onBackToLeagues }) => {
  return (
    <AppBar position="static" color="primary" elevation={0}>
      <Toolbar>
        {showBackButton && (
          <IconButton
            edge="start"
            color="inherit"
            aria-label="back"
            onClick={onBackToLeagues}
            sx={{ mr: 2 }}
          >
            <ArrowBackIcon />
          </IconButton>
        )}
        <SportsIcon sx={{ mr: 2 }} />
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          {title}
        </Typography>
        <Box 
          sx={{ 
            height: '10px', 
            width: '100%', 
            position: 'absolute', 
            bottom: 0, 
            left: 0,
            background: 'linear-gradient(90deg, #000000 33%, #DD0000 33%, #DD0000 66%, #FFCE00 66%)',
          }} 
        />
      </Toolbar>
    </AppBar>
  );
};

export default Header;
