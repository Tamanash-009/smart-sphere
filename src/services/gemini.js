// Gemini requests belong on the authenticated application server.
import { api } from './gateway'
export const legalChat = api.ai.chat
export const simplifyDocument = api.ai.simplify
