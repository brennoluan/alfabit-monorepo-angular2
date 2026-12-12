import type { Meta, StoryObj } from '@storybook/angular';
import { InputComponent } from '@alfabit-alura1226/input';

const meta: Meta<InputComponent> = {
  component: InputComponent,
  title: 'InputComponent',
};
export default meta;
type Story = StoryObj<InputComponent>;

export const Primary: Story = {
  args: {},
};
