import { getEmailJsConfig } from './config'
import type { ContactValues } from './types'

export interface Mailer {
  send(values: ContactValues): Promise<void>
}

export async function createEmailJsMailer(): Promise<Mailer> {
  const config = getEmailJsConfig()

  if (!config.serviceId || !config.templateId || !config.publicKey) {
    throw new Error('EmailJS is not configured')
  }

  const { default: emailjs } = await import('@emailjs/browser')

  return {
    async send(values: ContactValues): Promise<void> {
      await emailjs.send(
        config.serviceId as string,
        config.templateId as string,
        {
          from_name: values.name,
          from_email: values.email,
          message: values.message,
        },
        config.publicKey as string,
      )
    },
  }
}
