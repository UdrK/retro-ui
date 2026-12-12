import { useState } from 'react';
import type { Meta, StoryFn } from '@storybook/react-vite';
import { CrtScanlines } from './CrtScanlines';
import { TuiAlertBanner } from './TuiAlertBanner';
import { TuiBadge } from './TuiBadge';
import { TuiButton } from './TuiButton';
import { TuiClock } from './TuiClock';
import { TuiGuardedButton } from './TuiGuardedButton';
import { TuiHeader } from './TuiHeader';
import { TuiLogFeed } from './TuiLogFeed';
import { TuiPanel } from './TuiPanel';
import { TuiProgressBar } from './TuiProgressBar';
import { TuiSegmentDisplay } from './TuiSegmentDisplay';
import { TuiSparkline } from './TuiSparkline';
import { TuiSpecList } from './TuiSpecList';
import { TuiStatusMatrix } from './TuiStatusMatrix';
import { TuiTable } from './TuiTable';
import { TuiThresholdBar } from './TuiThresholdBar';
import { TuiToast } from './TuiToast';
import { TuiToggle } from './TuiToggle';
import { TuiWindow } from './TuiWindow';

export default {
  title: 'Showcase/TelemetryCommandCenter',
} satisfies Meta;

interface NodeStatus {
  id: string;
  unit: string;
  decision: string;
  load: number;
  status: 'success' | 'warning' | 'hazard';
}

const CLUSTER_NODES: NodeStatus[] = [
  { id: '01', unit: 'ZIMABLADE-01', decision: 'ONLINE', load: 42, status: 'success' },
  { id: '02', unit: 'STORAGE-02', decision: 'DEGRADED', load: 74, status: 'warning' },
  { id: '03', unit: 'VAULT-03', decision: 'REFUSED', load: 96, status: 'hazard' },
];

export const CommandCenter: StoryFn = () => {
  const [scanlines, setScanlines] = useState(true);
  const [toastOpen, setToastOpen] = useState(true);
  const [lastAction, setLastAction] = useState('Awaiting operator command');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <CrtScanlines enabled={scanlines} intensity="medium" />

      <TuiHeader
        left={
          <div className="tui-header-group">
            <span className="tui-header-brand">┌─[ OPS-01 // ADMIN ]</span>
            <TuiBadge variant="success">DIRECT LINK</TuiBadge>
          </div>
        }
        center={<span className="tui-header-title">HOMELAB TELEMETRY // CLUSTER</span>}
        right={
          <div className="tui-header-group">
            <TuiToggle label="CRT" checked={scanlines} onChange={setScanlines} />
            <TuiClock label="SYS" />
            <TuiBadge variant="hazard">PRIORITY: HIGH</TuiBadge>
          </div>
        }
      />

      <TuiAlertBanner
        variant="hazard"
        title="SECURITY NOTICE"
        action={
          <TuiButton size="sm" variant="accent" onClick={() => setToastOpen(true)}>
            PING TOAST
          </TuiButton>
        }
      >
        VAULT-03 UNLOCK ATTEMPT REJECTED — CHECK AUTH LOG
      </TuiAlertBanner>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '16px',
        }}
      >
        <TuiWindow
          title="CLUSTER MATRIX"
          badge="NODE: 01"
          hotkey="F1"
          variant="telemetry"
          footerLeft="HOST: casaos.local"
          footerRight="UPTIME: 99.98%"
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'flex-end' }}>
              <TuiSegmentDisplay
                label="BACKUP WINDOW"
                value="04:59:87"
                size="lg"
                color="highlight"
              />
              <TuiSegmentDisplay
                label="CPU TEMP"
                value="42.5°C"
                size="md"
                color="success"
              />
            </div>

            <TuiTable
              headers={['ID', 'NODE', 'STATE', 'LOAD']}
              rows={CLUSTER_NODES.map((node) => [
                node.id,
                node.unit,
                <TuiBadge key={node.id} variant={node.status}>
                  {node.decision}
                </TuiBadge>,
                <TuiProgressBar
                  key={`${node.id}-load`}
                  value={node.load}
                  width={12}
                  variant="segmented"
                />,
              ])}
            />

            <TuiStatusMatrix
              columns={4}
              cellSize="sm"
              items={[
                { id: 'c0', label: 'CORE-00', status: 'ok' },
                { id: 'c1', label: 'CORE-01', status: 'ok' },
                { id: 'c2', label: 'CORE-02', status: 'warn' },
                { id: 'c3', label: 'CORE-03', status: 'danger' },
              ]}
            />

            <TuiPanel title="GUARDED CONTROLS (2-STEP SWITCHES)" variant="telemetry">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'flex-end' }}>
                  <TuiGuardedButton
                    variant="cover"
                    onConfirm={() => setLastAction('PURGE SNAPSHOTS executed')}
                  >
                    PURGE SNAPSHOTS
                  </TuiGuardedButton>
                  <TuiGuardedButton
                    variant="hazard"
                    onConfirm={() => setLastAction('LOCK VAULT executed')}
                  >
                    LOCK VAULT
                  </TuiGuardedButton>
                </div>
                <div style={{ fontSize: '11px', color: 'var(--theme-muted)' }}>
                  &gt; {lastAction}
                </div>
              </div>
            </TuiPanel>
          </div>
        </TuiWindow>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <TuiPanel title="THERMAL & SIGNAL TELEMETRY" variant="telemetry">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <TuiThresholdBar
                label="NVME PACKAGE TEMP"
                value={88}
                min={20}
                max={105}
                unit="°C"
                thresholds={[
                  { value: 65, label: 'CAUTION', level: 'warn' },
                  { value: 85, label: 'DANGER', level: 'danger' },
                ]}
              />
              <TuiSparkline
                label="NETWORK THROUGHPUT"
                data={[18, 24, 21, 35, 48, 42, 61, 55, 72, 68, 84, 79]}
                unit="%"
                variant="success"
                height={76}
              />
            </div>
          </TuiPanel>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '16px',
            }}
          >
            <TuiPanel title="HARDWARE SPECS" variant="telemetry">
              <TuiSpecList
                dense
                items={[
                  { label: 'KERNEL', value: '6.8.0-OPS' },
                  { label: 'DISK I/O', value: '78.26 MB/s', highlight: true },
                  { label: 'MEM USED', value: '5.4 / 16 GB' },
                  { label: 'PRIORITY', value: 'HIGH', highlight: true },
                ]}
              />
            </TuiPanel>

            <TuiToast
              inline
              open={toastOpen}
              variant="danger"
              title="TELEMETRY ALERT"
              message="VAULT-03 auth refused. Check event log."
              onClose={() => setToastOpen(false)}
            />
          </div>

          <TuiPanel title="SYSTEM EVENT LOG">
            <TuiLogFeed
              maxHeight={110}
              entries={[
                { timestamp: '19:38:20', level: 'info', message: 'Direct link OPS-01 active' },
                { timestamp: '19:38:21', level: 'ok', message: 'ZIMABLADE-01 health check: ONLINE' },
                { timestamp: '19:38:22', level: 'warn', message: 'NVMe temp crossed CAUTION (65°C)' },
                { timestamp: '19:38:23', level: 'err', message: 'VAULT-03: REFUSED (INVALID KEY)' },
              ]}
            />
          </TuiPanel>
        </div>
      </div>
    </div>
  );
};
