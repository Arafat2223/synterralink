
export type User = {
  id: string
  name: string
  handle: string
  country?: string
  skills: string[]
  bio?: string
  avatarUrl?: string
  roles: ('Founder'|'Developer'|'Designer'|'AI Artist'|'Ambassador'|'Volunteer')[]
}
export type IdeaStatus = 'idea' | 'recruiting' | 'in-progress' | 'completed'
export type Idea = {
  id: string
  title: string
  slug: string
  summary: string
  description: string
  tags: string[]
  country?: string
  author: User
  members: User[]
  rolesNeeded: string[]
  coverUrl?: string
  status: IdeaStatus
  createdAt: string
  updatedAt: string
}
export type Application = {
  id: string
  ideaId: string
  applicant: User
  role: string
  message: string
  status: 'pending'|'accepted'|'rejected'
  createdAt: string
}
export type Comment = {
  id: string
  ideaId: string
  author: User
  body: string
  createdAt: string
}
