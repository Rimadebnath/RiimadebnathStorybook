import { PatternsPage } from './DocsPages';

export default {
  title: 'Patterns/Homepage',
  component: PatternsPage,
  tags: ['autodocs'],
  parameters: {
    controls: { disable: true },
  },
};

export const BlinkitInspiredHome = {
  render: () => <PatternsPage />,
};
