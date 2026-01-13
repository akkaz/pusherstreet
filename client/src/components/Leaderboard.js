import React, { useState } from 'react';
import { 
  Table, 
  Title, 
  Text, 
  Badge, 
  Avatar, 
  Group, 
  Box, 
  Paper,
  Progress,
  ThemeIcon,
  rem
} from '@mantine/core';
import { IconTrophy, IconMedal, IconFlame } from '@tabler/icons-react';

function Leaderboard({ data }) {
  const [sortBy, setSortBy] = useState(null);
  const [reverseSortDirection, setReverseSortDirection] = useState(false);

  if (data.length === 0) {
    return (
      <Box ta="center" py={60}>
        <IconTrophy size={64} stroke={1.5} style={{ opacity: 0.3, margin: '0 auto' }} />
        <Title order={3} mt="md" c="dimmed">
          Nessuna partita giocata
        </Title>
        <Text c="dimmed" size="sm" mt="sm">
          Aggiungi giocatori e registra la prima partita per vedere la classifica!
        </Text>
      </Box>
    );
  }

  const setSorting = (field) => {
    const reversed = field === sortBy ? !reverseSortDirection : false;
    setReverseSortDirection(reversed);
    setSortBy(field);
  };

  const sortedData = [...data].sort((a, b) => {
    if (!sortBy) return 0;
    
    if (reverseSortDirection) {
      return b[sortBy] - a[sortBy];
    }
    return a[sortBy] - b[sortBy];
  });

  const getPlayerColor = (name) => {
    const colors = ['blue', 'green', 'grape', 'pink', 'orange', 'cyan', 'teal'];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  const getRankBadge = (index) => {
    if (index === 0) {
      return (
        <ThemeIcon size="lg" radius="xl" variant="gradient" gradient={{ from: 'yellow', to: 'orange' }}>
          <IconTrophy size={18} />
        </ThemeIcon>
      );
    }
    if (index === 1) {
      return (
        <ThemeIcon size="lg" radius="xl" variant="gradient" gradient={{ from: 'gray.4', to: 'gray.6' }}>
          <IconMedal size={18} />
        </ThemeIcon>
      );
    }
    if (index === 2) {
      return (
        <ThemeIcon size="lg" radius="xl" variant="gradient" gradient={{ from: 'orange.7', to: 'orange.9' }}>
          <IconMedal size={18} />
        </ThemeIcon>
      );
    }
    return (
      <Badge size="lg" variant="light" radius="xl" color="gray">
        #{index + 1}
      </Badge>
    );
  };

  const getWinRate = (wins, gamesPlayed) => {
    return gamesPlayed > 0 ? ((wins / gamesPlayed) * 100).toFixed(1) : 0;
  };

  const rows = sortedData.map((player, index) => {
    const winRate = getWinRate(player.wins, player.games_played);
    const isTopThree = index < 3;

    return (
      <Table.Tr 
        key={player.id}
        style={{ 
          backgroundColor: isTopThree ? 'rgba(51, 154, 240, 0.05)' : undefined,
        }}
      >
        <Table.Td>
          <Group gap="xs">
            {getRankBadge(index)}
          </Group>
        </Table.Td>
        <Table.Td>
          <Group gap="sm">
            <Avatar 
              color={getPlayerColor(player.name)} 
              radius="xl" 
              size="md"
            >
              {player.name.substring(0, 2).toUpperCase()}
            </Avatar>
            <Box>
              <Text fw={isTopThree ? 700 : 500} size="sm">
                {player.name}
              </Text>
              {player.wins > 0 && (
                <Group gap={4}>
                  <IconFlame size={14} style={{ color: '#FD7E14' }} />
                  <Text size="xs" c="dimmed">
                    {player.wins} {player.wins === 1 ? 'vittoria' : 'vittorie'}
                  </Text>
                </Group>
              )}
            </Box>
          </Group>
        </Table.Td>
        <Table.Td>
          <Text fw={700} size="lg" c={isTopThree ? 'blue' : undefined}>
            {player.total_charas}
          </Text>
        </Table.Td>
        <Table.Td>
          <Text>{player.games_played}</Text>
        </Table.Td>
        <Table.Td>
          <Box>
            <Group gap="xs" mb={4}>
              <Text size="sm" fw={500}>
                {winRate}%
              </Text>
            </Group>
            <Progress 
              value={parseFloat(winRate)} 
              size="sm" 
              radius="xl"
              color={parseFloat(winRate) > 50 ? 'green' : parseFloat(winRate) > 25 ? 'yellow' : 'red'}
            />
          </Box>
        </Table.Td>
        <Table.Td>
          <Text>{player.avg_charas ? player.avg_charas.toFixed(1) : '0.0'}</Text>
        </Table.Td>
        <Table.Td>
          <Badge variant="light" color="green" size="lg">
            €{player.best_money || 0}
          </Badge>
        </Table.Td>
        <Table.Td>
          <Text c="dimmed">€{player.avg_money ? player.avg_money.toFixed(1) : '0.0'}</Text>
        </Table.Td>
      </Table.Tr>
    );
  });

  return (
    <Box>
      <Group justify="space-between" mb="xl">
        <Box>
          <Title order={1} c="blue" fw={700}>
            Classifica
          </Title>
          <Text c="dimmed" mt="xs">
            Migliori giocatori classificati per charas totali
          </Text>
        </Box>
        <Badge size="xl" variant="gradient" gradient={{ from: 'blue', to: 'cyan' }}>
          {data.length} {data.length === 1 ? 'Giocatore' : 'Giocatori'}
        </Badge>
      </Group>

      <Paper shadow="md" radius="lg" p={0} style={{ overflow: 'hidden' }}>
        <Table highlightOnHover stickyHeader>
          <Table.Thead>
            <Table.Tr>
              <Table.Th style={{ width: rem(80) }}>Pos.</Table.Th>
              <Table.Th>Giocatore</Table.Th>
              <Table.Th 
                style={{ cursor: 'pointer', width: rem(120) }}
                onClick={() => setSorting('total_charas')}
              >
                Charas Totali
              </Table.Th>
              <Table.Th 
                style={{ cursor: 'pointer', width: rem(120) }}
                onClick={() => setSorting('games_played')}
              >
                Partite
              </Table.Th>
              <Table.Th style={{ width: rem(140) }}>% Vittorie</Table.Th>
              <Table.Th style={{ width: rem(120) }}>Media Charas</Table.Th>
              <Table.Th style={{ width: rem(120) }}>Migliore Cash</Table.Th>
              <Table.Th style={{ width: rem(120) }}>Media Cash</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>{rows}</Table.Tbody>
        </Table>
      </Paper>
    </Box>
  );
}

export default Leaderboard;
