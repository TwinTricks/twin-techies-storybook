import type { Meta, StoryObj } from '@storybook/react-vite';
import { TaxComputation } from './TaxComputation';

const meta = {
  title: 'GST Invoice/Tax Computation',
  component: TaxComputation,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof TaxComputation>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
