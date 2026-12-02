const CATEGORIES = [
    'Todos',
    'Frutas',
    'Verduras y hortalizas',
    'Carnes (roja y blanca)',
    'Pescados y mariscos',
    'Lácteos, huevos y alternativas',
    'Despensa seca',
    'Aceites, salsas y especias',
    'Dulces, frutos secos y repostería'
];

const INGREDIENTS = [
    // ================= FRUTAS =================
    { id: 'platano', name: 'Plátano', category: 'Frutas', basic: false },
    { id: 'banana', name: 'Banana', category: 'Frutas', basic: false },
    { id: 'manzana-roja', name: 'Manzana roja', category: 'Frutas', basic: false },
    { id: 'manzana-verde', name: 'Manzana verde', category: 'Frutas', basic: false },
    { id: 'pera', name: 'Pera', category: 'Frutas', basic: false },
    { id: 'aguacate', name: 'Aguacate', category: 'Frutas', basic: false },
    { id: 'naranja', name: 'Naranja', category: 'Frutas', basic: false },
    { id: 'mandarina', name: 'Mandarina', category: 'Frutas', basic: false },
    { id: 'limon', name: 'Limón', category: 'Frutas', basic: true },
    { id: 'lima', name: 'Lima', category: 'Frutas', basic: false },
    { id: 'pomelo', name: 'Pomelo', category: 'Frutas', basic: false },
    { id: 'fresas', name: 'Fresas', category: 'Frutas', basic: false },
    { id: 'frambuesas', name: 'Frambuesas', category: 'Frutas', basic: false },
    { id: 'arandanos', name: 'Arándanos', category: 'Frutas', basic: false },
    { id: 'moras', name: 'Moras', category: 'Frutas', basic: false },
    { id: 'cerezas', name: 'Cerezas', category: 'Frutas', basic: false },
    { id: 'kiwi', name: 'Kiwi', category: 'Frutas', basic: false },
    { id: 'pina', name: 'Piña', category: 'Frutas', basic: false },
    { id: 'mango', name: 'Mango', category: 'Frutas', basic: false },
    { id: 'papaya', name: 'Papaya', category: 'Frutas', basic: false },
    { id: 'maracuya', name: 'Maracuyá', category: 'Frutas', basic: false },
    { id: 'sandia', name: 'Sandía', category: 'Frutas', basic: false },
    { id: 'melon', name: 'Melón', category: 'Frutas', basic: false },
    { id: 'melocoton', name: 'Melocotón', category: 'Frutas', basic: false },
    { id: 'nectarina', name: 'Nectarina', category: 'Frutas', basic: false },
    { id: 'paraguaya', name: 'Paraguaya', category: 'Frutas', basic: false },
    { id: 'ciruela', name: 'Ciruela', category: 'Frutas', basic: false },
    { id: 'uvas-blancas', name: 'Uvas blancas', category: 'Frutas', basic: false },
    { id: 'uvas-negras', name: 'Uvas negras', category: 'Frutas', basic: false },
    { id: 'higos', name: 'Higos', category: 'Frutas', basic: false },
    { id: 'granada', name: 'Granada', category: 'Frutas', basic: false },
    { id: 'caqui', name: 'Caqui', category: 'Frutas', basic: false },

    // ================= VERDURAS Y HORTALIZAS =================
    { id: 'tomate', name: 'Tomate', category: 'Verduras y hortalizas', basic: true },
    { id: 'tomate-pera', name: 'Tomate pera', category: 'Verduras y hortalizas', basic: false },
    { id: 'tomate-cherry', name: 'Tomates cherry', category: 'Verduras y hortalizas', basic: false },
    { id: 'cebolla', name: 'Cebolla', category: 'Verduras y hortalizas', basic: true },
    { id: 'cebolla-morada', name: 'Cebolla morada', category: 'Verduras y hortalizas', basic: false },
    { id: 'cebolleta', name: 'Cebolleta', category: 'Verduras y hortalizas', basic: false },
    { id: 'puerro', name: 'Puerro', category: 'Verduras y hortalizas', basic: false },
    { id: 'ajo', name: 'Ajo', category: 'Verduras y hortalizas', basic: true },
    { id: 'ajos-tiernos', name: 'Ajos tiernos', category: 'Verduras y hortalizas', basic: false },
    { id: 'patata', name: 'Patata', category: 'Verduras y hortalizas', basic: true },
    { id: 'patata-baby', name: 'Patatas baby', category: 'Verduras y hortalizas', basic: false },
    { id: 'boniato', name: 'Boniato', category: 'Verduras y hortalizas', basic: false },
    { id: 'lechuga', name: 'Lechuga', category: 'Verduras y hortalizas', basic: true },
    { id: 'cogollos', name: 'Cogollos', category: 'Verduras y hortalizas', basic: false },
    { id: 'escarola', name: 'Escarola', category: 'Verduras y hortalizas', basic: false },
    { id: 'endibias', name: 'Endibias', category: 'Verduras y hortalizas', basic: false },
    { id: 'espinacas', name: 'Espinacas', category: 'Verduras y hortalizas', basic: false },
    { id: 'acelgas', name: 'Acelgas', category: 'Verduras y hortalizas', basic: false },
    { id: 'rucula', name: 'Rúcula', category: 'Verduras y hortalizas', basic: false },
    { id: 'canonigos', name: 'Canónigos', category: 'Verduras y hortalizas', basic: false },
    { id: 'calabacin', name: 'Calabacín', category: 'Verduras y hortalizas', basic: false },
    { id: 'berenjena', name: 'Berenjena', category: 'Verduras y hortalizas', basic: false },
    { id: 'pimiento-rojo', name: 'Pimiento rojo', category: 'Verduras y hortalizas', basic: false },
    { id: 'pimiento-verde', name: 'Pimiento verde', category: 'Verduras y hortalizas', basic: false },
    { id: 'pimiento-amarillo', name: 'Pimiento amarillo', category: 'Verduras y hortalizas', basic: false },
    { id: 'zanahoria', name: 'Zanahoria', category: 'Verduras y hortalizas', basic: false },
    { id: 'pepino', name: 'Pepino', category: 'Verduras y hortalizas', basic: false },
    { id: 'brocoli', name: 'Brócoli', category: 'Verduras y hortalizas', basic: false },
    { id: 'coliflor', name: 'Coliflor', category: 'Verduras y hortalizas', basic: false },
    { id: 'repollo', name: 'Repollo', category: 'Verduras y hortalizas', basic: false },
    { id: 'lombarda', name: 'Col lombarda', category: 'Verduras y hortalizas', basic: false },
    { id: 'coles-bruselas', name: 'Coles de Bruselas', category: 'Verduras y hortalizas', basic: false },
    { id: 'champinones', name: 'Champiñones', category: 'Verduras y hortalizas', basic: false },
    { id: 'setas', name: 'Setas', category: 'Verduras y hortalizas', basic: false },
    { id: 'esparragos-verdes', name: 'Espárragos verdes', category: 'Verduras y hortalizas', basic: false },
    { id: 'esparragos-blancos', name: 'Espárragos blancos', category: 'Verduras y hortalizas', basic: false },
    { id: 'alcachofas', name: 'Alcachofas', category: 'Verduras y hortalizas', basic: false },
    { id: 'apio', name: 'Apio', category: 'Verduras y hortalizas', basic: false },
    { id: 'rabano', name: 'Rábano', category: 'Verduras y hortalizas', basic: false },
    { id: 'calabaza', name: 'Calabaza', category: 'Verduras y hortalizas', basic: false },
    { id: 'judias-verdes', name: 'Judías verdes', category: 'Verduras y hortalizas', basic: false },
    { id: 'guisantes', name: 'Guisantes', category: 'Verduras y hortalizas', basic: false },
    { id: 'habas', name: 'Habas', category: 'Verduras y hortalizas', basic: false },
    { id: 'maiz-dulce', name: 'Maíz dulce', category: 'Verduras y hortalizas', basic: false },
    { id: 'aceitunas-verdes', name: 'Aceitunas verdes', category: 'Verduras y hortalizas', basic: false },
    { id: 'aceitunas-negras', name: 'Aceitunas negras', category: 'Verduras y hortalizas', basic: false },
    { id: 'pepinillos', name: 'Pepinillos', category: 'Verduras y hortalizas', basic: false },
    { id: 'alcaparras', name: 'Alcaparras', category: 'Verduras y hortalizas', basic: false },

    // ================= CARNES (ROJA Y BLANCA) =================
    { id: 'pechuga-pollo', name: 'Pechuga de pollo', category: 'Carnes (roja y blanca)', basic: true },
    { id: 'muslos-pollo', name: 'Muslos de pollo', category: 'Carnes (roja y blanca)', basic: false },
    { id: 'contramuslos-pollo', name: 'Contramuslos de pollo', category: 'Carnes (roja y blanca)', basic: false },
    { id: 'alitas-pollo', name: 'Alitas de pollo', category: 'Carnes (roja y blanca)', basic: false },
    { id: 'pollo-entero', name: 'Pollo entero', category: 'Carnes (roja y blanca)', basic: false },
    { id: 'carne-picada-pollo', name: 'Carne picada de pollo', category: 'Carnes (roja y blanca)', basic: true },
    { id: 'pechuga-pavo', name: 'Pechuga de pavo', category: 'Carnes (roja y blanca)', basic: false },
    { id: 'carne-picada-pavo', name: 'Carne picada de pavo', category: 'Carnes (roja y blanca)', basic: true },
    { id: 'filetes-ternera', name: 'Filetes de ternera', category: 'Carnes (roja y blanca)', basic: false },
    { id: 'ternera-guisar', name: 'Ternera para guisar', category: 'Carnes (roja y blanca)', basic: false },
    { id: 'entrecot-ternera', name: 'Entrecot de ternera', category: 'Carnes (roja y blanca)', basic: false },
    { id: 'carne-picada-ternera', name: 'Carne picada de ternera', category: 'Carnes (roja y blanca)', basic: true },
    { id: 'hamburguesas-ternera', name: 'Hamburguesas de ternera', category: 'Carnes (roja y blanca)', basic: false },
    { id: 'lomo-cerdo', name: 'Lomo de cerdo', category: 'Carnes (roja y blanca)', basic: false },
    { id: 'solomillo-cerdo', name: 'Solomillo de cerdo', category: 'Carnes (roja y blanca)', basic: false },
    { id: 'costillas-cerdo', name: 'Costillas de cerdo', category: 'Carnes (roja y blanca)', basic: false },
    { id: 'secreto-cerdo', name: 'Secreto de cerdo', category: 'Carnes (roja y blanca)', basic: false },
    { id: 'carne-picada-cerdo', name: 'Carne picada de cerdo', category: 'Carnes (roja y blanca)', basic: true },
    { id: 'cordero', name: 'Cordero', category: 'Carnes (roja y blanca)', basic: false },
    { id: 'conejo', name: 'Conejo', category: 'Carnes (roja y blanca)', basic: false },
    { id: 'jamon-serrano', name: 'Jamón serrano', category: 'Carnes (roja y blanca)', basic: true },
    { id: 'jamon-cocido', name: 'Jamón cocido', category: 'Carnes (roja y blanca)', basic: false },
    { id: 'fiambre-pavo', name: 'Fiambre de pavo', category: 'Carnes (roja y blanca)', basic: false },
    { id: 'bacon', name: 'Bacon', category: 'Carnes (roja y blanca)', basic: false },
    { id: 'panceta', name: 'Panceta', category: 'Carnes (roja y blanca)', basic: false },
    { id: 'chorizo', name: 'Chorizo', category: 'Carnes (roja y blanca)', basic: false },
    { id: 'longaniza', name: 'Longaniza', category: 'Carnes (roja y blanca)', basic: false },
    { id: 'salchichas-frescas', name: 'Salchichas frescas', category: 'Carnes (roja y blanca)', basic: true },
    { id: 'salchichas-frankfurt', name: 'Salchichas Frankfurt', category: 'Carnes (roja y blanca)', basic: true },
    { id: 'morcilla', name: 'Morcilla', category: 'Carnes (roja y blanca)', basic: false },

    // ================= PESCADOS Y MARISCOS =================
    { id: 'salmon-fresco', name: 'Salmón fresco', category: 'Pescados y mariscos', basic: false },
    { id: 'salmon-ahumado', name: 'Salmón ahumado', category: 'Pescados y mariscos', basic: false },
    { id: 'merluza', name: 'Merluza', category: 'Pescados y mariscos', basic: true },
    { id: 'bacalao', name: 'Bacalao', category: 'Pescados y mariscos', basic: true },
    { id: 'lubina', name: 'Lubina', category: 'Pescados y mariscos', basic: false },
    { id: 'dorada', name: 'Dorada', category: 'Pescados y mariscos', basic: false },
    { id: 'trucha', name: 'Trucha', category: 'Pescados y mariscos', basic: false },
    { id: 'rape', name: 'Rape', category: 'Pescados y mariscos', basic: false },
    { id: 'rodaballo', name: 'Rodaballo', category: 'Pescados y mariscos', basic: false },
    { id: 'lenguado', name: 'Lenguado', category: 'Pescados y mariscos', basic: false },
    { id: 'atun-fresco', name: 'Atún fresco', category: 'Pescados y mariscos', basic: false },
    { id: 'pez-espada', name: 'Pez espada', category: 'Pescados y mariscos', basic: false },
    { id: 'atun-en-lata', name: 'Atún en lata', category: 'Pescados y mariscos', basic: false },
    { id: 'sardinas', name: 'Sardinas', category: 'Pescados y mariscos', basic: false },
    { id: 'boquerones', name: 'Boquerones', category: 'Pescados y mariscos', basic: false },
    { id: 'caballa', name: 'Caballa', category: 'Pescados y mariscos', basic: false },
    { id: 'melva', name: 'Melva', category: 'Pescados y mariscos', basic: false },
    { id: 'gambas', name: 'Gambas', category: 'Pescados y mariscos', basic: false },
    { id: 'langostinos', name: 'Langostinos', category: 'Pescados y mariscos', basic: false },
    { id: 'calamares', name: 'Calamares', category: 'Pescados y mariscos', basic: false },
    { id: 'chipirones', name: 'Chipirones', category: 'Pescados y mariscos', basic: false },
    { id: 'sepia', name: 'Sepia', category: 'Pescados y mariscos', basic: false },
    { id: 'pulpo', name: 'Pulpo', category: 'Pescados y mariscos', basic: false },
    { id: 'mejillones', name: 'Mejillones', category: 'Pescados y mariscos', basic: false },
    { id: 'almejas', name: 'Almejas', category: 'Pescados y mariscos', basic: false },
    { id: 'berberechos', name: 'Berberechos', category: 'Pescados y mariscos', basic: false },
    { id: 'surimi', name: 'Surimi', category: 'Pescados y mariscos', basic: false },

    // ================= LÁCTEOS, HUEVOS Y ALTERNATIVAS =================
    { id: 'huevos', name: 'Huevos', category: 'Lácteos, huevos y alternativas', basic: true },
    { id: 'claras-huevo', name: 'Claras de huevo', category: 'Lácteos, huevos y alternativas', basic: false },
    { id: 'leche', name: 'Leche', category: 'Lácteos, huevos y alternativas', basic: true },
    { id: 'leche-sin-lactosa', name: 'Leche sin lactosa', category: 'Lácteos, huevos y alternativas', basic: false },
    { id: 'bebida-avena', name: 'Bebida de avena', category: 'Lácteos, huevos y alternativas', basic: false },
    { id: 'bebida-soja', name: 'Bebida de soja', category: 'Lácteos, huevos y alternativas', basic: false },
    { id: 'bebida-almendra', name: 'Bebida de almendra', category: 'Lácteos, huevos y alternativas', basic: false },
    { id: 'bebida-coco', name: 'Bebida de coco', category: 'Lácteos, huevos y alternativas', basic: false },
    { id: 'yogur-natural', name: 'Yogur natural', category: 'Lácteos, huevos y alternativas', basic: true },
    { id: 'yogur-griego', name: 'Yogur griego', category: 'Lácteos, huevos y alternativas', basic: false },
    { id: 'yogur-proteico', name: 'Yogur proteico', category: 'Lácteos, huevos y alternativas', basic: false },
    { id: 'queso-batido', name: 'Queso fresco batido', category: 'Lácteos, huevos y alternativas', basic: false },
    { id: 'yogur-sabores', name: 'Yogur de sabores', category: 'Lácteos, huevos y alternativas', basic: false },
    { id: 'kefir', name: 'Kéfir', category: 'Lácteos, huevos y alternativas', basic: false },
    { id: 'queso-fresco', name: 'Queso fresco', category: 'Lácteos, huevos y alternativas', basic: false },
    { id: 'mozzarella', name: 'Mozzarella', category: 'Lácteos, huevos y alternativas', basic: false },
    { id: 'queso-rallado', name: 'Queso rallado', category: 'Lácteos, huevos y alternativas', basic: true },
    { id: 'queso-curado', name: 'Queso curado', category: 'Lácteos, huevos y alternativas', basic: false },
    { id: 'queso-semicurado', name: 'Queso semicurado', category: 'Lácteos, huevos y alternativas', basic: false },
    { id: 'queso-cheddar', name: 'Queso cheddar', category: 'Lácteos, huevos y alternativas', basic: false },
    { id: 'queso-crema', name: 'Queso crema', category: 'Lácteos, huevos y alternativas', basic: false },
    { id: 'queso-feta', name: 'Queso feta', category: 'Lácteos, huevos y alternativas', basic: false },
    { id: 'queso-cabra', name: 'Queso de cabra', category: 'Lácteos, huevos y alternativas', basic: false },
    { id: 'queso-parmesano', name: 'Queso parmesano', category: 'Lácteos, huevos y alternativas', basic: false },
    { id: 'queso-azul', name: 'Queso azul', category: 'Lácteos, huevos y alternativas', basic: false },
    { id: 'queso-cottage', name: 'Queso cottage', category: 'Lácteos, huevos y alternativas', basic: false },
    { id: 'ricotta', name: 'Ricotta', category: 'Lácteos, huevos y alternativas', basic: false },
    { id: 'mantequilla', name: 'Mantequilla', category: 'Lácteos, huevos y alternativas', basic: true },
    { id: 'margarina', name: 'Margarina', category: 'Lácteos, huevos y alternativas', basic: true },
    { id: 'nata-cocinar', name: 'Nata para cocinar', category: 'Lácteos, huevos y alternativas', basic: false },
    { id: 'nata-montar', name: 'Nata para montar', category: 'Lácteos, huevos y alternativas', basic: false },
    { id: 'tofu', name: 'Tofu', category: 'Lácteos, huevos y alternativas', basic: false },
    { id: 'tempeh', name: 'Tempeh', category: 'Lácteos, huevos y alternativas', basic: false },
    { id: 'soja-texturizada', name: 'Soja texturizada', category: 'Lácteos, huevos y alternativas', basic: false },

    // ================= DESPENSA SECA =================
    { id: 'arroz-redondo', name: 'Arroz redondo', category: 'Despensa seca', basic: true },
    { id: 'arroz-largo', name: 'Arroz largo', category: 'Despensa seca', basic: false },
    { id: 'arroz-basmati', name: 'Arroz basmati', category: 'Despensa seca', basic: false },
    { id: 'arroz-integral', name: 'Arroz integral', category: 'Despensa seca', basic: false },
    { id: 'espaguetis', name: 'Espaguetis', category: 'Despensa seca', basic: true },
    { id: 'macarrones', name: 'Macarrones', category: 'Despensa seca', basic: true },
    { id: 'fusilli', name: 'Fusilli', category: 'Despensa seca', basic: false },
    { id: 'tallarines', name: 'Tallarines', category: 'Despensa seca', basic: false },
    { id: 'fideos', name: 'Fideos', category: 'Despensa seca', basic: true },
    { id: 'gnocchi', name: 'Ñoquis', category: 'Despensa seca', basic: false },
    { id: 'placas-lasana', name: 'Placas de lasaña', category: 'Despensa seca', basic: false },
    { id: 'cuscus', name: 'Cuscús', category: 'Despensa seca', basic: false },
    { id: 'bulgur', name: 'Bulgur', category: 'Despensa seca', basic: false },
    { id: 'quinoa', name: 'Quinoa', category: 'Despensa seca', basic: false },
    { id: 'garbanzos', name: 'Garbanzos', category: 'Despensa seca', basic: false },
    { id: 'lentejas', name: 'Lentejas', category: 'Despensa seca', basic: true },
    { id: 'alubias-blancas', name: 'Alubias blancas', category: 'Despensa seca', basic: false },
    { id: 'alubias-negras', name: 'Alubias negras', category: 'Despensa seca', basic: false },
    { id: 'alubias-rojas', name: 'Alubias rojas', category: 'Despensa seca', basic: false },
    { id: 'pan-barra', name: 'Pan de barra', category: 'Despensa seca', basic: true },
    { id: 'pan-hogaza', name: 'Pan de hogaza', category: 'Despensa seca', basic: false },
    { id: 'pan-molde', name: 'Pan de molde', category: 'Despensa seca', basic: true },
    { id: 'pan-hamburguesa', name: 'Pan de hamburguesa', category: 'Despensa seca', basic: false },
    { id: 'tostadas', name: 'Tostadas', category: 'Despensa seca', basic: false },
    { id: 'picos-pan', name: 'Picos de pan', category: 'Despensa seca', basic: false },
    { id: 'tortillas-trigo', name: 'Tortillas de trigo', category: 'Despensa seca', basic: false },
    { id: 'tortillas-maiz', name: 'Tortillas de maíz', category: 'Despensa seca', basic: false },
    { id: 'masa-hojaldre', name: 'Masa de hojaldre', category: 'Despensa seca', basic: false },
    { id: 'masa-pizza', name: 'Masa de pizza', category: 'Despensa seca', basic: false },
    { id: 'copos-avena', name: 'Copos de avena', category: 'Despensa seca', basic: false },
    { id: 'granola', name: 'Granola', category: 'Despensa seca', basic: false },
    { id: 'muesli', name: 'Muesli', category: 'Despensa seca', basic: false },
    { id: 'cereales-desayuno', name: 'Cereales de desayuno', category: 'Despensa seca', basic: false },
    { id: 'harina-trigo', name: 'Harina de trigo', category: 'Despensa seca', basic: true },
    { id: 'harina-avena', name: 'Harina de avena', category: 'Despensa seca', basic: false },
    { id: 'maicena', name: 'Harina de maíz (Maicena)', category: 'Despensa seca', basic: false },
    { id: 'pan-rallado', name: 'Pan rallado', category: 'Despensa seca', basic: false },

    // ================= ACEITES, SALSAS Y ESPECIAS =================
    { id: 'aceite-oliva-virgen-extra', name: 'Aceite de oliva virgen extra', category: 'Aceites, salsas y especias', basic: true },
    { id: 'aceite-oliva-suave', name: 'Aceite de oliva suave', category: 'Aceites, salsas y especias', basic: false },
    { id: 'aceite-girasol', name: 'Aceite de girasol', category: 'Aceites, salsas y especias', basic: true },
    { id: 'aceite-coco', name: 'Aceite de coco', category: 'Aceites, salsas y especias', basic: false },
    { id: 'aceite-sesamo', name: 'Aceite de sésamo', category: 'Aceites, salsas y especias', basic: false },
    { id: 'vinagre-vino', name: 'Vinagre de vino', category: 'Aceites, salsas y especias', basic: false },
    { id: 'vinagre-manzana', name: 'Vinagre de manzana', category: 'Aceites, salsas y especias', basic: false },
    { id: 'vinagre-modena', name: 'Vinagre de Módena', category: 'Aceites, salsas y especias', basic: false },
    { id: 'sal', name: 'Sal', category: 'Aceites, salsas y especias', basic: true },
    { id: 'pimienta-negra', name: 'Pimienta negra', category: 'Aceites, salsas y especias', basic: true },
    { id: 'pimienta-blanca', name: 'Pimienta blanca', category: 'Aceites, salsas y especias', basic: false },
    { id: 'oregano', name: 'Orégano', category: 'Aceites, salsas y especias', basic: false },
    { id: 'albahaca', name: 'Albahaca', category: 'Aceites, salsas y especias', basic: false },
    { id: 'perejil', name: 'Perejil', category: 'Aceites, salsas y especias', basic: false },
    { id: 'cilantro', name: 'Cilantro', category: 'Aceites, salsas y especias', basic: false },
    { id: 'romero', name: 'Romero', category: 'Aceites, salsas y especias', basic: false },
    { id: 'tomillo', name: 'Tomillo', category: 'Aceites, salsas y especias', basic: false },
    { id: 'laurel', name: 'Laurel', category: 'Aceites, salsas y especias', basic: false },
    { id: 'pimenton-dulce', name: 'Pimentón dulce', category: 'Aceites, salsas y especias', basic: false },
    { id: 'pimenton-picante', name: 'Pimentón picante', category: 'Aceites, salsas y especias', basic: false },
    { id: 'comino', name: 'Comino', category: 'Aceites, salsas y especias', basic: false },
    { id: 'curcuma', name: 'Cúrcuma', category: 'Aceites, salsas y especias', basic: false },
    { id: 'jengibre', name: 'Jengibre', category: 'Aceites, salsas y especias', basic: false },
    { id: 'curry', name: 'Curry', category: 'Aceites, salsas y especias', basic: false },
    { id: 'ajo-polvo', name: 'Ajo en polvo', category: 'Aceites, salsas y especias', basic: false },
    { id: 'cebolla-polvo', name: 'Cebolla en polvo', category: 'Aceites, salsas y especias', basic: false },
    { id: 'cayena', name: 'Cayena', category: 'Aceites, salsas y especias', basic: false },
    { id: 'nuez-moscada', name: 'Nuez moscada', category: 'Aceites, salsas y especias', basic: false },
    { id: 'tomate-frito', name: 'Tomate frito', category: 'Aceites, salsas y especias', basic: true },
    { id: 'tomate-triturado', name: 'Tomate triturado', category: 'Aceites, salsas y especias', basic: false },
    { id: 'salsa-soja', name: 'Salsa de soja', category: 'Aceites, salsas y especias', basic: false },
    { id: 'salsa-pesto', name: 'Salsa pesto', category: 'Aceites, salsas y especias', basic: false },
    { id: 'bechamel', name: 'Bechamel', category: 'Aceites, salsas y especias', basic: false },
    { id: 'mayonesa', name: 'Mayonesa', category: 'Aceites, salsas y especias', basic: true },
    { id: 'alioli', name: 'Alioli', category: 'Aceites, salsas y especias', basic: false },
    { id: 'mostaza', name: 'Mostaza', category: 'Aceites, salsas y especias', basic: false },
    { id: 'ketchup', name: 'Kétchup', category: 'Aceites, salsas y especias', basic: true },
    { id: 'salsa-barbacoa', name: 'Salsa barbacoa', category: 'Aceites, salsas y especias', basic: false },
    { id: 'sriracha', name: 'Salsa picante / Sriracha', category: 'Aceites, salsas y especias', basic: false },
    { id: 'caldo-pollo', name: 'Caldo de pollo', category: 'Aceites, salsas y especias', basic: true },
    { id: 'caldo-verduras', name: 'Caldo de verduras', category: 'Aceites, salsas y especias', basic: true },
    { id: 'caldo-pescado', name: 'Caldo de pescado', category: 'Aceites, salsas y especias', basic: true },

    // ================= DULCES, FRUTOS SECOS Y REPOSTERÍA =================
    { id: 'nueces', name: 'Nueces', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'almendras', name: 'Almendras', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'avellanas', name: 'Avellanas', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'anacardos', name: 'Anacardos', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'pistachos', name: 'Pistachos', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'cacahuetes', name: 'Cacahuetes', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'pipas-girasol', name: 'Pipas de girasol', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'pipas-calabaza', name: 'Pipas de calabaza', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'semillas-chia', name: 'Semillas de chía', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'semillas-lino', name: 'Semillas de lino', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'semillas-sesamo', name: 'Semillas de sésamo', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'pasas', name: 'Pasas', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'datiles', name: 'Dátiles', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'orejones', name: 'Orejones', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'ciruelas-pasas', name: 'Ciruelas pasas', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'crema-cacahuete', name: 'Crema de cacahuete', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'crema-avellanas', name: 'Crema de avellanas', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'crema-cacao', name: 'Crema de cacao', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'chocolate-negro', name: 'Chocolate negro', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'chocolate-leche', name: 'Chocolate con leche', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'chocolate-blanco', name: 'Chocolate blanco', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'cacao-puro', name: 'Cacao puro en polvo', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'miel', name: 'Miel', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'sirope-arce', name: 'Sirope de arce', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'sirope-agave', name: 'Sirope de agave', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'mermelada', name: 'Mermelada', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'galletas-maria', name: 'Galletas María', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'galletas-digestive', name: 'Galletas digestive', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'bizcocho', name: 'Bizcocho', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'magdalenas', name: 'Magdalenas', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'tortitas-arroz', name: 'Tortitas de arroz', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'tortitas-maiz', name: 'Tortitas de maíz', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'azucar-blanco', name: 'Azúcar blanco', category: 'Dulces, frutos secos y repostería', basic: true },
    { id: 'azucar-moreno', name: 'Azúcar moreno', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'edulcorante', name: 'Edulcorante', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'levadura-quimica', name: 'Levadura química', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'bicarbonato', name: 'Bicarbonato', category: 'Dulces, frutos secos y repostería', basic: true },
    { id: 'canela', name: 'Canela', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'esencia-vainilla', name: 'Esencia de vainilla', category: 'Dulces, frutos secos y repostería', basic: false },
    { id: 'coco-rallado', name: 'Coco rallado', category: 'Dulces, frutos secos y repostería', basic: false }
];

