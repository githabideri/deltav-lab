import React from 'react';

export function RocketCard({ rocket }: { rocket: Record<string, unknown> }): JSX.Element {
  const getValue = (key: string, suffix?: string) => {
    const value = rocket[key as keyof typeof rocket];
    if (value) {
      return `${value} ${suffix || ''}`.trim();
    }
    return '—';
  };

  const isUrl = (str: unknown) => {
    if (typeof str !== 'string') return false;
    try {
      new URL(str);
      return true;
    } catch {
      return false;
    }
  };

  const rocketName = getValue('Rocket');
  const company = getValue('Company');
  const status = getValue('Status');
  const ispSl = getValue('ISP_SL_s', 's');
  const ispVac = getValue('ISP_VAC_s', 's');
  const liftoffMass = getValue('Liftoff_Mass_kg', 'kg');
  const payloadLeo = getValue('Payload_LEO_kg', 'kg');

  const wikiUrl = isUrl(rocket['Wiki']) ? rocket['Wiki'] as string : null;
  const specsUrl = isUrl(rocket['Specs/Docs']) ? rocket['Specs/Docs'] as string : null;

  return (
    <div className="rocket-card p-4 border rounded shadow">
      <div className="flex items-center">
        <strong>{rocketName}</strong>
        {wikiUrl && <a href={wikiUrl} target="_blank" rel="noopener noreferrer" className="ml-2 text-sm">🔗</a>}
        {specsUrl && <a href={specsUrl} target="_blank" rel="noopener noreferrer" className="ml-2 text-sm">🔗</a>}
      </div>
      <div>{company}</div>
      {status && <div className="inline-block px-2 py-1 text-sm font-semibold rounded-full bg-gray-200">{status}</div>}
      <div>{ispSl}</div>
      <div>{ispVac}</div>
      <div>{liftoffMass}</div>
      <div>{payloadLeo}</div>
    </div>
  );
}
