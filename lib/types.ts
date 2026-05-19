export interface Agenda {
  id: string
  title: string
  short_description: string
  full_explanation: string | null
  benefits: string | null
  challenges: string | null
  implementation_steps: string | null
  icon_name: string
  display_order: number
  is_published: boolean
  created_at: string
  updated_at: string
}

export interface Member {
  id: string
  member_id: string
  full_name: string
  email: string
  phone: string | null
  state: string | null
  occupation: string | null
  reason: string | null
  created_at: string
}

export interface SubmittedAgenda {
  id: string
  name: string
  email: string
  agenda_title: string
  detailed_description: string
  status: 'pending' | 'approved' | 'rejected'
  created_at: string
  reviewed_at: string | null
}

export interface ContactMessage {
  id: string
  name: string
  email: string
  message: string
  created_at: string
}

export interface SiteSetting {
  id: string
  key: string
  value: string
  updated_at: string
}

export interface Admin {
  id: string
  user_id: string
  email: string
  created_at: string
}
