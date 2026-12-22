-- Generado con «npm run seed:generate». No editar a mano.
do $seed$
begin
if exists (select 1 from public.categories) then
  raise notice 'La base ya tiene carta: no se cambia nada.';
  return;
end if;

insert into public.categories (slug, name, tagline, icon, sort_order)
select e->>0, e->>1, e->>2, e->>3, (e->>4)::int from jsonb_array_elements($j$[
["burgers-premium","Burgers","Premium","burger",1],
["burgers-especiales","Burgers","Especiales","burger",2],
["burgers-dobles","Burgers dobles",null,"burger",3],
["burger-triple","Burger triple",null,"burger",4],
["burgers-clasicas","Burgers","Clásicas","burger",5],
["combos","Combos",null,"combo",6],
["hot-dogs-especiales","Hot dogs","Especiales","hotdog",7],
["hot-dogs-clasicos","Hot dogs","Clásicos","hotdog",8],
["alitas-y-muslos","Alitas y muslos",null,"wings",9],
["patacones","Patacones",null,"patacon",10],
["maicitos","Maicitos",null,"corn",11],
["carnes-a-la-plancha","Carnes a la plancha",null,"grill",12],
["papas","Papas",null,"fries",13],
["entradas","Entradas",null,"starter",14],
["jugos-naturales","Jugos naturales",null,"juice",15],
["bebidas","Bebidas",null,"drink",16]
]$j$::jsonb) e;

