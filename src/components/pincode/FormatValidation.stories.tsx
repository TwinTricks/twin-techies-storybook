import type { Meta, StoryObj } from '@storybook/react-vite';
import { FormatValidation } from './FormatValidation';

const meta = {
  title: 'Pincode/Format Validation',
  component: FormatValidation,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof FormatValidation>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
