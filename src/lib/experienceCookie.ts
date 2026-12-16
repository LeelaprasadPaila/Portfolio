import type { ExperienceId } from '@/experiences/experienceRegistry';

export function setVisitorExperienceCookie(exp: ExperienceId) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem('visitor_experience', exp);
  document.cookie = `exp_pref=${exp}; path=/; max-age=31536000; SameSite=Lax`;
}
