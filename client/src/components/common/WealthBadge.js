/**
 * WealthBadge - Displays total wealth with tooltip breakdown
 * Shows money + substance value with detailed breakdown on hover
 */
import React from 'react';
import { Badge, Tooltip, Stack, Text, Group } from '@mantine/core';
import { IconMoneybag } from '@tabler/icons-react';
import { calculateTotalWealth } from '../../constants';
import { substanceConfig } from '../../utils/substanceConfig';

function WealthBadge({ playerResult, size = 'lg', showBreakdown = true }) {
  if (!playerResult) return null;

  const totalWealth = playerResult.totalWealth || calculateTotalWealth(playerResult);

  if (!showBreakdown) {
    return (
      <Badge
        variant="gradient"
        gradient={{ from: 'yellow.6', to: 'orange.6' }}
        leftSection={<IconMoneybag size={14} />}
        size={size}
      >
        €{totalWealth.toLocaleString()}
      </Badge>
    );
  }

  const breakdown = (
    <Stack gap="xs" p="xs">
      <Text size="sm" fw={600}>
        Patrimonio Totale
      </Text>

      <Group justify="space-between">
        <Text size="xs">Cash:</Text>
        <Text size="xs" fw={500}>
          €{(playerResult.money || 0).toLocaleString()}
        </Text>
      </Group>

      {['marocchino', 'funghetti', 'erba', 'charas'].map((substance) => {
        const quantity = playerResult[substance] || 0;
        if (quantity === 0) return null;

        const config = substanceConfig[substance];
        const value = quantity * config.price;

        return (
          <Group key={substance} justify="space-between">
            <Text size="xs" tt="capitalize">
              {config.label} ({quantity}):
            </Text>
            <Text size="xs" fw={500} c={config.color}>
              €{value.toLocaleString()}
            </Text>
          </Group>
        );
      })}

      <Group justify="space-between" pt="xs" style={{ borderTop: '1px solid #373A40' }}>
        <Text size="sm" fw={700}>
          Totale:
        </Text>
        <Text size="sm" fw={700} c="yellow">
          €{totalWealth.toLocaleString()}
        </Text>
      </Group>
    </Stack>
  );

  return (
    <Tooltip label={breakdown} withArrow position="top" w={240}>
      <Badge
        variant="gradient"
        gradient={{ from: 'yellow.6', to: 'orange.6' }}
        leftSection={<IconMoneybag size={14} />}
        size={size}
        style={{ cursor: 'help' }}
      >
        €{totalWealth.toLocaleString()}
      </Badge>
    </Tooltip>
  );
}

export default WealthBadge;
