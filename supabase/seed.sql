insert into disciplines (name)
values
  ('Baloncesto'),
  ('Volleyball'),
  ('Fútbol'),
  ('Batón Ballet'),
  ('Arte'),
  ('Tenis'),
  ('Gimnasia')
on conflict do nothing;

insert into categories (name, min_age, max_age)
values
  ('Infantil', 6, 9),
  ('Juvenil', 10, 13),
  ('Cadete', 14, 16)
on conflict do nothing;

insert into club_settings (monthly_fee, annual_fee, monthly_cutoff_day)
values (1200, 2500, 10)
on conflict do nothing;

-- Seed de perfil admin (requiere que el usuario exista en auth.users)
-- Reemplaza el UUID con el ID real del usuario admin creado en Supabase Auth.
insert into profiles (id, full_name, role)
values ('00000000-0000-0000-0000-000000000001', 'Admin Halcones', 'ADMIN')
on conflict do nothing;
