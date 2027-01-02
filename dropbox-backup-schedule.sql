-- Run ONLY after a manual backup succeeds.
-- 22:00 UTC is 02:00 Asia/Dubai on the following day.
select cron.schedule(
 'athar-dropbox-daily',
 '0 22 * * *',
 $job$
 select net.http_post(
  url:='https://fjhuvtdxzpkfqtkugvne.supabase.co/functions/v1/athar-dropbox-backup',
  headers:=jsonb_build_object('Content-Type','application/json','x-backup-job-key',
    (select decrypted_secret from vault.decrypted_secrets where name='athar_backup_job_key')),
  body:='{"action":"run"}'::jsonb,
  timeout_milliseconds:=120000
 );
 $job$
);
