import type { Meta, StoryObj } from '@storybook/react-vite';
import { PincodeAutofill } from './PincodeAutofill';

const meta = {
  title: 'Pincode/Form Autofill',
  component: PincodeAutofill,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta<typeof PincodeAutofill>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
