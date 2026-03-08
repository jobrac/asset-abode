import { mockWorkspaceMembers } from '@/lib/mock-data';
import MembersManager from '@/components/shared/MembersManager';

export default function WorkspaceMembers() {
  return (
    <MembersManager
      title="Members"
      description="Manage workspace access and roles"
      members={mockWorkspaceMembers}
      roles={['Owner', 'Admin', 'Editor', 'Contributor', 'Viewer', 'Publisher']}
    />
  );
}
