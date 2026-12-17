insert into public.products (
  id, name, category, page_url, classification,
  development_status, release_status, pricing_model, download_available
) values (
  'av-snap', 'AV Snap', 'AV Suite', '/av-suite/av-snap', 'software',
  'Active', 'Released', 'Free', true
) on conflict (id) do update set
  development_status = 'Active',
  release_status = 'Released',
  pricing_model = 'Free',
  download_available = true;
