import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import Box from '@mui/material/Box';

const CardCharacter = ({ name, image, species, status, origin }) => {
  const statusColor = status === 'Alive' ? '#97ce4c' : status === 'Dead' ? '#ff9800' : '#9e9e9e';

  return (
    <Card 
      sx={{ 
        maxWidth: 345, 
        backgroundColor: '#3c3e44', 
        color: 'white',
        borderRadius: '15px',
        overflow: 'hidden',
        transition: 'transform 0.3s ease',
        '&:hover': { transform: 'scale(1.03)' }
      }}
    >
      <CardActionArea>
        <CardMedia
          component="img"
          image={image}
          alt={name}
          sx={{ 
            height: 250, 
            objectFit: 'cover' 
          }}
        />
        <CardContent sx={{ padding: '20px' }}>
          <Typography gutterBottom variant="h5" component="div" sx={{ fontWeight: 'bold' }}>
            {name}
          </Typography>
          
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
            <Box 
              sx={{ 
                height: '10px', 
                width: '10px', 
                backgroundColor: statusColor, 
                borderRadius: '50%', 
                marginRight: '8px' 
              }} 
            />
            <Typography variant="body2">
              {status} - {species}
            </Typography>
          </Box>

          <Typography variant="body2" sx={{ color: '#9e9e9e', mt: 1 }}>
            Última ubicación conocida:
          </Typography>
          <Typography variant="body1">
            {origin}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

export default CardCharacter;