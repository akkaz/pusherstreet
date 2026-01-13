/**
 * BoardGameCard - Wrapper for Paper/Card with board game aesthetic
 * Provides textures, 3D effects, and unified styling
 */
import React from 'react';
import { Paper } from '@mantine/core';
import styles from '../../styles/boardgame.module.css';

function BoardGameCard({
  children,
  variant = 'default', // default, paper, wood, felt
  hover = false,
  ...props
}) {
  const variantClasses = {
    paper: styles.bgTexturePaper,
    wood: styles.bgTextureWood,
    felt: styles.bgTextureFelt,
  };

  const classNames = [styles.boardGameCard];

  if (hover) {
    classNames.push(styles.card3D);
  }

  if (variant !== 'default' && variantClasses[variant]) {
    classNames.push(variantClasses[variant]);
  }

  return (
    <Paper
      shadow="md"
      radius="lg"
      p="xl"
      className={classNames.join(' ')}
      {...props}
    >
      {children}
    </Paper>
  );
}

export default BoardGameCard;
