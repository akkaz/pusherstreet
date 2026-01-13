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
  ThemeIcon
} from '@mantine/core';
import { IconLock, IconAlertCircle } from '@tabler/icons-react';
import { notifications } from '@mantine/notifications';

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
          title: 'Accesso Consentito',
          message: 'Benvenuto su Pusher Street!',
          color: 'green',
        });
      } else {
        notifications.show({
          title: 'Password Errata',
          message: 'Riprova',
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
        background: 'linear-gradient(135deg, #1A1B1E 0%, #25262B 100%)',
      }}
    >
      <Center>
        <Paper shadow="xl" radius="lg" p="xl" w={400} style={{ border: '2px solid #339AF0' }}>
          <Stack align="center" gap="lg">
            <ThemeIcon size={80} radius="xl" color="blue" variant="light">
              <IconLock size={40} />
            </ThemeIcon>

            <Box ta="center">
              <Title order={1} c="blue">
                Pusher Street
              </Title>
              <Text c="dimmed" size="sm" mt="xs">
                Inserisci la password per accedere
              </Text>
            </Box>

            <form onSubmit={handleSubmit} style={{ width: '100%' }}>
              <Stack>
                <PasswordInput
                  placeholder="Password"
                  size="lg"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  leftSection={<IconLock size={18} />}
                  required
                />

                <Button
                  type="submit"
                  size="lg"
                  loading={loading}
                  fullWidth
                >
                  Accedi
                </Button>
              </Stack>
            </form>

            <Text size="xs" c="dimmed" ta="center">
              Solo per membri autorizzati
            </Text>
          </Stack>
        </Paper>
      </Center>
    </Box>
  );
}

export default PasswordProtection;
