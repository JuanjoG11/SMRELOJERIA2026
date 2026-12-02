-- =========================================================
-- S.M. RELOJERÍA — SUPABASE DATABASE SCHEMA & SEED DATA
-- Ejecuta este script en: Supabase Dashboard > SQL Editor > New Query
-- =========================================================

-- 1. Tabla principal del catálogo de relojes
CREATE TABLE IF NOT EXISTS public.watches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  brand text NOT NULL,
  name text NOT NULL,
  price integer NOT NULL CHECK (price >= 0),
  old_price integer,
  discount integer NOT NULL DEFAULT 0,
  stock text NOT NULL DEFAULT 'Disponible',
  stock_qty integer NOT NULL DEFAULT 5 CHECK (stock_qty >= 0),
  offer boolean NOT NULL DEFAULT false,
  featured boolean NOT NULL DEFAULT true,
  active boolean NOT NULL DEFAULT true,
  image_url text NOT NULL,
  movement text NOT NULL DEFAULT 'Cuarzo Alta Precisión',
  case_material text NOT NULL DEFAULT 'Acero & Oro',
  diameter text NOT NULL DEFAULT '40 mm',
  water_resistance text NOT NULL DEFAULT '3 ATM',
  description text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 1B. Tabla de marcas (para agregar nuevas marcas desde el panel admin)
