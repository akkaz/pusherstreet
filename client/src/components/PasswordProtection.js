import React, { useState, useEffect } from 'react';
import {
  Paper,
  Title,
  Text,
  PasswordInput,
  Button,
  Stack,
  Box,
  Center,
  ThemeIcon,
  Group,
  Badge
} from '@mantine/core';
import {
  IconDoorEnter,
  IconAlertCircle,
  IconCannabis,
  IconMushroom,
  IconLeaf,
  IconDice
} from '@tabler/icons-react';
import { notifications } from '@mantine/notifications';
import styles from '../styles/boardgame.module.css';

const CORRECT_PASSWORD = 'pusher2024'; // Cambia questa password

function PasswordProtection({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Check if already authenticated in this session
    const auth = sessionStorage.getItem('pusherstreet_auth');
    if (auth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      if (password === CORRECT_PASSWORD) {
        sessionStorage.setItem('pusherstreet_auth', 'true');
        setIsAuthenticated(true);
        notifications.show({
          title: '🎲 Benvenuto!',
          message: 'Accesso a Pusher Street autorizzato',
          color: 'green',
        });
      } else {
        notifications.show({
          title: '🚫 Accesso Negato',
          message: 'Password errata, riprova',
          color: 'red',
          icon: <IconAlertCircle size={18} />,
        });
        setPassword('');
      }
      setLoading(false);
    }, 500);
  };

  if (isAuthenticated) {
    return children;
  }

  return (
    <Box
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #0a0b0e 0%, #1A1B1E 50%, #25262B 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Floating icons background */}
      <Box
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.03,
          pointerEvents: 'none',
          overflow: 'hidden',
        }}
      >
        <IconCannabis size={200} style={{ position: 'absolute', top: '10%', left: '5%', transform: 'rotate(25deg)' }} />
        <IconMushroom size={150} style={{ position: 'absolute', top: '60%', right: '10%', transform: 'rotate(-15deg)' }} />
        <IconLeaf size={180} style={{ position: 'absolute', bottom: '15%', left: '15%', transform: 'rotate(45deg)' }} />
        <IconDice size={120} style={{ position: 'absolute', top: '30%', right: '20%', transform: 'rotate(-30deg)' }} />
      </Box>

      <Center style={{ position: 'relative', zIndex: 1 }}>
        <Paper
          shadow="xl"
          radius="lg"
          p="xl"
          w={460}
          className={styles.boardGameCard}
          style={{
            border: '4px solid #8B4513',
            background: 'linear-gradient(145deg, #2d2d2d 0%, #1a1a1a 100%)',
          }}
        >
          <Stack align="center" gap="xl">
            {/* Logo e Icone */}
            <Box ta="center">
              <Group justify="center" mb="md">
                <ThemeIcon size={70} radius="xl" variant="gradient" gradient={{ from: 'orange', to: 'yellow' }} className={styles.shine}>
                  <IconDice size={40} />
                </ThemeIcon>
              </Group>

              <Title
                order={1}
                style={{
                  fontFamily: "'Bangers', cursive",
                  fontSize: '3rem',
                  letterSpacing: '0.1em',
                  background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  textShadow: '2px 2px 8px rgba(255, 215, 0, 0.3)',
                }}
              >
                PUSHER STREET
              </Title>

              <Badge
                size="lg"
                variant="gradient"
                gradient={{ from: 'blue', to: 'cyan' }}
                style={{ marginTop: '0.5rem' }}
              >
                Game Tracker
              </Badge>
            </Box>

            {/* Decorative badges */}
            <Group gap="xs" justify="center">
              <Badge variant="dot" color="orange" size="xs">
                Marocchino
              </Badge>
              <Badge variant="dot" color="grape" size="xs">
                Funghetti
              </Badge>
              <Badge variant="dot" color="green" size="xs">
                Erba
              </Badge>
              <Badge variant="dot" color="violet" size="xs">
                Charas
              </Badge>
            </Group>

            <Box w="100%">
              <Text c="dimmed" size="sm" ta="center" mb="md" fs="italic">
                🎲 Inserisci la password per entrare nel gioco 🎲
              </Text>

              <form onSubmit={handleSubmit} style={{ width: '100%' }}>
                <Stack gap="md">
                  <PasswordInput
                    placeholder="Password segreta..."
                    size="lg"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    leftSection={<IconDoorEnter size={18} />}
                    required
                    radius="md"
                    styles={{
                      input: {
                        border: '2px solid #373A40',
                        '&:focus': {
                          borderColor: '#FFD700',
                        },
                      },
                    }}
                  />

                  <Button
                    type="submit"
                    size="lg"
                    loading={loading}
                    fullWidth
                    variant="gradient"
                    gradient={{ from: 'yellow.6', to: 'orange.6' }}
                    className={styles.raised}
                    style={{
                      fontFamily: "'Bangers', cursive",
                      fontSize: '1.2rem',
                      letterSpacing: '0.05em',
                    }}
                  >
                    ENTRA NEL GIOCO
                  </Button>
                </Stack>
              </form>
            </Box>

            <Box ta="center">
              <Text size="xs" c="dimmed">
                🔒 Solo per membri del gruppo
              </Text>
              <Text size="xs" c="dimmed" mt={4}>
                Vince chi passa dal VIA con 2+ Charas
              </Text>
            </Box>
          </Stack>
        </Paper>
      </Center>
    </Box>
  );
}

export default PasswordProtection;