create temp table carta on commit drop as
select e from jsonb_array_elements($j$[
["american-burger","burgers-premium","American Burger","Sin vegetales, carne de res, queso cheddar, queso mozzarella, doble tocineta, 4 jalapeños y 2 aros de cebolla.","/products/burger-hero.png",["picante"],true,0,[["Sencilla",22900],["Con papa",28900],["Papa y gaseosa",32400]]],
["italiana","burgers-premium","Italiana","Carne de res, maíz tierno, salsa bechamel con pollo y champiñones, queso, tomate, lechuga y cebolla.",null,[],false,1,[["Sencilla",22900],["Con papa",28900],["Papa y gaseosa",32400]]],
["mexican","burgers-premium","Mexican","Carne de res, salchicha ranchera, maíz, salsa ceviche, queso, lechuga, tomate y cebolla.",null,["picante"],false,2,[["Sencilla",22900],["Con papa",28900],["Papa y gaseosa",32400]]],
["ranchera","burgers-premium","Ranchera","Carne de res, tocineta, nachos, salsa de la casa, tomate, lechuga, cebolla, queso mozzarella y picante.",null,[],false,3,[["Sencilla",22900],["Con papa",28900],["Papa y gaseosa",32400]]],
["mega-burger","burgers-premium","Mega Burger","Carne de res, jamón, tocineta, trozos de lomo fino, trozos de pechuga, salchicha, lechuga, cebolla y tomate.","/products/mega-burger.webp",["favorito"],true,4,[["Sencilla",22900],["Con papa",28900],["Papa y gaseosa",32400]]],
["patacon-burger","burgers-especiales","Patacón","Patacón, carne de res, carne desmechada, jamón, tocineta, papas chip, lechuga, tomate y cebolla.","/products/patacon-burger.webp",["favorito"],true,5,[["Sencilla",22200],["Con papa",28200],["Papa y gaseosa",31700]]],
["criolla","burgers-especiales","Criolla","Carne de res, tocineta, pollo desmechado en salsa criolla, queso, tomate y cebolla.",null,[],false,6,[["Sencilla",22200],["Con papa",28200],["Papa y gaseosa",31700]]],
["rodeo-burger","burgers-especiales","Rodeo Burger","Carne de res, carne desmechada, salsa rodeo, tocineta, tomate, lechuga y cebolla.",null,[],false,7,[["Sencilla",22200],["Con papa",28200],["Papa y gaseosa",31700]]],
["tocineitor","burgers-especiales","Tocineitor","Carne de res, triple tocineta, doble queso, tomate, lechuga y cebolla.",null,[],false,8,[["Sencilla",22200],["Con papa",28200],["Papa y gaseosa",31700]]],
["doble-americana","burgers-dobles","Doble Americana","6 tocinetas, doble carne, doble queso y vegetales.",null,[],false,9,[["Sencilla",27200],["Con papa",33200],["Papa y gaseosa",36700]]],
["burger-mixta","burgers-dobles","Burger Mixta","Carne de res, pollo apanado, doble tocineta, doble queso y vegetales.","/products/burger-mixta.webp",[],true,10,[["Sencilla",27200],["Con papa",33200],["Papa y gaseosa",36700]]],
["big-burger","burgers-dobles","Big Burger","Doble tocineta, doble carne, doble queso, doble jamón y vegetales.",null,[],false,11,[["Sencilla",27200],["Con papa",33200],["Papa y gaseosa",36700]]],
["doble-chicken","burgers-dobles","Doble Chicken","Pollo apanado, doble queso, doble jamón y vegetales.",null,[],false,12,[["Sencilla",27200],["Con papa",33200],["Papa y gaseosa",36700]]],
["triple-burger","burger-triple","Triple Burger","Triple carne de res, triple tocineta, triple queso, tomate, lechuga y cebolla.","/products/triple-burger.webp",[],true,13,[["Sencilla",29900],["Con papa",34900],["Papa y gaseosa",37900]]],
["triple-mixta","burger-triple","Triple Mixta","Tres porciones de res o pollo apanado (combínalo a tu gusto), queso y vegetales.",null,[],false,14,[["Sencilla",29900],["Con papa",34900],["Papa y gaseosa",37900]]],
["clasica","burgers-clasicas","Clásica","Carne de res, queso, lechuga, tomate y cebolla.",null,[],false,15,[["Sencilla",15900],["Con papa",20900],["Papa y gaseosa",23900]]],
["tocineta","burgers-clasicas","Tocineta","Carne de res, queso, tocineta, lechuga, tomate y cebolla.",null,[],false,16,[["Sencilla",18900],["Con papa",23900],["Papa y gaseosa",26900]]],
["chicken","burgers-clasicas","Chicken","Pollo apanado, jamón, queso, tomate, lechuga y cebolla.",null,[],false,17,[["Sencilla",18900],["Con papa",23900],["Papa y gaseosa",26900]]],
["clasicas-x2","combos","Clásicas x2","2 hamburguesas clásicas.",null,[],false,18,[["Combo",22900]]],
["perros-x2","combos","Perros x2","2 hot dogs clásicos.",null,[],false,19,[["Combo",22900]]],
["burger-alitas","combos","Burger Alitas","6 alas + 2 burgers clásicas + 1 tazón de papas + 1 gaseosa 1.5 L.",null,[],false,20,[["Combo",55900]]],
["combo-fantastico","combos","Combo Fantástico","4 burgers especiales + 1 tazón de papas + gaseosa 1.5 L.","/products/combo-fantastico.webp",[],true,21,[["Combo",71900]]],
["combo-amigos","combos","Combo Amigos","4 burgers o perros clásicos + 1 tazón de papas + gaseosa 1.5 L.",null,[],false,22,[["Combo",56900]]],
["combo-alas-12","combos","Combo de Alas x12","12 alas o 12 muslos + porción de papas + gaseosa 1.5 L.",null,[],false,23,[["Combo",57900]]],
["combo-alas-25","combos","Combo de Alas x25","25 alas o 25 muslos + 2 gaseosas 1.5 L + 2 porciones de papas.",null,[],false,24,[["Combo",93900]]],
["dupla-del-sabor","combos","Dupla del Sabor","7 alas + 1 porción de papas + burger clásica.",null,[],false,25,[["Combo",45900]]],
["festival-hamburguesas","combos","Festival de Hamburguesas","2 burgers especiales + 1 tazón de papas.",null,[],false,26,[["Combo",44900]]],
["hd-ranchero","hot-dogs-especiales","Ranchero","Salchicha americana, doble queso, jamón, tocineta y maíz.",null,[],false,27,[["Sencilla",17900],["Con papa",22900],["Papa y gaseosa",26900]]],
["hd-cochinito","hot-dogs-especiales","Cochinito","Salchicha americana rellena de queso mozzarella enrollado en tocineta.",null,[],false,28,[["Sencilla",17900],["Con papa",22900],["Papa y gaseosa",26900]]],
["hd-italiano","hot-dogs-especiales","Italiano","Salchicha americana, salsa bechamel con pollo, champiñones, maíz tierno y queso.",null,[],false,29,[["Sencilla",17900],["Con papa",22900],["Papa y gaseosa",26900]]],
["hd-american-pitbull","hot-dogs-especiales","American Pitbull","Salchicha americana, doble queso, jamón, tocineta y queso cheddar.",null,[],false,30,[["Sencilla",17900],["Con papa",22900],["Papa y gaseosa",26900]]],
["hd-clasico","hot-dogs-clasicos","Clásico","Salchicha americana y queso.",null,[],false,31,[["Sencilla",13800],["Con papa",17800],["Papa y gaseosa",20800]]],
["alitas","alitas-y-muslos","Alitas o muslos con papas","Elige la cantidad. Todas las porciones incluyen papas.",null,[],false,32,[["x5",29900],["x7",31900],["x10",41900]]],
["patacon-pollo","patacones","Patacón de Pollo","Patacón tostado, pollo desmechado, maíz tierno, queso gratinado, salsa bechamel con champiñones y papas.",null,[],false,33,[["Porción",28900]]],
["patacon-mixto","patacones","Patacón Mixto","Patacón tostado, pollo y carne desmechada, maíz tierno, salsa bechamel con champiñones, queso gratinado y papas.",null,[],false,34,[["Porción",28900]]],
["patacon-ranchero","patacones","Patacón Ranchero","Patacón tostado, carne desmechada, maíz tierno, jamón, tocineta, salsa BBQ, queso gratinado y papas.",null,[],false,35,[["Porción",28900]]],
["maicito-pollo","maicitos","Maicito de Pollo","Maíz tierno con pollo desmechado, bañado en salsa bechamel y queso mozzarella.",null,[],false,36,[["Porción",22900]]],
["maicito-mixto","maicitos","Maicito Mixto","Pollo, carne desmechada, maíz tierno, queso mozzarella y salsa bechamel con champiñones.",null,[],false,37,[["Porción",22900]]],
["maicito-ranchero","maicitos","Maicito Ranchero","Maicitos tiernos con jamón, tocineta, queso mozzarella y salchicha ranchera en salsa BBQ.",null,[],false,38,[["Porción",22900]]],
["costillas-bbq","carnes-a-la-plancha","Costillas BBQ","350 g de costillas ahumadas en salsa BBQ, papas a la francesa y ensalada.",null,[],false,39,[["Porción",36900]]],
["churrasco","carnes-a-la-plancha","Churrasco","350 g de churrasco a la parrilla, papas a la francesa y ensalada.",null,[],false,40,[["Porción",36900]]],
["pechuga","carnes-a-la-plancha","Pechuga","Pechuga a la plancha con papas a la francesa y ensalada.",null,[],false,41,[["Porción",31900]]],
["picada-americana","carnes-a-la-plancha","Picada Americana para 2","Costillas, trozos de churrasco y pechuga, 4 aros de cebolla, papa a la francesa, maíz tierno, chorizo, champiñones salteados, cebolla y pimentón salteado.","/products/picada-americana.webp",[],true,42,[["Porción",53900]]],
["salchipapa","papas","Salchipapa","Doble salchicha americana con papas a la francesa.",null,[],false,43,[["Porción",17900]]],
["choripapa","papas","Choripapa","Doble chorizo con papas a la francesa.",null,[],false,44,[["Porción",18900]]],
["papas-gigantes","papas","Papas Gigantes","Trozos de pollo y carne, papas a la francesa, chorizo, maíz tierno, 4 quesos fundidos, tocineta y jamón.",null,[],false,45,[["Porción",39900]]],
["salchipapa-monster","papas","Salchipapa Monster","2 salchichas, 2 chorizos, porción de carne desmechada, porción de pollo desmechado, 2 jamones, 2 huevos de codorniz, 2 quesos y 2 aros de cebolla.",null,["favorito"],false,46,[["Porción",39900]]],
["papas-con-todo","papas","Con Todo","Papas con salsa de carne, salchicha ranchera, queso gratinado, tocineta y jamón.",null,[],false,47,[["Porción",26900]]],
["super-choripapa","papas","Super Choripapa","Chorizo, jamón, maíz tierno, papas a la francesa con queso mozzarella gratinado.",null,[],false,48,[["Porción",26900]]],
["mega-salchipapa","papas","Mega Salchipapa","Papas a la francesa, salchichas, jamón, tocineta, maíz tierno, queso mozzarella y salsa de queso cheddar.",null,[],false,49,[["Porción",26900]]],
["mini-empanadas","entradas","Mini Empanadas","Crocantes, para abrir el apetito.",null,[],false,50,[["x6",8500],["x8",9500]]],
["huevos-codorniz","entradas","Huevos de Codorniz","Porción de 5 unidades.",null,[],false,51,[["x5",5900]]],
["aros-cebolla","entradas","Aros de Cebolla","Porción de 5 unidades.",null,[],false,52,[["x5",9900]]],
["jugo-natural","jugos-naturales","Jugo Natural","Fruta del día. Indica el sabor en la nota.",null,[],false,53,[["En agua",8000],["En leche",9000]]],
["limonada-natural","bebidas","Limonada Natural","Refrescante y recién hecha.",null,[],false,54,[["Vaso",8000]]],
["cerezada","bebidas","Cerezada Granizada","Granizada de cereza.",null,[],false,55,[["Vaso",9000]]],
["limonada-coco","bebidas","Limonada de Coco","Cremosa, con coco.",null,[],false,56,[["Vaso",9000]]],
["limonada-frutos-rojos","bebidas","Limonada de Frutos Rojos","Con frutos rojos.",null,[],false,57,[["Vaso",9000]]],
["limonada-hierbabuena","bebidas","Limonada Hierbabuena","Con hierbabuena fresca.",null,[],false,58,[["Vaso",9000]]]
]$j$::jsonb) e;

insert into public.products (slug, category_id, name, description, image_path, badges, is_featured, sort_order)
select e->>0, c.id, e->>2, e->>3, e->>4, array(select jsonb_array_elements_text(e->5)), (e->>6)::boolean, (e->>7)::int
from carta join public.categories c on c.slug = e->>1;

insert into public.product_variants (product_id, label, price, sort_order)
select p.id, v.value->>0, (v.value->>1)::int, v.ordinality::int - 1
from carta join public.products p on p.slug = e->>0, jsonb_array_elements(e->8) with ordinality v;

insert into public.settings (whatsapp, address, hours, payment_methods, delivery_note)
select s->>'whatsapp', s->>'address', s->'hours', array(select jsonb_array_elements_text(s->'payment_methods')), s->>'delivery_note'
from (select $j${"whatsapp":"573143886602","address":"Carrera 10 #24 Esquina, Girardot","hours":[{"days":"Lunes a domingo","time":"12:00 m. – 10:00 p. m."}],"payment_methods":["Efectivo","Nequi","Daviplata","Transferencia"],"delivery_note":"El valor del domicilio se confirma por WhatsApp según tu barrio."}$j$::jsonb s) x;
end $seed$;
