import { TemplatePage } from './GuidePages';

export default {
  title: 'Templates/Home Journey',
  component: TemplatePage,
  tags: ['autodocs'],
  parameters: {
    controls: { disable: true },
  },
};

export const BlinkitInspiredHome = {
  render: () => <TemplatePage />,
};
