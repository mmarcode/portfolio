export type ContactField = 'name' | 'email' | 'message'

export type ContactValues = Record<ContactField, string>

export type FormErrors = Record<ContactField, string>

export interface FieldMessages {
  required: string
  min: string
  max: string
  invalid: string
  minLength: number
  maxLength: number
}
