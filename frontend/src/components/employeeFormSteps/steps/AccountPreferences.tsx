import { FormPassword, FormCheckbox } from "../../common/fields";

const AccountPreferences = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">
          Account & Preferences
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Create your account credentials and configure your preferences.
        </p>
      </div>

      {/* Account Credentials */}
      <section className="space-y-5">
        <h3 className="text-lg font-medium">Account Credentials</h3>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <FormPassword
            name="password"
            label="Password"
            placeholder="Enter your password"
            required
          />

          <FormPassword
            name="confirmPassword"
            label="Confirm Password"
            placeholder="Confirm your password"
            required
          />
        </div>
      </section>

      {/* Preferences */}
      <section className="space-y-5">
        <h3 className="text-lg font-medium">Preferences</h3>

        <div className="space-y-4">
          <FormCheckbox name="emailNotifications" label="Email Notifications" />

          <p className="text-sm text-gray-500">
            Receive important updates, announcements, and notifications through
            email.
          </p>
        </div>
      </section>

      {/* Terms and Conditions */}
      <section className="border-t border-gray-200 pt-5">
        <FormCheckbox
          name="terms"
          label="I accept the Terms & Conditions"
          required
        />

        <p className="mt-2 text-xs text-gray-500">
          You must accept the terms and conditions before submitting your
          application.
        </p>
      </section>
    </div>
  );
};

export default AccountPreferences;
