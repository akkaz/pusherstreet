/**
 * VictoryTypeCard - Large selectable card for victory type selection
 * Replaces radio buttons with visually striking cards
 */
import React from 'react';
import { Card, Stack, Text, ThemeIcon } from '@mantine/core';
import { IconCheck } from '@tabler/icons-react';
import styles from '../../styles/boardgame.module.css';

function VictoryTypeCard({
  icon: Icon,
  title,
  description,
  value,
  isSelected,
  onClick,
  color = 'blue',
}) {
  return (
    <Card
      padding="xl"
      radius="lg"
      className={`${styles.victoryCard} ${isSelected ? styles.selected : ''}`}
      style={{
        border: isSelected ? `4px solid var(--mantine-color-${color}-6)` : '2px solid #373A40',
        backgroundColor: isSelected ? `rgba(51, 154, 240, 0.1)` : '#25262b',
        cursor: 'pointer',
        position: 'relative',
        minHeight: '200px',
      }}
      onClick={onClick}
    >
      {isSelected && (
        <ThemeIcon
          color={color}
          size="lg"
          radius="xl"
          style={{
            position: 'absolute',
            top: 16,
            right: 16,
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.3)',
          }}
        >
          <IconCheck size={18} />
        </ThemeIcon>
      )}

      <Stack align="center" gap="md" style={{ height: '100%' }} justify="center">
        <ThemeIcon
          variant="gradient"
          gradient={{ from: color, to: `${color}.7` }}
          size={90}
          radius="xl"
          className={styles.raised}
        >
          <Icon size={52} />
        </ThemeIcon>

        <Stack align="center" gap="xs">
          <Text size="xl" fw={700} className={styles.embossed}>
            {title}
          </Text>
          <Text size="sm" c="dimmed" ta="center" maw={280}>
            {description}
          </Text>
        </Stack>
      </Stack>
    </Card>
  );
}

export default VictoryTypeCard;
