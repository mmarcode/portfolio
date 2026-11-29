import type { ContactField, FieldMessages, FormErrors } from './types'

export const CONTACT_FIELDS: readonly ContactField[] = ['name', 'email', 'message']

const NAME_PATTERN = /^[\p{L}\p{M}][\p{L}\p{M}\s'.-]*$/u
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateField(field: ContactField, value: string, messages: FieldMessages): string {
  const trimmed = value.trim()

  if (!trimmed) return messages.required
  if (trimmed.length < messages.minLength) return messages.min
  if (trimmed.length > messages.maxLength) return messages.max
  if (field === 'email' && !EMAIL_PATTERN.test(trimmed)) return messages.invalid
  if (field === 'name' && !NAME_PATTERN.test(trimmed)) return messages.invalid

  return ''
}

export function emptyErrors(): FormErrors {
  return { name: '', email: '', message: '' }
}

export function validateForm(
  values: Record<ContactField, string>,
  messagesFor: (field: ContactField) => FieldMessages,
): FormErrors {
  return {
    name: validateField('name', values.name, messagesFor('name')),
    email: validateField('email', values.email, messagesFor('email')),
    message: validateField('message', values.message, messagesFor('message')),
  }
}

export function isFormValid(errors: FormErrors): boolean {
  return CONTACT_FIELDS.every((field) => errors[field] === '')
}
