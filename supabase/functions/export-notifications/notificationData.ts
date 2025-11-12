import { NotificationTrigger, RoleNotificationTriggers } from './index.ts'

// Comprehensive notification trigger data for all roles
export const notificationTriggers: RoleNotificationTriggers = {
  patients: [
    {
      trigger: "Appointment Scheduled",
      subject: "Your appointment has been scheduled",
      timing: "Immediately after scheduling"
    },
    {
      trigger: "Appointment Reminder",
      subject: "Reminder: You have an appointment tomorrow",
      timing: "24 hours before appointment"
    },
    {
      trigger: "Appointment Confirmed",
      subject: "Your appointment has been confirmed",
      timing: "Immediately after confirmation"
    },
    {
      trigger: "Appointment Cancelled",
      subject: "Your appointment has been cancelled",
      timing: "Immediately after cancellation"
    },
    {
      trigger: "Lab Results Available",
      subject: "Your lab results are now available",
      timing: "When results are posted"
    },
    {
      trigger: "Prescription Ready",
      subject: "Your prescription is ready for pickup",
      timing: "When prescription is filled"
    },
    {
      trigger: "Payment Due",
      subject: "Payment reminder for your recent visit",
      timing: "7 days after service"
    },
    {
      trigger: "Welcome Message",
      subject: "Welcome to our healthcare system",
      timing: "After patient registration"
    }
  ] as NotificationTrigger[],

  pmo: [
    {
      trigger: "High Risk Patient Alert",
      subject: "High risk patient requires attention",
      timing: "When patient condition changes"
    },
    {
      trigger: "Care Plan Deviation",
      subject: "Patient deviated from care plan",
      timing: "When deviation detected"
    },
    {
      trigger: "Readmission Risk",
      subject: "Patient at high risk for readmission",
      timing: "When risk score increases"
    },
    {
      trigger: "Emergency Department Visit",
      subject: "Patient visited emergency department",
      timing: "Within 1 hour of visit"
    },
    {
      trigger: "Medication Non-Adherence",
      subject: "Patient not following medication regimen",
      timing: "After 3 missed doses"
    },
    {
      trigger: "Missed Follow-up",
      subject: "Patient missed scheduled follow-up",
      timing: "24 hours after missed appointment"
    },
    {
      trigger: "Care Transition Alert",
      subject: "Patient transitioning to new care level",
      timing: "When transition initiated"
    },
    {
      trigger: "Quality Metrics Update",
      subject: "Monthly quality metrics report",
      timing: "First day of each month"
    }
  ] as NotificationTrigger[],

  nurse: [
    {
      trigger: "Vital Signs Alert",
      subject: "Patient vital signs outside normal range",
      timing: "Immediately when abnormal vitals recorded"
    },
    {
      trigger: "Medication Due",
      subject: "Medication administration reminder",
      timing: "15 minutes before scheduled time"
    },
    {
      trigger: "Fall Risk Alert",
      subject: "Patient at high risk for falls",
      timing: "When fall risk assessment changes"
    },
    {
      trigger: "Wound Care Required",
      subject: "Patient wound care needs attention",
      timing: "During daily assessment if needed"
    },
    {
      trigger: "Patient Call Bell",
      subject: "Patient requesting assistance",
      timing: "Immediately when call bell activated"
    },
    {
      trigger: "Shift Handoff",
      subject: "Patient status summary for handoff",
      timing: "30 minutes before shift change"
    },
    {
      trigger: "Discharge Planning",
      subject: "Patient ready for discharge planning",
      timing: "When discharge criteria met"
    },
    {
      trigger: "Family Update Request",
      subject: "Family requesting patient status update",
      timing: "When family contacts nursing station"
    }
  ] as NotificationTrigger[],

  doctor: [
    {
      trigger: "Critical Lab Results",
      subject: "Critical lab values require immediate attention",
      timing: "Immediately when results available"
    },
    {
      trigger: "Patient Deterioration",
      subject: "Patient condition deteriorating",
      timing: "When early warning score increases"
    },
    {
      trigger: "Consultation Request",
      subject: "Specialist consultation requested",
      timing: "When consultation order placed"
    },
    {
      trigger: "Radiology Report Available",
      subject: "Radiology study results are ready",
      timing: "When radiologist completes report"
    },
    {
      trigger: "Emergency Transfer",
      subject: "Patient requires emergency transfer",
      timing: "Immediately when transfer needed"
    },
    {
      trigger: "Medication Allergy Alert",
      subject: "Patient allergy to prescribed medication",
      timing: "When prescription ordered"
    },
    {
      trigger: "Discharge Summary",
      subject: "Patient discharge summary ready for review",
      timing: "Before patient discharge"
    },
    {
      trigger: "Peer Review Required",
      subject: "Case submitted for peer review",
      timing: "When complex case identified"
    }
  ] as NotificationTrigger[],

  pharmacy: [
    {
      trigger: "New Prescription Order",
      subject: "New prescription received for processing",
      timing: "Immediately when order received"
    },
    {
      trigger: "Drug Interaction Alert",
      subject: "Potential drug interaction detected",
      timing: "When prescription entered"
    },
    {
      trigger: "Allergy Alert",
      subject: "Patient allergy to prescribed medication",
      timing: "When prescription entered"
    },
    {
      trigger: "Out of Stock Medication",
      subject: "Prescribed medication not available",
      timing: "When checking inventory"
    },
    {
      trigger: "High-Risk Medication",
      subject: "High-risk medication requires double check",
      timing: "Before dispensing"
    },
    {
      trigger: "Prescription Expired",
      subject: "Prescription has expired",
      timing: "When refill requested after expiration"
    },
    {
      trigger: "Insurance Authorization",
      subject: "Prior authorization required for medication",
      timing: "When processing expensive medications"
    },
    {
      trigger: "Medication Recall",
      subject: "Medination recall notification",
      timing: "When manufacturer issues recall"
    }
  ] as NotificationTrigger[]
}