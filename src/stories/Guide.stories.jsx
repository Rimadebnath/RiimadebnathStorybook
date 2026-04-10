import {
  ComponentsPage,
  FoundationsPage,
  IntroPage,
  PatternsPage,
  PrinciplesPage,
} from './DocsPages';

const meta = {
  title: 'Getting Started/Intro',
  component: IntroPage,
  tags: ['autodocs'],
  parameters: {
    controls: { disable: true },
  },
};

export default meta;

export const Introduction = {
  render: () => <IntroPage />,
};

export const Principles = {
  name: 'Principles',
  render: () => <PrinciplesPage />,
};

export const Foundations = {
  name: 'Foundations Snapshot',
  render: () => <FoundationsPage />,
};

export const Components = {
  name: 'Commerce Components Snapshot',
  render: () => <ComponentsPage />,
};

export const Patterns = {
  name: 'Homepage Pattern Snapshot',
  render: () => <PatternsPage />,
};
