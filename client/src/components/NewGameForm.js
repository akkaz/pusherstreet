import React, { useState } from 'react';
import axios from 'axios';
import {
  Paper,
  Title,
  Text,
  Group,
  Button,
  Box,
  Textarea,
  Checkbox,
  Stack,
  SimpleGrid,
  Avatar,
  Card,
  Badge,
  Alert
} from '@mantine/core';
import { DateTimePicker } from '@mantine/dates';
import { notifications } from '@mantine/notifications';
import {
  IconCalendar,
  IconCheck,
  IconUsers,
  IconTrophy,
  IconAlertCircle,
  IconCannabis,
  IconMushroom,
  IconLeaf,
  IconPlant2,
  IconMoneybag,
  IconInfoCircle
} from '@tabler/icons-react';
import { calculateTotalWealth, VICTORY_TYPES } from '../constants';
import { Stepper, VictoryTypeCard, SubstanceBadge, WealthBadge } from './common';

function NewGameForm({ players, onGameAdded }) {
  const [selectedPlayers, setSelectedPlayers] = useState([]);
  const [playerResults, setPlayerResults] = useState({});
  const [gameDate, setGameDate] = useState(new Date());
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [victoryType, setVictoryType] = useState(VICTORY_TYPES.NORMAL);

  const handlePlayerToggle = (playerId, playerName) => {
    const isCurrentlySelected = selectedPlayers.some(p => p._id === playerId);
    
    if (isCurrentlySelected) {
      // Remove player
      setSelectedPlayers(selectedPlayers.filter(p => p._id !== playerId));
      const newResults = { ...playerResults };
      delete newResults[playerId];
      setPlayerResults(newResults);
    } else {
      // Add player
      setSelectedPlayers([...selectedPlayers, { _id: playerId, name: playerName }]);
      setPlayerResults({
        ...playerResults,
        [playerId]: { marocchino: 0, funghetti: 0, erba: 0, charas: 0, money: 0 }
      });
    }
  };

  const handleResultChange = (playerId, field, value) => {
    setPlayerResults({
      ...playerResults,
      [playerId]: {
        ...playerResults[playerId],
        [field]: value || 0
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (selectedPlayers.length === 0) {
      notifications.show({
        title: 'Errore',
        message: 'Seleziona almeno un giocatore',
        color: 'red',
        icon: <IconAlertCircle size={18} />,
      });
      return;
    }

    setLoading(true);

    const results = selectedPlayers.map(player => ({
      player_id: player._id,
      marocchino: playerResults[player._id]?.marocchino || 0,
      funghetti: playerResults[player._id]?.funghetti || 0,
      erba: playerResults[player._id]?.erba || 0,
      charas: playerResults[player._id]?.charas || 0,
      money: playerResults[player._id]?.money || 0,
    }));

    try {
      await axios.post('/api/games', {
        date: gameDate,
        notes: notes,
        victoryType: victoryType,
        results
      });

      // Find winner based on victory type
      let winner, winnerMessage;
      
      if (victoryType === VICTORY_TYPES.WEALTH) {
        // Wealth victory: richest player wins
        const resultsWithWealth = results.map(r => ({
          ...r,
          totalWealth: calculateTotalWealth(r)
        }));
        const sortedByWealth = [...resultsWithWealth].sort((a, b) => b.totalWealth - a.totalWealth);
        const winnerId = sortedByWealth[0]?.player_id;
        winner = selectedPlayers.find(p => p._id === winnerId);
        winnerMessage = winner 
          ? `💰 ${winner.name} VINCE per PATRIMONIO con €${sortedByWealth[0].totalWealth.toLocaleString()}!` 
          : 'Partita registrata con successo!';
      } else {
        // Normal victory: >= 2 charas
        const sortedResults = [...results].sort((a, b) => {
          const aWon = a.charas >= 2;
          const bWon = b.charas >= 2;
          if (aWon && !bWon) return -1;
          if (!aWon && bWon) return 1;
          return b.charas - a.charas;
        });
        
        const winnerId = sortedResults[0]?.player_id;
        winner = selectedPlayers.find(p => p._id === winnerId);
        const hasWon = sortedResults[0]?.charas >= 2;
        
        winnerMessage = winner && hasWon 
          ? `🏆 ${winner.name} VINCE con ${sortedResults[0].charas} Charas!` 
          : winner 
          ? `Partita registrata! ${winner.name} primo con ${sortedResults[0].charas} Charas (serve almeno 2 per vincere)`
          : 'Partita registrata con successo!';
      }

      notifications.show({
        title: 'Successo!',
        message: winnerMessage,
        color: 'green',
        icon: <IconTrophy size={18} />,
      });

      // Reset form
      setGameDate(new Date());
      setNotes('');
      setSelectedPlayers([]);
      setPlayerResults({});
      onGameAdded();
    } catch (error) {
      console.error('Error recording game:', error);
      notifications.show({
        title: 'Errore',
        message: error.response?.data?.error || 'Impossibile registrare la partita',
        color: 'red',
        icon: <IconAlertCircle size={18} />,
      });
    } finally {
      setLoading(false);
    }
  };

  const getPlayerColor = (name) => {
    const colors = ['blue', 'green', 'grape', 'pink', 'orange', 'cyan', 'teal'];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  const calculateRankings = () => {
    if (selectedPlayers.length === 0) return [];
    
    const playersWithData = selectedPlayers.map(player => {
      const result = playerResults[player._id] || {};
      return {
        ...player,
        marocchino: result.marocchino || 0,
        funghetti: result.funghetti || 0,
        erba: result.erba || 0,
        charas: result.charas || 0,
        money: result.money || 0,
        totalWealth: calculateTotalWealth(result)
      };
    });
    
    // Sort based on victory type
    if (victoryType === VICTORY_TYPES.WEALTH) {
      return playersWithData
        .sort((a, b) => b.totalWealth - a.totalWealth)
        .map((player, index) => ({ ...player, position: index + 1 }));
    } else {
      return playersWithData
        .sort((a, b) => {
          const aWon = a.charas >= 2;
          const bWon = b.charas >= 2;
          if (aWon && !bWon) return -1;
          if (!aWon && bWon) return 1;
          return b.charas - a.charas;
        })
        .map((player, index) => ({ ...player, position: index + 1 }));
    }
  };

  const rankings = calculateRankings();

  if (players.length === 0) {
    return (
      <Box ta="center" py={60}>
        <IconUsers size={64} stroke={1.5} style={{ opacity: 0.3, margin: '0 auto' }} />
        <Title order={3} mt="md" c="dimmed">
          Nessun giocatore disponibile
        </Title>
        <Text c="dimmed" size="sm" mt="sm">
          Aggiungi prima i giocatori per registrare una partita!
        </Text>
      </Box>
    );
  }

  return (
    <Box>
      <Group justify="space-between" mb="xl">
        <Box>
          <Title order={1} c="blue" fw={700}>
            Registra Nuova Partita
          </Title>
          <Text c="dimmed" mt="xs">
            Aggiungi una nuova partita allo storico
          </Text>
        </Box>
      </Group>

      <form onSubmit={handleSubmit}>
        <SimpleGrid cols={{ base: 1, lg: 2 }} spacing="xl">
          {/* Left Column - Game Details & Player Selection */}
          <Stack>
            <Paper shadow="md" radius="lg" p="xl">
              <Title order={3} mb="md">
                Dettagli Partita
              </Title>

              <Stack>
                <Box mb="md">
                  <Text size="md" fw={600} mb="xs">
                    Tipo di Partita
                  </Text>
                  <Text size="sm" c="dimmed" mb="md">
                    Seleziona come è terminata la partita
                  </Text>

                  <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
                    <VictoryTypeCard
                      icon={IconTrophy}
                      title="Partita Completa"
                      description="Vince chi raggiunge VIA con almeno 2 Charas"
                      value={VICTORY_TYPES.NORMAL}
                      isSelected={victoryType === VICTORY_TYPES.NORMAL}
                      onClick={() => setVictoryType(VICTORY_TYPES.NORMAL)}
                      color="blue"
                    />
                    <VictoryTypeCard
                      icon={IconMoneybag}
                      title="Partita Interrotta"
                      description="Vince il più ricco (soldi + valore sostanze)"
                      value={VICTORY_TYPES.WEALTH}
                      isSelected={victoryType === VICTORY_TYPES.WEALTH}
                      onClick={() => setVictoryType(VICTORY_TYPES.WEALTH)}
                      color="yellow"
                    />
                  </SimpleGrid>
                </Box>

                {victoryType === VICTORY_TYPES.WEALTH && (
                  <Alert icon={<IconInfoCircle size={18} />} color="yellow" variant="light">
                    <Text size="sm">
                      Il vincitore sarà calcolato in base al patrimonio totale: soldi + valore delle sostanze possedute.
                    </Text>
                  </Alert>
                )}

                <DateTimePicker
                  label="Data e Ora"
                  placeholder="Scegli data e ora"
                  leftSection={<IconCalendar size={18} />}
                  valueFormat="DD MMM YYYY, HH:mm"
                  value={gameDate}
                  onChange={setGameDate}
                  locale="it"
                />

                <Textarea
                  label="Note"
                  placeholder="Note sulla partita..."
                  minRows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </Stack>
            </Paper>

            <Paper shadow="md" radius="lg" p="xl">
              <Group justify="space-between" mb="md">
                <Title order={3}>
                  Seleziona Giocatori
                </Title>
                <Badge size="lg" variant="light">
                  {selectedPlayers.length} {selectedPlayers.length === 1 ? 'selezionato' : 'selezionati'}
                </Badge>
              </Group>

              <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
                {players.map(player => {
                  const playerId = player._id || player.id;
                  const isSelected = selectedPlayers.some(p => p._id === playerId);
                  
                  return (
                    <Card
                      key={playerId}
                      padding="md"
                      radius="md"
                      style={{
                        cursor: 'pointer',
                        border: isSelected ? '2px solid #339AF0' : '1px solid #373A40',
                        backgroundColor: isSelected ? 'rgba(51, 154, 240, 0.1)' : undefined,
                      }}
                      onClick={(e) => {
                        e.preventDefault();
                        handlePlayerToggle(playerId, player.name);
                      }}
                    >
                      <Group>
                        <Checkbox
                          checked={isSelected}
                          onChange={() => {}}
                          color="blue"
                          styles={{ input: { cursor: 'pointer' } }}
                        />
                        <Avatar 
                          color={getPlayerColor(player.name)} 
                          radius="xl"
                          size="md"
                        >
                          {player.name.substring(0, 2).toUpperCase()}
                        </Avatar>
                        <Text fw={isSelected ? 600 : 400}>
                          {player.name}
                        </Text>
                      </Group>
                    </Card>
                  );
                })}
              </SimpleGrid>
            </Paper>
          </Stack>

          {/* Right Column - Player Results & Preview */}
          <Stack>
            {selectedPlayers.length > 0 ? (
              <>
                <Paper shadow="md" radius="lg" p="xl">
                  <Title order={3} mb="md">
                    Inserisci Risultati
                  </Title>

                  <Stack>
                    {selectedPlayers.map(player => (
                      <Card key={player._id} padding="md" radius="md" withBorder>
                        <Stack gap="sm">
                          <Group>
                            <Avatar 
                              color={getPlayerColor(player.name)} 
                              radius="xl"
                              size="sm"
                            >
                              {player.name.substring(0, 2).toUpperCase()}
                            </Avatar>
                            <Text fw={600}>{player.name}</Text>
                          </Group>

                          <SimpleGrid cols={2} spacing="md">
                            <Stepper
                              label="Marocchino"
                              icon={IconCannabis}
                              description="Max 10 panetti"
                              min={0}
                              max={10}
                              color="orange"
                              value={playerResults[player._id]?.marocchino || 0}
                              onChange={(value) => handleResultChange(player._id, 'marocchino', value)}
                            />
                            <Stepper
                              label="Funghetti"
                              icon={IconMushroom}
                              description="Max 6"
                              min={0}
                              max={6}
                              color="grape"
                              value={playerResults[player._id]?.funghetti || 0}
                              onChange={(value) => handleResultChange(player._id, 'funghetti', value)}
                            />
                            <Stepper
                              label="Erba"
                              icon={IconLeaf}
                              description="Max 6 sacchetti"
                              min={0}
                              max={6}
                              color="green"
                              value={playerResults[player._id]?.erba || 0}
                              onChange={(value) => handleResultChange(player._id, 'erba', value)}
                            />
                            <Stepper
                              label="Charas"
                              icon={IconPlant2}
                              description="Min 2 per vincere"
                              min={0}
                              max={6}
                              color="violet"
                              value={playerResults[player._id]?.charas || 0}
                              onChange={(value) => handleResultChange(player._id, 'charas', value)}
                            />
                            <Stepper
                              label="Cash (€)"
                              icon={IconMoneybag}
                              description="Soldi posseduti"
                              min={0}
                              color="yellow"
                              value={playerResults[player._id]?.money || 0}
                              onChange={(value) => handleResultChange(player._id, 'money', value)}
                            />
                          </SimpleGrid>
                        </Stack>
                      </Card>
                    ))}
                  </Stack>
                </Paper>

                <Paper shadow="md" radius="lg" p="xl">
                  <Title order={3} mb="md">
                    Anteprima Classifica
                  </Title>

                  {rankings.length > 0 ? (
                    <Stack gap="sm">
                      {rankings.map(player => {
                        const isWinner = player.position === 1;
                        const medal = player.position === 1 ? '🥇' : player.position === 2 ? '🥈' : player.position === 3 ? '🥉' : null;

                        return (
                          <Card
                            key={player._id}
                            padding="md"
                            radius="md"
                            style={{
                              backgroundColor: isWinner ? 'rgba(255, 215, 0, 0.1)' : undefined,
                              border: isWinner ? '2px solid #FFD700' : '1px solid #373A40',
                            }}
                          >
                            <Group justify="space-between">
                              <Group>
                                {medal && <Text size="xl">{medal}</Text>}
                                <Text fw={isWinner ? 700 : 500}>
                                  #{player.position} {player.name}
                                </Text>
                              </Group>
                              <Group gap="xs">
                                {victoryType === VICTORY_TYPES.WEALTH ? (
                                  <WealthBadge playerResult={player} size="lg" />
                                ) : (
                                  <>
                                    <SubstanceBadge
                                      substances={{ charas: player.charas }}
                                      variant="badges"
                                    />
                                    <Badge variant="light" color="yellow" leftSection={<IconMoneybag size={12} />}>
                                      €{player.money?.toLocaleString()}
                                    </Badge>
                                  </>
                                )}
                              </Group>
                            </Group>
                          </Card>
                        );
                      })}
                    </Stack>
                  ) : (
                    <Text c="dimmed" ta="center" py="md">
                      Inserisci i charas per vedere la classifica
                    </Text>
                  )}
                </Paper>
              </>
            ) : (
              <Paper shadow="md" radius="lg" p="xl">
                <Box ta="center" py={60}>
                  <IconUsers size={48} stroke={1.5} style={{ opacity: 0.3, margin: '0 auto' }} />
                  <Text c="dimmed" mt="md">
                    Seleziona i giocatori per inserire i risultati
                  </Text>
                </Box>
              </Paper>
            )}

            <Button 
              type="submit" 
              size="lg" 
              leftSection={<IconCheck size={18} />}
              loading={loading}
              disabled={selectedPlayers.length === 0}
              fullWidth
            >
              Registra Partita
            </Button>
          </Stack>
        </SimpleGrid>
      </form>
    </Box>
  );
}

export default NewGameForm;
