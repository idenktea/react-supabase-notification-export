// Test file for validating the export functionality
// This file can be used to test the Excel generation locally

import { generateExcelWorkbook } from './excelGenerator.ts'
import { notificationTriggers } from './notificationData.ts'

console.log('Testing export-notifications function...')

try {
  // Test data validation
  console.log('Available roles:', Object.keys(notificationTriggers))

  // Test Excel generation
  console.log('Testing Excel generation...')
  const excelBuffer = generateExcelWorkbook()

  if (excelBuffer && excelBuffer.length > 0) {
    console.log(`✅ Test successful! Generated Excel file with ${excelBuffer.length} bytes`)
  } else {
    console.log('❌ Test failed: Empty or null Excel buffer')
  }

} catch (error) {
  console.error('❌ Test failed with error:', error)
}