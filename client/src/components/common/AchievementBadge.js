/**
 * AchievementBadge - Displays achievement with icon, color, and tooltip
 * Supports different rarities with special effects
 */
import React from 'react';
import { Badge, Tooltip } from '@mantine/core';
import styles from '../../styles/boardgame.module.css';

function AchievementBadge({ achievement, size = 'lg', showLabel = true, count }) {
  if (!achievement) return null;

  const { icon, title, description, color, rarity } = achievement;

  const badgeClasses = [styles.achievementBadge];
  if (rarity === 'legendary') {
    badgeClasses.push(styles.legendary);
  }

  const tooltipContent = count > 1
    ? `${description} (Ottenuto ${count} volte)`
    : description;

  const badge = (
    <Badge
      variant="gradient"
      gradient={{ from: color, to: `${color}.8` }}
      leftSection={<span style={{ fontSize: '1.2em' }}>{icon}</span>}
      rightSection={count > 1 ? `×${count}` : null}
      className={badgeClasses.join(' ')}
      size={size}
    >
      {showLabel ? title : icon}
    </Badge>
  );

  return (
    <Tooltip label={tooltipContent} withArrow>
      {badge}
    </Tooltip>
  );
}

export default AchievementBadge;