CREATE TABLE IF NOT EXISTS public.brands (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  subtitle text NOT NULL DEFAULT 'Colección exclusiva',
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON TABLE public.brands TO anon, authenticated;

ALTER TABLE public.brands ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow all on brands" ON public.brands;
CREATE POLICY "Allow all on brands"
  ON public.brands
  FOR ALL
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

INSERT INTO public.brands (name, subtitle)
VALUES
  ('CARTIER', 'Elegancia geométrica parisina'),
  ('DAMA', 'Alta joyería y delicadeza femenina'),
  ('HUBLOT', 'El arte de la fusión moderna'),
  ('PATEK', 'Tradición ginebrina atemporal'),
  ('RICHARD', 'Ingeniería vanguardista extrema'),
  ('ROLEX', 'La corona de la precisión'),
  ('TECNO', 'Smartwatches de lujo & conectividad premium')
ON CONFLICT (name) DO NOTHING;

-- 2. Permisos y Row Level Security (RLS)
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON TABLE public.watches TO anon, authenticated;

ALTER TABLE public.watches ENABLE ROW LEVEL SECURITY;

-- Lectura, creación, edición y eliminación para la tienda y el panel admin
DROP POLICY IF EXISTS "Public can read watches" ON public.watches;
DROP POLICY IF EXISTS "Authenticated can insert watches" ON public.watches;
DROP POLICY IF EXISTS "Authenticated can update watches" ON public.watches;
DROP POLICY IF EXISTS "Authenticated can delete watches" ON public.watches;
DROP POLICY IF EXISTS "Allow all on watches" ON public.watches;

CREATE POLICY "Allow all on watches"
  ON public.watches
  FOR ALL
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

-- 3. Bucket de almacenamiento para fotos reales de relojes
INSERT INTO storage.buckets (id, name, public)
VALUES ('watch-images', 'watch-images', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public read watch images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated upload watch images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated delete watch images" ON storage.objects;
DROP POLICY IF EXISTS "Allow all watch images" ON storage.objects;

CREATE POLICY "Allow all watch images"
  ON storage.objects
  FOR ALL
  TO anon, authenticated
  USING (bucket_id = 'watch-images')
  WITH CHECK (bucket_id = 'watch-images');

-- 4. Datos iniciales del catálogo (solo si la tabla está vacía)
INSERT INTO public.watches (brand, name, price, old_price, discount, stock, offer, featured, active, image_url, movement, case_material, diameter, water_resistance, description)
SELECT * FROM (
  VALUES
    ('ROLEX', 'Submariner Date Oro & Negro', 110000, 138000, 20, 'Últimas 2 uds.', true, true, true, 'assets/watch-rolex.svg', 'Automático / Precisión', 'Acero & Bisel Dorado', '41 mm', '3 ATM', 'Ícono absoluto de la relojería deportiva de lujo. Bisel giratorio en tono oro y negro con cristal mineral de alta resistencia y pulso metálico.'),
    ('PATEK', 'Nautilus Perpetual Oro Rosa', 115000, 145000, 21, 'Edición Privada', true, true, true, 'assets/watch-patek.svg', 'Cuarzo / Cronógrafo', 'Acabado Oro Rosa Cepillado', '40 mm', '3 ATM', 'Elegancia ginebrina inconfundible con esfera texturizada horizontal y subesferas decorativas. Una pieza de presencia y distinción.'),
    ('RICHARD', 'RM-011 Skeleton Carbon Gold', 120000, 155000, 23, '1 unidad', true, true, true, 'assets/watch-richard.svg', 'Esqueleto Mecánico', 'Fibra Negra & Detalles Oro', '42 x 50 mm', '3 ATM', 'Arquitectura tonneau de diseño vanguardista con maquinaria esqueletizada visible y correa ergonómica en silicona de alta densidad.'),
    ('CARTIER', 'Santos de Cartier Bicolor', 98000, 118000, 17, 'Disponible', false, true, true, 'assets/watch-cartier.svg', 'Cuarzo Alta Precisión', 'Acero & Bisel Dorado', '39.8 mm', '3 ATM', 'El clásico geométrico parisino con números romanos, tornillos visibles en el bisel y pulso metálico bicolor de acabado espejo.'),
    ('HUBLOT', 'Big Bang Unico Ceramic Gold', 108000, 135000, 20, 'Últimas 3 uds.', true, true, true, 'assets/watch-hublot.svg', 'Cronógrafo Funcional', 'Negro Mate & Oro Satinado', '42 mm', '3 ATM', 'Fusión audaz de diseño moderno: caja negra satinada, bisel dorado con tornillos en H y esfera deportiva de alto impacto.'),
    ('DAMA', 'Aurora Madreperla & Circones', 85000, 106000, 20, 'Best Seller Dama', true, true, true, 'assets/watch-dama.svg', 'Cuarzo Alta Precisión', 'Oro Champagne & Pavé', '32 mm', '3 ATM', 'Delicadeza y brillo sutil para la muñeca femenina. Esfera nacarada blanca con bisel engastado y brazalete eslabonado fino.'),
    ('TECNO', 'Apex Chrono AMOLED Gold', 75000, 95000, 21, 'Nuevo Ingreso', true, true, true, 'assets/watch-tecno.svg', 'Smartwatch HD + Sensores', 'Aleación Dorada & Cristal Curvo', '45 mm', 'IP67', 'Tecnología inteligente con estética de lujo: pantalla HD de alto brillo, notificaciones, llamadas Bluetooth y monitoreo de actividad.'),
    ('ROLEX', 'Cosmograph Daytona Blanco & Oro', 118000, NULL, 0, 'Disponible', false, false, true, 'assets/watch-rolex.svg', 'Cronógrafo Cuarzo', 'Acero & Detalles Oro', '40 mm', '3 ATM', 'La leyenda de las pistas con subesferas contrastadas, taquímetro grabado en el bisel y acabado premium.'),
    ('CARTIER', 'Tank Louis Oro & Piel Negra', 89000, NULL, 0, 'Disponible', false, false, true, 'assets/watch-cartier.svg', 'Cuarzo Suizo', 'Acabado Oro Amarillo', '33.7 x 25.5 mm', '3 ATM', 'Líneas puras y atemporales con corona azul estilo zafiro y correa en cuero sintético negro texturizado.')
) AS seed(brand, name, price, old_price, discount, stock, offer, featured, active, image_url, movement, case_material, diameter, water_resistance, description)
WHERE NOT EXISTS (SELECT 1 FROM public.watches LIMIT 1);
