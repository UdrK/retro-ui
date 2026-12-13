import type { Meta, StoryFn } from '@storybook/react-vite';
import { TuiSparkline, type TuiSparklineProps } from './TuiSparkline';

export default {
  title: 'Components/TuiSparkline',
  component: TuiSparkline,
} satisfies Meta<typeof TuiSparkline>;

export const Signals: StoryFn = () => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
    <TuiSparkline
      label="SIGNAL STABILITY"
      data={[18, 24, 21, 35, 48, 42, 61, 55, 72, 68, 84, 79]}
      unit="%"
      variant="success"
      fill
      showStats
    />
    <TuiSparkline
      label="THERMAL DRIFT"
      data={[42, 44, 47, 51, 49, 58, 63, 69, 74, 81, 86, 89]}
      unit="°C"
      variant="danger"
      fill
      thresholds={[{ value: 80, label: 'CRIT', variant: 'danger' }]}
    />
  </div>
);

export const MultiSeriesTelemetry: StoryFn = () => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '16px' }}>
    <TuiSparkline
      label="CPU // CORE UTILIZATION"
      width={460}
      height={160}
      min={0}
      max={100}
      unit="%"
      fill
      showStats
      xLabels={['14:00', '14:10', '14:20', '14:30', '14:40', '14:50', '15:00']}
      thresholds={[
        { value: 65, label: '65%', variant: 'highlight' },
        { value: 85, label: '85%', variant: 'danger' },
      ]}
      series={[
        { label: 'CPU %', data: [22, 28, 35, 68, 54, 41, 47], variant: 'accent' },
        { label: 'IOwait %', data: [2, 4, 3, 18, 9, 5, 4], variant: 'highlight' },
      ]}
    />
    <TuiSparkline
      label="NETWORK // THROUGHPUT"
      width={460}
      height={160}
      min={0}
      unit=" KB/s"
      fill
      xLabels={['14:00', '14:10', '14:20', '14:30', '14:40', '14:50', '15:00']}
      series={[
        { label: 'RX', data: [120, 340, 290, 810, 620, 410, 530], variant: 'accent' },
        { label: 'TX', data: [45, 90, 110, 220, 180, 95, 130], variant: 'success' },
      ]}
    />
  </div>
);

export const PinnedWithTopLegend: StoryFn = () => (
  <div style={{ maxWidth: '520px' }}>
    <TuiSparkline
      label="CPU %"
      width={460}
      height={180}
      min={0}
      max={100}
      unit="%"
      fill
      showLegend
      legendPosition="top"
      pinnedIndex={3}
      showPinnedTooltip
      xLabels={['14:00', '14:10', '14:20', '14:30', '14:40', '14:50', '15:00']}
      pinnedLabels={[
        '2026-12-13 14:00',
        '2026-12-13 14:10',
        '2026-12-13 14:20',
        '2026-12-13 14:30',
        '2026-12-13 14:40',
        '2026-12-13 14:50',
        '2026-12-13 15:00',
      ]}
      series={[
        { label: 'CPU %', data: [22, 28, 35, 68, 54, 41, 47], variant: 'accent' },
        { label: 'IOwait %', data: [2, 4, 3, 18, 9, 5, 4], variant: 'highlight' },
      ]}
    />
  </div>
);

export const Interactive: StoryFn<TuiSparklineProps> = (args) => (
  <div style={{ maxWidth: '420px' }}>
    <TuiSparkline {...args} />
  </div>
);

Interactive.args = {
  label: 'CPU HISTORY',
  data: [12, 19, 25, 22, 34, 48, 41, 55, 62, 58],
  unit: '%',
  showAxes: true,
  showGrid: true,
  showStats: true,
  fill: true,
  interactive: true,
  variant: 'accent',
};

Interactive.argTypes = {
  variant: { options: ['accent', 'success', 'danger', 'highlight', 'muted'], control: { type: 'select' } },
};
