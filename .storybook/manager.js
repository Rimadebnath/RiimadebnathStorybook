import { addons } from '@storybook/manager-api';
import { create } from '@storybook/theming/create';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Blinkit Design System Guide',
    brandUrl: 'https://blinkit.com',
    colorPrimary: '#2f9e44',
    colorSecondary: '#f4cf39',
    appBg: '#f7f4ea',
    appContentBg: '#fffdf8',
    appBorderRadius: 18,
    textColor: '#202227',
    barTextColor: '#202227',
    barSelectedColor: '#2f9e44',
    barBg: '#ffffff',
  }),
});
