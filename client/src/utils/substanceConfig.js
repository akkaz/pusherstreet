/**
 * Centralized Substance Configuration
 * Extends the shared constants with UI-specific data
 */
import { SUBSTANCE_PRICES, MAX_SUBSTANCES } from '../constants';

export const SUBSTANCE_TYPES = {
  MAROCCHINO: 'marocchino',
  FUNGHETTI: 'funghetti',
  ERBA: 'erba',
  CHARAS: 'charas',
};

/**
 * Complete substance configuration with UI metadata
 */
export const substanceConfig = {
  marocchino: {
    id: 'marocchino',
    label: 'Marocchino',
    icon: 'IconCannabis',
    description: 'Panetti di Fumo Marocchino',
    color: 'orange',
    gradient: { from: 'orange.7', to: 'yellow.6' },
    price: SUBSTANCE_PRICES.marocchino,
    max: MAX_SUBSTANCES.marocchino,
    orderIndex: 0,
  },
  funghetti: {
    id: 'funghetti',
    label: 'Funghetti',
    icon: 'IconMushroom',
    description: 'Funghetti Allucinogeni',
    color: 'grape',
    gradient: { from: 'grape.6', to: 'pink.5' },
    price: SUBSTANCE_PRICES.funghetti,
    max: MAX_SUBSTANCES.funghetti,
    orderIndex: 1,
  },
  erba: {
    id: 'erba',
    label: 'Erba',
    icon: 'IconLeaf',
    description: 'Sacchetti di Erba',
    color: 'green',
    gradient: { from: 'green.7', to: 'lime.5' },
    price: SUBSTANCE_PRICES.erba,
    max: MAX_SUBSTANCES.erba,
    orderIndex: 2,
  },
  charas: {
    id: 'charas',
    label: 'Charas',
    icon: 'IconPlant2',
    description: 'Pedine di Charas',
    color: 'violet',
    gradient: { from: 'violet.7', to: 'indigo.5' },
    price: SUBSTANCE_PRICES.charas,
    max: MAX_SUBSTANCES.charas,
    orderIndex: 3,
    special: 'Min 2 per vincere',
  },
};

/**
 * Get substance configuration by ID
 */
export const getSubstanceConfig = (substanceId) => {
  return substanceConfig[substanceId];
};

/**
 * Get all substances sorted by order
 */
export const getAllSubstances = () => {
  return Object.values(substanceConfig).sort((a, b) => a.orderIndex - b.orderIndex);
};

/**
 * Get substance icon component name
 */
export const getSubstanceIconName = (substanceId) => {
  return substanceConfig[substanceId]?.icon || 'IconQuestionMark';
};
