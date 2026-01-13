import React from 'react';
import { 
  Paper, 
  Title, 
  Text, 
  Group, 
  Box, 
  Button,
  Stack,
  SimpleGrid,
  Badge,
  ThemeIcon,
  List
} from '@mantine/core';
import { 
  IconBook, 
  IconDownload,
  IconCannabis,
  IconPill,
  IconLeaf,
  IconMoneybag,
  IconTrophy
} from '@tabler/icons-react';

function Regolamento() {
  const handleDownloadPDF = () => {
    window.open('/Pushers_Street_Regolamento.pdf', '_blank');
  };

  const substances = [
    {
      name: 'Marocchino',
      icon: IconCannabis,
      color: 'orange',
      qty: 10,
      description: 'Panetti di Fumo Marocchino (pedine marroni)'
    },
    {
      name: 'Funghetti',
      icon: IconPill,
      color: 'grape',
      qty: 6,
      description: 'Funghetti Allucinogeni (pedine beige)'
    },
    {
      name: 'Erba',
      icon: IconLeaf,
      color: 'green',
      qty: 6,
      description: 'Sacchetti di Erba (pedine verdi)'
    },
    {
      name: 'Charas',
      icon: IconCannabis,
      color: 'dark',
      qty: 6,
      description: 'Pedine di Charas (pedine nere)'
    },
  ];

  return (
    <Box>
      <Group justify="space-between" mb="xl">
        <Box>
          <Title order={1} c="blue" fw={700}>
            Regolamento
          </Title>
          <Text c="dimmed" mt="xs">
            Le regole ufficiali di Pusher's Street
          </Text>
        </Box>
        <Button 
          leftSection={<IconDownload size={18} />}
          onClick={handleDownloadPDF}
          size="lg"
          variant="gradient"
          gradient={{ from: 'blue', to: 'cyan' }}
        >
          Scarica PDF
        </Button>
      </Group>

      <Stack gap="xl">
        {/* Obiettivo del Gioco */}
        <Paper shadow="md" radius="lg" p="xl">
          <Group mb="md">
            <ThemeIcon size="xl" radius="md" variant="gradient" gradient={{ from: 'yellow', to: 'orange' }}>
              <IconTrophy size={24} />
            </ThemeIcon>
            <Title order={2}>Obiettivo del Gioco</Title>
          </Group>
          <Text size="lg" fw={600} c="yellow" mb="sm">
            Un giocatore vince quando riesce a passare dalla casella "VIA" del tabellone con almeno 2 pedine di Charas.
          </Text>
          <Text c="dimmed">
            Quando sarete diventati giocatori esperti, potrete variare l'obiettivo, rendendolo più semplice o più complesso 
            e di conseguenza impiegando tempi di gioco più, o meno lunghi.
          </Text>
        </Paper>

        {/* Sostanze nel Gioco */}
        <Paper shadow="md" radius="lg" p="xl">
          <Group mb="md">
            <ThemeIcon size="xl" radius="md" variant="light" color="green">
              <IconCannabis size={24} />
            </ThemeIcon>
            <Title order={2}>Sostanze nel Gioco</Title>
          </Group>
          
          <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="md">
            {substances.map((substance) => (
              <Paper key={substance.name} p="md" radius="md" withBorder style={{ borderColor: '#373A40' }}>
                <Stack gap="xs" align="center">
                  <ThemeIcon size={60} radius="md" variant="light" color={substance.color}>
                    <substance.icon size={30} />
                  </ThemeIcon>
                  <Title order={4}>{substance.name}</Title>
                  <Badge size="lg" variant="light" color={substance.color}>
                    Max {substance.qty} pezzi
                  </Badge>
                  <Text size="xs" c="dimmed" ta="center">
                    {substance.description}
                  </Text>
                </Stack>
              </Paper>
            ))}
          </SimpleGrid>
        </Paper>

        {/* Come Si Gioca */}
        <Paper shadow="md" radius="lg" p="xl">
          <Group mb="md">
            <ThemeIcon size="xl" radius="md" variant="light" color="blue">
              <IconBook size={24} />
            </ThemeIcon>
            <Title order={2}>Come Si Gioca</Title>
          </Group>
          
          <Stack gap="md">
            <Box>
              <Title order={4} mb="xs">Preparazione</Title>
              <List spacing="xs">
                <List.Item>Ogni giocatore riceve 2.500€ e una pedina identificativa</List.Item>
                <List.Item>Tutte le pedine partono dalla casella "VIA"</List.Item>
                <List.Item>Per stabilire l'ordine si tira 1 dado: chi fa più alto inizia per primo</List.Item>
              </List>
            </Box>

            <Box>
              <Title order={4} mb="xs">Turno di Gioco</Title>
              <List spacing="xs">
                <List.Item>Ogni giocatore lancia 2 dadi e avanza di tante caselle</List.Item>
                <List.Item>In base alla casella puoi decidere se comprare o vendere sostanze</List.Item>
                <List.Item>Non puoi fare entrambe le azioni nello stesso turno</List.Item>
                <List.Item>Ad ogni passaggio dal VIA ricevi 200€ + bonus in base alle sostanze possedute</List.Item>
              </List>
            </Box>

            <Box>
              <Title order={4} mb="xs">Contrattazioni</Title>
              <List spacing="xs">
                <List.Item>Per comprare/vendere si tira un dado per determinare il prezzo</List.Item>
                <List.Item>Devi avere sempre la somma necessaria a coprire il prezzo massimo (6 sul dado)</List.Item>
                <List.Item>Puoi contrattare con altri giocatori o con il Boss</List.Item>
              </List>
            </Box>

            <Box>
              <Title order={4} mb="xs">Polizia</Title>
              <List spacing="xs">
                <List.Item>Se finisci sulla casella Polizia e hai sostanze, tiri un dado</List.Item>
                <List.Item>Se vieni arrestato rimani fermo 1 giro</List.Item>
                <List.Item>Il poliziotto corrotto: paghi metà dei tuoi soldi per evitare l'arresto</List.Item>
              </List>
            </Box>
          </Stack>
        </Paper>

        {/* Moneta */}
        <Paper shadow="md" radius="lg" p="xl">
          <Group mb="md">
            <ThemeIcon size="xl" radius="md" variant="light" color="green">
              <IconMoneybag size={24} />
            </ThemeIcon>
            <Title order={2}>Soldi</Title>
          </Group>
          <Text>
            Tutti i giocatori iniziano con <strong>2.500€</strong>. I soldi servono per comprare sostanze e sono necessari 
            per sopravvivere nel gioco. Se rimani con meno di 700€ e senza sostanze, puoi ricevere 1.000€ dal Boss 
            (una sola volta nella partita).
          </Text>
        </Paper>

        {/* Download PDF */}
        <Paper shadow="md" radius="lg" p="xl" style={{ textAlign: 'center' }}>
          <Stack gap="md" align="center">
            <ThemeIcon size={80} radius="md" variant="gradient" gradient={{ from: 'blue', to: 'cyan' }}>
              <IconBook size={40} />
            </ThemeIcon>
            <Title order={3}>Regolamento Completo</Title>
            <Text c="dimmed">
              Scarica il regolamento completo in PDF per tutti i dettagli sulle carte, 
              caselle speciali e strategie avanzate.
            </Text>
            <Button 
              size="xl"
              leftSection={<IconDownload size={20} />}
              onClick={handleDownloadPDF}
              variant="gradient"
              gradient={{ from: 'blue', to: 'cyan' }}
            >
              Scarica Regolamento PDF
            </Button>
          </Stack>
        </Paper>
      </Stack>
    </Box>
  );
}

export default Regolamento;
