import type { Meta, StoryObj } from '@storybook/react-vite';
import { EInvoiceExport } from './EInvoiceExport';

const meta = {
  title: 'GST Invoice/E-Invoice JSON Export',
  component: EInvoiceExport,
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
} satisfies Meta<typeof EInvoiceExport>;
export default meta;

type Story = StoryObj<typeof meta>;
export const Default: Story = {};
