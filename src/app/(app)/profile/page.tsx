
import { ProfileManager } from "@/components/profile-manager";

export default function ProfilePage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold font-headline">Your Profile</h1>
        <p className="text-muted-foreground mt-1">
          Manage your personal information and health goals.
        </p>
      </div>
      <ProfileManager />
    </div>
  );
}
