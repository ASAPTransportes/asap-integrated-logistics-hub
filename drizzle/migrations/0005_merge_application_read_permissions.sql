ALTER POLICY admin_read_applications ON public.career_applications USING ((select public.has_role((select auth.uid()),'admin')) OR (select public.has_role((select auth.uid()),'hr')));
DROP POLICY hr_read_applications ON public.career_applications;
ALTER POLICY admin_read_resumes ON storage.objects USING (bucket_id='resumes' AND ((select public.has_role((select auth.uid()),'admin')) OR (select public.has_role((select auth.uid()),'hr'))));
DROP POLICY hr_read_resumes ON storage.objects;