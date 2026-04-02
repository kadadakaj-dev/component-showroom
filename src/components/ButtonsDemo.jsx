import { Button, Intent, Tooltip, Position } from '@blueprintjs/core';

function ButtonsDemo() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
      <Tooltip content="Hlavná akcia (Intent.PRIMARY)" position={Position.TOP}>
        <Button intent={Intent.PRIMARY}>Primary</Button>
      </Tooltip>
      <Tooltip content="Potvrdenie (Intent.SUCCESS)" position={Position.TOP}>
        <Button intent={Intent.SUCCESS}>Success</Button>
      </Tooltip>
      <Tooltip content="Upozornenie (Intent.WARNING)" position={Position.TOP}>
        <Button intent={Intent.WARNING}>Warning</Button>
      </Tooltip>
      <Tooltip content="Nebezpečenstvo (Intent.DANGER)" position={Position.TOP}>
        <Button intent={Intent.DANGER}>Danger</Button>
      </Tooltip>
      <Tooltip content="Bez pozadia (minimal)" position={Position.TOP}>
        <Button minimal>Minimal</Button>
      </Tooltip>
      <Tooltip content="S ohraničením (outlined)" position={Position.TOP}>
        <Button outlined>Outlined</Button>
      </Tooltip>
    </div>
  );
}

export default ButtonsDemo;