import { Card, Elevation, Button, Tooltip, Position } from '@blueprintjs/core';

function CardDemo() {
  return (
    <div style={{ padding: '0.5rem' }}>
      <Tooltip content="Karta s dynamickou eleváciou a interaktivitou" position={Position.TOP}>
        <Card interactive={true} elevation={Elevation.TWO} style={{ maxWidth: 400 }}>
          <h5 style={{ marginTop: 0, fontWeight: 600 }}>Informačná Karta</h5>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            Karty sú univerzálne kontajnery na zoskupovanie súvisiaceho obsahu a akcií.
            Tento komponent podporuje interaktívne stavy.
          </p>
          <Button intent="primary" minimal>Zistiť viac</Button>
        </Card>
      </Tooltip>
    </div>
  );
}

export default CardDemo;