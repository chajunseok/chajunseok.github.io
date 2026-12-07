import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from './card';

const meta = {
  title: 'shared/ui/Card',
  component: Card,
  args: {
    className: 'w-80 p-6',
    children: (
      <>
        <h3 className="text-lg font-semibold">BeeVarium</h3>
        <p className="text-muted-foreground mt-2 text-sm">WebRTC 기반 실시간 다국어 스트리밍 플랫폼</p>
      </>
    ),
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
