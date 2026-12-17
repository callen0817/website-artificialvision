-- Check the complete form -> customer -> report path without keeping test rows.
do $probe$
declare
  addr text := 'download-check-' || gen_random_uuid()::text || '@example.invalid';
  k uuid := gen_random_uuid();
  n int;
begin
  begin
    set local role anon;
    insert into public.tool_customers (name,company,email,tool_id)
    values ('Download Check','AV QA',upper(addr),'av-snap-revit'),
           ('Download Check','AV QA',addr,'av-shift-revit'),
           ('Download Check','AV QA',addr,'nf-xplode');
    insert into public.tool_customers (id,name,company,email,tool_id) values (k,'Download Check','AV QA',addr,'av-snap-revit');
    begin
      insert into public.tool_customers (id,name,company,email,tool_id) values (k,'Download Check','AV QA',addr,'av-snap-revit');
      raise exception 'Duplicate accepted';
    exception when unique_violation then
      if position('tool_customers_pkey' in SQLERRM)=0 then raise; end if;
    end;
    reset role;
    set local role authenticated;
    insert into public.tool_customers (name,company,email,tool_id)
    values ('Download Check','AV QA',addr,'av-snap-revit');
    reset role;
    select count(*) into n from public.customers where email=addr;
    if n <> 1 then raise exception 'Expected one normalized customer, received %', n; end if;
    select count(*) into n from public.download_events d
      join public.tool_customers t on t.id=d.legacy_tool_customer_id and t.tool_id=d.product_id
      join public.customers c on c.id=d.customer_id
      join public.products p on p.id=d.product_id
      where c.email=addr and p.parent_product_id='av-tools'
        and d.source='website_form' and d.status='requested';
    if n <> 5 then raise exception 'Expected five linked requests, received %', n; end if;
    select count(distinct d.product_id) into n from public.download_events d
      join public.customers c on c.id=d.customer_id where c.email=addr;
    if n <> 3 then raise exception 'Expected three unique products, received %', n; end if;
    raise exception using errcode='Z9001', message='Roll back QA registrations';
  exception when sqlstate 'Z9001' then null;
  end;
  if exists(select from public.customers where email=addr)
    or exists(select from public.tool_customers where lower(email)=addr) then
    raise exception 'QA registration cleanup failed';
  end if;
end $probe$;
