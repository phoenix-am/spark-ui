/** A horizontal divider between two sections. */
import { Separator } from '@sparkwire/core/separator';

export default function Basic() {
  return (
    <div>
      <p>Account details</p>
      <Separator />
      <p>Notification settings</p>
    </div>
  );
}
