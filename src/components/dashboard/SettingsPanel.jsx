import { Button } from "../ui/Button";

export function SettingsPanel() {
  return (
    <div className="max-w-3xl space-y-10 py-4">
      <div>
        <h2 className="text-xl font-semibold border-b pb-4 mb-4">
          Profile Settings
        </h2>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Public Profile</p>
              <p className="text-sm text-muted-foreground">
                Make your profile visible to other teams.
              </p>
            </div>
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-gray-300"
              defaultChecked
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Status Message</p>
              <p className="text-sm text-muted-foreground">
                Allow custom status messages.
              </p>
            </div>
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-gray-300"
              defaultChecked
            />
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold border-b pb-4 mb-4">
          Notification Preferences
        </h2>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Live Activity Alerts</p>
              <p className="text-sm text-muted-foreground">
                Show notifications when team members change status.
              </p>
            </div>
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-gray-300"
              defaultChecked
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Task Reminders</p>
              <p className="text-sm text-muted-foreground">
                Get notified when a task is due soon.
              </p>
            </div>
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-gray-300"
              defaultChecked
            />
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold border-b pb-4 mb-4">
          Security & Privacy
        </h2>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Two-Factor Authentication</p>
              <p className="text-sm text-muted-foreground">
                Require 2FA for account access.
              </p>
            </div>
            <Button variant="outline" size="sm">
              Enable 2FA
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
