import React, { useState } from 'react';
import axios from 'axios';
import { 
  Paper, 
  Title, 
  Text, 
  Group, 
  Button, 
  Box, 
  TextInput,
  SimpleGrid,
  Card,
  Avatar,
  ActionIcon,
  Badge,
  Modal,
  Stack
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { 
  IconUserPlus, 
  IconTrash, 
  IconUsers,
  IconCheck,
  IconX,
  IconUserCircle
} from '@tabler/icons-react';

function PlayerManagement({ players, onRefresh }) {
  const [addModalOpened, setAddModalOpened] = useState(false);
  const [deleteModalOpened, setDeleteModalOpened] = useState(false);
  const [playerToDelete, setPlayerToDelete] = useState(null);
  const [loading, setLoading] = useState(false);

  const form = useForm({
    initialValues: {
      name: '',
    },
    validate: {
      name: (value) => {
        if (!value.trim()) return 'Il nome è obbligatorio';
        if (value.trim().length < 2) return 'Il nome deve essere di almeno 2 caratteri';
        if (value.trim().length > 50) return 'Il nome deve essere inferiore a 50 caratteri';
        return null;
      },
    },
  });

  const handleAddPlayer = async (values) => {
    setLoading(true);
    try {
      await axios.post('/api/players', { name: values.name.trim() });
      notifications.show({
        title: 'Successo!',
        message: `Giocatore "${values.name}" aggiunto con successo`,
        color: 'green',
        icon: <IconCheck size={18} />,
      });
      form.reset();
      setAddModalOpened(false);
      onRefresh();
    } catch (error) {
      notifications.show({
        title: 'Errore',
        message: error.response?.data?.error || 'Impossibile aggiungere il giocatore',
        color: 'red',
        icon: <IconX size={18} />,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = (player) => {
    setPlayerToDelete(player);
    setDeleteModalOpened(true);
  };

  const handleDeletePlayer = async () => {
    if (!playerToDelete) return;

    setLoading(true);
    try {
      await axios.delete(`/api/players/${playerToDelete.id}`);
      notifications.show({
        title: 'Successo',
        message: `Giocatore "${playerToDelete.name}" eliminato con successo`,
        color: 'green',
        icon: <IconCheck size={18} />,
      });
      setDeleteModalOpened(false);
      setPlayerToDelete(null);
      onRefresh();
    } catch (error) {
      notifications.show({
        title: 'Errore',
        message: 'Impossibile eliminare il giocatore',
        color: 'red',
        icon: <IconX size={18} />,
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

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  return (
    <Box>
      <Group justify="space-between" mb="xl">
        <Box>
          <Title order={1} c="blue" fw={700}>
            Gestione Giocatori
          </Title>
          <Text c="dimmed" mt="xs">
            Aggiungi e gestisci il tuo gruppo di gioco
          </Text>
        </Box>
        <Group>
          <Badge size="xl" variant="gradient" gradient={{ from: 'pink', to: 'violet' }}>
            {players.length} {players.length === 1 ? 'Giocatore' : 'Giocatori'}
          </Badge>
          <Button 
            leftSection={<IconUserPlus size={18} />}
            onClick={() => setAddModalOpened(true)}
            size="md"
          >
            Aggiungi Giocatore
          </Button>
        </Group>
      </Group>

      {players.length === 0 ? (
        <Paper shadow="md" radius="lg" p="xl">
          <Box ta="center" py={60}>
            <IconUsers size={64} stroke={1.5} style={{ opacity: 0.3, margin: '0 auto' }} />
            <Title order={3} mt="md" c="dimmed">
              Nessun giocatore
            </Title>
            <Text c="dimmed" size="sm" mt="sm" mb="xl">
              Aggiungi il tuo primo giocatore per iniziare a tracciare le partite!
            </Text>
            <Button 
              leftSection={<IconUserPlus size={18} />}
              onClick={() => setAddModalOpened(true)}
              size="lg"
            >
              Aggiungi Primo Giocatore
            </Button>
          </Box>
        </Paper>
      ) : (
        <SimpleGrid cols={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing="lg">
          {players.map(player => (
            <Card
              key={player.id}
              shadow="md"
              radius="lg"
              padding="xl"
              style={{ position: 'relative' }}
            >
              <Card.Section inheritPadding py="md" style={{ borderBottom: '1px solid #373A40' }}>
                <Group justify="space-between">
                  <Avatar 
                    color={getPlayerColor(player.name)} 
                    size="xl"
                    radius="xl"
                  >
                    {player.name.substring(0, 2).toUpperCase()}
                  </Avatar>
                  <ActionIcon
                    variant="subtle"
                    color="red"
                    onClick={() => handleDeleteClick(player)}
                    title="Delete player"
                  >
                    <IconTrash size={18} />
                  </ActionIcon>
                </Group>
              </Card.Section>

              <Stack gap="xs" mt="md">
                <Title order={4} c="white">
                  {player.name}
                </Title>
                <Group gap="xs">
                  <IconUserCircle size={16} />
                  <Text size="sm" c="dimmed">
                    Aggiunto il {formatDate(player.created_at)}
                  </Text>
                </Group>
              </Stack>
            </Card>
          ))}
        </SimpleGrid>
      )}

      {/* Add Player Modal */}
      <Modal
        opened={addModalOpened}
        onClose={() => {
          setAddModalOpened(false);
          form.reset();
        }}
        title={
          <Group gap="xs">
            <IconUserPlus size={24} />
            <Title order={3}>Aggiungi Giocatore</Title>
          </Group>
        }
        size="md"
        centered
      >
        <form onSubmit={form.onSubmit(handleAddPlayer)}>
          <Stack>
            <Text size="sm" c="dimmed">
              Inserisci il nome del giocatore per aggiungerlo al gruppo.
            </Text>

            <TextInput
              label="Nome Giocatore"
              placeholder="Inserisci nome"
              {...form.getInputProps('name')}
              autoFocus
            />

            <Group justify="flex-end" mt="md">
              <Button 
                variant="subtle" 
                onClick={() => {
                  setAddModalOpened(false);
                  form.reset();
                }}
              >
                Annulla
              </Button>
              <Button 
                type="submit" 
                loading={loading}
                leftSection={<IconCheck size={18} />}
              >
                Aggiungi
              </Button>
            </Group>
          </Stack>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        opened={deleteModalOpened}
        onClose={() => setDeleteModalOpened(false)}
        title={
          <Group gap="xs">
            <IconTrash size={24} color="red" />
            <Title order={3}>Elimina Giocatore</Title>
          </Group>
        }
        size="md"
        centered
      >
        <Stack>
          <Text>
            Sei sicuro di voler eliminare <strong>{playerToDelete?.name}</strong>?
          </Text>
          <Text size="sm" c="red">
            Questo rimuoverà tutto lo storico delle partite e non può essere annullato!
          </Text>

          <Group justify="flex-end" mt="xl">
            <Button 
              variant="subtle" 
              onClick={() => setDeleteModalOpened(false)}
            >
              Annulla
            </Button>
            <Button 
              color="red" 
              onClick={handleDeletePlayer}
              loading={loading}
              leftSection={<IconTrash size={18} />}
            >
              Elimina
            </Button>
          </Group>
        </Stack>
      </Modal>
    </Box>
  );
}

export default PlayerManagement;
