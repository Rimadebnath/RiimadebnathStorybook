import '../src/styles/design-system.css';

const preview = {
  parameters: {
    layout: 'fullscreen',
    controls: {
      expanded: true,
    },
    options: {
      storySort: {
        order: ['Getting Started', 'Foundations', 'Components', 'Patterns'],
      },
    },
    backgrounds: {
      default: 'canvas',
      values: [
        { name: 'canvas', value: '#f3f5f7' },
        { name: 'night', value: '#1f2328' },
        { name: 'paper', value: '#ffffff' },
      ],
    },
  },
};

export default preview;
