# Export Notifications Edge Function

This Supabase Edge Function exports email-notification triggers to an Excel spreadsheet with separate sheets for different roles.

## Overview

The function creates a downloadable Excel file named `notification_triggers.xlsx` containing five sheets:
- **Patients** - Patient-facing notification triggers
- **PMO** - Population Management Office triggers
- **Nurse** - Nurse-specific notification triggers
- **Doctor** - Physician notification triggers
- **Pharmacy** - Pharmacy-related notification triggers

Each sheet contains three columns: `Trigger`, `Subject`, and `Timing`.

## Endpoint

- **URL**: `/functions/v1/export-notifications`
- **Method**: GET
- **Response**: Downloads an Excel file

## Usage

### HTTP Request
```bash
curl -X GET "https://your-project.supabase.co/functions/v1/export-notifications" \
  -H "Authorization: Bearer YOUR_ANON_KEY"
```

### JavaScript/TypeScript
```javascript
const response = await fetch('https://your-project.supabase.co/functions/v1/export-notifications', {
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${supabaseAnonKey}`,
    'Content-Type': 'application/json'
  }
});

if (response.ok) {
  const blob = await response.blob();
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'notification_triggers.xlsx';
  document.body.appendChild(a);
  a.click();
  window.URL.revokeObjectURL(url);
  document.body.removeChild(a);
}
```

## Deployment

### Prerequisites
- Supabase CLI installed
- Supabase project set up

### Deploy to Supabase
```bash
# Navigate to your project root
cd /path/to/your/project

# Deploy the function
supabase functions deploy export-notifications
```

## File Structure

```
supabase/functions/export-notifications/
├── index.ts              # Main Edge Function entry point
├── notificationData.ts   # Notification trigger data structure
├── excelGenerator.ts     # Excel file generation logic
├── test.ts              # Test file for local validation
└── README.md            # This documentation
```

## Data Structure

The notification triggers are structured as follows:

```typescript
interface NotificationTrigger {
  trigger: string    // Description of the trigger event
  subject: string    // Email subject line
  timing: string     // When the notification is sent
}

interface RoleNotificationTriggers {
  patients: NotificationTrigger[]
  pmo: NotificationTrigger[]
  nurse: NotificationTrigger[]
  doctor: NotificationTrigger[]
  pharmacy: NotificationTrigger[]
}
```

## Error Handling

The function includes comprehensive error handling:

- **CORS Support**: Handles preflight OPTIONS requests
- **Method Validation**: Only accepts GET requests
- **Data Validation**: Validates input data structure
- **Excel Generation**: Validates workbook creation
- **HTTP Responses**: Appropriate status codes and error messages

## Dependencies

- Deno runtime (provided by Supabase Edge Functions)
- SheetJS (xlsx) library for Excel generation
- Supabase client library

## Response Headers

When successful, the function returns:
```
Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet
Content-Disposition: attachment; filename="notification_triggers.xlsx"
Content-Length: [file_size]
Cache-Control: no-cache, no-store, must-revalidate
```

## Testing

Run the test file locally (requires Deno):

```bash
deno run --allow-net supabase/functions/export-notifications/test.ts
```

## Security Considerations

- Function validates request method to prevent abuse
- CORS headers configured for web application access
- No sensitive data is processed or stored
- Comprehensive logging for monitoring and debugging