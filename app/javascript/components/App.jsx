import React, { useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Container, Box } from '@mui/material';
import Header from './Header';
import LeagueList from './LeagueList';
import ClubList from './ClubList';
import ClubDetails from './ClubDetails';

// Create a theme with German soccer colors (black, red, gold)
const theme = createTheme({
  palette: {
    primary: {
      main: '#000000', // Black
    },
    secondary: {
      main: '#DD0000', // Red
    },
    tertiary: {
      main: '#FFCE00', // Gold
    },
    background: {
      default: '#f5f5f5',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
    },
  },
});

const App = () => {
  const [view, setView] = useState('leagues'); // 'leagues', 'clubs', 'club-details'
  const [selectedLeague, setSelectedLeague] = useState(null);
  const [selectedClub, setSelectedClub] = useState(null);

  const handleLeagueSelect = (league) => {
    setSelectedLeague(league);
    setView('clubs');
  };

  const handleClubSelect = (club) => {
    setSelectedClub(club);
    setView('club-details');
  };

  const handleBackToLeagues = () => {
    setSelectedLeague(null);
    setView('leagues');
  };

  const handleBackToClubs = () => {
    setSelectedClub(null);
    setView('clubs');
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Header 
        title="German Soccer Clubs" 
        onBackToLeagues={handleBackToLeagues}
        showBackButton={view !== 'leagues'}
      />
      <Container maxWidth="lg">
        <Box sx={{ my: 4 }}>
          {view === 'leagues' && (
            <LeagueList onLeagueSelect={handleLeagueSelect} />
          )}
          {view === 'clubs' && selectedLeague && (
            <ClubList 
              leagueId={selectedLeague.id} 
              leagueName={selectedLeague.name}
              onClubSelect={handleClubSelect} 
            />
          )}
          {view === 'club-details' && selectedClub && (
            <ClubDetails 
              clubId={selectedClub.id} 
              onBackToClubs={handleBackToClubs} 
            />
          )}
        </Box>
      </Container>
    </ThemeProvider>
  );
};

export default App;
