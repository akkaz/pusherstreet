import React, { useState, useEffect } from 'react';
import { AppShell, Burger, Group, Title, NavLink, Box, ActionIcon, useMantineColorScheme, Container, rem } from '@mantine/core';
import { useDisclosure, useMediaQuery } from '@mantine/hooks';
import { 
  IconTrophy, 
  IconHistory, 
  IconChartBar, 
  IconPlus, 
  IconUsers,
  IconDice,
  IconMoon,
  IconSun,
  IconBook
} from '@tabler/icons-react';
import axios from 'axios';
import Leaderboard from './components/Leaderboard';
import GameHistory from './components/GameHistory';
import Analytics from './components/Analytics';
import NewGameForm from './components/NewGameForm';
import PlayerManagement from './components/PlayerManagement';
import Regolamento from './components/Regolamento';
import PasswordProtection from './components/PasswordProtection';

function App() {
  const [opened, { toggle, close }] = useDisclosure();
  const [activeTab, setActiveTab] = useState('leaderboard');
  const [players, setPlayers] = useState([]);
  const [games, setGames] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const { colorScheme, toggleColorScheme } = useMantineColorScheme();
  const isMobile = useMediaQuery('(max-width: 768px)');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [playersRes, gamesRes, leaderboardRes] = await Promise.all([
        axios.get('/api/players'),
        axios.get('/api/games'),
        axios.get('/api/leaderboard')
      ]);
      setPlayers(playersRes.data);
      setGames(gamesRes.data);
      setLeaderboard(leaderboardRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleNavClick = (value) => {
    setActiveTab(value);
    if (isMobile) {
      close();
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'leaderboard':
        return <Leaderboard data={leaderboard} />;
      case 'history':
        return <GameHistory games={games} onRefresh={fetchData} />;
      case 'analytics':
        return <Analytics leaderboard={leaderboard} games={games} />;
      case 'newgame':
        return <NewGameForm players={players} onGameAdded={fetchData} />;
      case 'players':
        return <PlayerManagement players={players} onRefresh={fetchData} />;
      case 'rules':
        return <Regolamento />;
      default:
        return <Leaderboard data={leaderboard} />;
    }
  };

  const navigationItems = [
    { icon: IconTrophy, label: 'Classifica', value: 'leaderboard', color: 'yellow' },
    { icon: IconHistory, label: 'Storico', value: 'history', color: 'blue' },
    { icon: IconChartBar, label: 'Statistiche', value: 'analytics', color: 'grape' },
    { icon: IconPlus, label: 'Nuova Partita', value: 'newgame', color: 'green' },
    { icon: IconUsers, label: 'Giocatori', value: 'players', color: 'pink' },
    { icon: IconBook, label: 'Regolamento', value: 'rules', color: 'cyan' },
  ];

  return (
    <PasswordProtection>
      <AppShell
      header={{ height: 70 }}
      navbar={{
        width: 280,
        breakpoint: 'sm',
        collapsed: { mobile: !opened },
      }}
      padding="md"
      styles={{
        main: {
          backgroundColor: colorScheme === 'dark' ? '#1A1B1E' : '#f8f9fa',
          minHeight: '100vh',
        },
      }}
    >
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Group>
            <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
            <Group gap="xs">
              <IconDice
                size={36}
                stroke={2.5}
                style={{
                  color: '#FFD700',
                  filter: 'drop-shadow(0 2px 4px rgba(255, 215, 0, 0.4))',
                }}
              />
              <Title
                order={2}
                fw={700}
                style={{
                  fontFamily: "'Bangers', cursive",
                  fontSize: '1.8rem',
                  letterSpacing: '0.08em',
                  background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                PUSHER STREET
              </Title>
            </Group>
          </Group>
          
          <Group>
            <ActionIcon
              variant="subtle"
              onClick={() => toggleColorScheme()}
              size="lg"
              aria-label="Toggle color scheme"
            >
              {colorScheme === 'dark' ? (
                <IconSun size={20} />
              ) : (
                <IconMoon size={20} />
              )}
            </ActionIcon>
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md">
        <AppShell.Section grow>
          <Box mb="md">
            <Title order={6} c="dimmed" size="xs" mb="xs" tt="uppercase" fw={700}>
              Navigazione
            </Title>
          </Box>
          {navigationItems.map((item) => (
            <NavLink
              key={item.value}
              active={activeTab === item.value}
              label={item.label}
              leftSection={<item.icon size={20} stroke={1.5} />}
              onClick={() => handleNavClick(item.value)}
              color={item.color}
              variant="filled"
              mb="xs"
              styles={{
                root: {
                  borderRadius: rem(8),
                  fontWeight: 500,
                },
              }}
            />
          ))}
        </AppShell.Section>

        <AppShell.Section>
          <Box
            p="md"
            style={{
              borderTop: '1px solid var(--mantine-color-dark-4)',
              marginTop: 'auto',
            }}
          >
            <Title order={6} size="xs" c="dimmed" ta="center">
              Pusher Street Game Tracker
            </Title>
            <Title order={6} size="xs" c="dimmed" ta="center" mt={4}>
              © 2026
            </Title>
          </Box>
        </AppShell.Section>
      </AppShell.Navbar>

      <AppShell.Main>
        <Container size="xl" px={isMobile ? 'xs' : 'md'}>
          {renderContent()}
        </Container>
      </AppShell.Main>

      {/* Mobile Bottom Navigation */}
      {isMobile && (
        <Box
          style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: colorScheme === 'dark' ? '#25262b' : '#ffffff',
            borderTop: `1px solid ${colorScheme === 'dark' ? '#373A40' : '#dee2e6'}`,
            display: 'flex',
            justifyContent: 'space-around',
            padding: '0.5rem 0',
            zIndex: 100,
          }}
        >
          {navigationItems.map((item) => (
            <ActionIcon
              key={item.value}
              variant={activeTab === item.value ? 'filled' : 'subtle'}
              color={item.color}
              size="xl"
              onClick={() => handleNavClick(item.value)}
              style={{
                flexDirection: 'column',
                height: 'auto',
                padding: '0.5rem',
              }}
            >
              <item.icon size={24} stroke={1.5} />
            </ActionIcon>
          ))}
        </Box>
      )}
    </AppShell>
    </PasswordProtection>
  );
}

export default App;
