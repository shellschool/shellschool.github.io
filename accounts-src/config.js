// These two values are public by design. The database rules in supabase/schema.sql do the protecting.
export const URL = 'https://kpfqrqujjolmoletszcv.supabase.co', KEY = 'sb_publishable_9HNMYJJnjHoLtMPOvP8Lhw_wNkWQXmh';
// false: visitors see "opening soon". Adding ?test to the address opens the form in that tab, for our own tests.
export const OPEN = false;
// 'link': Supabase's own mail service can only send a sign-in link. Change to 'code' once SMTP is set up and the email template sends {{ .Token }}.
export const MAIL = 'link';