let activeCategory = 'Todos';
let searchQuery = '';
const selectedIds = new Set();

const tabsContainer = document.getElementById('category-tabs');
const gridContainer = document.getElementById('ingredients-grid');
const searchInput = document.getElementById('search-input');
const selectedCountEl = document.getElementById('selected-count');
const selectBasicsBtn = document.getElementById('select-basics-btn');
const saveFridgeBtn = document.getElementById('save-fridge-btn');
const statusMessage = document.getElementById('status-message');
const logoutBtn = document.getElementById('logout-btn');

function updateCount() {
    selectedCountEl.textContent = selectedIds.size;
}

function renderTabs() {
    tabsContainer.innerHTML = '';
    CATEGORIES.forEach((cat) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `cat-tab ${cat === activeCategory ? 'active' : ''}`;
        btn.textContent = cat;
        btn.addEventListener('click', () => {
            activeCategory = cat;
            renderTabs();
            renderIngredients();
        });
        tabsContainer.appendChild(btn);
    });
}

function renderIngredients() {
    const normalizedSearch = searchQuery.trim().toLowerCase();

    const filtered = INGREDIENTS.filter((item) => {
        const matchesCategory = activeCategory === 'Todos' || item.category === activeCategory;
        const matchesSearch =
            !normalizedSearch ||
            item.name.toLowerCase().includes(normalizedSearch) ||
            item.category.toLowerCase().includes(normalizedSearch);
        return matchesCategory && matchesSearch;
    });

    gridContainer.innerHTML = '';

    if (filtered.length === 0) {
        gridContainer.innerHTML = '<p style="grid-column: 1 / -1; color: #7a828a; font-size: 14px;">No se encontraron ingredientes con ese filtro.</p>';
        return;
    }

    filtered.forEach((item) => {
        const isSelected = selectedIds.has(item.id);
        const card = document.createElement('button');
        card.type = 'button';
        card.className = `ingredient-card ${isSelected ? 'selected' : ''}`;
        card.innerHTML = `
            <div>
                <span class="ingredient-name">${item.name}</span>
                <span class="ingredient-cat">${item.category}</span>
            </div>
            <span class="check-indicator">${isSelected ? '✓' : ''}</span>
        `;

        card.addEventListener('click', () => {
            if (selectedIds.has(item.id)) {
                selectedIds.delete(item.id);
            } else {
                selectedIds.add(item.id);
            }
            updateCount();
            renderIngredients();
        });

        gridContainer.appendChild(card);
    });
}

