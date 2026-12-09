import { links } from '@/lib/data';

export type SectionName = (typeof links)[number]['id'];

export interface MailResponse {
  ok: boolean;
}
