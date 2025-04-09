import React, { useState, useEffect } from 'react';
import { 
  Typography, 
  Card, 
  CardContent, 
  CardActionArea, 
  Grid, 
  Chip,
  CircularProgress,
  Box,
  Alert
} from '@mui/material';
import { SxProps, Theme } from '@mui/material/styles';
import { League } from '../types';

interface LeagueListProps {
  onLeagueSelect: (league: League) => void;
}

const LeagueList: React.FC<LeagueListProps> = ({ onLeagueSelect }) => {
  const [leagues, setLeagues] = useState<League[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchLeagues = async (): Promise<void> => {
      try {
        const response = await fetch('/api/leagues');
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json() as League[];
        setLeagues(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching leagues:', error);
        setError('Failed to load leagues. Please try again later.');
        setLoading(false);
      }
    };

    fetchLeagues();
  }, []);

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
        German Soccer Leagues
      </Typography>
      <Grid container spacing={3}>
        {leagues.map((league) => (
          <Grid item xs={12} sm={6} md={4} key={league.id}>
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
                onClick={() => onLeagueSelect(league)}
              >
                <CardContent>
                  <Typography variant="h5" component="div" gutterBottom>
                    {league.name}
                  </Typography>
                  <Chip 
                    label={`Tier ${league.tier}`} 
                    color={league.tier === 1 ? "secondary" : "default"}
                    size="small"
                    sx={{ mb: 2 }}
                  />
                  <Typography variant="body2" color="text.secondary">
                    {league.clubs?.length || 0} clubs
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

export default LeagueList;
