import type { Preview } from '@storybook/react';
import React from 'react';
import '../src/styles/kaspi-tokens.css';

const preview: Preview = {
  globalTypes: {
    theme: {
      name: 'Тема',
      description: 'Светлая или тёмная тема Kaspi UI',
      defaultValue: 'light',
      toolbar: {
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'Светлая (Light)' },
          { value: 'dark', title: 'Тёмная (Dark)' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme || 'light';
      return React.createElement(
        'div',
        {
          'data-theme': theme,
          style: {
            padding: '24px',
            borderRadius: '16px',
            background: theme === 'dark' ? '#121212' : '#F2F2F2',
            color: theme === 'dark' ? '#FAFAFA' : '#121212',
            fontFamily: '"Roboto", -apple-system, BlinkMacSystemFont, sans-serif',
            minWidth: '320px',
          },
        },
        React.createElement(Story)
      );
    },
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: 'centered',
  },
};

export default preview;
