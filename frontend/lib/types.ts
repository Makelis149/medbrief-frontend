// ============================================
// MedBrief - Data Model & Type Definitions
// ============================================

// --- Authentication & Authorization ---
export type UserRole = 'admin' | 'secretary' | 'practitioner'

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  organizationId: string
  specialty?: string
  avatarUrl?: string
  createdAt: Date
  updatedAt: Date
}

export interface Organization {
  id: string
  name: string
  address?: string
  phone?: string
  email?: string
  logo?: string
  settings: OrganizationSettings
  createdAt: Date
  updatedAt: Date
}

export interface OrganizationSettings {
  specialties: Specialty[]
  customFields: CustomFieldDefinition[]
  documentTemplates: DocumentTemplate[]
  appointmentTypes: AppointmentType[]
  workingHours: WorkingHours
}

export interface Specialty {
  id: string
  name: string
  color: string
  customFields: CustomFieldDefinition[]
}

export interface CustomFieldDefinition {
  id: string
  name: string
  type: 'text' | 'number' | 'date' | 'select' | 'multiselect' | 'textarea' | 'boolean'
  options?: string[]
  required: boolean
  specialtyId?: string
}

export interface WorkingHours {
  [day: string]: { start: string; end: string } | null
}

// --- Patient Management ---
export interface Patient {
  id: string
  organizationId: string
  
  // Identity
  firstName: string
  lastName: string
  dateOfBirth: Date
  gender?: 'male' | 'female' | 'other' | 'prefer_not_to_say'
  nationalId?: string
  
  // Contact
  email?: string
  phone?: string
  address?: string
  city?: string
  postalCode?: string
  country?: string
  
  // Emergency Contact
  emergencyContactName?: string
  emergencyContactPhone?: string
  emergencyContactRelation?: string
  
  // Medical Info
  allergies?: string[]
  medicalHistory?: string
  currentMedications?: string[]
  insuranceProvider?: string
  insuranceNumber?: string
  
  // Custom Fields (specialty-specific)
  customFields?: Record<string, unknown>
  
  // Metadata
  primaryPractitionerId?: string
  assignedPractitioners?: string[]
  tags?: string[]
  status: 'active' | 'inactive' | 'archived'
  source?: 'manual' | 'import' | 'referral'
  
  createdAt: Date
  updatedAt: Date
}

// --- Clinical Notes ---
export interface ClinicalNote {
  id: string
  patientId: string
  practitionerId: string
  organizationId: string
  
  type: 'consultation' | 'follow_up' | 'assessment' | 'treatment' | 'discharge' | 'other'
  title: string
  
  // Structured content
  chiefComplaint?: string
  subjective?: string
  objective?: string
  assessment?: string
  plan?: string
  
  // Free text
  content?: string
  
  // Attachments
  attachmentIds?: string[]
  
  // Sharing
  isPrivate: boolean
  sharedWith?: string[]
  
  // Metadata
  specialty?: string
  duration?: number
  appointmentId?: string
  
  createdAt: Date
  updatedAt: Date
}

// --- Appointments ---
export interface Appointment {
  id: string
  patientId: string
  practitionerId: string
  organizationId: string
  
  title: string
  type: string
  status: 'scheduled' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled' | 'no_show'
  
  startTime: Date
  endTime: Date
  duration: number
  
  location?: string
  notes?: string
  
  // Recurring
  isRecurring?: boolean
  recurrenceRule?: string
  
  // Reminders
  reminderSent?: boolean
  
  createdAt: Date
  updatedAt: Date
}

export interface AppointmentType {
  id: string
  name: string
  duration: number
  color: string
  specialty?: string
}

// --- Documents ---
export interface Document {
  id: string
  patientId: string
  organizationId: string
  uploadedBy: string
  
  name: string
  type: 'report' | 'lab_result' | 'imaging' | 'prescription' | 'referral' | 'consent' | 'insurance' | 'imported' | 'other'
  category?: string
  
  fileUrl: string
  fileType: string
  fileSize: number
  
  description?: string
  tags?: string[]
  
  createdAt: Date
  updatedAt: Date
}

export interface DocumentTemplate {
  id: string
  name: string
  type: string
  specialty?: string
  content: string
  variables: string[]
}

// --- Import System (Critical Feature A) ---
export type ImportSourceType = 'pdf' | 'excel' | 'openoffice' | 'image'
export type ImportStatus = 'pending' | 'processing' | 'mapped' | 'validated' | 'completed' | 'failed'

export interface PatientImport {
  id: string
  organizationId: string
  uploadedBy: string
  
  // File info
  fileName: string
  fileType: ImportSourceType
  fileUrl: string
  fileSize: number
  
  // Extraction
  extractedText?: string
  extractedData?: Record<string, unknown>[]
  
  // Mapping
  fieldMappings?: FieldMapping[]
  mappingConfig?: MappingConfig
  
  // Validation
  validationErrors?: ValidationError[]
  confidenceScores?: Record<string, number>
  
  // Duplicate detection
  potentialDuplicates?: DuplicateMatch[]
  
  // Result
  status: ImportStatus
  createdPatientIds?: string[]
  mergedPatientIds?: string[]
  
  createdAt: Date
  updatedAt: Date
}

export interface FieldMapping {
  sourceField: string
  targetField: keyof Patient | string
  confidence: number
  isCustomField: boolean
}

export interface MappingConfig {
  dateFormat?: string
  phoneFormat?: string
  addressFormat?: string
  customMappings?: Record<string, string>
}

export interface ValidationError {
  field: string
  message: string
  severity: 'error' | 'warning'
  rowIndex?: number
}

export interface DuplicateMatch {
  existingPatientId: string
  existingPatient: Partial<Patient>
  matchScore: number
  matchedFields: string[]
  suggestedAction: 'skip' | 'merge' | 'create_new'
}

// --- AI Snapshot (Critical Feature B) ---
export interface PatientSnapshot {
  id: string
  patientId: string
  generatedBy: string
  organizationId: string
  
  // Generation params
  timeframe: 'last_30_days' | 'last_6_months' | 'all_time' | 'custom'
  startDate?: Date
  endDate?: Date
  includedSources: ('notes' | 'documents' | 'appointments')[]
  
  // Generated content
  summary: string
  currentStatus: string
  keyEvents: TimelineEvent[]
  activeIssues: string[]
  nextSteps: string[]
  
  // Citations
  citations: Citation[]
  
  createdAt: Date
}

export interface TimelineEvent {
  date: Date
  title: string
  description: string
  sourceType: 'note' | 'document' | 'appointment'
  sourceId: string
}

export interface Citation {
  id: string
  text: string
  sourceType: 'note' | 'document' | 'appointment'
  sourceId: string
  sourceTitle: string
  sourceDate: Date
}

// --- UI State Types ---
export interface PatientFilters {
  search?: string
  status?: Patient['status']
  practitionerId?: string
  tags?: string[]
  dateRange?: { start: Date; end: Date }
}

export interface CalendarView {
  type: 'day' | 'week' | 'month'
  date: Date
  practitionerIds?: string[]
}

// --- API Response Types ---
export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
}

export interface ApiError {
  code: string
  message: string
  details?: Record<string, unknown>
}
