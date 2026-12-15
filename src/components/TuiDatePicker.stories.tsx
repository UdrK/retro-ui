import { useState } from 'react';
import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiButton } from './TuiButton';
import { TuiDatePicker, type TuiDatePickerProps } from './TuiDatePicker';
import { TuiWindow } from './TuiWindow';
import { shiftIsoDate } from '../utils/dateUtils';

export default {
  title: 'Components/TuiDatePicker',
  component: TuiDatePicker,
} satisfies Meta<typeof TuiDatePicker>;

export const Default: StoryFn = () => {
  const today = '2026-12-15';
  const [date, setDate] = useState(today);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', minHeight: 300 }}>
      <TuiWindow title="BIOS DATE PICKER">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
          <TuiDatePicker prompt="DATE:" value={date} today={today} onChange={setDate} />
          <TuiDatePicker
            prompt="SUN-1ST:"
            value={date}
            today={today}
            weekStartsOn={0}
            onChange={setDate}
          />
          <TuiDatePicker prompt="LOCKED:" value={date} disabled onChange={setDate} />
        </div>
      </TuiWindow>

      <TuiWindow title={`DAY TOOLBAR (${date})`}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
          <TuiButton type="button" onClick={() => setDate(shiftIsoDate(date, -1))}>
            PREV
          </TuiButton>
          <TuiDatePicker value={date} today={today} onChange={setDate} />
          <TuiButton type="button" onClick={() => setDate(shiftIsoDate(date, 1))}>
            NEXT
          </TuiButton>
          <TuiButton
            type="button"
            variant={date === today ? 'accent' : undefined}
            onClick={() => setDate(today)}
          >
            TODAY
          </TuiButton>
        </div>
      </TuiWindow>
    </div>
  );
};

export const BoundedRange: StoryFn = () => {
  const [date, setDate] = useState('2026-12-15');
  return (
    <div style={{ minHeight: 280 }}>
      <TuiDatePicker
        prompt="RANGE:"
        value={date}
        today="2026-12-15"
        min="2026-12-05"
        max="2026-12-25"
        onChange={setDate}
      />
    </div>
  );
};

export const Interactive: StoryFn<TuiDatePickerProps> = (args) => {
  const [val, setVal] = useState(args.value || '2026-12-15');
  return (
    <div style={{ minHeight: 280 }}>
      <TuiDatePicker {...args} value={val} onChange={setVal} />
    </div>
  );
};

Interactive.args = {
  prompt: 'DATE:',
  value: '2026-12-15',
  today: '2026-12-15',
  weekStartsOn: 1,
  disabled: false,
};
