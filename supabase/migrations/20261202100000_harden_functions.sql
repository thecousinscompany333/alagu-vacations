-- Security hardening (Supabase security advisor findings, 2 Dec 2026).

-- 1. Enquiries must go through the website's server action, which checks Turnstile CAPTCHA,
--    the honeypot and validation. Calling submit_enquiry directly with the public anon key
--    skipped all of that, so only the service role (server-side) may call it now.
revoke execute on function public.submit_enquiry(text, text, text, text, text, date, date, int, text, text, text, uuid) from public, anon, authenticated;
grant execute on function public.submit_enquiry(text, text, text, text, text, date, date, int, text, text, text, uuid) to service_role;

-- 2. guard_vehicle_owner is a trigger function; nobody needs to call it over the API.
revoke execute on function public.guard_vehicle_owner() from public, anon, authenticated;

-- 3. Pin search_path on the updated_at trigger function.
alter function public.set_updated_at() set search_path = public;
