import { useState } from 'react';
import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiSelect, type TuiSelectProps } from './TuiSelect';

export default {
  title: 'Components/TuiSelect',
  component: TuiSelect,
} satisfies Meta<typeof TuiSelect>;

export const Default: StoryFn = () => {
  const [sort, setSort] = useState('title');
  const [lang, setLang] = useState('en');

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', minHeight: 140 }}>
      <TuiSelect
        prompt="SORT:"
        value={sort}
        onChange={setSort}
        options={[
          { value: 'title', label: 'TITLE' },
          { value: 'artist', label: 'ARTIST' },
          { value: 'year', label: 'YEAR' },
        ]}
      />
      <TuiSelect
        value={lang}
        onChange={setLang}
        options={[
          { value: 'en', label: 'English' },
          { value: 'it', label: 'Italiano' },
        ]}
      />
    </div>
  );
};

export const Interactive: StoryFn<TuiSelectProps> = (args) => {
  const [val, setVal] = useState(args.value || 'auto');
  return (
    <div style={{ minHeight: 120 }}>
      <TuiSelect {...args} value={val} onChange={setVal} />
    </div>
  );
};

Interactive.args = {
  prompt: 'MODE:',
  value: 'auto',
  options: [
    { value: 'auto', label: 'AUTO' },
    { value: 'manual', label: 'MANUAL' },
  ],
};
