/** A labelled divider, and a vertical one between inline items. */
import { Separator } from '@sparkwire/core/separator';

export default function WithLabel() {
  return (
    <div>
      <Separator label="or" />
      <div style={{ display: 'flex', alignItems: 'center', height: '2rem' }}>
        <span>Left</span>
        <Separator orientation="vertical" />
        <span>Right</span>
      </div>
    </div>
  );
}
