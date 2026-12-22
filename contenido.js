/* ==========================================================================
   CONTENIDO DE LA WEB: editá SOLO este archivo
   --------------------------------------------------------------------------
   TEXTOS:   ["English text", "Texto en español"]
   IMÁGENES: subí el archivo a la carpeta img/ y poné acá su nombre.
             También sirve un link completo (https://...), pero si ese sitio
             se cae, la imagen se rompe. Mejor siempre dentro de img/.
   ========================================================================== */
window.WEB = {

  contacto: {
    discord:   "Limoncianowork",
    email:     "limonstudios@outlook.com",
    roblox:    "https://www.roblox.com/users/628884776/profile",
    devforum:  "https://devforum.roblox.com/u/limonciano/summary",
    instagram: "https://instagram.com/lucianoivega",
    facebook:  "https://www.facebook.com/profile.php?id=61594145795497"
  },

  /* ---- MODELOS: la galería se acomoda sola ----
     w y h son el tamaño de la imagen en píxeles (o su proporción: 4 y 3). */
  modelos: [
    { img:"warden.webp", w:4, h:5, t:["Gendarme","Gendarme"], d:["Full character and weapon swap for a Deadlock mod, on the original skeleton","Cuerpo y arma nuevos para un mod de Deadlock, sobre el esqueleto original"] },
    { img:"dragon-blue.webp", w:4, h:3, t:["Storm dragon","Dragón de tormenta"], d:["Rigged creature","Criatura con rig"] },
    { img:"dragon-crystal.webp", w:4, h:3, t:["Crystal dragon","Dragón de cristal"], d:["Low poly creature with baked textures","Criatura low poly con texturas horneadas"] },
    { img:"pajarito-run.webp", w:4, h:5, t:["Pajarito","Pajarito"], d:["R15 avatar body with separate eyelids for blinking","Cuerpo R15 con párpados aparte para el parpadeo"] },
    { img:"pig.webp", w:4, h:3, t:["Stitched pig mask","Máscara de cerdo"], d:["Horror head accessory","Accesorio de terror para la cabeza"] },
    { img:"sword-cross.webp", w:4, h:5, t:["Black iron sword","Espada de hierro negro"], d:["PBR weapon","Arma con texturas PBR"] },
    { img:"chainsaw.webp", w:4, h:3, t:["Rusted chainsaw","Motosierra oxidada"], d:["Weapon with a separate chain","Arma con la cadena separada"] },
    { img:"cookies.webp", w:4, h:3, t:["Noob Cookies","Noob Cookies"], d:["Prop in 240 vertices","Prop de 240 vértices"] },
    { img:"pajarito-wave.webp", w:4, h:5, t:["Pajarito, idle","Pajarito, en reposo"], d:["Same rig, second pose","El mismo rig en otra pose"] },
    { img:"vests.webp", w:4, h:3, t:["Tactical vests","Chalecos tácticos"], d:["Three loadouts from one base","Tres equipamientos con la misma base"] },
    { img:"machines.webp", w:16, h:9, t:["Workshop machines","Máquinas de taller"], d:["Clay view of props for a mechanics game","Vista en arcilla de props para un juego de mecánica"] }
  ],

  /* ---- VISOR 3D: SOLO modelos que ya están publicados en Roblox ----
     peluche / mochila son archivos .glb dentro de models/.
     Todo lo que pongas acá se puede descargar desde el navegador. */
  visor: [
    { color:"#ff5a2b", t:["Butterfly","Mariposa"], mochila:"mochila_mariposa.glb", mTris:3998, peluche:"mariposa.glb", pTris:3246 },
    { color:"#1f4a3e", t:["Forest","Bosque"],      mochila:"mochila_bosque.glb",   mTris:3998, peluche:"bosque.glb",   pTris:3954 },
    { color:"#4b1f9e", t:["Plum","Ciruela"],       mochila:"mochila_ciruela.glb",  mTris:4205, peluche:"ciruela.glb",  pTris:3889 },
    { color:"#ffffff", t:["Snow","Nieve"],         mochila:"mochila_nieve.glb",    mTris:3999, peluche:"nieve.glb",    pTris:3812 },
    { color:"#2f6fd6", t:["Shades","Lentes"],      peluche:"lentes.glb", pTris:3946 },
    { color:"#e8867f", t:["Coral","Coral"],        peluche:"coral.glb",  pTris:3738 }
  ],

  ugc: [
    { img:"ugc-screen.webp", t:["Kitty screen backpack","Mochila gatito con pantalla"] },
    { img:"ugc-cat.webp", t:["Spotted cat backpack","Mochila gato manchado"] },
    { img:"ugc-scythe.webp", t:["Frost scythe","Guadaña de hielo"] },
    { img:"ugc-reindeer.webp", t:["Sleeping reindeer","Reno dormido"] },
    { img:"ugc-bear-orange.webp", t:["Pumpkin bear beanie","Gorro oso calabaza"] },
    { img:"ugc-bear-black.webp", t:["Midnight bear beanie","Gorro oso medianoche"] }
  ],

  elpaso: [
    { img:"elpaso-candy.webp", t:["Candy exchange, street front","Canje de caramelos, fachada"] },
    { img:"elpaso-candy-in.webp", t:["Candy exchange, interior","Canje de caramelos, interior"] },
    { img:"elpaso-pawn.webp", t:["Pawn shop","Casa de empeño"] },
    { img:"elpaso-pawn2.webp", t:["Pawn shop, guitar wall","Casa de empeño, pared de guitarras"] },
    { img:"elpaso-vault.webp", t:["Back room vault","Bóveda del fondo"] },
    { img:"elpaso-guns.webp", t:["Gun store","Armería"] },
    { img:"elpaso-pawn3.webp", t:["Pawn shop, counter","Casa de empeño, mostrador"] }
  ],

  junk: [
    { img:"junk-city.webp", t:["Downtown from above","El centro desde arriba"] },
    { img:"junk-china.webp", t:["Chinatown","Barrio chino"] },
    { img:"junk-towers.webp", t:["Skyscrapers","Rascacielos"] },
    { img:"junk-shop.webp", t:["The player's garage","El taller del jugador"] },
    { img:"junk-garza.webp", t:["Fast food strip","Zona de comida rápida"] },
    { img:"junk-bench.webp", t:["Repair benches","Bancos de reparación"] }
  ],

  /* fondo = color de la tarjeta, letra = color del texto */
  stands: [
    { img:"stand-megas.webp", fondo:"#f7cf1d", letra:"#1c1400", t:["ElMegasPa","ElMegasPa"], d:["A shop built around his own merch, trophies and hats, with a neon outline that reads from across the server.","Un puesto armado con su merch, sus trofeos y sus gorros, con un borde de neón que se ve desde la otra punta del servidor."] },
    { img:"stand-ink.webp", fondo:"#efe9df", letra:"#1b1614", t:["Ink storehouse","Depósito de tinta"], d:["Tiled roof, brush calligraphy and a counter full of small props, each one modeled to be seen up close.","Techo de tejas, caligrafía y un mostrador lleno de props chicos, cada uno modelado para verse de cerca."] },
    { img:"stand-gothic.webp", fondo:"#4a0f18", letra:"#ffe9e2", t:["Gothic altar","Altar gótico"], d:["Carved stone, dark timber and bat wings over the counter.","Piedra tallada, madera oscura y alas de murciélago sobre el mostrador."] },
    { img:"stand-pc.webp", fondo:"#2a7fd4", letra:"#03142a", t:["Gaming PC","PC gamer"], d:["A stand shaped like a full tower: glass panel, three fans and a side display.","Un puesto con forma de gabinete: panel de vidrio, tres ventiladores y pantalla lateral."] }
  ],

  servicios: [
    { t:["Characters and rigs","Personajes y rigs"], d:["Bosses, avatars and creatures with clean R15 joints, ready for your animator.","Jefes, avatares y criaturas con uniones R15 limpias, listos para tu animador."] },
    { t:["Maps and levels","Mapas y niveles"], d:["Blockout, art pass, lighting and optimization, handled by one person.","Blockout, arte final, iluminación y optimización, todo a cargo de una sola persona."] },
    { t:["UGC and clothing","UGC y ropa"], d:["Accessories, backpacks and layered clothing within Marketplace limits.","Accesorios, mochilas y layered clothing dentro de los límites del Marketplace."] },
    { t:["Props and weapons","Props y armas"], d:["Low to mid poly, UV mapped and textured in Substance Painter.","De low a mid poly, con UV y texturas hechas en Substance Painter."] },
    { t:["Donation stands","Stands de donación"], d:["Custom stands designed around a creator's own identity.","Puestos a medida, diseñados con la identidad de cada creador."] },
    { t:["Full games","Juegos completos"], d:["Design, art, code and animation with my three-person team.","Diseño, arte, código y animación con mi equipo de tres personas."] }
  ],

  experiencia: [
    { f:"2026", t:["Map builder, Halloween in El Paso","Builder del mapa, Halloween en El Paso"], l:"Alamo Studios", d:["Robbery locations inside and out, a haunted house for the event and the Halloween dressing of the whole map.","Locaciones de robo por dentro y por fuera, la casa embrujada del evento y la decoración de Halloween de todo el mapa."] },
    { f:"2026", t:["3D modeler and map builder, Junk Mechanics","Modelador 3D y builder, Junk Mechanics"], l:"Alamo Studios", d:["The map from blockout to final art, plus its asset library, texturing and optimization.","El mapa desde el blockout hasta el arte final, más la librería de assets, las texturas y la optimización."], url:"https://www.roblox.com/games/70435795041539/Junk-Mechanics" },
    { f:"2025", t:["Project lead and managing director, Critters","Project lead y director, Critters"], l:"30.86 Games", d:["Ran programming, animation, modeling, art and UX. Owned the roadmap, sprints, Live Ops and QA.","Dirigí programación, animación, modelado, arte y UX. Manejé el roadmap, los sprints, Live Ops y QA."], url:"https://www.roblox.com/games/101929553998467/Critters" },
    { f:"2023", t:["Meet and greet event for Netflix's Cielo Grande","Meet and greet de Cielo Grande, de Netflix"], l:"GabStudio", d:["A Roblox event for fans of the series, delivered on the agreed date on a very short schedule.","Un evento en Roblox para los fans de la serie, entregado en fecha y con plazos muy cortos."] },
    { f:"2020–2024", t:["Builder and graphic designer, Kitty","Builder y diseñador gráfico, Kitty"], l:"GabStudio", d:["Maps, optimization and graphics for a game that reached the Roblox top 50 and passed 1.5 billion visits.","Mapas, optimización y gráfica de un juego que llegó al top 50 de Roblox y superó los 1.500 millones de visitas."] }
  ],

  herramientas: ["Blender","Substance Painter","Roblox Studio","Luau","Figma","Adobe"],

  /* ---- Textos sueltos de la página ---- */
  textos: {
    n_models:["Models","Modelos"], n_ugc:["UGC","UGC"], n_maps:["Maps","Mapas"], n_about:["Experience","Experiencia"], n_contact:["Contact","Contacto"],
    h_role:["3D artist and project lead for Roblox. I make characters, maps, UGC and full games.","Artista 3D y project lead para Roblox. Hago personajes, mapas, UGC y juegos completos."],
    h_cta:["Start a project","Empezar un proyecto"], h_see:["See the work","Ver los trabajos"],
    proof:["I have been building for Roblox since 2020. My maps are part of a game with over 1.5 billion visits, my accessories are on the Marketplace, and I have led the teams that ship the rest.","Construyo para Roblox desde 2020. Mis mapas son parte de un juego con más de 1.500 millones de visitas, mis accesorios están en el Marketplace y dirigí los equipos que entregan todo lo demás."],
    s_h:["Clean topology first, then the gold","Primero la topología, después el oro"],
    s_p:["Angel Knight's greatsword. Scroll to go from the Blender viewport to the final render.","El mandoble del Angel Knight. Bajá para pasar de la vista de Blender al render final."],
    s_v:["Vertices","Vértices"], s_f:["Faces","Caras"], s_t:["Triangles","Triángulos"], s_o:["User Perspective","Perspectiva de usuario"],
    k_h:["Angel Knight","Angel Knight"],
    k_p:["A boss character for a Roblox game: white armor with gold trim, wings with six bones per side and the sword above. Delivered as a working R15 rig, with every joint in place for the animator.","Un jefe para un juego de Roblox: armadura blanca con detalles en oro, alas con seis huesos por lado y la espada de arriba. Se entregó como un rig R15 funcional, con cada unión lista para el animador."],
    m_h:["Characters, creatures, weapons and props","Personajes, criaturas, armas y props"],
    u_h:["Pick one up and turn it around","Agarrá uno y dalo vuelta"],
    u_p:["Plush accessories made for the Roblox Marketplace, in about 4,000 triangles each. Drag to rotate.","Peluches hechos para el Marketplace de Roblox, con unos 4.000 triángulos cada uno. Arrastrá para girar."],
    u_pack:["Backpack","Mochila"], u_plush:["Plush","Peluche"], u_tris:["triangles","triángulos"], u_load:["Loading model","Cargando modelo"], u_err:["The 3D viewer could not start in this browser. Here is the render instead.","El visor 3D no pudo arrancar en este navegador. Te dejamos el render."],
    u_more:["More UGC","Más UGC"],
    e_h:["Halloween in El Paso","Halloween en El Paso"],
    e_p:["Map work for Alamo Studios: a haunted house for the event, new places to rob, and a whole Texas town dressed for October.","Mapa para Alamo Studios: una casa embrujada para el evento, lugares nuevos para robar y un pueblo entero de Texas decorado para octubre."],
    j_h:["Junk Mechanics","Junk Mechanics"],
    j_p:["A full city for Alamo Studios, built from blockout to final art: downtown towers, Chinatown, highways and the garage where the player spends most of the game.","Una ciudad completa para Alamo Studios, desde el blockout hasta el arte final: torres, barrio chino, autopistas y el taller donde el jugador pasa casi toda la partida."],
    j_l:["Play it on Roblox","Jugalo en Roblox"],
    d_h:["Donation stands","Stands de donación"],
    v_h:["What you can hire me for","Para qué me podés contratar"],
    x_h:["Where I have worked","Dónde trabajé"], x_l:["View on Roblox","Ver en Roblox"],
    c_h:["Tell me what you are building","Contame qué estás armando"],
    c_p:["Send me the idea, your deadline and any reference images. Discord is the fastest way to reach me.","Mandame la idea, tu fecha límite y las imágenes de referencia que tengas. Por Discord respondo más rápido."],
    c_copy:["Copy Discord user","Copiar usuario de Discord"], c_ok:["Copied","Copiado"], c_mail:["Email","Email"],
    f_a:["Open to commissions and long-term work","Disponible para comisiones y trabajos largos"], f_p:["Privacy policy","Política de privacidad"],
    b_prev:["Previous","Anterior"], b_next:["Next","Siguiente"], b_close:["Close","Cerrar"]
  }
};