selectBasicsBtn.addEventListener('click', () => {
    INGREDIENTS.filter((item) => item.basic).forEach((item) => selectedIds.add(item.id));
    updateCount();
    renderIngredients();
    statusMessage.classList.remove('error');
    statusMessage.textContent = 'Se han marcado los básicos habituales de despensa.';
});

searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderIngredients();
});

saveFridgeBtn.addEventListener('click', async () => {
    const chosenList = Array.from(selectedIds);
    localStorage.setItem('kukin_fridge_items', JSON.stringify(chosenList));
    localStorage.setItem('kukin_onboarding_completed', 'true');

    try {
        if (window.supabaseClient) {
            const { data: { user } } = await window.supabaseClient.auth.getUser();
            if (user) {
                await window.supabaseClient
                    .from('user_fridge')
                    .upsert({
                        user_id: user.id,
                        ingredients: chosenList,
                        updated_at: new Date().toISOString()
                    });
            }
        }
    } catch (_) {
    }

    statusMessage.classList.remove('error');
    statusMessage.textContent = 'Nevera guardada. Redirigiendo a la selección de comida...';

    setTimeout(() => {
        window.location.href = 'select-menu.html';
    }, 500);
});

if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
        if (window.supabaseClient) {
            await window.supabaseClient.auth.signOut();
        }
        window.location.href = '../index.html';
    });
}

const savedLocal = JSON.parse(localStorage.getItem('kukin_fridge_items') || '[]');
savedLocal.forEach((id) => selectedIds.add(id));
updateCount();
renderTabs();
renderIngredients();