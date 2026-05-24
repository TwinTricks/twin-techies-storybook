import type { Meta, StoryObj } from '@storybook/react-vite';
import { GSTINValidator } from './GSTINValidator';

const meta = {
  title: 'GST Invoice/GSTIN Validator',
  component: GSTINValidator,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof GSTINValidator>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
