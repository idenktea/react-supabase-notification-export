import * as XLSX from "https://esm.sh/xlsx@0.18.5"
import { NotificationTrigger, RoleNotificationTriggers } from './index.ts'
import { notificationTriggers } from './notificationData.ts'

export function generateExcelWorkbook(): Uint8Array {
  try {
    console.log('Starting Excel workbook generation...')

    // Validate input data
    if (!notificationTriggers) {
      throw new Error('Notification triggers data is not available')
    }

    // Create a new workbook
    const workbook = XLSX.utils.book_new()
    if (!workbook) {
      throw new Error('Failed to create Excel workbook')
    }

    // Define the role mappings with proper sheet names
    const roleSheets = [
      { key: 'patients', name: 'Patients' },
      { key: 'pmo', name: 'PMO' },
      { key: 'nurse', name: 'Nurse' },
      { key: 'doctor', name: 'Doctor' },
      { key: 'pharmacy', name: 'Pharmacy' }
    ]

    console.log(`Creating worksheets for ${roleSheets.length} roles...`)

    // Create a worksheet for each role
    roleSheets.forEach(({ key, name }) => {
      try {
        console.log(`Processing worksheet for role: ${key}`)

        const roleData = notificationTriggers[key as keyof RoleNotificationTriggers]
        if (!roleData || !Array.isArray(roleData)) {
          console.warn(`No data found for role: ${key}`)
          return
        }

        console.log(`Found ${roleData.length} triggers for role: ${key}`)

        // Transform the data to include proper column headers
        const worksheetData = roleData.map((trigger: NotificationTrigger) => ({
          'Trigger': trigger.trigger || 'N/A',
          'Subject': trigger.subject || 'N/A',
          'Timing': trigger.timing || 'N/A'
        }))

        // Create worksheet from the data
        const worksheet = XLSX.utils.json_to_sheet(worksheetData)
        if (!worksheet) {
          throw new Error(`Failed to create worksheet for role: ${key}`)
        }

        // Set column widths for better readability
        const colWidths = [
          { wch: 30 }, // Trigger column width
          { wch: 40 }, // Subject column width
          { wch: 35 }  // Timing column width
        ]
        worksheet['!cols'] = colWidths

        // Add the worksheet to the workbook
        XLSX.utils.book_append_sheet(workbook, worksheet, name)
        console.log(`Successfully created worksheet: ${name}`)

      } catch (error) {
        console.error(`Error creating worksheet for role ${key}:`, error)
        throw new Error(`Failed to create worksheet for role ${key}: ${error instanceof Error ? error.message : 'Unknown error'}`)
      }
    })

    // Validate workbook has worksheets
    if (!workbook.SheetNames || workbook.SheetNames.length === 0) {
      throw new Error('No worksheets were created in the workbook')
    }

    console.log(`Created workbook with ${workbook.SheetNames.length} worksheets:`, workbook.SheetNames)

    // Generate the Excel file buffer
    console.log('Generating Excel file buffer...')
    const excelBuffer = XLSX.write(workbook, {
      bookType: 'xlsx',
      type: 'array'
    })

    if (!excelBuffer || excelBuffer.length === 0) {
      throw new Error('Failed to generate Excel file buffer')
    }

    console.log(`Excel workbook generated successfully. Buffer size: ${excelBuffer.length} bytes`)
    return excelBuffer as Uint8Array

  } catch (error) {
    console.error('Error in generateExcelWorkbook:', error)
    throw new Error(`Excel generation failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}