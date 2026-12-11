import { Resend } from 'resend';
import { env } from '../config/env.js';

export interface SendEmailPayload {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
}

export interface SendEmailResponse {
  success: boolean;
  messageId?: string;
  error?: string;
  provider: 'resend' | 'mock';
}

export interface IEmailProvider {
  send(payload: SendEmailPayload): Promise<SendEmailResponse>;
}

export class ResendEmailProvider implements IEmailProvider {
  private resend: Resend | null = null;

  constructor() {
    if (env.RESEND_API_KEY && env.RESEND_API_KEY.trim() !== '') {
      this.resend = new Resend(env.RESEND_API_KEY);
    }
  }

  async send(payload: SendEmailPayload): Promise<SendEmailResponse> {
    if (!this.resend) {
      return {
        success: false,
        error: 'Resend API key is missing. Switching to mock.',
        provider: 'resend',
      };
    }

    try {
      const from = `${env.EMAIL_FROM_NAME} <${env.EMAIL_FROM_ADDRESS}>`;
      const toAddresses = Array.isArray(payload.to) ? payload.to : [payload.to];

      const { data, error } = await this.resend.emails.send({
        from,
        to: toAddresses,
        subject: payload.subject,
        html: payload.html,
        text: payload.text,
        replyTo: payload.replyTo,
      });

      if (error) {
        return {
          success: false,
          error: error.message || 'Unknown Resend error',
          provider: 'resend',
        };
      }

      return {
        success: true,
        messageId: data?.id,
        provider: 'resend',
      };
    } catch (err: any) {
      return {
        success: false,
        error: err.message || 'Exception during email dispatch',
        provider: 'resend',
      };
    }
  }
}

export class MockEmailProvider implements IEmailProvider {
  async send(payload: SendEmailPayload): Promise<SendEmailResponse> {
    const mockId = `mock_email_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
    console.log(`[MOCK EMAIL DISPATCHED]`);
    console.log(`  To: ${Array.isArray(payload.to) ? payload.to.join(', ') : payload.to}`);
    console.log(`  Subject: ${payload.subject}`);
    console.log(`  MessageId: ${mockId}`);
    return {
      success: true,
      messageId: mockId,
      provider: 'mock',
    };
  }
}

export class EmailProviderFactory {
  private static providerInstance: IEmailProvider | null = null;

  static getProvider(): IEmailProvider {
    if (!this.providerInstance) {
      if (env.EMAIL_PROVIDER === 'resend' && env.RESEND_API_KEY) {
        this.providerInstance = new ResendEmailProvider();
      } else {
        this.providerInstance = new MockEmailProvider();
      }
    }
    return this.providerInstance;
  }

  // Allow resetting provider in tests
  static setProvider(provider: IEmailProvider | null) {
    this.providerInstance = provider;
  }
}
