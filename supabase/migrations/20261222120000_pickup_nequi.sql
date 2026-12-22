-- Recoger en el local y datos de Nequi, editables desde el panel.
alter table public.settings
  add column accepts_pickup boolean not null default true,
  add column pickup_note text not null default 'Te avisamos por WhatsApp cuando esté listo.',
  add column nequi_number text check (nequi_number ~ '^3\d{9}$'),
  add column nequi_name text;
