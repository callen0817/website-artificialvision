-- Match the public Revit download IDs. These are add-ins in AV Tools,
-- separate from the standalone AV Snap and AV Shift products.
insert into public.products (
  id, name, category, parent_product_id, page_url, classification,
  development_status, release_status, pricing_model, download_available
) values
  ('nf-xplode', 'NF Xplode', 'Revit plugin', 'av-tools', '/av-suite/av-tools', 'software', 'Active', 'Released', 'Free', true),
  ('av-snap-revit', 'AV Snap for Revit', 'Revit plugin', 'av-tools', '/av-suite/av-tools', 'software', 'Active', 'Released', 'Free', true),
  ('av-shift-revit', 'AV Shift for Revit', 'Revit plugin', 'av-tools', '/av-suite/av-tools', 'software', 'Active', 'Released', 'Free', true)
on conflict (id) do nothing;
