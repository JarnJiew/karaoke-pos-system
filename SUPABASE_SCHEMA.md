# Supabase Schema

This app uses Supabase tables for shared karaoke room state and orders. If Supabase is unavailable, the app keeps local mock rooms and sample orders defined in `lib/data/mock.ts`.

## Run this in Supabase SQL Editor

Paste the following SQL into the Supabase SQL Editor and execute it in your project.

```sql
create table if not exists rooms (
  id text primary key,
  number integer not null,
  capacity integer not null,
  status text not null,
  x integer not null,
  y integer not null
);

create table if not exists products (
  id text primary key,
  name text not null,
  description text not null,
  price numeric not null,
  category_id text not null,
  image text,
  available boolean not null default true
);

create table if not exists orders (
  id text primary key,
  room_id text not null references rooms(id),
  status text not null,
  created_at timestamptz not null default now(),
  total_amount numeric not null
);

create table if not exists order_items (
  id text primary key,
  order_id text not null references orders(id) on delete cascade,
  product_id text not null references products(id),
  product_name text not null,
  quantity integer not null,
  price numeric not null,
  notes text
);

alter table rooms enable row level security;
alter table products enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;

drop policy if exists "Demo read/write access for rooms" on rooms;
create policy "Demo read/write access for rooms" on rooms for all using (true) with check (true);

drop policy if exists "Demo read/write access for products" on products;
create policy "Demo read/write access for products" on products for all using (true) with check (true);

drop policy if exists "Demo read/write access for orders" on orders;
create policy "Demo read/write access for orders" on orders for all using (true) with check (true);

drop policy if exists "Demo read/write access for order_items" on order_items;
create policy "Demo read/write access for order_items" on order_items for all using (true) with check (true);

insert into rooms (id, number, capacity, status, x, y) values
  ('room-1', 1, 6, 'occupied', 0, 0),
  ('room-2', 2, 8, 'available', 200, 0),
  ('room-3', 3, 10, 'reserved', 400, 0),
  ('room-4', 4, 4, 'available', 600, 0)
on conflict (id) do nothing;

insert into products (id, name, description, price, category_id, image, available) values
  ('1', 'Caesar Salad', 'Crisp romaine lettuce with house-made Caesar dressing', 8.99, '1', '🥗', true),
  ('2', 'Bruschetta', 'Toasted bread with tomato, garlic, and basil', 7.99, '1', '🍞', true),
  ('3', 'Calamari Fritti', 'Crispy fried squid with marinara sauce', 9.99, '1', '🦑', true),
  ('4', 'Mozzarella Sticks', 'Golden fried cheese sticks', 6.99, '1', '🧀', true),
  ('5', 'Grilled Salmon', 'Fresh salmon fillet with lemon butter sauce', 18.99, '2', '🐟', true),
  ('6', 'Ribeye Steak', 'Premium 12oz ribeye with garlic mashed potatoes', 24.99, '2', '🥩', true),
  ('7', 'Chicken Parmesan', 'Breaded chicken breast with marinara and mozzarella', 15.99, '2', '🍗', true),
  ('8', 'Pasta Carbonara', 'Creamy carbonara with pancetta and parmesan', 14.99, '2', '🍝', true),
  ('9', 'Vegetable Stir Fry', 'Mixed vegetables in savory soy sauce', 12.99, '2', '🥘', true),
  ('10', 'Tiramisu', 'Classic Italian layered dessert', 7.99, '3', '🍰', true),
  ('11', 'Chocolate Lava Cake', 'Warm chocolate cake with molten center', 8.99, '3', '🍫', true),
  ('12', 'Cheesecake', 'New York style cheesecake with berry topping', 7.99, '3', '🍪', true),
  ('13', 'Espresso', 'Single or double shot', 3.99, '4', '☕', true),
  ('14', 'Cappuccino', 'Espresso with steamed milk', 4.99, '4', '☕', true),
  ('15', 'Soft Drink', 'Cola, Sprite, or Fanta', 2.99, '4', '🥤', true),
  ('16', 'Fresh Orange Juice', 'Freshly squeezed', 4.99, '4', '🧃', true),
  ('17', 'Red Wine', 'Glass of house red wine', 7.99, '5', '🍷', true),
  ('18', 'White Wine', 'Glass of house white wine', 7.99, '5', '🍷', true),
  ('19', 'Beer', 'Draft or bottle', 5.99, '5', '🍺', true),
  ('20', 'Cocktail', 'House signature cocktail', 9.99, '5', '🍹', true)
on conflict (id) do nothing;

insert into orders (id, room_id, status, created_at, total_amount) values
  ('order-1', 'room-1', 'preparing', '2026-06-01T12:30:00Z', 43.96)
on conflict (id) do nothing;

insert into order_items (id, order_id, product_id, product_name, quantity, price, notes) values
  ('1', 'order-1', '5', 'Grilled Salmon', 2, 18.99, 'No lemon'),
  ('2', 'order-1', '15', 'Soft Drink', 2, 2.99, '')
on conflict (id) do nothing;
```

## Notes

- `rooms` contains room layout and status.
- `products` is sample menu data used by the staff and customer UI.
- `orders` and `order_items` support the shared order sync.
- The app uses mock rooms and sample orders from `lib/data/mock.ts` if Supabase fetches fail.
- The policies above are intentionally permissive for a demo/mockup environment.
