import React from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { 
  SimpleGrid, 
  Paper, 
  Title, 
  Text, 
  Group, 
  Box, 
  ThemeIcon,
  RingProgress,
  Stack
} from '@mantine/core';
import { 
  IconTrophy, 
  IconUsers, 
  IconChartBar,
  IconDeviceGamepad2
} from '@tabler/icons-react';

const COLORS = ['#339AF0', '#51CF66', '#845EF7', '#F06595', '#FF922B', '#15AABF'];

function Analytics({ leaderboard, games }) {
  // Prepare data for charts
  const charasData = leaderboard.slice(0, 10).map(player => ({
    name: player.name,
    charas: player.total_charas,
    vittorie: player.wins
  }));

  const winsData = leaderboard
    .filter(player => player.wins > 0)
    .map(player => ({
      name: player.name,
      value: player.wins
    }));

  const gamesOverTime = games
    .slice(0, 20)
    .reverse()
    .map((game, index) => ({
      partita: `#${index + 1}`,
      data: new Date(game.date).toLocaleDateString('it-IT', { day: 'numeric', month: 'short' }),
      giocatori: game.player_count
    }));

  // Calculate statistics
  const totalGames = games.length;
  const totalPlayers = leaderboard.length;
  const avgPlayersPerGame = games.length > 0 
    ? (games.reduce((sum, game) => sum + game.player_count, 0) / games.length).toFixed(1)
    : 0;
  
  const totalWins = leaderboard.reduce((sum, player) => sum + player.wins, 0);

  // Stat cards data
  const stats = [
    {
      title: 'Partite Totali',
      value: totalGames,
      icon: IconDeviceGamepad2,
      color: 'blue',
      description: 'Partite giocate'
    },
    {
      title: 'Giocatori Totali',
      value: totalPlayers,
      icon: IconUsers,
      color: 'green',
      description: 'Giocatori attivi'
    },
    {
      title: 'Media Giocatori',
      value: avgPlayersPerGame,
      icon: IconChartBar,
      color: 'violet',
      description: 'Per partita'
    },
    {
      title: 'Vittorie Totali',
      value: totalWins,
      icon: IconTrophy,
      color: 'orange',
      description: 'Vittorie combinate'
    },
  ];

  if (leaderboard.length === 0) {
    return (
      <Box ta="center" py={60}>
        <IconChartBar size={64} stroke={1.5} style={{ opacity: 0.3, margin: '0 auto' }} />
        <Title order={3} mt="md" c="dimmed">
          Nessun dato disponibile
        </Title>
        <Text c="dimmed" size="sm" mt="sm">
          Gioca alcune partite per vedere le statistiche!
        </Text>
      </Box>
    );
  }

  return (
    <Box>
      <Group justify="space-between" mb="xl">
        <Box>
          <Title order={1} c="blue" fw={700}>
            Statistiche e Analisi
          </Title>
          <Text c="dimmed" mt="xs">
            Analisi visiva delle performance di gioco
          </Text>
        </Box>
      </Group>

      {/* Stat Cards */}
      <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} mb="xl">
        {stats.map((stat) => (
          <Paper key={stat.title} shadow="md" radius="lg" p="xl" style={{ position: 'relative', overflow: 'hidden' }}>
            <Group justify="apart">
              <Box>
                <Text size="xs" c="dimmed" tt="uppercase" fw={700} mb="xs">
                  {stat.title}
                </Text>
                <Title order={2} c={stat.color}>
                  {stat.value}
                </Title>
                <Text size="xs" c="dimmed" mt="xs">
                  {stat.description}
                </Text>
              </Box>
              <ThemeIcon 
                size={60} 
                radius="md" 
                variant="light" 
                color={stat.color}
                style={{ opacity: 0.8 }}
              >
                <stat.icon size={30} stroke={1.5} />
              </ThemeIcon>
            </Group>
          </Paper>
        ))}
      </SimpleGrid>

      {/* Charts */}
      <SimpleGrid cols={{ base: 1, lg: 2 }} spacing="xl">
        {/* Total Charas Chart */}
        <Paper shadow="md" radius="lg" p="xl">
          <Title order={3} mb="md" c="blue">
            Charas Totali per Giocatore (Top 10)
          </Title>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={charasData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#373A40" />
              <XAxis dataKey="name" stroke="#909296" />
              <YAxis stroke="#909296" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#25262b', 
                  border: '1px solid #373A40',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Bar dataKey="charas" name="Charas" fill="#339AF0" radius={[8, 8, 0, 0]} />
              <Bar dataKey="vittorie" name="Vittorie" fill="#51CF66" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Paper>

        {/* Win Distribution Chart */}
        {winsData.length > 0 && (
          <Paper shadow="md" radius="lg" p="xl">
            <Title order={3} mb="md" c="violet">
              Distribuzione Vittorie
            </Title>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={winsData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {winsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#25262b', 
                    border: '1px solid #373A40',
                    borderRadius: '8px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        )}
      </SimpleGrid>

      {/* Games Over Time */}
      {gamesOverTime.length > 0 && (
        <Paper shadow="md" radius="lg" p="xl" mt="xl">
          <Title order={3} mb="md" c="green">
            Partite nel Tempo (Ultime 20)
          </Title>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={gamesOverTime}>
              <CartesianGrid strokeDasharray="3 3" stroke="#373A40" />
              <XAxis dataKey="partita" stroke="#909296" />
              <YAxis stroke="#909296" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#25262b', 
                  border: '1px solid #373A40',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="giocatori" 
                name="Giocatori"
                stroke="#51CF66" 
                strokeWidth={3}
                dot={{ fill: '#51CF66', r: 6 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Paper>
      )}

      {/* Top Players Overview */}
      <Paper shadow="md" radius="lg" p="xl" mt="xl">
        <Title order={3} mb="xl" c="orange">
          Top 5 Giocatori - Panoramica
        </Title>
        <SimpleGrid cols={{ base: 1, sm: 2, md: 5 }} spacing="lg">
          {leaderboard.slice(0, 5).map((player, index) => {
            const winRate = player.games_played > 0 
              ? ((player.wins / player.games_played) * 100).toFixed(0)
              : 0;
            
            return (
              <Stack key={player.id} align="center" gap="xs">
                <RingProgress
                  size={120}
                  thickness={8}
                  sections={[
                    { 
                      value: parseFloat(winRate), 
                      color: index === 0 ? 'yellow' : index === 1 ? 'gray.4' : index === 2 ? 'orange.7' : 'blue'
                    }
                  ]}
                  label={
                    <Box ta="center">
                      <Text size="xl" fw={700}>
                        {winRate}%
                      </Text>
                      <Text size="xs" c="dimmed">
                        Vittorie
                      </Text>
                    </Box>
                  }
                />
                <Box ta="center">
                  <Text fw={600} size="sm">
                    {player.name}
                  </Text>
                  <Text size="xs" c="dimmed">
                    {player.total_charas} charas
                  </Text>
                  <Text size="xs" c="dimmed">
                    {player.wins} {player.wins === 1 ? 'vittoria' : 'vittorie'}
                  </Text>
                </Box>
              </Stack>
            );
          })}
        </SimpleGrid>
      </Paper>
    </Box>
  );
}

export default Analytics;
