import { UIComponentDefinition } from './types';
import { basicComponents } from './components/catalog/basic';
import { inputComponents } from './components/catalog/input';
import { layoutComponents } from './components/catalog/layout';
import { dataComponents } from './components/catalog/data';
import { feedbackComponents } from './components/catalog/feedback';
import { builderComponents } from './components/catalog/builder';
import { utilityComponents } from './components/catalog/utility';

export const COMPONENT_CATALOG: UIComponentDefinition[] = [
  ...basicComponents,
  ...inputComponents,
  ...layoutComponents,
  ...dataComponents,
  ...feedbackComponents,
  ...builderComponents,
  ...utilityComponents
];
