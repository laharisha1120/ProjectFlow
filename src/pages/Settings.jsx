import SettingsCard from "../components/settings/SettingsCard";
import ProfileSettings from "../components/settings/ProfileSettings";
import AppearanceSettings from "../components/settings/AppearanceSettings";
import NotificationSettings from "../components/settings/NotificationSettings";
import SecuritySettings from "../components/settings/SecuritySettings";
import DataManagementSettings from "../components/settings/DataManagementSettings";

function Settings() {
  return (
    <div
      className="
        min-h-screen w-full
        px-4 py-5
        sm:px-5 sm:py-6
        lg:px-6 lg:py-7
        text-slate-800 dark:text-white
        transition-colors duration-300
      "
    >
      <div className="mx-auto w-full max-w-[1600px]">

        {/* Page Header */}
        {/* <div className="mb-7 flex items-center justify-between gap-4 sm:mb-8">
          <div className="flex min-w-0 items-center gap-3">
            <div
              className="
                flex h-11 w-11 shrink-0 items-center justify-center
                rounded-xl accent-light-bg accent-text
              "
            >
              <FiSettings size={22} />
            </div>

            <div className="min-w-0">
              <h1 className="text-2xl font-bold tracking-tight text-slate-800 dark:text-white sm:text-3xl">
                Settings
              </h1>

              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                Manage your account and application preferences.
              </p>
            </div>
          </div>
        </div> */}

        {/* Profile and Appearance */}
        <div
          className="
            grid grid-cols-1
            items-stretch
            gap-5
            xl:grid-cols-3
          "
        >
          <div className="min-w-0 xl:col-span-1">
            <SettingsCard title="Profile">
              <ProfileSettings />
            </SettingsCard>
          </div>

          <div className="min-w-0 xl:col-span-2">
            <SettingsCard title="Appearance">
              <AppearanceSettings />
            </SettingsCard>
          </div>
        </div>

        {/* Notifications and Security */}
        <div
          className="
            mt-5
            grid grid-cols-1
            items-stretch
            gap-5
            lg:grid-cols-2
          "
        >
          <div className="min-w-0">
            <SettingsCard title="Notifications">
              <NotificationSettings />
            </SettingsCard>
          </div>

          <div className="min-w-0">
            <SettingsCard title="Security">
              <SecuritySettings />
            </SettingsCard>
          </div>
        </div>

        {/* Data Management */}
        <div className="mt-5">
          <SettingsCard title="Data Management">
            <DataManagementSettings />
          </SettingsCard>
        </div>

      </div>
    </div>
  );
}

export default Settings;
