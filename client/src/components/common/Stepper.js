/**
 * Stepper Component - Replaces NumberInput with +/- buttons
 * Provides a board game aesthetic number selector with validation
 */
import React from 'react';
import { Group, ActionIcon, Text, Box, Stack } from '@mantine/core';
import { IconMinus, IconPlus } from '@tabler/icons-react';
import styles from '../../styles/boardgame.module.css';

function Stepper({
  value = 0,
  onChange,
  min = 0,
  max,
  label,
  icon: Icon,
  disabled = false,
  color = 'blue',
  description,
}) {
  const handleIncrement = () => {
    if (max === undefined || value < max) {
      onChange(value + 1);
    }
  };

  const handleDecrement = () => {
    if (value > min) {
      onChange(value - 1);
    }
  };

  return (
    <Stack gap="xs">
      {label && (
        <Group gap="xs">
          {Icon && <Icon size={16} style={{ color: `var(--mantine-color-${color}-6)` }} />}
          <div>
            <Text size="sm" fw={500}>
              {label}
            </Text>
            {description && (
              <Text size="xs" c="dimmed">
                {description}
              </Text>
            )}
          </div>
        </Group>
      )}

      <Group gap="xs" className={styles.stepperContainer}>
        <ActionIcon
          variant="filled"
          color={color}
          size="lg"
          radius="md"
          onClick={handleDecrement}
          disabled={disabled || value <= min}
          className={styles.stepperButton}
          aria-label="Decrementa"
        >
          <IconMinus size={18} />
        </ActionIcon>

        <Box className={styles.stepperValue}>
          <Text size="xl" fw={700} c={value > 0 ? color : 'dimmed'}>
            {value}
          </Text>
        </Box>

        <ActionIcon
          variant="filled"
          color={color}
          size="lg"
          radius="md"
          onClick={handleIncrement}
          disabled={disabled || (max !== undefined && value >= max)}
          className={styles.stepperButton}
          aria-label="Incrementa"
        >
          <IconPlus size={18} />
        </ActionIcon>
      </Group>

      {max !== undefined && (
        <Text size="xs" ta="center" c="dimmed">
          {value} / {max}
        </Text>
      )}
    </Stack>
  );
}

export default Stepper;
