import React, { useState, useEffect } from 'react';
import { 
  Typography, 
  Card, 
  CardContent, 
  CardActionArea, 
  Grid, 
  CircularProgress,
  Box,
  Alert,
  Avatar,
  Divider
} from '@mui/material';
import { Club } from '../types';

interface ClubListProps {
  leagueId: number;
  leagueName: string;
  onClubSelect: (club: Club) => void;
}

const ClubList: React.FC<ClubListProps> = ({ leagueId, leagueName, onClubSelect }) => {
  const [clubs, setClubs] = useState<Club[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchClubs = async (): Promise<void> => {
      try {
        const response = await fetch(`/api/leagues/${leagueId}`);
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        setClubs(data.clubs || []);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching clubs:', error);
        setError('Failed to load clubs. Please try again later.');
        setLoading(false);
      }
    };

    fetchClubs();
  }, [leagueId]);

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

  return (
    <>
      <Typography variant="h4" component="h1" gutterBottom>
        {leagueName} Clubs
      </Typography>
      <Divider sx={{ mb: 3 }} />
      <Grid container spacing={3}>
        {clubs.map((club) => (
          <Grid item xs={12} sm={6} md={4} key={club.id}>
            <Card 
              sx={{ 
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.2s',
                '&:hover': {
                  transform: 'scale(1.03)',
                },
              }}
            >
              <CardActionArea 
                sx={{ flexGrow: 1 }}
                onClick={() => onClubSelect(club)}
              >
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Avatar 
                      src={club.logo} 
                      alt={club.name}
                      sx={{ width: 56, height: 56, mr: 2 }}
                    />
                    <Typography variant="h6" component="div">
                      {club.name}
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {club.city}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default ClubList;
