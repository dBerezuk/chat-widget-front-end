import { z } from 'zod'

import { emailSchema } from '@/schemas'

export const inviteEmployeeSchema = z.object({ email: emailSchema })
