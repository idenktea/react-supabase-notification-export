# App Flow Document

## Onboarding and Sign-In/Sign-Up

When a new visitor arrives at the application, they first land on a public welcome page. This page introduces the core functionality of the app and provides two clear calls to action: “Sign In” and “Sign Up.” Clicking “Sign Up” brings the user to a registration form where they can create an account by entering their email address and choosing a password. They must agree to the terms of service before submitting. After successfully registering, they are automatically signed in and directed to the main dashboard.

If the user already has an account, they click “Sign In” to open the login page. Here they enter their email and password to authenticate. The form performs basic validation so that both fields must be filled. If the credentials are correct, they are taken to the dashboard. There is also an option to sign in with a third-party provider like GitHub or Google. Clicking one of these social login buttons opens the provider’s consent screen, and upon approval the user is redirected back to the app as an authenticated user.

On the login page, a “Forgot Password?” link is displayed. Clicking it takes the user to a password recovery page. The user enters their registered email and submits. The system sends a password reset link to that address. The user follows the link, which opens a secure form where they can choose a new password. Submitting this form signs the user in and returns them to the dashboard.

Users can sign out at any time by clicking their avatar in the top-right corner of the dashboard and selecting “Sign Out.” This clears their session and redirects them to the welcome page.

## Main Dashboard or Home Page

Once a user is signed in, they land on the main dashboard. At the top is a header showing the application name and the user’s profile avatar. On the left side is a vertical navigation menu listing the key sections: “Notifications,” “Profile,” and “Settings.” The rest of the screen displays a table of notification triggers. Each row shows a trigger name, subject line, and timing configuration. Above the table is a prominent button labeled “Export Triggers” for downloading the current set of triggers. Next to it is an “Add New Trigger” button for creating a new entry.

The notification list updates in real time whenever the user adds, edits, or deletes a trigger. The user can click a row’s “Edit” icon to open an edit form for that specific trigger. If they click the “Delete” icon, a confirmation modal appears to confirm the removal. The nav menu allows the user to move from the notifications list to their profile page or the general settings page at any time.

## Detailed Feature Flows and Page Transitions

### Managing Notification Triggers

From the dashboard’s main view, a user adds a new trigger by clicking “Add New Trigger.” This opens a full-screen form overlay. The form asks for the trigger name, the email subject, and timing details such as days or hours before an event. Real-time validation ensures required fields are filled and that timing values are valid numbers. Upon clicking “Save,” the form sends a request to the backend and shows a loading indicator. If the creation is successful, the form closes and the new trigger appears in the table. If there is an error, the form displays an inline message explaining the issue.

When the user wants to modify an existing trigger, they click the row’s “Edit” icon. This action transitions the table row into an inline editing mode, or in some cases it opens the same full-screen form pre-populated with the trigger’s data. The user makes changes and clicks “Update.” The system validates the input and saves the changes, then returns to the dashboard view with the updated row highlighted briefly to indicate success.

Deleting a trigger begins when the user clicks the row’s “Delete” icon. A modal overlay appears with the trigger name and a confirmation message. The user confirms deletion by clicking “Confirm.” The modal closes and the row disappears from the table. If the deletion fails, the modal remains open and shows an error message.

### Exporting Notification Triggers

To export all notification triggers, the user clicks the “Export Triggers” button in the dashboard header. This button is wrapped in a download link pointing to a serverless endpoint. Clicking it sends a GET request to the export function on the backend. The system returns an Excel file with multiple sheets named after different roles or groups. The browser recognizes the `Content-Disposition: attachment` response header and prompts the user to save the file, defaulting to a filename like `notification_triggers.xlsx`.

### Navigating to Profile and Settings

The user can click their avatar at any time to open a dropdown menu. Selecting “Profile” transitions to their personal information page, where they can update display name and email address. This page also includes a button labeled “Change Password” that opens a password update form. When they submit new credentials, the system validates and saves them, then returns to the profile page with a success notification.

Choosing “Settings” from the avatar menu takes the user to a general settings page. Here they can toggle preferences such as email notifications or dark mode. Toggling a switch updates their preferences immediately via an API call, and a small toast message confirms the change. From the settings page, clicking the app logo in the header or the “Notifications” item in the sidebar returns the user to the dashboard view.

## Settings and Account Management

In the Settings section, the user sees various preference toggles. Each toggle is self-contained and saves its state to the backend when switched. For example, turning on or off email reminders sends a request and shows a brief in-line confirmation. The page also includes a “Manage Subscription” area if the app has billing. Clicking “Manage Subscription” redirects the user to a secure billing portal provided by the payment processor. Returning from the portal brings the user back to the settings page.

Account management tasks such as updating the email or changing the password take place on the Profile page. The email update form requires re-entering the current password for security. Upon successful update, the user receives a notification that a confirmation link has been sent to the new address.

From any account or settings page, the user can return to the main dashboard by clicking the application logo or the “Notifications” link in the sidebar.

## Error States and Alternate Paths

If the user enters incorrect credentials on the sign-in form, the system displays an inline error message stating “Invalid email or password.” The password fields clear but the email remains. In the sign-up flow, if the email is already in use, the form shows “Email already registered” below the email field.

During trigger creation or editing, network connectivity issues cause a banner at the top of the form reading “Network error. Please try again.” The save button is re-enabled so the user can retry. If the backend returns a validation error, the relevant field highlights in red and a short message explains the problem.

When exporting triggers, if the server returns an error code such as 401 Unauthorized, the user sees a small notification reading “You do not have permission to export triggers.” If the error is 500 Internal Server Error, a message says “Something went wrong. Please contact support.” In either case, the user remains on the dashboard and can try again later.

If the user’s session expires while on any page, any API call returns a 401. The application automatically redirects the user to the sign-in page with a notice that their session has timed out.

## Conclusion and Overall App Journey

From the moment a visitor learns about the app on the welcome page, they can quickly sign up or log in and gain access to the dashboard. There, they see all their notification triggers and can manage them by adding, editing, or removing items. A single click lets them export every trigger into a neatly organized Excel file. Throughout their time in the app, they can adjust personal details and preferences in the Profile and Settings areas and handle billing if needed. Robust error handling and session management keep the user safe and informed. This flow takes the user from onboarding through daily use in a clear, cohesive journey without ever leaving the application’s core environment.