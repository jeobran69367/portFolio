-- Seed data for profiles, experiences, certifications

insert into profiles (id, full_name, headline, bio, avatar_url, website)
values
(gen_random_uuid(), 'Jean Doe', 'Développeur Fullstack', 'Passionné par le web moderne', null, 'https://example.com');

-- Note: replace profile_id with the actual UUID from profiles if needed.

insert into experiences (id, profile_id, title, company, start_date, end_date, is_current, description)
values
(gen_random_uuid(), (select id from profiles limit 1), 'Développeur Fullstack', 'Entreprise A', '2022-01-01', '2024-05-01', false, 'Développement d''applications Next.js');

insert into certifications (id, profile_id, name, issuer, issue_date, credential_url)
values
(gen_random_uuid(), (select id from profiles limit 1), 'Certif Example', 'Issuer', '2023-07-01', null);

-- sample project
insert into projects (id, profile_id, title, description, thumbnail_url, images, videos, demo_url, tags)
values
(gen_random_uuid(), (select id from profiles limit 1), 'Site vitrine Next.js', 'Un site vitrine responsive avec galerie média', 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200',
	'[]'::jsonb,
	'[]'::jsonb,
	null,
	array['nextjs','tailwind']
);
