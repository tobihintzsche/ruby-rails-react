import React, { useState, useEffect } from 'react';
import { 
  Typography, 
  Card, 
  CardContent, 
  Grid, 
  CircularProgress,
  Box,
  Alert,
  Paper,
  Chip,
  Divider,
  Button
} from '@mui/material';
import SportsSoccerIcon from '@mui/icons-material/SportsSoccer';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import StadiumIcon from '@mui/icons-material/Stadium';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import { Club } from '../types';

interface ClubDetailsProps {
  clubId: number;
  onBackToClubs: () => void;
}

const ClubDetails: React.FC<ClubDetailsProps> = ({ clubId, onBackToClubs }) => {
  const [club, setClub] = useState<Club | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchClubDetails = async (): Promise<void> => {
      try {
        const response = await fetch(`/api/clubs/${clubId}`);
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json() as Club;
        setClub(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching club details:', error);
        setError('Failed to load club details. Please try again later.');
        setLoading(false);
      }
    };

    fetchClubDetails();
  }, [clubId]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  if (!club) {
    return <Alert severity="info">Club not found</Alert>;
  }

  return (
    <>
      <Button 
        variant="outlined" 
        onClick={onBackToClubs}
        sx={{ mb: 2 }}
      >
        Back to Clubs
      </Button>
      
      <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Box
            component="img"
            src={club.logo}
            alt={club.name}
            sx={{ 
              width: 120, 
              height: 120, 
              mr: 3,
              objectFit: 'contain'
            }}
          />
          <Box>
            <Typography variant="h4" component="h1" gutterBottom>
              {club.name}
            </Typography>
            <Chip 
              icon={<SportsSoccerIcon />} 
              label={club.league?.name || 'Unknown League'} 
              color="secondary"
              sx={{ mr: 1 }}
            />
          </Box>
        </Box>
        
        <Divider sx={{ my: 3 }} />
        
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Club Information
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <LocationOnIcon sx={{ mr: 1, color: 'text.secondary' }} />
                  <Typography variant="body1">
                    <strong>City:</strong> {club.city}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <StadiumIcon sx={{ mr: 1, color: 'text.secondary' }} />
                  <Typography variant="body1">
                    <strong>Stadium:</strong> {club.stadium}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <CalendarTodayIcon sx={{ mr: 1, color: 'text.secondary' }} />
                  <Typography variant="body1">
                    <strong>Founded:</strong> {club.founded}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <EmojiEventsIcon sx={{ mr: 1, color: 'text.secondary' }} />
                  <Typography variant="h6">
                    League Information
                  </Typography>
                </Box>
                <Typography variant="body1" paragraph>
                  <strong>League:</strong> {club.league?.name}
                </Typography>
                <Typography variant="body1">
                  <strong>Tier:</strong> {club.league?.tier}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Paper>
    </>
  );
};

export default ClubDetails;
