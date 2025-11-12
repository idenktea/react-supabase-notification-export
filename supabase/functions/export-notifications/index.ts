import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from "https://esm.sh/@supabase/supabase-js@2"
import { generateExcelWorkbook } from './excelGenerator.ts'

// Define TypeScript interfaces for notification trigger data
export interface NotificationTrigger {
  trigger: string
  subject: string
  timing: string
}

export interface RoleNotificationTriggers {
  patients: NotificationTrigger[]
  pmo: NotificationTrigger[]
  nurse: NotificationTrigger[]
  doctor: NotificationTrigger[]
  pharmacy: NotificationTrigger[]
}

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  const startTime = Date.now()
  console.log('Export notifications function called at:', new Date().toISOString())
  console.log('Request method:', req.method)
  console.log('Request URL:', req.url)

  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    console.log('CORS preflight request handled')
    return new Response(null, {
      status: 200,
      headers: corsHeaders
    })
  }

  // Only allow GET requests
  if (req.method !== 'GET') {
    console.warn('Invalid request method:', req.method)
    return new Response(
      JSON.stringify({
        error: 'Method not allowed',
        message: `Only GET requests are supported, received: ${req.method}`
      }),
      {
        status: 405,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    )
  }

  try {
    console.log('Starting Excel workbook generation...')

    // Validate that we have the necessary data
    const excelBuffer = generateExcelWorkbook()

    if (!excelBuffer || excelBuffer.length === 0) {
      throw new Error('Generated Excel file is empty')
    }

    console.log(`Excel workbook generated successfully. Size: ${excelBuffer.length} bytes`)

    const processingTime = Date.now() - startTime
    console.log(`Function completed in ${processingTime}ms`)

    // Return the Excel file with proper headers for download
    return new Response(excelBuffer, {
      status: 200,
      headers: {
        ...corsHeaders,
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': 'attachment; filename="notification_triggers.xlsx"',
        'Content-Length': excelBuffer.length.toString(),
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0'
      }
    })

  } catch (error) {
    const processingTime = Date.now() - startTime
    console.error('Error in export-notifications function after', processingTime, 'ms:', error)

    let errorMessage = 'Internal server error'
    let errorDetails = 'Failed to generate notification triggers Excel file'

    if (error instanceof Error) {
      errorMessage = error.message
      errorDetails = `Error details: ${error.stack || error.name}`
      console.error('Error type:', error.name)
      console.error('Error message:', error.message)
      console.error('Error stack:', error.stack)
    }

    return new Response(
      JSON.stringify({
        error: errorMessage,
        details: errorDetails,
        timestamp: new Date().toISOString(),
        processingTime: `${processingTime}ms`
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    )
  }
})