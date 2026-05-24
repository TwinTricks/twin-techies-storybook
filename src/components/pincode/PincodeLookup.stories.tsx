import type { Meta, StoryObj } from '@storybook/react-vite';
import { PincodeLookup } from './PincodeLookup';

const meta = {
  title: 'Pincode/Lookup',
  component: PincodeLookup,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof PincodeLookup>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
