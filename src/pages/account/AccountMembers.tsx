import { mockAccountMembers } from '@/lib/mock-data';
import MembersManager from '@/components/shared/MembersManager';

export default function AccountMembers() {
  return (
    <MembersManager
      title="Members"
      description="Manage organization members and roles"
      members={mockAccountMembers}
      roles={['Account Owner', 'Account Admin', 'Account Member']}
    />
  );
}
