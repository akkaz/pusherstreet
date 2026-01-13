/**
 * SubstanceBadge - Display substance quantities with icons and colors
 * Three variants: compact, badges, detailed
 */
import React from 'react';
import { Group, Badge, ThemeIcon, Text, Stack } from '@mantine/core';
import {
  IconCannabis,
  IconMushroom,
  IconLeaf,
  IconPlant2,
} from '@tabler/icons-react';
import { substanceConfig } from '../../utils/substanceConfig';

// Icon mapping
const iconMap = {
  IconCannabis: IconCannabis,
  IconMushroom: IconMushroom,
  IconLeaf: IconLeaf,
  IconPlant2: IconPlant2,
};

function SubstanceBadge({ substances, variant = 'badges', showEmpty = false }) {
  if (!substances) return null;

  const substanceEntries = Object.entries(substances).filter(([key]) =>
    ['marocchino', 'funghetti', 'erba', 'charas'].includes(key)
  );

  const filteredSubstances = showEmpty
    ? substanceEntries
    : substanceEntries.filter(([_, value]) => value > 0);

  if (filteredSubstances.length === 0 && !showEmpty) {
    return (
      <Text size="xs" c="dimmed" fs="italic">
        Nessuna sostanza
      </Text>
    );
  }

  // Compact variant - icons with numbers
  if (variant === 'compact') {
    return (
      <Group gap="xs">
        {filteredSubstances.map(([type, value]) => {
          const config = substanceConfig[type];
          if (!config) return null;

          const IconComponent = iconMap[config.icon] || IconCannabis;

          return (
            <Group key={type} gap={4}>
              <IconComponent
                size={14}
                style={{ color: `var(--mantine-color-${config.color}-6)` }}
              />
              <Text size="xs" fw={500}>
                {value}
              </Text>
            </Group>
          );
        })}
      </Group>
    );
  }

  // Detailed variant - full labels with theme icons
  if (variant === 'detailed') {
    return (
      <Stack gap="sm">
        {filteredSubstances.map(([type, value]) => {
          const config = substanceConfig[type];
          if (!config) return null;

          const IconComponent = iconMap[config.icon] || IconCannabis;

          return (
            <Group key={type} justify="space-between">
              <Group gap="xs">
                <ThemeIcon color={config.color} size="sm" radius="xl" variant="light">
                  <IconComponent size={14} />
                </ThemeIcon>
                <Text size="sm" tt="capitalize">
                  {config.label}
                </Text>
              </Group>
              <Badge variant="light" color={config.color}>
                {value}
              </Badge>
            </Group>
          );
        })}
      </Stack>
    );
  }

  // Badges variant (default) - gradient badges
  return (
    <Group gap="xs">
      {filteredSubstances.map(([type, value]) => {
        const config = substanceConfig[type];
        if (!config) return null;

        const IconComponent = iconMap[config.icon] || IconCannabis;

        return (
          <Badge
            key={type}
            variant="gradient"
            gradient={config.gradient}
            leftSection={<IconComponent size={12} />}
            size="md"
          >
            {value}
          </Badge>
        );
      })}
    </Group>
  );
}

export default SubstanceBadge;
