import type { Meta, StoryObj } from '@storybook/react-vite';
import { CitySearch } from './CitySearch';

const meta = {
  title: 'Pincode/City Search',
  component: CitySearch,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta<typeof CitySearch>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
