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
  rem,
  SimpleGrid
} from '@mantine/core';
import { IconTrophy, IconMedal, IconFlame } from '@tabler/icons-react';
import { SubstanceBadge } from './common';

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
          <SubstanceBadge
            substances={{
              marocchino: player.total_marocchino || 0,
              funghetti: player.total_funghetti || 0,
              erba: player.total_erba || 0,
              charas: player.total_charas || 0,
            }}
            variant="compact"
          />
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

  // Helper function to find top player for a field (DRY)
  const getTopPlayer = (field) => {
    if (!data || data.length === 0) return null;

    const top = [...data]
      .filter(p => (p[field] || 0) > 0)
      .sort((a, b) => (b[field] || 0) - (a[field] || 0))[0];

    return top ? { player: { name: top.name }, value: top[field] } : null;
  };

  // Calculate Hall of Fame from leaderboard data (already aggregated)
  const hallOfFame = {
    kingDiMarocchino: getTopPlayer('total_marocchino'),
    funghiMaster: getTopPlayer('total_funghetti'),
    erbaKing: getTopPlayer('total_erba'),
    charasLegend: getTopPlayer('total_charas'),
    richestPlayer: getTopPlayer('total_money'),
  };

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

      {/* Hall of Fame Section */}
      {(hallOfFame.kingDiMarocchino || hallOfFame.funghiMaster || hallOfFame.erbaKing || hallOfFame.charasLegend || hallOfFame.richestPlayer) && (
        <Paper shadow="md" radius="lg" p="xl" mb="xl" style={{ background: 'linear-gradient(145deg, #2d2d2d 0%, #1a1a1a 100%)' }}>
          <Group justify="space-between" mb="md">
            <Title order={2} c="yellow">
              🏆 Hall of Fame
            </Title>
          </Group>
          <SimpleGrid cols={{ base: 1, sm: 2, md: 3, lg: 5 }} spacing="md">
            {hallOfFame.kingDiMarocchino && (
              <Box p="md" style={{ borderRadius: '8px', border: '2px solid #FF922B', backgroundColor: 'rgba(255, 146, 43, 0.1)' }}>
                <Group gap="xs" mb="xs">
                  <Text size="xl">👑</Text>
                  <Text size="sm" fw={600} c="orange">King di Marocchino</Text>
                </Group>
                <Text size="lg" fw={700}>{hallOfFame.kingDiMarocchino.player.name}</Text>
                <Text size="xs" c="dimmed">{hallOfFame.kingDiMarocchino.value} totali</Text>
              </Box>
            )}
            {hallOfFame.funghiMaster && (
              <Box p="md" style={{ borderRadius: '8px', border: '2px solid #BE4BDB', backgroundColor: 'rgba(190, 75, 219, 0.1)' }}>
                <Group gap="xs" mb="xs">
                  <Text size="xl">🍄</Text>
                  <Text size="sm" fw={600} c="grape">Funghi Master</Text>
                </Group>
                <Text size="lg" fw={700}>{hallOfFame.funghiMaster.player.name}</Text>
                <Text size="xs" c="dimmed">{hallOfFame.funghiMaster.value} totali</Text>
              </Box>
            )}
            {hallOfFame.erbaKing && (
              <Box p="md" style={{ borderRadius: '8px', border: '2px solid #51CF66', backgroundColor: 'rgba(81, 207, 102, 0.1)' }}>
                <Group gap="xs" mb="xs">
                  <Text size="xl">🌿</Text>
                  <Text size="sm" fw={600} c="green">Erba King</Text>
                </Group>
                <Text size="lg" fw={700}>{hallOfFame.erbaKing.player.name}</Text>
                <Text size="xs" c="dimmed">{hallOfFame.erbaKing.value} totali</Text>
              </Box>
            )}
            {hallOfFame.charasLegend && (
              <Box p="md" style={{ borderRadius: '8px', border: '2px solid #845EF7', backgroundColor: 'rgba(132, 94, 247, 0.1)' }}>
                <Group gap="xs" mb="xs">
                  <Text size="xl">💎</Text>
                  <Text size="sm" fw={600} c="violet">Charas Legend</Text>
                </Group>
                <Text size="lg" fw={700}>{hallOfFame.charasLegend.player.name}</Text>
                <Text size="xs" c="dimmed">{hallOfFame.charasLegend.value} totali</Text>
              </Box>
            )}
            {hallOfFame.richestPlayer && (
              <Box p="md" style={{ borderRadius: '8px', border: '2px solid #FFD700', backgroundColor: 'rgba(255, 215, 0, 0.1)' }}>
                <Group gap="xs" mb="xs">
                  <Text size="xl">💰</Text>
                  <Text size="sm" fw={600} c="yellow">Più Ricco</Text>
                </Group>
                <Text size="lg" fw={700}>{hallOfFame.richestPlayer.player.name}</Text>
                <Text size="xs" c="dimmed">€{hallOfFame.richestPlayer.value.toLocaleString()}</Text>
              </Box>
            )}
          </SimpleGrid>
        </Paper>
      )}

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
              <Table.Th style={{ width: rem(180) }}>Sostanze Totali</Table.Th>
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
