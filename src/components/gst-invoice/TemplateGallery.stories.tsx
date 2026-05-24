import type { Meta, StoryObj } from '@storybook/react-vite';
import { TemplateGallery } from './TemplateGallery';

const meta = {
  title: 'GST Invoice/Template Gallery',
  component: TemplateGallery,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof TemplateGallery>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
