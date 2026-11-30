import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ConsoleTab,
  ConsoleTabContent,
  ConsoleTabList,
  ConsoleTabs,
  LcarsButton,
  LcarsRange,
  LcarsStrip,
  LcarsSurface,
  LcarsSwitch,
  Meter,
  Panel,
  Readout,
  ReadoutGrid,
  RegisterHeader,
  StatusBand,
} from 'asteria-lcars-classic';
import 'asteria-lcars-classic/styles.css';
import './console.css';

function FlightConsole() {
  const [power, setPower] = useState(68);
  const [relay, setRelay] = useState(true);
  const [alert, setAlert] = useState(false);
  return (
    <LcarsSurface appearance="bridge" className="embedded-console">
      <RegisterHeader
        identifier="LCARS"
        title="Asteria flight console"
        entries={[{ label: 'Station', value: 'Engineering' }]}
      />
      <ConsoleTabs defaultValue="power">
        <ConsoleTabList aria-label="Console stations">
          <ConsoleTab value="power">Power systems</ConsoleTab>
          <ConsoleTab value="comms">Communications</ConsoleTab>
        </ConsoleTabList>
        <ConsoleTabContent value="power">
          <Panel title="Power allocation" tone="violet">
            <div className="console-content">
              <ReadoutGrid>
                <Readout label="Reactor output" value={power} unit="%" tone="violet" />
                <Readout label="Reserve" value={100 - power} unit="%" tone="amber" />
              </ReadoutGrid>
              <Meter label="Reactor load" value={power} tone={power > 85 ? 'coral' : 'cyan'} />
              <LcarsRange
                label="Adjust reactor output"
                value={power}
                unit="%"
                tone="violet"
                onValueChange={setPower}
              />
            </div>
          </Panel>
        </ConsoleTabContent>
        <ConsoleTabContent value="comms">
          <Panel title="Relay control" tone="cyan">
            <div className="console-content">
              <StatusBand label="Long-range relay" tone={relay ? 'green' : 'coral'}>
                {relay ? 'Online' : 'Offline'}
              </StatusBand>
              <LcarsSwitch label="Power relay" checked={relay} onCheckedChange={setRelay} />
              <LcarsButton onClick={() => setAlert(true)} disabled={!relay} variant="solid" tone="cyan">
                Send test signal
              </LcarsButton>
              {alert && <p role="status">Test signal sent within this demo.</p>}
            </div>
          </Panel>
        </ConsoleTabContent>
      </ConsoleTabs>
      <LcarsStrip
        segments={[
          { tone: 'amber', weight: 6 },
          { tone: 'violet', weight: 3 },
          { tone: 'cyan', weight: 1 },
        ]}
      />
    </LcarsSurface>
  );
}
createRoot(document.getElementById('component-console')).render(<FlightConsole />);
