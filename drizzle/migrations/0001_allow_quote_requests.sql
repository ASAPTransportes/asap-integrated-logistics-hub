ALTER TABLE public.contact_submissions DROP CONSTRAINT contact_submissions_kind_check;
ALTER TABLE public.contact_submissions ADD CONSTRAINT contact_submissions_kind_check CHECK (kind IN ('driving','supplier','quote'));
ALTER TABLE public.contact_submissions DROP CONSTRAINT contact_submissions_name_check;
ALTER TABLE public.contact_submissions ADD CONSTRAINT contact_submissions_name_check CHECK (char_length(name) BETWEEN 2 AND 200);
ALTER TABLE public.contact_submissions DROP CONSTRAINT contact_submissions_message_check;
ALTER TABLE public.contact_submissions ADD CONSTRAINT contact_submissions_message_check CHECK (char_length(message) BETWEEN 10 AND 6000);
CREATE INDEX IF NOT EXISTS contact_submissions_quote_email_idx ON public.contact_submissions (kind,email,created_at DESC);
CREATE INDEX IF NOT EXISTS contact_submissions_quote_source_idx ON public.contact_submissions (kind,(details->>'source'),created_at DESC);