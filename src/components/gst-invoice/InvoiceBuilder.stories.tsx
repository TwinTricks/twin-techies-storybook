import type { Meta, StoryObj } from '@storybook/react-vite';
import { InvoiceBuilder } from './InvoiceBuilder';

const meta = {
  title: 'GST Invoice/Invoice Builder',
  component: InvoiceBuilder,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof InvoiceBuilder>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
