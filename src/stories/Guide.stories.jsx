import {
  ComponentsPage,
  FoundationsPage,
  OverviewPage,
  TemplatePage,
} from './GuidePages';

const meta = {
  title: 'Guide/Overview',
  component: OverviewPage,
  tags: ['autodocs'],
  parameters: {
    controls: { disable: true },
  },
};

export default meta;

export const Introduction = {
  render: () => <OverviewPage />,
};

export const Foundations = {
  name: 'Foundations Snapshot',
  render: () => <FoundationsPage />,
};

export const Components = {
  name: 'Components Snapshot',
  render: () => <ComponentsPage />,
};

export const Template = {
  name: 'Template Snapshot',
  render: () => <TemplatePage />,
};
