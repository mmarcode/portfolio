import { createEmailJsMailer } from './mailer'
import { CONTACT_FIELDS, emptyErrors, isFormValid, validateField, validateForm } from './validation'
import type { ContactField, FieldMessages, FormErrors } from './types'

function errorNode(root: ParentNode, field: ContactField): HTMLElement | null {
  return root.querySelector<HTMLElement>(`[data-error-for="${field}"]`)
}

function messagesFor(input: HTMLInputElement): FieldMessages {
  return {
    required: input.dataset.required ?? '',
    min: input.dataset.minMessage ?? '',
    max: input.dataset.maxMessage ?? '',
    invalid: input.dataset.invalid ?? '',
    minLength: Number(input.dataset.minLength ?? 0),
    maxLength: Number(input.dataset.maxLength ?? Number.POSITIVE_INFINITY),
  }
}

export function mountContactDialog(root: HTMLElement): void {
  const dialog = root.querySelector<HTMLDialogElement>('[data-contact-dialog]')
  const form = root.querySelector<HTMLFormElement>('[data-contact-form]')
  const openButton = root.querySelector<HTMLButtonElement>('[data-contact-open]')
  const closeButton = root.querySelector<HTMLButtonElement>('[data-contact-close]')
  const submitButton = root.querySelector<HTMLButtonElement>('[data-contact-submit]')
  const spinner = root.querySelector<HTMLElement>('[data-contact-spinner]')
  const label = root.querySelector<HTMLElement>('[data-contact-submit-label]')
  const status = root.querySelector<HTMLElement>('[data-contact-status]')

  if (!dialog || !form || !openButton || !closeButton || !submitButton || !spinner || !label || !status) return

  const inputFor = (field: ContactField): HTMLInputElement =>
    form.elements.namedItem(field) as HTMLInputElement

  const renderErrors = (errors: FormErrors): void => {
    for (const field of CONTACT_FIELDS) {
      const input = inputFor(field)
      const error = errorNode(root, field)
      if (error) error.textContent = errors[field]
      input.setAttribute('aria-invalid', String(Boolean(errors[field])))
    }
  }

  const setSubmitting = (submitting: boolean): void => {
    submitButton.disabled = submitting
    spinner.hidden = !submitting
    label.hidden = submitting
  }

  openButton.addEventListener('click', () => {
    status.textContent = ''
    dialog.showModal()
  })

  closeButton.addEventListener('click', () => dialog.close())

  dialog.addEventListener('close', () => {
    form.reset()
    renderErrors(emptyErrors())
    status.textContent = ''
  })

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close()
  })

  form.addEventListener('input', (event) => {
    const input = event.target as HTMLInputElement
    const field = input.dataset.field as ContactField | undefined
    if (!field || !CONTACT_FIELDS.includes(field)) return

    const error = validateField(field, input.value, messagesFor(input))
    const node = errorNode(root, field)
    if (node) node.textContent = error
    input.setAttribute('aria-invalid', String(Boolean(error)))
    status.textContent = ''
  })

  form.addEventListener('submit', async (event) => {
    event.preventDefault()
    if (submitButton.disabled) return

    const values = {
      name: inputFor('name').value,
      email: inputFor('email').value,
      message: inputFor('message').value,
    }
    const errors = validateForm(values, (field) => messagesFor(inputFor(field)))
    renderErrors(errors)

    if (!isFormValid(errors)) return

    setSubmitting(true)
    status.textContent = ''

    try {
      const mailer = await createEmailJsMailer()
      await mailer.send(values)
      form.reset()
      renderErrors(emptyErrors())
      status.textContent = dialog.dataset.success ?? ''
    } catch {
      status.textContent = dialog.dataset.failed ?? ''
    } finally {
      setSubmitting(false)
    }
  })
}
