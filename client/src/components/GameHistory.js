import React, { useState } from 'react';
import axios from 'axios';
import { 
  Card, 
  Title, 
  Text, 
  Group, 
  Badge, 
  Box, 
  Collapse,
  ActionIcon,
  Button,
  Table,
  ThemeIcon,
  Avatar,
  Modal,
  Timeline
} from '@mantine/core';
import { 
  IconChevronDown, 
  IconChevronUp, 
  IconTrash, 
  IconTrophy,
  IconCalendar,
  IconUsers,
  IconHistory
} from '@tabler/icons-react';
import { notifications } from '@mantine/notifications';
import { SubstanceBadge, WealthBadge } from './common';

function GameHistory({ games, onRefresh }) {
  const [expandedGame, setExpandedGame] = useState(null);
  const [gameDetails, setGameDetails] = useState({});
  const [deleteModalOpened, setDeleteModalOpened] = useState(false);
  const [gameToDelete, setGameToDelete] = useState(null);

  const handleGameClick = async (gameId) => {
    if (expandedGame === gameId) {
      setExpandedGame(null);
      return;
    }

    if (!gameDetails[gameId]) {
      try {
        const response = await axios.get(`/api/games/${gameId}`);
        setGameDetails({ ...gameDetails, [gameId]: response.data });
      } catch (error) {
        console.error('Error fetching game details:', error);
        notifications.show({
          title: 'Errore',
          message: 'Impossibile caricare i dettagli della partita',
          color: 'red',
        });
      }
    }
    setExpandedGame(gameId);
  };

  const handleDeleteClick = (game) => {
    setGameToDelete(game);
    setDeleteModalOpened(true);
  };

  const handleDeleteGame = async () => {
    if (!gameToDelete) return;

    try {
      await axios.delete(`/api/games/${gameToDelete.id}`);
      notifications.show({
        title: 'Successo',
        message: 'Partita eliminata con successo',
        color: 'green',
      });
      setDeleteModalOpened(false);
      setGameToDelete(null);
      onRefresh();
    } catch (error) {
      console.error('Error deleting game:', error);
      notifications.show({
        title: 'Errore',
        message: 'Impossibile eliminare la partita',
        color: 'red',
      });
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('it-IT', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getPlayerColor = (name) => {
    const colors = ['blue', 'green', 'grape', 'pink', 'orange', 'cyan', 'teal'];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  const getRankIcon = (position) => {
    if (position === 1) return '🥇';
    if (position === 2) return '🥈';
    if (position === 3) return '🥉';
    return `#${position}`;
  };

  if (games.length === 0) {
    return (
      <Box ta="center" py={60}>
        <IconHistory size={64} stroke={1.5} style={{ opacity: 0.3, margin: '0 auto' }} />
        <Title order={3} mt="md" c="dimmed">
          Nessuna partita registrata
        </Title>
        <Text c="dimmed" size="sm" mt="sm">
          Inizia aggiungendo una nuova partita per vedere lo storico!
        </Text>
      </Box>
    );
  }

  return (
    <Box>
      <Group justify="space-between" mb="xl">
        <Box>
          <Title order={1} c="blue" fw={700}>
            Storico Partite
          </Title>
          <Text c="dimmed" mt="xs">
            Tutte le partite passate e i risultati
          </Text>
        </Box>
        <Badge size="xl" variant="gradient" gradient={{ from: 'violet', to: 'grape' }}>
          {games.length} {games.length === 1 ? 'Partita' : 'Partite'}
        </Badge>
      </Group>

      <Timeline active={games.length} bulletSize={24} lineWidth={2} color="blue">
        {games.map((game) => {
          const isExpanded = expandedGame === game.id;
          const details = gameDetails[game.id];

          return (
            <Timeline.Item
              key={game.id}
              bullet={<IconTrophy size={14} />}
              title={
                <Card
                  shadow="md"
                  radius="lg"
                  p="lg"
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleGameClick(game.id)}
                >
                  <Group justify="space-between" mb={details && isExpanded ? 'md' : 0}>
                    <Group>
                      <ThemeIcon size="lg" radius="md" variant="light" color="blue">
                        <IconCalendar size={18} />
                      </ThemeIcon>
                      <Box>
                        <Text fw={600} size="sm">
                          {formatDate(game.date)}
                        </Text>
                        <Group gap="xs" mt={4}>
                          <IconUsers size={14} />
                          <Text size="xs" c="dimmed">
                            {game.player_count} {game.player_count === 1 ? 'giocatore' : 'giocatori'}
                          </Text>
                        </Group>
                      </Box>
                    </Group>

                    <Group gap="xs">
                      {game.winner && (
                        <Badge 
                          variant="gradient" 
                          gradient={{ from: 'yellow', to: 'orange' }}
                          leftSection={<IconTrophy size={12} />}
                        >
                          {game.winner}
                        </Badge>
                      )}
                      <ActionIcon
                        variant="subtle"
                        color="gray"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleGameClick(game.id);
                        }}
                      >
                        {isExpanded ? <IconChevronUp size={18} /> : <IconChevronDown size={18} />}
                      </ActionIcon>
                    </Group>
                  </Group>

                  <Collapse in={isExpanded}>
                    {details && (
                      <Box mt="md">
                        {details.notes && (
                          <Text size="sm" c="dimmed" mb="md" fs="italic">
                            "{details.notes}"
                          </Text>
                        )}

                        <Table highlightOnHover>
                          <Table.Thead>
                            <Table.Tr>
                              <Table.Th>Pos.</Table.Th>
                              <Table.Th>Giocatore</Table.Th>
                              <Table.Th>Sostanze</Table.Th>
                              <Table.Th>Cash</Table.Th>
                              <Table.Th>Patrimonio</Table.Th>
                            </Table.Tr>
                          </Table.Thead>
                          <Table.Tbody>
                            {details.results.map((result) => (
                              <Table.Tr
                                key={result.id || `${result.player_id}-${result.position}`}
                                style={{
                                  backgroundColor: result.position === 1 ? 'rgba(255, 215, 0, 0.1)' : undefined
                                }}
                              >
                                <Table.Td>
                                  <Text fw={result.position <= 3 ? 700 : 500}>
                                    {getRankIcon(result.position)}
                                  </Text>
                                </Table.Td>
                                <Table.Td>
                                  <Group gap="sm">
                                    <Avatar
                                      color={getPlayerColor(result.player_name)}
                                      radius="xl"
                                      size="sm"
                                    >
                                      {result.player_name.substring(0, 2).toUpperCase()}
                                    </Avatar>
                                    <Text fw={result.position === 1 ? 600 : 400}>
                                      {result.player_name}
                                    </Text>
                                  </Group>
                                </Table.Td>
                                <Table.Td>
                                  <SubstanceBadge
                                    substances={{
                                      marocchino: result.marocchino || 0,
                                      funghetti: result.funghetti || 0,
                                      erba: result.erba || 0,
                                      charas: result.charas || 0,
                                    }}
                                    variant="compact"
                                  />
                                </Table.Td>
                                <Table.Td>
                                  <Badge variant="light" color="yellow">
                                    €{result.money?.toLocaleString()}
                                  </Badge>
                                </Table.Td>
                                <Table.Td>
                                  <WealthBadge playerResult={result} size="md" />
                                </Table.Td>
                              </Table.Tr>
                            ))}
                          </Table.Tbody>
                        </Table>

                        <Group justify="flex-end" mt="md">
                          <Button
                            variant="subtle"
                            color="red"
                            leftSection={<IconTrash size={16} />}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteClick(game);
                            }}
                          >
                            Elimina Partita
                          </Button>
                        </Group>
                      </Box>
                    )}
                  </Collapse>
                </Card>
              }
            />
          );
        })}
      </Timeline>

      {/* Delete Confirmation Modal */}
      <Modal
        opened={deleteModalOpened}
        onClose={() => setDeleteModalOpened(false)}
        title="Elimina Partita"
        centered
      >
        <Text>
          Sei sicuro di voler eliminare questa partita? Questa azione non può essere annullata.
        </Text>
        {gameToDelete && (
          <Text size="sm" c="dimmed" mt="xs">
            Partita del {formatDate(gameToDelete.date)}
          </Text>
        )}
        <Group justify="flex-end" mt="xl">
          <Button variant="subtle" onClick={() => setDeleteModalOpened(false)}>
            Annulla
          </Button>
          <Button color="red" onClick={handleDeleteGame}>
            Elimina
          </Button>
        </Group>
      </Modal>
    </Box>
  );
}

export default GameHistory;
