import '../src/styles/design-system.css';

const preview = {
  parameters: {
    layout: 'fullscreen',
    controls: {
      expanded: true,
    },
    options: {
      storySort: {
        order: ['Guide', 'Foundations', 'Components', 'Templates'],
      },
    },
    backgrounds: {
      default: 'canvas',
      values: [
        { name: 'canvas', value: '#f7f4ea' },
        { name: 'night', value: '#1f2328' },
        { name: 'paper', value: '#fffdf8' },
      ],
    },
  },
};

export default preview;
