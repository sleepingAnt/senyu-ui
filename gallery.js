(() => {
  // src/locale.js
  var languages = Object.freeze({
    "zh-CN": "\u7B80\u4F53\u4E2D\u6587",
    en: "English",
    ja: "\u65E5\u672C\u8A9E",
    ko: "\uD55C\uAD6D\uC5B4",
    fr: "Fran\xE7ais",
    de: "Deutsch",
    es: "Espa\xF1ol"
  });
  var tags = Object.keys(languages);
  function resolveLocale(tag) {
    const base = String(tag).trim().toLowerCase().split(/[-_]/)[0];
    return tags.find((key) => key.split("-")[0] === base) || "zh-CN";
  }
  var locale = resolveLocale(globalThis.document?.documentElement.lang);
  function catalog(source) {
    const rows = /* @__PURE__ */ new Map();
    for (const line of source.trim().split("\n")) {
      const row = line.trim().split("|");
      if (row.length !== tags.length || row.some((word) => !word) || rows.has(row[0]))
        throw Error("Invalid translation row: " + line);
      rows.set(row[0], row);
    }
    return (key, language2 = locale) => rows.get(key)?.[tags.indexOf(language2)] ?? key;
  }

  // site/words.js
  var words = /* @__PURE__ */ catalog(`
\u68EE\u8BED|Senyu|\u68EE\u306E\u97F3|\uC232\uC758 \uC18C\uB9AC|Senyu|Senyu|Senyu
\u68EE\u8BED UI|Senyu UI|\u68EE\u306E\u97F3 UI|\uC232\uC758 \uC18C\uB9AC UI|Senyu UI|Senyu UI|Senyu UI
\u68EE\u8BED UI \u9996\u9875|Senyu UI home|\u30DB\u30FC\u30E0|\uD648|Accueil|Startseite|Inicio
\u4E3B\u5BFC\u822A|Main navigation|\u30E1\u30A4\u30F3\u30CA\u30D3|\uC8FC \uBA54\uB274|Navigation principale|Hauptmen\xFC|Men\xFA principal
\u7EC4\u4EF6\u56FE\u9274|Components|\u30B3\u30F3\u30DD\u30FC\u30CD\u30F3\u30C8|\uCEF4\uD3EC\uB10C\uD2B8|Composants|Komponenten|Componentes
\u8BBE\u8BA1\u89C4\u8303|Design guide|\u30C7\u30B6\u30A4\u30F3\u30AC\u30A4\u30C9|\uB514\uC790\uC778 \uAC00\uC774\uB4DC|Guide de design|Designleitfaden|Gu\xEDa de dise\xF1o
\u6211\u7684\u6536\u85CF|Favorites|\u304A\u6C17\u306B\u5165\u308A|\uC990\uACA8\uCC3E\uAE30|Favoris|Favoriten|Favoritos
\u81EA\u7136\u63A7\u4EF6\u56FE\u9274|Nature UI Gallery|\u81EA\u7136\u306E UI \u56F3\u9451|\uC790\uC5F0 UI \uB3C4\uAC10|Galerie nature|Naturgalerie|Galer\xEDa natural
\u4E00\u5957\u968F\u5730\u57DF\u4E0E\u56DB\u5B63\u53D8\u5316\u7684\u81EA\u7136\u4EA4\u4E92\u7EC4\u4EF6\u5E93|Interactive components that change with habitats and seasons|\u98A8\u571F\u3068\u56DB\u5B63\u306B\u5FDC\u3058\u3066\u5909\u5316\u3059\u308B UI \u30E9\u30A4\u30D6\u30E9\u30EA|\uC9C0\uC5ED\uACFC \uACC4\uC808\uC5D0 \uB530\uB77C \uBCC0\uD558\uB294 \uC790\uC5F0 \uC18D \uCEF4\uD3EC\uB10C\uD2B8|Des composants au rythme des milieux et des saisons|Komponenten im Wandel der Landschaften und Jahreszeiten|Controles que cambian con el h\xE1bitat y las estaciones
\u4ECE\u6797\u95F4\u53D6\u8272\uFF0C\u4EE5\u8349\u6728\u7684\u751F\u957F\u8282\u594F\u56DE\u5E94\u89E6\u78B0|Forest colors and motion inspired by growing plants|\u68EE\u306E\u8272\u3068\u8349\u6728\u306E\u52D5\u304D\u306B\u5B66\u3076|\uC232\uC758 \uC0C9\uACFC \uC2DD\uBB3C\uC758 \uC6C0\uC9C1\uC784\uC744 \uB2F4\uC740 \uB514\uC790\uC778|Couleurs et gestes inspir\xE9s des plantes|Farben und Bewegungen aus der Pflanzenwelt|Colores y gestos inspirados en las plantas
\u628A\u559C\u6B22\u7684\u81EA\u7136\u63A7\u4EF6\uFF0C\u6536\u8FDB\u81EA\u5DF1\u7684\u56FE\u9274|Keep your favorite components together|\u597D\u304D\u306A\u90E8\u54C1\u3092\u81EA\u5206\u3060\u3051\u306E\u56F3\u9451\u306B|\uC88B\uC544\uD558\uB294 \uCEF4\uD3EC\uB10C\uD2B8\uB97C \uBAA8\uC544 \uBCF4\uC138\uC694|Retrouvez ici vos composants pr\xE9f\xE9r\xE9s|Hier findest du deine Lieblingskomponenten|Re\xFAne aqu\xED tus componentes favoritos
\u52A8\u6548|Motion|\u52D5\u304D|\uB3D9\uC791|Animations|Animation|Animaci\xF3n
\u4EA4\u4E92\u52A8\u6548|Toggle motion|\u30A2\u30CB\u30E1\u30FC\u30B7\u30E7\u30F3\u5207\u66FF|\uC560\uB2C8\uBA54\uC774\uC158 \uC804\uD658|Activer les animations|Animation umschalten|Alternar animaciones
\u5DF2\u8DDF\u968F\u7CFB\u7EDF\u51CF\u5C11\u52A8\u6001\u6548\u679C|Reduced motion enabled by system|\u30B7\u30B9\u30C6\u30E0\u306E\u52D5\u304D\u3092\u6E1B\u3089\u3059\u8A2D\u5B9A\u304C\u6709\u52B9\u3067\u3059|\uC2DC\uC2A4\uD15C \uB3D9\uC791 \uC904\uC774\uAE30 \uC801\uC6A9\uB428|Animations r\xE9duites par le syst\xE8me|Bewegung vom System reduziert|Movimiento reducido por el sistema
\u5207\u6362\u591C\u95F4\u6A21\u5F0F|Dark mode|\u30C0\u30FC\u30AF\u30E2\u30FC\u30C9|\uB2E4\uD06C \uBAA8\uB4DC|Mode sombre|Dunkelmodus|Modo oscuro
\u5207\u6362\u65E5\u95F4\u6A21\u5F0F|Light mode|\u30E9\u30A4\u30C8\u30E2\u30FC\u30C9|\uB77C\uC774\uD2B8 \uBAA8\uB4DC|Mode clair|Heller Modus|Modo claro
\u8BED\u8A00|Language|\u8A00\u8A9E|\uC5B8\uC5B4|Langue|Sprache|Idioma
\u5207\u6362\u573A\u666F|Habitat|\u751F\u606F\u74B0\u5883|\uC11C\uC2DD\uC9C0|Milieu|Lebensraum|H\xE1bitat
\u5207\u6362\u5B63\u8282|Season|\u5B63\u7BC0|\uACC4\uC808|Saison|Jahreszeit|Estaci\xF3n
\u4EA4\u4E92\u7EC4\u4EF6|Interactive components|\u64CD\u4F5C\u3067\u304D\u308B\u90E8\u54C1|\uB300\uD654\uD615 \uCEF4\uD3EC\uB10C\uD2B8|Composants interactifs|Interaktive Elemente|Controles interactivos
\u7EC4\u4EF6\u5206\u7C7B|Categories|\u5206\u985E|\uBD84\uB958|Cat\xE9gories|Kategorien|Categor\xEDas
\u5168\u90E8\u7EC4\u4EF6|All|\u3059\u3079\u3066|\uC804\uCCB4|Tous|Alle|Todos
\u57FA\u7840\u64CD\u4F5C|Basics|\u57FA\u672C\u64CD\u4F5C|\uAE30\uBCF8 \uB3D9\uC791|Bases|Grundlagen|B\xE1sicos
\u8868\u5355\u8F93\u5165|Forms|\u30D5\u30A9\u30FC\u30E0|\uC591\uC2DD|Formulaires|Formulare|Formularios
\u5BFC\u822A|Navigation|\u30CA\u30D3|\uD0D0\uC0C9|Navigation|Navigation|Navegaci\xF3n
\u6570\u636E\u5C55\u793A|Data|\u30C7\u30FC\u30BF|\uB370\uC774\uD130|Donn\xE9es|Daten|Datos
\u53CD\u9988|Feedback|\u30D5\u30A3\u30FC\u30C9\u30D0\u30C3\u30AF|\uD53C\uB4DC\uBC31|Retours|Feedback|Avisos
\u641C\u7D22\u7EC4\u4EF6|Search components|\u90E8\u54C1\u3092\u691C\u7D22|\uCEF4\uD3EC\uB10C\uD2B8 \uAC80\uC0C9|Rechercher|Suchen|Buscar
\u6E05\u7A7A\u641C\u7D22|Clear search|\u691C\u7D22\u3092\u6D88\u53BB|\uAC80\uC0C9\uC5B4 \uC9C0\uC6B0\uAE30|Effacer la recherche|Suche l\xF6schen|Borrar b\xFAsqueda
\u5173\u95ED\u8BE6\u60C5|Close details|\u8A73\u7D30\u3092\u9589\u3058\u308B|\uC0C1\uC138 \uB2EB\uAE30|Fermer les d\xE9tails|Details schlie\xDFen|Cerrar detalles
\u4EFB\u52A1\u72B6\u6001|Task status|\u30BF\u30B9\u30AF\u306E\u72B6\u614B|\uC791\uC5C5 \uC0C1\uD0DC|\xC9tat de la t\xE2che|Aufgabenstatus|Estado de la tarea
\u8FDB\u884C\u4E2D|In progress|\u9032\u884C\u4E2D|\uC9C4\uD589 \uC911|En cours|L\xE4uft|En curso
\u603B\u91CF\u672A\u77E5|Indeterminate|\u4E0D\u5B9A|\uC804\uCCB4\uB7C9 \uBBF8\uC815|Ind\xE9termin\xE9|Unbestimmt|Indeterminado
\u7EC4\u4EF6\u7528\u6CD5|Usage|\u4F7F\u3044\u65B9|\uC0AC\uC6A9\uBC95|Utilisation|Verwendung|Uso
\u5F15\u5165 nature.css \u548C nature.js \u5373\u53EF\u4F7F\u7528\uFF0C\u56FE\u5F62\u7531\u4EE3\u7801\u5B9E\u65F6\u7ED8\u5236\u3002|Include nature.css and nature.js. All artwork is drawn in code.|nature.css \u3068 nature.js \u3092\u8AAD\u307F\u8FBC\u3080\u3068\u3001\u30B3\u30FC\u30C9\u3067\u56F3\u5F62\u304C\u63CF\u753B\u3055\u308C\u307E\u3059\u3002|nature.css\uC640 nature.js\uB97C \uBD88\uB7EC\uC624\uBA74 \uCF54\uB4DC\uB85C \uADF8\uB9BC\uC744 \uADF8\uB9BD\uB2C8\uB2E4.|Ajoutez nature.css et nature.js. Le code dessine tous les motifs.|Binde nature.css und nature.js ein. Alle Motive entstehen im Code.|Incluye nature.css y nature.js. El c\xF3digo dibuja todos los gr\xE1ficos.
\u56DE\u5230\u9876\u90E8|Back to top|\u5148\u982D\u306B\u623B\u308B|\uB9E8 \uC704\uB85C|Haut de page|Nach oben|Volver arriba
\u9884\u89C8\u4E0E\u7528\u6CD5|Preview and usage|\u30D7\u30EC\u30D3\u30E5\u30FC\u3068\u4F7F\u3044\u65B9|\uBBF8\uB9AC\uBCF4\uAE30 \uBC0F \uC0AC\uC6A9\uBC95|Aper\xE7u et utilisation|Vorschau und Nutzung|Vista previa y uso
\u53D6\u6D88\u6536\u85CF|Remove from favorites|\u304A\u6C17\u306B\u5165\u308A\u304B\u3089\u5916\u3059|\uC990\uACA8\uCC3E\uAE30 \uD574\uC81C|Retirer des favoris|Aus Favoriten entfernen|Quitar de favoritos
\u6536\u85CF|Add to favorites|\u304A\u6C17\u306B\u5165\u308A\u306B\u8FFD\u52A0|\uC990\uACA8\uCC3E\uAE30 \uCD94\uAC00|Ajouter aux favoris|Zu Favoriten hinzuf\xFCgen|A\xF1adir a favoritos
\u8FD8\u6CA1\u6709\u6536\u85CF|No favorites yet|\u304A\u6C17\u306B\u5165\u308A\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093|\uC990\uACA8\uCC3E\uAE30\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4|Aucun favori|Noch keine Favoriten|Sin favoritos
\u6CA1\u6709\u627E\u5230\u76F8\u5173\u7EC4\u4EF6|No matching components|\u8A72\u5F53\u3059\u308B\u90E8\u54C1\u304C\u3042\u308A\u307E\u305B\u3093|\uAC80\uC0C9 \uACB0\uACFC\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4|Aucun composant trouv\xE9|Keine Treffer|Sin resultados
\u70B9\u51FB\u7EC4\u4EF6\u53F3\u4E0A\u89D2\u7684\u7231\u5FC3\uFF0C\u5C31\u80FD\u5728\u8FD9\u91CC\u627E\u5230\u5B83\u3002|Select the heart on a card to save it here.|\u30AB\u30FC\u30C9\u306E\u30CF\u30FC\u30C8\u3092\u62BC\u3057\u3066\u4FDD\u5B58\u3057\u307E\u3059\u3002|\uCE74\uB4DC\uC758 \uD558\uD2B8\uB97C \uB204\uB974\uBA74 \uC5EC\uAE30\uC5D0 \uC800\uC7A5\uB429\uB2C8\uB2E4.|Cliquez sur le c\u0153ur pour enregistrer un composant.|Mit dem Herz speicherst du eine Komponente hier.|Pulsa el coraz\xF3n de una tarjeta para guardarla.
\u8BD5\u8BD5\u5176\u4ED6\u5173\u952E\u8BCD\uFF0C\u6216\u5207\u6362\u7EC4\u4EF6\u5206\u7C7B\u3002|Try another keyword or category.|\u5225\u306E\u8A9E\u53E5\u3084\u5206\u985E\u3092\u304A\u8A66\u3057\u304F\u3060\u3055\u3044\u3002|\uB2E4\uB978 \uAC80\uC0C9\uC5B4\uB098 \uBD84\uB958\uB97C \uC120\uD0DD\uD558\uC138\uC694.|Essayez un autre mot ou une autre cat\xE9gorie.|Versuche eine andere Suche oder Kategorie.|Prueba otra palabra o categor\xEDa.
\u6D4F\u89C8\u56FE\u9274|Browse gallery|\u56F3\u9451\u3092\u898B\u308B|\uB3C4\uAC10 \uBCF4\uAE30|Voir la galerie|Galerie \xF6ffnen|Ver galer\xEDa
\u6E05\u9664\u7B5B\u9009|Clear filters|\u7D5E\u308A\u8FBC\u307F\u3092\u89E3\u9664|\uD544\uD130 \uD574\uC81C|Effacer les filtres|Filter l\xF6schen|Quitar filtros
\u590D\u5236\u4EE3\u7801|Copy code|\u30B3\u30FC\u30C9\u3092\u30B3\u30D4\u30FC|\uCF54\uB4DC \uBCF5\uC0AC|Copier le code|Code kopieren|Copiar c\xF3digo
\u5DF2\u590D\u5236|Copied|\u30B3\u30D4\u30FC\u6E08\u307F|\uBCF5\uC0AC\uB428|Copi\xE9|Kopiert|Copiado
\u4EE3\u7801\u5DF2\u9009\u4E2D\uFF0C\u8BF7\u6309\u590D\u5236\u5FEB\u6377\u952E|Code selected. Use the copy shortcut.|\u30B3\u30FC\u30C9\u3092\u9078\u629E\u3057\u307E\u3057\u305F\u3002\u30B3\u30D4\u30FC\u3057\u3066\u304F\u3060\u3055\u3044\u3002|\uC120\uD0DD\uD55C \uCF54\uB4DC\uB97C \uBCF5\uC0AC\uD558\uC138\uC694.|Code s\xE9lectionn\xE9. Utilisez le raccourci de copie.|Code markiert. Mit Tastenk\xFCrzel kopieren.|C\xF3digo seleccionado. Usa el atajo para copiar.
\u6625|Spring|\u6625|\uBD04|Printemps|Fr\xFChling|Primavera
\u590F|Summer|\u590F|\uC5EC\uB984|\xC9t\xE9|Sommer|Verano
\u79CB|Autumn|\u79CB|\uAC00\uC744|Automne|Herbst|Oto\xF1o
\u51AC|Winter|\u51AC|\uACA8\uC6B8|Hiver|Winter|Invierno
\u6E29\u5E26\u680E\u6797|Oak woods|\u30CA\u30E9\u306E\u68EE|\uCC38\uB098\uBB34 \uC232|Ch\xEAnaie|Eichenwald|Robledal
\u70ED\u5E26\u96E8\u6797|Rainforest|\u71B1\u5E2F\u96E8\u6797|\uC5F4\uB300 \uC6B0\uB9BC|For\xEAt tropicale|Regenwald|Selva tropical
\u4ED9\u4EBA\u638C\u8352\u6F20|Cactus desert|\u30B5\u30DC\u30C6\u30F3\u7802\u6F20|\uC120\uC778\uC7A5 \uC0AC\uB9C9|D\xE9sert de cactus|Kakteenw\xFCste|Desierto de cactus
\u6C5F\u5357\u8377\u5858|Lotus pond|\u84EE\u6C60|\uC5F0\uAF43 \uC5F0\uBABB|\xC9tang de lotus|Lotusteich|Estanque de lotos
\u6BDB\u7AF9\u6797|Bamboo grove|\u5B5F\u5B97\u7AF9\u6797|\uB300\uB098\uBB34 \uC232|Bambouseraie|Bambushain|Bambusal
\u5317\u65B9\u9488\u53F6\u6797|Boreal forest|\u5317\u65B9\u91DD\u8449\u6A39\u6797|\uBD81\uBC29 \uCE68\uC5FD\uC218\uB9BC|For\xEAt bor\xE9ale|Taiga|Bosque boreal
\u5730\u4E2D\u6D77\u704C\u4E1B|Mediterranean scrub|\u5730\u4E2D\u6D77\u306E\u4F4E\u6728\u6797|\uC9C0\uC911\uD574 \uAD00\uBAA9\uC9C0|Maquis|Macchie|Matorral mediterr\xE1neo
\u786C\u53F6\u6797|Eucalypt woods|\u30E6\u30FC\u30AB\u30EA\u6797|\uC720\uCE7C\uB9BD\uD22C\uC2A4 \uC232|Eucalyptus|Eukalyptuswald|Eucaliptal
\u9AD8\u8349\u8349\u539F|Tallgrass prairie|\u9AD8\u8349\u8349\u539F|\uD0A4 \uD070 \uD480 \uCD08\uC6D0|Prairie haute|Hochgraspr\xE4rie|Pradera alta
\u7A00\u6811\u8349\u539F|Savanna|\u30B5\u30D0\u30F3\u30CA|\uC0AC\uBC14\uB098|Savane|Savanne|Sabana
\u6D77\u5CB8\u96FE\u6C99\u6F20|Fog desert|\u9727\u306E\u7802\u6F20|\uC548\uAC1C \uC0AC\uB9C9|D\xE9sert brumeux|Nebelw\xFCste|Desierto de niebla
\u6781\u5730\u82D4\u539F|Tundra|\u30C4\u30F3\u30C9\u30E9|\uD230\uB4DC\uB77C|Toundra|Tundra|Tundra
\u9AD8\u5C71\u8349\u7538|Alpine meadow|\u9AD8\u5C71\u8349\u539F|\uACE0\uC0B0 \uCD08\uC6D0|Prairie alpine|Almwiese|Prado alpino
\u6D2A\u6CDB\u5E73\u539F|Floodplain|\u6C3E\u6FEB\u539F|\uBC94\uB78C\uC6D0|Plaine inondable|Flussaue|Llanura aluvial
\u6F6E\u95F4\u7EA2\u6811\u6797|Mangroves|\u30DE\u30F3\u30B0\u30ED\u30FC\u30D6|\uB9F9\uADF8\uB85C\uBE0C|Mangrove|Mangroven|Manglar
\u5DE8\u85FB\u68EE\u6797|Kelp forest|\u6D77\u85FB\u306E\u68EE|\uB2E4\uC2DC\uB9C8 \uC232|For\xEAt de kelp|Tangwald|Bosque de algas
\u6B63\u6587|Text|\u672C\u6587|\uBCF8\uBB38|Texte|Text|Texto
\u5F3A\u8C03|Accent|\u5F37\u8ABF|\uAC15\uC870|Accent|Akzent|\xC9nfasis
\u70B9\u7F00|Highlight|\u5DEE\u3057\u8272|\uD3EC\uC778\uD2B8|D\xE9tail|Detail|Detalle
\u7EB8\u8272|Paper|\u7D19|\uC885\uC774|Papier|Papier|Papel
\u5361\u7247|Card|\u30AB\u30FC\u30C9|\uCE74\uB4DC|Carte|Karte|Tarjeta
\u8FB9\u7EBF|Border|\u5883\u754C\u7DDA|\uD14C\uB450\uB9AC|Contour|Rand|Borde
\u590D\u5236\u8272\u503C|Copy color|\u8272\u3092\u30B3\u30D4\u30FC|\uC0C9 \uBCF5\uC0AC|Copier la couleur|Farbe kopieren|Copiar color
\u5DF2\u590D\u5236\u8272\u503C|Color copied|\u8272\u3092\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F|\uC0C9 \uBCF5\uC0AC\uB428|Couleur copi\xE9e|Farbe kopiert|Color copiado
\u5DF2\u9009\u4E2D\u8272\u503C|Color selected|\u8272\u3092\u9078\u629E\u3057\u307E\u3057\u305F|\uC0C9 \uC120\uD0DD\uB428|Couleur choisie|Farbe gew\xE4hlt|Color elegido
\u751F\u6001\u8C03\u7814|Ecology notes (Chinese)|\u751F\u614B\u8ABF\u67FB\uFF08\u4E2D\u56FD\u8A9E\uFF09|\uC0DD\uD0DC \uC870\uC0AC(\uC911\uAD6D\uC5B4)|\xC9tude (chinois)|Studie (Chinesisch)|Estudio (chino)
\u4E0B\u8F7D\u7EC4\u4EF6\u5E93|Download kit|\u30C0\u30A6\u30F3\u30ED\u30FC\u30C9|\uB2E4\uC6B4\uB85C\uB4DC|T\xE9l\xE9charger|Herunterladen|Descargar
\u4F53\u9A8C\u5168\u90E8\u7EC4\u4EF6|Explore all|\u3059\u3079\u3066\u8A66\u3059|\uC804\uCCB4 \uBCF4\uAE30|Tout explorer|Alle ansehen|Explorar
\u4E3B\u9898\u914D\u8272|Palette|\u914D\u8272|\uC0C9\uC0C1|Palette|Farbpalette|Paleta
\u70B9\u51FB\u8272\u5757\u590D\u5236\u8272\u503C\u3002|Tap a swatch to copy its color.|\u8272\u3092\u62BC\u3057\u3066\u30B3\u30D4\u30FC\u3057\u307E\u3059\u3002|\uC0C9\uC744 \uB20C\uB7EC \uBCF5\uC0AC\uD558\uC138\uC694.|Cliquez pour copier une couleur.|Zum Kopieren eine Farbe w\xE4hlen.|Pulsa un color para copiarlo.
\u4EA4\u4E92\u8282\u594F|Motion|\u52D5\u304D|\uB3D9\uC791|Mouvement|Bewegung|Movimiento
\u8F7B\u89E6|Tap|\u30BF\u30C3\u30D7|\uD130\uCE58|Appui|Tippen|Tocar
\u56DE\u5F39|Spring|\u53CD\u767A|\uD0C4\uC131|Rebond|Federn|Rebote
\u5C55\u7FC5|Wings|\u7FBD\u3070\u305F\u304D|\uB0A0\uAC2F\uC9D3|Ailes|Fl\xFCgel|Alas
\u8212\u5C55|Bloom|\u958B\u82B1|\uAC1C\uD654|Floraison|Bl\xFCte|Floraci\xF3n
\u5FEB\u901F\u63A5\u5165|Quick start|\u59CB\u3081\u65B9|\uC2DC\uC791\uD558\uAE30|D\xE9marrage|Einstieg|Inicio r\xE1pido
\u7B80\u4ECB|42 custom elements and 44 interactive examples across 16 habitats and four seasons.|16 \u306E\u74B0\u5883\u3068\u56DB\u5B63\u3092\u821E\u53F0\u306B\u3057\u305F 42 \u306E\u30AB\u30B9\u30BF\u30E0\u8981\u7D20\u3068 44 \u306E\u64CD\u4F5C\u4F8B\u3002|16\uAC1C \uC11C\uC2DD\uC9C0\uC640 \uC0AC\uACC4\uC808\uC5D0 \uB9DE\uCD98 42\uAC1C \uC0AC\uC6A9\uC790 \uC815\uC758 \uC694\uC18C\uC640 44\uAC1C \uC608\uC81C\uC785\uB2C8\uB2E4.|42 \xE9l\xE9ments personnalis\xE9s et 44 exemples pour 16 milieux et quatre saisons.|42 eigene Elemente und 44 Beispiele in 16 Lebensr\xE4umen und vier Jahreszeiten.|42 elementos y 44 ejemplos en 16 h\xE1bitats y cuatro estaciones.
\u52A8\u6548\u8BF4\u660E|Tap a leaf, flip the ladybug switch or open a flower. Turn off motion for instant changes.|\u8449\u3092\u62BC\u3059\u3001\u30C6\u30F3\u30C8\u30A6\u30E0\u30B7\u3092\u52D5\u304B\u3059\u3001\u82B1\u3092\u54B2\u304B\u305B\u308B\u3002\u52D5\u304D\u3092\u5207\u308B\u3068\u5373\u5EA7\u306B\u5207\u308A\u66FF\u308F\u308A\u307E\u3059\u3002|\uC78E\uC744 \uB204\uB974\uACE0 \uBB34\uB2F9\uBC8C\uB808\uB97C \uC62E\uACA8 \uAF43\uC744 \uD53C\uC6CC \uBCF4\uC138\uC694. \uB3D9\uC791\uC744 \uB044\uBA74 \uC989\uC2DC \uBC14\uB01D\uB2C8\uB2E4.|Appuyez sur une feuille ou faites \xE9clore une fleur. D\xE9sactivez les animations pour une r\xE9ponse imm\xE9diate.|Dr\xFCcke ein Blatt oder \xF6ffne eine Bl\xFCte. Ohne Animation wechseln die Zust\xE4nde sofort.|Pulsa una hoja o abre una flor. Desactiva el movimiento para cambios inmediatos.
\u63A5\u5165\u8BF4\u660E|Unzip the kit and place nature.css and nature.js beside your page. This example follows the current habitat and season.|\u5C55\u958B\u3057\u305F nature.css \u3068 nature.js \u3092\u30DA\u30FC\u30B8\u3068\u540C\u3058\u5834\u6240\u306B\u7F6E\u304D\u307E\u3059\u3002\u4F8B\u306B\u306F\u4ECA\u306E\u74B0\u5883\u3068\u5B63\u7BC0\u304C\u53CD\u6620\u3055\u308C\u307E\u3059\u3002|\uC555\uCD95\uC744 \uD480\uACE0 nature.css\uC640 nature.js\uB97C \uD398\uC774\uC9C0 \uC606\uC5D0 \uB461\uB2C8\uB2E4. \uC608\uC81C\uC5D0 \uD604\uC7AC \uD658\uACBD\uACFC \uACC4\uC808\uC774 \uBC18\uC601\uB429\uB2C8\uB2E4.|Placez nature.css et nature.js \xE0 c\xF4t\xE9 de la page. L\u2019exemple reprend le milieu et la saison.|Lege nature.css und nature.js neben die Seite. Das Beispiel \xFCbernimmt Lebensraum und Jahreszeit.|Coloca nature.css y nature.js junto a la p\xE1gina. El ejemplo usa el h\xE1bitat y la estaci\xF3n actuales.
\u4E8B\u4EF6\u8BF4\u660E|Read value or checked. Listen for input while editing and change when confirmed.|value \u3068 checked \u3067\u72B6\u614B\u3092\u53D6\u5F97\u3057\u307E\u3059\u3002\u7DE8\u96C6\u4E2D\u306F input\u3001\u78BA\u5B9A\u6642\u306F change \u3092\u76E3\u8996\u3057\u307E\u3059\u3002|value\uC640 checked\uB85C \uC0C1\uD0DC\uB97C \uC77D\uACE0 \uD3B8\uC9D1 \uC911\uC5D0\uB294 input, \uD655\uC815 \uC2DC\uC5D0\uB294 change\uB97C \uC218\uC2E0\uD558\uC138\uC694.|Lisez value ou checked. \xC9coutez input pendant la saisie et change \xE0 la validation.|Lies value oder checked aus. input meldet \xC4nderungen, change die Best\xE4tigung.|Consulta value o checked. Escucha input durante la edici\xF3n y change al confirmar.
`);
  var demo = /* @__PURE__ */ catalog(`
\u786E\u8BA4|OK|\u6C7A\u5B9A|\uD655\uC778|Valider|OK|Aceptar
\u53D6\u6D88|Cancel|\u53D6\u6D88|\uCDE8\uC18C|Annuler|Abbruch|Cancelar
\u6668\u5149|Morning light|\u671D\u65E5|\uC544\uCE68 \uD587\uC0B4|Aube|Morgenlicht|Amanecer
\u665A\u98CE|Evening breeze|\u591C\u98A8|\uC800\uB141 \uBC14\uB78C|Brise du soir|Abendwind|Brisa nocturna
\u4E3A\u690D\u7269\u53D6\u4E2A\u540D\u5B57|Name a plant|\u690D\u7269\u306B\u540D\u524D\u3092\u4ED8\u3051\u308B|\uC2DD\uBB3C \uC774\uB984 \uC9D3\uAE30|Nom de la plante|Pflanze benennen|Nombre de la planta
\u89C2\u6D4B\u5730\u70B9|Field site|\u89B3\u5BDF\u5834\u6240|\uAD00\uCC30 \uC7A5\uC18C|Site d\u2019observation|Beobachtungsort|Lugar de observaci\xF3n
\u5C71\u8C37\u6EAA\u8FB9|Valley stream|\u8C37\u5DDD|\uACC4\uACE1|Ruisseau|Bach im Tal|Arroyo
\u6797\u95F4\u7A7A\u5730|Clearing|\u68EE\u306E\u5E83\u5834|\uC232\uC18D \uACF5\uD130|Clairi\xE8re|Lichtung|Claro del bosque
\u6E56\u5FC3\u5C0F\u5C9B|Lake island|\u6E56\u306E\u5C0F\u5CF6|\uD638\uC218 \uC12C|\xCElot du lac|Seeinsel|Isla del lago
\u89C2\u5BDF\u65E5\u671F|Date of visit|\u89B3\u5BDF\u65E5|\uAD00\uCC30\uC77C|Date de visite|Beobachtungstag|Fecha de visita
\u641C\u7D22\u690D\u7269|Search plants|\u690D\u7269\u3092\u691C\u7D22|\uC2DD\uBB3C \uAC80\uC0C9|Chercher une plante|Pflanze suchen|Buscar plantas
\u94F6\u674F|Ginkgo|\u9280\u674F|\uC740\uD589|Ginkgo|Ginkgo|Ginkgo
\u94F6\u83B2\u82B1|Anemone|\u30A2\u30CD\u30E2\u30CD|\uC544\uB124\uBAA8\uB124|An\xE9mone|Anemone|An\xE9mona
\u96EA\u677E|Cedar|\u30D2\u30DE\u30E9\u30E4\u30B9\u30AE|\uC0BC\uB098\uBB34|C\xE8dre|Zeder|Cedro
\u7EA2\u67AB|Red maple|\u7D05\u8449|\uB2E8\uD48D|\xC9rable rouge|Rotahorn|Arce rojo
\u9752\u82D4|Moss|\u82D4|\uC774\uB07C|Mousse|Moos|Musgo
\u8BB0\u5F55\u6B64\u523B\u7684\u98CE\u666F\u2026|Describe the view\u2026|\u4ECA\u306E\u98A8\u666F\u3092\u8A18\u9332\u2026|\uC9C0\uAE08 \uD48D\uACBD\uC744 \uAE30\uB85D\uD558\uC138\uC694\u2026|D\xE9crivez le paysage\u2026|Landschaft beschreiben\u2026|Describe el paisaje\u2026
\u91C7\u96C6\u7269|Specimens|\u63A1\u96C6\u7269|\uCC44\uC9D1\uBB3C|Sp\xE9cimens|Fundst\xFCcke|Muestras
\u53F6\u7247|Leaf|\u8449|\uC78E|Feuille|Blatt|Hoja
\u82B1\u74E3|Petal|\u82B1\u3073\u3089|\uAF43\uC78E|P\xE9tale|Bl\xFCtenblatt|P\xE9talo
\u679C\u5B9E|Fruit|\u5B9F|\uC5F4\uB9E4|Fruit|Frucht|Fruto
\u79CD\u5B50|Seed|\u7A2E|\uC528\uC557|Graine|Samen|Semilla
\u82D4\u85D3|Moss|\u30B3\u30B1|\uC774\uB07C|Mousse|Moos|Musgo
\u9009\u62E9\u751F\u5883|Select habitat|\u74B0\u5883\u3092\u9078\u629E|\uC11C\uC2DD\uC9C0 \uC120\uD0DD|Choisir un milieu|Lebensraum w\xE4hlen|Elige un h\xE1bitat
\u5C71\u5730|Mountains|\u5C71\u5730|\uC0B0\uC9C0|Montagne|Berge|Monta\xF1a
\u9488\u53F6\u6797|Conifers|\u91DD\u8449\u6A39\u6797|\uCE68\uC5FD\uC218\uB9BC|Conif\xE8res|Nadelwald|Con\xEDferas
\u6E7F\u5730|Wetlands|\u6E7F\u5730|\uC2B5\uC9C0|Zone humide|Feuchtgebiet|Humedal
\u8377\u5858|Lotus pond|\u84EE\u6C60|\uC5F0\uBABB|\xC9tang|Lotusteich|Estanque
\u7EA2\u6811\u6797|Mangroves|\u30DE\u30F3\u30B0\u30ED\u30FC\u30D6|\uB9F9\uADF8\uB85C\uBE0C|Mangrove|Mangroven|Manglar
\u6D77\u6D0B|Ocean|\u6D77|\uBC14\uB2E4|Oc\xE9an|Meer|Oc\xE9ano
\u89C2\u5BDF\u5468\u671F|Observation period|\u89B3\u5BDF\u671F\u9593|\uAD00\uCC30 \uAE30\uAC04|P\xE9riode|Zeitraum|Periodo
\u51FA\u53D1\u65F6\u95F4|Departure time|\u51FA\u767A\u6642\u523B|\uCD9C\uBC1C \uC2DC\uAC04|D\xE9part|Abfahrt|Salida
\u6807\u8BB0\u8272|Marker color|\u30DE\u30FC\u30AB\u30FC\u8272|\uD45C\uC2DC \uC0C9|Couleur|Markierfarbe|Color
\u8F93\u5165\u793A\u4F8B\u5BC6\u7801|Demo password|\u30B5\u30F3\u30D7\u30EB\u30D1\u30B9\u30EF\u30FC\u30C9|\uC608\uC2DC \uBE44\uBC00\uBC88\uD638|Mot de passe fictif|Testpasswort|Clave de prueba
\u516D\u4F4D\u9A8C\u8BC1\u7801|Six-digit code|6 \u6841\u306E\u30B3\u30FC\u30C9|6\uC790\uB9AC \uCF54\uB4DC|Code \xE0 six chiffres|Sechsstelliger Code|C\xF3digo de seis cifras
\u5C71\u8336|Camellia|\u693F|\uB3D9\uBC31|Cam\xE9lia|Kamelie|Camelia
\u767D\u6866|Birch|\u767D\u6A3A|\uC790\uC791|Bouleau|Birke|Abedul
\u680E\u6811|Oak|\u30CA\u30E9|\uCC38\uB098\uBB34|Ch\xEAne|Eiche|Roble
\u9009\u62E9\u89C2\u5BDF\u8BB0\u5F55|Choose field notes|\u8A18\u9332\u3092\u9078\u629E|\uAE30\uB85D \uC120\uD0DD|Choisir un relev\xE9|Notizen ausw\xE4hlen|Elegir registro
\u9636\u6BB5|Stage|\u6BB5\u968E|\uB2E8\uACC4|Stade|Phase|Etapa
\u840C\u82BD|Bud|\u82BD|\uC2F9|Germe|Keim|Brote
\u5F00\u82B1|Bloom|\u958B\u82B1|\uAF43|Fleur|Bl\xFCte|Flor
\u7ED3\u679C|Fruit|\u7D50\u5B9F|\uC5F4\uB9E4|Fruit|Frucht|Fruto
\u4E09\u6708|Mar|3\u6708|3\uC6D4|Mars|M\xE4rz|Mar
\u56DB\u6708|Apr|4\u6708|4\uC6D4|Avril|April|Abr
\u4E5D\u6708|Sep|9\u6708|9\uC6D4|Sept.|Sept.|Sep
\u5E7C\u82BD\u7834\u571F|Shoots emerge|\u82BD\u304C\u51FA\u308B|\uC0C8\uC2F9\uC774 \uB3CB\uC544\uC694|Premi\xE8res pousses|Erste Triebe|Primeros brotes
\u82B1\u5E8F\u8212\u5C55|Flowers open|\u82B1\u304C\u958B\u304F|\uAF43\uC774 \uD3B4\uC694|Floraison|Bl\xFCtezeit|Floraci\xF3n
\u679C\u5B9E\u6210\u719F|Fruit ripens|\u5B9F\u304C\u719F\u3059|\uC5F4\uB9E4\uAC00 \uC775\uC5B4\uC694|Fruits m\xFBrs|Reife Fr\xFCchte|Frutos maduros
\u82B1\u671F\u5C06\u81F3\uFF0C\u8BB0\u5F97\u590D\u8BBF|Visit again at bloom time.|\u958B\u82B1\u6642\u671F\u306B\u307E\u305F\u6765\u3066\u306D\u3002|\uAF43\uC774 \uD544 \uB54C \uB2E4\uC2DC \uC624\uC138\uC694.|Revenez \xE0 la floraison.|Zur Bl\xFCte wiederkommen.|Vuelve en floraci\xF3n.
\u5FAE\u98CE|Breeze|\u305D\u3088\u98A8|\uC0B0\uB4E4\uBC14\uB78C|Brise|Brise|Brisa
\u7EC6\u96E8|Rain|\u5C0F\u96E8|\uC774\uC2AC\uBE44|Pluie|Regen|Lluvia
\u6696\u9633|Sun|\u65E5\u5DEE\u3057|\uD587\uC0B4|Soleil|Sonne|Sol
\u6E05\u6668|Dawn|\u671D|\uC544\uCE68|Aube|Fr\xFCh|Alba
\u5348\u540E|Noon|\u663C|\uB0AE|Midi|Mittag|Mediod\xEDa
\u9EC4\u660F|Dusk|\u5915\u65B9|\uC800\uB141|Soir|Abend|Ocaso
\u6797\u95F4\u65E5\u8BB0|Forest journal|\u68EE\u306E\u65E5\u8A18|\uC232 \uC77C\uAE30|Journal forestier|Waldtagebuch|Diario del bosque
\u6E05\u6668\uFF0C\u7B2C\u4E00\u6EF4\u9732\u6C34\u4ECE\u53F6\u5C16\u6EDA\u843D\u3002\u6CBF\u7740\u5C0F\u5F84\u5411\u524D\u8D70\uFF0C\u9E1F\u9E23\u4ECE\u6811\u68A2\u4E00\u58F0\u58F0\u4F20\u6765\u3002|At dawn a dewdrop falls from a leaf. Birds call above the trail.|\u671D\u3001\u8449\u5148\u304B\u3089\u9732\u304C\u843D\u3061\u308B\u3002\u5C0F\u9053\u3092\u9032\u3080\u3068\u68A2\u3067\u9CE5\u304C\u9CF4\u304F\u3002|\uC0C8\uBCBD\uC5D0 \uC78E \uB05D\uC5D0\uC11C \uC774\uC2AC\uC774 \uB5A8\uC5B4\uC9C4\uB2E4. \uC624\uC194\uAE38 \uC704\uB85C \uC0C8\uC18C\uB9AC\uAC00 \uB4E4\uB9B0\uB2E4.|Une goutte de ros\xE9e tombe \xE0 l\u2019aube. Les oiseaux chantent au-dessus du sentier.|Im Morgengrauen f\xE4llt ein Tautropfen vom Blatt. \xDCber dem Weg singen V\xF6gel.|Al alba cae una gota de roc\xEDo. Los p\xE1jaros cantan sobre el sendero.
\u9633\u5149\u7A7F\u8FC7\u679D\u53F6\uFF0C\u5728\u77F3\u9636\u4E0A\u843D\u4E0B\u7EC6\u788E\u7684\u5149\u6591\u3002\u98CE\u6380\u5F00\u4E00\u7247\u53F6\u5B50\uFF0C\u80CC\u9762\u85CF\u7740\u4E00\u53EA\u74E2\u866B\u3002|Sunlight dapples the stone steps. A leaf turns in the breeze and reveals a ladybug.|\u77F3\u6BB5\u306B\u6728\u6F0F\u308C\u65E5\u304C\u63FA\u308C\u308B\u3002\u98A8\u3067\u8449\u304C\u3081\u304F\u308C\u308B\u3068\u30C6\u30F3\u30C8\u30A6\u30E0\u30B7\u304C\u3044\u305F\u3002|\uB3CC\uACC4\uB2E8\uC5D0 \uD587\uBE5B\uC774 \uBE44\uCE5C\uB2E4. \uBC14\uB78C\uC774 \uC78E\uC744 \uB4A4\uC9D1\uC790 \uBB34\uB2F9\uBC8C\uB808\uAC00 \uBCF4\uC778\uB2E4.|La lumi\xE8re tache les marches de pierre. Le vent soul\xE8ve une feuille et r\xE9v\xE8le une coccinelle.|Sonnenflecken tanzen auf den Stufen. Der Wind hebt ein Blatt und zeigt einen Marienk\xE4fer.|La luz salpica los escalones. El viento levanta una hoja y aparece una mariquita.
\u508D\u665A\u7684\u5929\u7A7A\u9010\u6E10\u67D3\u6210\u871C\u8272\uFF0C\u8FDC\u5904\u4F20\u6765\u6D41\u6C34\u7684\u58F0\u97F3\u3002\u5408\u4E0A\u4ECA\u5929\u7684\u81EA\u7136\u7B14\u8BB0\uFF0C\u660E\u5929\u518D\u6765\u3002|The sky turns gold. Water murmurs in the distance. Time to close the notebook until tomorrow.|\u5915\u7A7A\u304C\u871C\u8272\u306B\u67D3\u307E\u308A\u3001\u9060\u304F\u306B\u6C34\u97F3\u304C\u3059\u308B\u3002\u30CE\u30FC\u30C8\u3092\u9589\u3058\u3001\u307E\u305F\u660E\u65E5\u3002|\uC800\uB141 \uD558\uB298\uC774 \uAE08\uBE5B\uC73C\uB85C \uBB3C\uB4E0\uB2E4. \uBB3C\uC18C\uB9AC\uB97C \uB4E4\uC73C\uBA70 \uB178\uD2B8\uB97C \uB36E\uB294\uB2E4.|Le ciel devient dor\xE9. Au loin coule un ruisseau. Je ferme le carnet jusqu\u2019\xE0 demain.|Der Himmel wird golden. In der Ferne rauscht Wasser. Ich schlie\xDFe das Heft bis morgen.|El cielo se ti\xF1e de oro. Suena el agua a lo lejos. Cierro el cuaderno hasta ma\xF1ana.
\u6E7F\u6DA6|Moist|\u6E7F\u6F64|\uC2B5\uD568|Frais|Feucht|H\xFAmedo
\u5411\u9633|Sunny|\u65E5\u5411|\uC591\uC9C0|Soleil|Sonne|Sol
\u8010\u5BD2|Hardy|\u8010\u5BD2|\uB0B4\uD55C|Rustique|Winterfest|R\xFAstico
\u679D\u5934\u7684\u7B2C\u4E00\u6735\u82B1|The first blossom|\u6700\u521D\u306E\u82B1|\uCCAB \uAF43|Premi\xE8re fleur|Erste Bl\xFCte|Primera flor
\u9633\u5149\u7A7F\u8FC7\u5C42\u5C42\u7EFF\u53F6|Sunlight through leaves|\u6728\u6F0F\u308C\u65E5|\uC78E \uC0AC\uC774 \uD587\uC0B4|Soleil entre les feuilles|Licht im Laub|Luz entre hojas
\u679C\u5B9E\u538B\u5F2F\u4E86\u6811\u679D|Branches heavy with fruit|\u5B9F\u3067\u305F\u308F\u3080\u679D|\uC5F4\uB9E4\uB85C \uD71C \uAC00\uC9C0|Branches charg\xE9es de fruits|Fr\xFCchte biegen die Zweige|Ramas con frutos
\u971C\u82B1\u843D\u5728\u7A97\u8FB9|Frost on the window|\u7A93\u306E\u971C|\uCC3D\uAC00\uC758 \uC11C\uB9AC|Givre \xE0 la fen\xEAtre|Frost am Fenster|Escarcha en la ventana
\u53D1\u82BD|Sprout|\u767A\u82BD|\uBC1C\uC544|Germe|Keim|Brote
\u5C55\u53F6|Leaf|\u5C55\u8449|\uC78E|Feuille|Blatt|Hoja
\u56FE\u9274|Guide|\u56F3\u9451|\uB3C4\uAC10|Guide|Atlas|Gu\xEDa
\u690D\u7269|Plants|\u690D\u7269|\uC2DD\uBB3C|Flore|Flora|Flora
\u6D4F\u89C8\u5168\u90E8\u81EA\u7136\u8BB0\u5F55|All entries|\u5168\u8A18\u9332|\uC804\uCCB4 \uAE30\uB85D|Toutes les notes|Alle Notizen|Todos los registros
\u67E5\u770B\u690D\u7269\u5206\u7C7B|Plant groups|\u690D\u7269\u306E\u5206\u985E|\uC2DD\uBB3C \uBD84\uB958|Groupes v\xE9g\xE9taux|Pflanzengruppen|Grupos de plantas
\u67E5\u770B\u53F6\u7247\u7EC6\u8282|Leaf details|\u8449\u306E\u8A73\u7D30|\uC78E \uC138\uBD80 \uC815\uBCF4|D\xE9tails de la feuille|Blattdetails|Detalles de la hoja
\u9009\u62E9\u5C0F\u5F84|Pick a trail|\u5C0F\u9053\u3092\u9078\u629E|\uAE38 \uC120\uD0DD|Choisir un sentier|Pfad w\xE4hlen|Elegir camino
\u6CBF\u6EAA\u800C\u884C|Along the stream|\u5DDD\u6CBF\u3044|\uAC1C\uC6B8\uC744 \uB530\uB77C|Longer le ruisseau|Am Bach entlang|Junto al arroyo
\u7A7F\u8FC7\u6811\u6797|Through the woods|\u68EE\u3092\u629C\u3051\u308B|\uC232\uC744 \uC9C0\uB098|Traverser le bois|Durch den Wald|Por el bosque
\u767B\u4E0A\u5C71\u9876|To the summit|\u5C71\u9802\u3078|\uC0B0\uAF2D\uB300\uAE30\uB85C|Vers le sommet|Zum Gipfel|A la cima
\u8568\u53F6\u5982\u4F55\u5C55\u5F00\uFF1F|How do ferns unfurl?|\u30B7\u30C0\u306F\u3069\u3046\u958B\u304F\uFF1F|\uACE0\uC0AC\uB9AC\uB294 \uC5B4\uB5BB\uAC8C \uD3BC\uCCD0\uC9C8\uAE4C\uC694?|Comment pousse la foug\xE8re ?|Wie entfaltet sich Farn?|\xBFC\xF3mo se abre el helecho?
\u65B0\u751F\u7684\u8568\u53F6\u5377\u6210\u5C0F\u5C0F\u7684\u87BA\u65CB\uFF0C\u968F\u7740\u751F\u957F\u9010\u6E10\u8212\u5C55\u3002|New fronds form small spirals that uncurl as they grow.|\u65B0\u82BD\u306F\u5C0F\u3055\u306A\u6E26\u3092\u5DFB\u304D\u3001\u6210\u9577\u3068\u3068\u3082\u306B\u958B\u304D\u307E\u3059\u3002|\uB3CC\uB3CC \uB9D0\uB9B0 \uC5B4\uB9B0 \uC78E\uC740 \uC790\uB77C\uBA74\uC11C \uD3B4\uC9D1\uB2C8\uB2E4.|Les jeunes feuilles en spirale se d\xE9roulent en poussant.|Junge Farnwedel entrollen sich beim Wachsen.|Las frondas j\xF3venes se desenrollan al crecer.
\u84DD\u8776|Blue butterfly|\u9752\u3044\u8776|\uD30C\uB780 \uB098\uBE44|Papillon bleu|Blauer Falter|Mariposa azul
\u6A59\u8776|Orange butterfly|\u6A59\u8272\u306E\u8776|\uC8FC\uD669 \uB098\uBE44|Papillon orange|Oranger Falter|Mariposa naranja
\u91D1\u9F9F\u5B50|Scarab|\u30B3\u30AC\u30CD\u30E0\u30B7|\uD48D\uB385\uC774|Scarab\xE9e|Blatthornk\xE4fer|Escarabajo
\u871C\u8702|Bee|\u30DF\u30C4\u30D0\u30C1|\uAFC0\uBC8C|Abeille|Biene|Abeja
\u873B\u8713|Dragonfly|\u30C8\u30F3\u30DC|\uC7A0\uC790\uB9AC|Libellule|Libelle|Lib\xE9lula
\u82B1\u6735|Flower|\u82B1|\uAF43|Fleur|Blume|Flor
\u5DF2\u70B9\u4EAE|Lit up|\u70B9\u706F|\uCF1C\uC9D0|Allum\xE9|Erleuchtet|Encendido
\u6536\u96C6\u82B1\u7C89|Collect pollen|\u82B1\u7C89\u3092\u96C6\u3081\u308B|\uAF43\uAC00\uB8E8 \uBAA8\uC73C\uAE30|R\xE9colter le pollen|Pollen sammeln|Recoger polen
\u5DF2\u6536\u96C6\u4E00\u4EFD\u82B1\u7C89|Pollen collected|\u82B1\u7C89\u3092\u96C6\u3081\u307E\u3057\u305F|\uAF43\uAC00\uB8E8\uB97C \uBAA8\uC558\uC5B4\uC694|Pollen r\xE9colt\xE9|Pollen gesammelt|Polen recogido
\u79CD\u4E0B\u79CD\u5B50|Plant a seed|\u7A2E\u3092\u307E\u304F|\uC528\uC557 \uC2EC\uAE30|Semer une graine|Samen s\xE4en|Plantar semilla
\u64AD\u79CD|Plant|\u307E\u304F|\uC2EC\uAE30|Semer|S\xE4en|Sembrar
\u7ED9\u79CD\u5B50\u7559\u4E00\u5BF8\u677E\u8F6F\u7684\u571F\u58E4\uFF0C\u7B49\u5F85\u5B83\u957F\u51FA\u7B2C\u4E00\u7247\u53F6\u5B50\u3002|Nestle the seed in soft soil and wait for its first leaf.|\u67D4\u3089\u304B\u306A\u571F\u306B\u7A2E\u3092\u307E\u304D\u3001\u6700\u521D\u306E\u8449\u3092\u5F85\u3061\u307E\u3059\u3002|\uBD80\uB4DC\uB7EC\uC6B4 \uD759\uC5D0 \uC528\uC557\uC744 \uC2EC\uACE0 \uCCAB \uC78E\uC744 \uAE30\uB2E4\uB824\uC694.|D\xE9posez la graine dans la terre meuble et attendez la premi\xE8re feuille.|Lege den Samen in lockere Erde und warte auf das erste Blatt.|Pon la semilla en tierra suelta y espera la primera hoja.
\u89C2\u5BDF\u624B\u518C|Field guide|\u89B3\u5BDF\u624B\u5E33|\uAD00\uCC30 \uC218\uCCA9|Guide de terrain|Feldhandbuch|Gu\xEDa de campo
\u6536\u8D77\u624B\u518C|Close guide|\u624B\u5E33\u3092\u9589\u3058\u308B|\uC218\uCCA9 \uB2EB\uAE30|Fermer le guide|Schlie\xDFen|Cerrar gu\xEDa
\u6E05\u6668\u89C2\u5BDF\u53F6\u9762\u4E0A\u7684\u9732\u73E0\uFF0C\u5348\u540E\u8BB0\u5F55\u82B1\u6735\u671D\u5411\uFF0C\u508D\u665A\u7559\u610F\u679D\u5934\u7684\u8BBF\u5BA2\u3002|Look for dew at dawn, note flower angles at noon and watch for visitors at dusk.|\u671D\u306F\u9732\u3092\u3001\u663C\u306F\u82B1\u306E\u5411\u304D\u3092\u3001\u5915\u65B9\u306F\u679D\u306E\u8A2A\u554F\u8005\u3092\u89B3\u5BDF\u3057\u307E\u3057\u3087\u3046\u3002|\uC544\uCE68\uC5D4 \uC774\uC2AC\uC744, \uB0AE\uC5D4 \uAF43\uC758 \uBC29\uD5A5\uC744, \uC800\uB141\uC5D4 \uAC00\uC9C0\uC5D0 \uC628 \uC190\uB2D8\uC744 \uAD00\uCC30\uD574\uC694.|Observez la ros\xE9e le matin, les fleurs \xE0 midi et les visiteurs le soir.|Beobachte morgens den Tau, mittags die Bl\xFCten und abends die Besucher.|Observa el roc\xEDo al alba, las flores al mediod\xEDa y las visitas al ocaso.
\u89C2\u5BDF\u6807\u672C|Inspect specimen|\u6A19\u672C\u3092\u898B\u308B|\uD45C\uBCF8 \uBCF4\uAE30|Voir le sp\xE9cimen|Fund ansehen|Ver muestra
\u4E00\u679A\u6765\u81EA\u5C71\u91CE\u7684\u81EA\u7136\u6807\u672C|A specimen from the hills|\u5C71\u91CE\u306E\u6A19\u672C|\uC0B0\uC5D0\uC11C \uC628 \uD45C\uBCF8|Un sp\xE9cimen des collines|Ein Fund aus den Bergen|Una muestra del monte
\u7B14\u8BB0\u5DF2\u8F7D\u5165|Notes loaded|\u8AAD\u307F\u8FBC\u307F\u5B8C\u4E86|\uB178\uD2B8 \uB85C\uB4DC\uB428|Notes charg\xE9es|Notizen geladen|Notas cargadas
`);
  var guide = /* @__PURE__ */ catalog(`
Button|Leaf button~Press the leaf to bend its veins. Use tone="gold" for the second style.|\u8449\u306E\u30DC\u30BF\u30F3~\u62BC\u3059\u3068\u8449\u8108\u304C\u3057\u306A\u308A\u307E\u3059\u3002tone="gold" \u3067\u91D1\u8272\u306B\u306A\u308A\u307E\u3059\u3002|\uC78E \uBC84\uD2BC~\uB204\uB974\uBA74 \uC78E\uB9E5\uC774 \uD718\uC5B4\uC694. tone="gold"\uB294 \uAE08\uC0C9\uC785\uB2C8\uB2E4.|Bouton feuille~Appuyez pour courber la feuille. tone="gold" donne la variante dor\xE9e.|Blattknopf~Druck biegt das Blatt. tone="gold" f\xE4rbt es golden.|Bot\xF3n hoja~Pulsa la hoja para doblarla. Usa tone="gold" para la variante dorada.
Progress|Leafcutter ant~Play the demo or set value. The notch shows exact progress.|\u30CF\u30AD\u30EA\u30A2\u30EA\u306E\u9032\u6357~\u518D\u751F\u307E\u305F\u306F value \u3067\u9032\u307F\u307E\u3059\u3002\u76EE\u5370\u304C\u9032\u6357\u3092\u793A\u3057\u307E\u3059\u3002|\uAC00\uC704\uAC1C\uBBF8 \uC9C4\uD589\uB960~\uC7AC\uC0DD\uD558\uAC70\uB098 value\uB85C \uC124\uC815\uD558\uC138\uC694. \uB208\uAE08\uC740 \uC2E4\uC81C \uC9C4\uD589\uB960\uC785\uB2C8\uB2E4.|Fourmi coupeuse~Lancez la d\xE9mo ou r\xE9glez value. Le trait indique la progression.|Blattschneiderameise~Starte die Demo oder setze value. Der Strich zeigt den Fortschritt.|Hormiga cortadora~Inicia la demo o ajusta value. La marca indica el avance.
Switch|Ladybug switch~Toggle the ladybug. Read checked for its state.|\u30C6\u30F3\u30C8\u30A6\u30E0\u30B7\u5207\u66FF~\u62BC\u3057\u3066\u5207\u308A\u66FF\u3048\u3001checked \u3067\u72B6\u614B\u3092\u53D6\u5F97\u3057\u307E\u3059\u3002|\uBB34\uB2F9\uBC8C\uB808 \uC2A4\uC704\uCE58~\uB20C\uB7EC \uC804\uD658\uD558\uACE0 checked\uB85C \uD655\uC778\uD558\uC138\uC694.|Interrupteur coccinelle~Basculez la coccinelle et lisez checked.|Marienk\xE4ferschalter~Umschalten und den Zustand mit checked lesen.|Interruptor mariquita~Pulsa y consulta el estado con checked.
Slider|Dew slider~Drag the drop or use arrow keys. Set min, max and step.|\u3057\u305A\u304F\u30B9\u30E9\u30A4\u30C0\u30FC~\u30C9\u30E9\u30C3\u30B0\u304B\u77E2\u5370\u3067\u8ABF\u6574\u3002min\u3001max\u3001step \u3092\u6307\u5B9A\u3067\u304D\u307E\u3059\u3002|\uC774\uC2AC \uC2AC\uB77C\uC774\uB354~\uB04C\uAC70\uB098 \uBC29\uD5A5\uD0A4\uB97C \uC0AC\uC6A9\uD558\uC138\uC694. min, max, step\uC73C\uB85C \uC870\uC808\uD569\uB2C8\uB2E4.|Curseur de ros\xE9e~D\xE9placez la goutte avec la souris ou les fl\xE8ches. R\xE9glez min, max et step.|Tautropfenregler~Ziehe den Tropfen oder nutze die Pfeile. Grenzen mit min, max und step setzen.|Gota de roc\xEDo~Arrastra o usa las flechas. Configura min, max y step.
WaterSlider|Water strider~Drag the insect to make ripples. Arrow keys move one step.|\u30A2\u30E1\u30F3\u30DC~\u30C9\u30E9\u30C3\u30B0\u3067\u6CE2\u7D0B\u304C\u5E83\u304C\u308A\u3001\u77E2\u5370\u3067\u5FAE\u8ABF\u6574\u3067\u304D\u307E\u3059\u3002|\uC18C\uAE08\uC7C1\uC774~\uB04C\uBA74 \uBB3C\uACB0\uC774 \uD37C\uC9D1\uB2C8\uB2E4. \uBC29\uD5A5\uD0A4\uB85C \uD55C \uCE78\uC529 \uC774\uB3D9\uD558\uC138\uC694.|Gerris~Faites glisser l\u2019insecte ou ajustez avec les fl\xE8ches.|Wasserl\xE4ufer~Ziehe das Insekt oder nutze die Pfeiltasten.|Zapatero~Arrastra el insecto o usa las flechas.
LoopProgress|Inchworm~Press play to see the caterpillar arch and stretch.|\u30B7\u30E3\u30AF\u30C8\u30EA\u30E0\u30B7~\u518D\u751F\u3059\u308B\u3068\u80CC\u3092\u4E38\u3081\u3066\u9032\u307F\u307E\u3059\u3002|\uC790\uBC8C\uB808 \uC9C4\uD589\uB960~\uC7AC\uC0DD\uD558\uBA74 \uB4F1\uC744 \uAD7D\uD614\uB2E4 \uD3B4\uBA70 \uB098\uC544\uAC11\uB2C8\uB2E4.|Chenille~Lancez la lecture pour voir la chenille avancer.|Spannerraupe~Starte die Demo und beobachte die Raupe.|Oruga~Pulsa iniciar para ver c\xF3mo avanza la oruga.
Input|Leaf vein input~Focus the field to move the dew. Use required and maxlength for validation.|\u8449\u8108\u5165\u529B\u6B04~\u30D5\u30A9\u30FC\u30AB\u30B9\u3067\u9732\u304C\u52D5\u304D\u307E\u3059\u3002required \u3068 maxlength \u3067\u5165\u529B\u3092\u5236\u9650\u3057\u307E\u3059\u3002|\uC78E\uB9E5 \uC785\uB825\uB780~\uC120\uD0DD\uD558\uBA74 \uC774\uC2AC\uC774 \uC6C0\uC9C1\uC785\uB2C8\uB2E4. required\uC640 maxlength\uB97C \uC9C0\uC6D0\uD569\uB2C8\uB2E4.|Champ nervur\xE9~Cliquez pour d\xE9placer la ros\xE9e. Validez avec required et maxlength.|Blattaderfeld~Bei Fokus rollt der Tau. Nutze required und maxlength zur Pr\xFCfung.|Campo de hoja~Al enfocar se mueve el roc\xEDo. Valida con required y maxlength.
Select|Fruit picker~Use arrows to browse, Enter to choose and Escape to cancel.|\u6728\u306E\u5B9F\u30BB\u30EC\u30AF\u30C8~\u77E2\u5370\u3067\u79FB\u52D5\u3001Enter \u3067\u9078\u629E\u3001Escape \u3067\u53D6\u6D88\u3002|\uC5F4\uB9E4 \uC120\uD0DD~\uBC29\uD5A5\uD0A4\uB85C \uC774\uB3D9\uD558\uACE0 Enter\uB85C \uC120\uD0DD\uD558\uAC70\uB098 Escape\uB85C \uCDE8\uC18C\uD569\uB2C8\uB2E4.|Choix de fruits~Parcourez avec les fl\xE8ches, validez avec Entr\xE9e ou annulez avec \xC9chap.|Fruchtauswahl~Pfeile zum Bl\xE4ttern, Eingabe zum Ausw\xE4hlen, Esc zum Abbrechen.|Selector de frutos~Usa las flechas, Intro para elegir y Esc para cancelar.
DatePicker|Bloom calendar~Select the heading for months or years. Arrows move by day or week. Page Up and Page Down change months.|\u82B1\u66A6~\u898B\u51FA\u3057\u3067\u5E74\u6708\u3092\u9078\u629E\u3002\u77E2\u5370\u3067\u65E5\u3084\u9031\u3001Page Up \u3068 Page Down \u3067\u6708\u3092\u79FB\u52D5\u3057\u307E\u3059\u3002|\uAC1C\uD654 \uB2EC\uB825~\uC81C\uBAA9\uC73C\uB85C \uC5F0\uC6D4\uC744 \uACE0\uB974\uACE0 \uBC29\uD5A5\uD0A4\uB85C \uB0A0\uC9DC\uB97C \uC774\uB3D9\uD558\uC138\uC694. Page Up\uACFC Page Down\uC73C\uB85C \uC6D4\uC744 \uBC14\uAFC9\uB2C8\uB2E4.|Calendrier floral~Cliquez sur le titre pour changer de mois ou d\u2019ann\xE9e. Les fl\xE8ches d\xE9placent la date.|Bl\xFCtenkalender~Klicke auf den Titel f\xFCr Monat und Jahr. Pfeile wechseln den Tag, Bild auf und ab den Monat.|Calendario floral~Pulsa el t\xEDtulo para elegir mes y a\xF1o. Usa las flechas para recorrer los d\xEDas.
Search|Forest search~Type to filter, then choose a suggestion or enter your own text.|\u68EE\u306E\u691C\u7D22~\u5165\u529B\u3057\u3066\u5019\u88DC\u3092\u7D5E\u308A\u8FBC\u307F\u307E\u3059\u3002\u81EA\u7531\u5165\u529B\u3082\u53EF\u80FD\u3067\u3059\u3002|\uC232 \uAC80\uC0C9~\uC785\uB825\uD574 \uD544\uD130\uB9C1\uD558\uACE0 \uCD94\uCC9C\uC744 \uACE0\uB974\uAC70\uB098 \uC9C1\uC811 \uC785\uB825\uD558\uC138\uC694.|Recherche en for\xEAt~Filtrez les suggestions ou saisissez un nouveau terme.|Waldsuche~Filtere Vorschl\xE4ge oder gib eigenen Text ein.|B\xFAsqueda forestal~Filtra las sugerencias o escribe un t\xE9rmino nuevo.
Textarea|Leaf notes~The counter tracks the maxlength limit as you type.|\u8449\u306E\u30E1\u30E2~maxlength \u306B\u5BFE\u3059\u308B\u5165\u529B\u6587\u5B57\u6570\u3092\u8868\u793A\u3057\u307E\u3059\u3002|\uB098\uBB47\uC78E \uBA54\uBAA8~maxlength\uC5D0 \uB530\uB978 \uAE00\uC790 \uC218\uB97C \uD45C\uC2DC\uD569\uB2C8\uB2E4.|Note sur feuille~Le compteur indique la limite maxlength.|Blattnotiz~Der Z\xE4hler zeigt die Grenze maxlength an.|Nota en hoja~El contador muestra el l\xEDmite maxlength.
MultiSelect|Specimen picker~Choose several items. Done closes the list. Clear removes all selections.|\u8907\u6570\u9078\u629E~\u8907\u6570\u306E\u9805\u76EE\u3092\u9078\u3073\u3001\u5B8C\u4E86\u3067\u9589\u3058\u307E\u3059\u3002\u30AF\u30EA\u30A2\u3067\u5168\u89E3\u9664\u3057\u307E\u3059\u3002|\uB2E4\uC911 \uC120\uD0DD~\uC5EC\uB7EC \uD56D\uBAA9\uC744 \uC120\uD0DD\uD558\uC138\uC694. \uC644\uB8CC\uB85C \uB2EB\uACE0 \uC9C0\uC6B0\uAE30\uB85C \uCD08\uAE30\uD654\uD569\uB2C8\uB2E4.|Choix multiple~Choisissez plusieurs \xE9l\xE9ments. Termin\xE9 ferme la liste et Effacer vide la s\xE9lection.|Mehrfachauswahl~W\xE4hle mehrere Eintr\xE4ge. Fertig schlie\xDFt, L\xF6schen leert die Auswahl.|Selecci\xF3n m\xFAltiple~Elige varias opciones. Listo cierra y Borrar vac\xEDa la selecci\xF3n.
Cascader|Habitat path~Follow a branch to its last item. Use / between levels.|\u74B0\u5883\u306E\u968E\u5C64\u9078\u629E~\u679D\u3092\u305F\u3069\u308A\u672B\u7AEF\u3092\u9078\u3073\u307E\u3059\u3002\u968E\u5C64\u306F / \u3067\u533A\u5207\u308A\u307E\u3059\u3002|\uC11C\uC2DD\uC9C0 \uB2E8\uACC4 \uC120\uD0DD~\uB9C8\uC9C0\uB9C9 \uD56D\uBAA9\uC744 \uACE0\uB974\uC138\uC694. \uB2E8\uACC4\uB294 /\uB85C \uB098\uB215\uB2C8\uB2E4.|Choix en cascade~Suivez une branche. S\xE9parez les niveaux par /.|Pfadauswahl~Folge dem Zweig bis zum Ende. Trenne Ebenen mit /.|Selector en cascada~Sigue una rama hasta el final. Separa los niveles con /.
DateRange|Date range~Choose two dates in either order. Escape cancels an unfinished range.|\u671F\u9593\u9078\u629E~\u9806\u5E8F\u3092\u554F\u308F\u305A\u65E5\u4ED8\u3092\u4E8C\u3064\u9078\u629E\u3002Escape \u3067\u53D6\u6D88\u3002|\uB0A0\uC9DC \uBC94\uC704~\uB0A0\uC9DC \uB450 \uAC1C\uB97C \uACE0\uB974\uC138\uC694. Escape\uB85C \uCDE8\uC18C\uD569\uB2C8\uB2E4.|Plage de dates~Choisissez deux dates dans l\u2019ordre voulu. \xC9chap annule la saisie.|Zeitraum~W\xE4hle zwei Tage in beliebiger Reihenfolge. Esc bricht ab.|Intervalo de fechas~Elige dos fechas en cualquier orden. Esc cancela.
TimePicker|Sundial~Choose hours and minutes, then confirm. step sets the minute interval.|\u65E5\u6642\u8A08~\u6642\u3068\u5206\u3092\u9078\u3093\u3067\u6C7A\u5B9A\u3002step \u3067\u5206\u306E\u9593\u9694\u3092\u8A2D\u5B9A\u3057\u307E\u3059\u3002|\uD574\uC2DC\uACC4~\uC2DC\uC640 \uBD84\uC744 \uACE0\uB974\uACE0 \uD655\uC778\uD558\uC138\uC694. step\uC73C\uB85C \uBD84 \uAC04\uACA9\uC744 \uC815\uD569\uB2C8\uB2E4.|Cadran solaire~Validez les heures et minutes. step r\xE8gle l\u2019intervalle en minutes.|Sonnenuhr~Stunde und Minute w\xE4hlen und best\xE4tigen. step setzt den Minutenabstand.|Reloj solar~Elige hora y minutos y confirma. step fija el intervalo en minutos.
ColorPicker|Petal palette~Pick a swatch. Use six-digit hex colors in options.|\u82B1\u8272\u30D1\u30EC\u30C3\u30C8~\u8272\u3092\u9078\u629E\u3002options \u306B 6 \u6841\u306E 16 \u9032\u30AB\u30E9\u30FC\u3092\u6307\u5B9A\u3057\u307E\u3059\u3002|\uAF43 \uC0C9\uC0C1\uD45C~\uC0C9\uC744 \uACE0\uB974\uC138\uC694. options\uC5D0 \uC5EC\uC12F \uC790\uB9AC \uC0C9\uC0C1 \uCF54\uB4DC\uB97C \uB123\uC2B5\uB2C8\uB2E4.|Palette florale~Choisissez une teinte. options accepte des couleurs hexad\xE9cimales \xE0 six chiffres.|Bl\xFCtenpalette~W\xE4hle eine Farbe. options enth\xE4lt sechsstellige Hexfarben.|Paleta floral~Elige un tono. options admite colores hexadecimales de seis cifras.
Password|Pinecone password~Use sample text only. The eye toggles visibility.|\u677E\u307C\u3063\u304F\u308A\u306E\u6697\u8A3C\u6B04~\u4F8B\u306E\u6587\u5B57\u3060\u3051\u3092\u5165\u529B\u3057\u3001\u76EE\u306E\u30DC\u30BF\u30F3\u3067\u8868\u793A\u3092\u5207\u308A\u66FF\u3048\u307E\u3059\u3002|\uC194\uBC29\uC6B8 \uBE44\uBC00\uBC88\uD638~\uC608\uC2DC\uB9CC \uC785\uB825\uD558\uC138\uC694. \uB208\uC73C\uB85C \uD45C\uC2DC\uB97C \uC804\uD658\uD569\uB2C8\uB2E4.|Mot de passe~Utilisez une valeur fictive. L\u2019\u0153il affiche ou masque le texte.|Passwortfeld~Nutze nur Testdaten. Das Auge schaltet die Sichtbarkeit um.|Contrase\xF1a~Usa datos ficticios. El ojo muestra u oculta el texto.
PinInput|Tree ring code~Type or paste 3 to 8 digits as specified by length.|\u5E74\u8F2A\u30B3\u30FC\u30C9~length \u3067\u6307\u5B9A\u3057\u305F 3\uFF5E8 \u6841\u3092\u5165\u529B\u307E\u305F\u306F\u8CBC\u308A\u4ED8\u3051\u307E\u3059\u3002|\uB098\uC774\uD14C \uCF54\uB4DC~length\uC5D0 \uB9DE\uCDB0 3\u20138\uC790\uB9AC \uC22B\uC790\uB97C \uC785\uB825\uD558\uAC70\uB098 \uBD99\uC5EC \uB123\uC73C\uC138\uC694.|Code sur bois~Saisissez ou collez de 3 \xE0 8 chiffres selon length.|Jahresringcode~Gib je nach length 3 bis 8 Ziffern ein oder f\xFCge sie ein.|C\xF3digo en anillos~Escribe o pega de 3 a 8 cifras seg\xFAn length.
Transfer|Specimen transfer~Check items and use the arrows to move them. The right side is the selection.|\u6A19\u672C\u306E\u79FB\u52D5~\u30C1\u30A7\u30C3\u30AF\u3057\u3066\u77E2\u5370\u3067\u79FB\u52D5\u3057\u307E\u3059\u3002\u53F3\u5074\u304C\u9078\u629E\u6E08\u307F\u3067\u3059\u3002|\uD45C\uBCF8 \uC774\uB3D9~\uCCB4\uD06C\uD558\uACE0 \uD654\uC0B4\uD45C\uB85C \uC62E\uAE30\uC138\uC694. \uC624\uB978\uCABD\uC774 \uC120\uD0DD \uBAA9\uB85D\uC785\uB2C8\uB2E4.|Transfert~Cochez puis d\xE9placez avec les fl\xE8ches. La s\xE9lection est \xE0 droite.|Auswahllisten~Markiere Eintr\xE4ge und verschiebe sie mit den Pfeilen nach rechts.|Transferencia~Marca y mueve con las flechas. La selecci\xF3n queda a la derecha.
FileUpload|Field file~Choose or remove a local file. This example sends nothing.|\u8A18\u9332\u30D5\u30A1\u30A4\u30EB~\u30ED\u30FC\u30AB\u30EB\u30D5\u30A1\u30A4\u30EB\u3092\u9078\u629E\u3001\u89E3\u9664\u3067\u304D\u307E\u3059\u3002\u9001\u4FE1\u306F\u3057\u307E\u305B\u3093\u3002|\uAE30\uB85D \uD30C\uC77C~\uB85C\uCEEC \uD30C\uC77C\uC744 \uC120\uD0DD\uD558\uAC70\uB098 \uC81C\uAC70\uD569\uB2C8\uB2E4. \uC804\uC1A1\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.|Fichier local~Choisissez ou retirez un fichier. Aucun envoi.|Dateiauswahl~W\xE4hle oder entferne eine lokale Datei. Sie wird nicht \xFCbertragen.|Archivo local~Elige o quita un archivo. La demo no lo env\xEDa.
Segmented|Growth stages~Select one stage with a click or the arrow keys.|\u6210\u9577\u6BB5\u968E~\u30AF\u30EA\u30C3\u30AF\u307E\u305F\u306F\u77E2\u5370\u3067\u9078\u629E\u3057\u307E\u3059\u3002|\uC131\uC7A5 \uB2E8\uACC4~\uD074\uB9AD\uD558\uAC70\uB098 \uBC29\uD5A5\uD0A4\uB85C \uACE0\uB974\uC138\uC694.|Stades de croissance~Cliquez ou utilisez les fl\xE8ches.|Wachstumsphase~Mit Klick oder Pfeiltasten ausw\xE4hlen.|Etapas~Haz clic o usa las flechas.
Timeline|Growth timeline~Pair each item in options with a note in notes.|\u6210\u9577\u306E\u8A18\u9332~options \u306E\u5404\u9805\u76EE\u306B notes \u306E\u8AAC\u660E\u3092\u5BFE\u5FDC\u3055\u305B\u307E\u3059\u3002|\uC131\uC7A5 \uAE30\uB85D~options \uD56D\uBAA9\uC5D0 notes \uC124\uBA85\uC744 \uC5F0\uACB0\uD569\uB2C8\uB2E4.|Chronologie~Associez chaque entr\xE9e de options \xE0 un texte de notes.|Zeitleiste~Ordne jedem Eintrag in options einen Text aus notes zu.|Cronolog\xEDa~Asocia cada opci\xF3n a una nota de notes.
Alert|Bloom alert~Dismiss the alert to emit a dismiss event.|\u958B\u82B1\u901A\u77E5~\u9589\u3058\u308B\u3068 dismiss \u30A4\u30D9\u30F3\u30C8\u304C\u767A\u751F\u3057\u307E\u3059\u3002|\uAC1C\uD654 \uC54C\uB9BC~\uB2EB\uC73C\uBA74 dismiss \uC774\uBCA4\uD2B8\uAC00 \uBC1C\uC0DD\uD569\uB2C8\uB2E4.|Alerte florale~La fermeture \xE9met dismiss.|Bl\xFChhinweis~Schlie\xDFen l\xF6st dismiss aus.|Aviso floral~Al cerrar se emite dismiss.
Checkbox|Wood checkboxes~Check each ring independently.|\u5E74\u8F2A\u30C1\u30A7\u30C3\u30AF~\u5E74\u8F2A\u3092\u500B\u5225\u306B\u9078\u3079\u307E\u3059\u3002|\uB098\uC774\uD14C \uCCB4\uD06C~\uAC01\uAC01 \uC120\uD0DD\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.|Cases en bois~Cochez chaque rondelle s\xE9par\xE9ment.|Holzk\xE4stchen~Jeden Ring einzeln ausw\xE4hlen.|Casillas de madera~Marca cada anillo por separado.
Radio|Flower choices~Only one flower blooms at a time.|\u82B1\u306E\u5358\u4E00\u9078\u629E~\u4E00\u5EA6\u306B\u4E00\u8F2A\u3060\u3051\u54B2\u304D\u307E\u3059\u3002|\uAF43 \uC120\uD0DD~\uD55C \uC1A1\uC774\uB9CC \uD53C\uC5B4\uB0A9\uB2C8\uB2E4.|Choix floral~Une seule fleur s\u2019ouvre \xE0 la fois.|Bl\xFCtenwahl~Nur eine Bl\xFCte \xF6ffnet sich.|Selecci\xF3n floral~Solo se abre una flor a la vez.
Rate|Seed rating~Hover to preview a score, click to set it.|\u6728\u306E\u5B9F\u306E\u8A55\u4FA1~\u30DD\u30A4\u30F3\u30BF\u30FC\u3067\u78BA\u8A8D\u3057\u3001\u30AF\u30EA\u30C3\u30AF\u3067\u6C7A\u5B9A\u3057\u307E\u3059\u3002|\uC5F4\uB9E4 \uD3C9\uC810~\uBBF8\uB9AC \uBCF4\uACE0 \uD074\uB9AD\uD574\uC11C \uC815\uD558\uC138\uC694.|Note en graines~Survolez pour pr\xE9visualiser puis cliquez.|Bewertung~Mit der Maus pr\xFCfen und per Klick bewerten.|Puntuaci\xF3n~Pasa el cursor y pulsa para puntuar.
ScrollView|Branch scrollbar~Drag the fruit or focus the text and use arrow keys.|\u679D\u306E\u30B9\u30AF\u30ED\u30FC\u30EB~\u5B9F\u3092\u30C9\u30E9\u30C3\u30B0\u3059\u308B\u304B\u3001\u672C\u6587\u3067\u77E2\u5370\u3092\u4F7F\u3044\u307E\u3059\u3002|\uAC00\uC9C0 \uC2A4\uD06C\uB864~\uC5F4\uB9E4\uB97C \uB04C\uAC70\uB098 \uBCF8\uBB38\uC5D0\uC11C \uBC29\uD5A5\uD0A4\uB97C \uB204\uB974\uC138\uC694.|D\xE9filement~Faites glisser le fruit ou utilisez les fl\xE8ches dans le texte.|Ast-Scrollleiste~Ziehe die Frucht oder nutze die Pfeiltasten im Text.|Desplazamiento~Arrastra el fruto o usa las flechas en el texto.
Stepper|Forest counter~Use plus and minus within min and max.|\u68EE\u306E\u30AB\u30A6\u30F3\u30BF\u30FC~min \u3068 max \u306E\u7BC4\u56F2\u3067\u5897\u6E1B\u3067\u304D\u307E\u3059\u3002|\uC232 \uACC4\uC218\uAE30~min\uACFC max \uC0AC\uC774\uC5D0\uC11C \uC870\uC808\uD558\uC138\uC694.|Compteur~Utilisez les boutons entre min et max.|Z\xE4hler~Mit Plus und Minus zwischen min und max z\xE4hlen.|Contador~Suma o resta entre min y max.
Tag|Berry tags~Remove a tag or press plus to restore it.|\u30D9\u30EA\u30FC\u30BF\u30B0~\u524A\u9664\u3057\u305F\u30BF\u30B0\u306F\uFF0B\u3067\u623B\u305B\u307E\u3059\u3002|\uC5F4\uB9E4 \uD0DC\uADF8~\uC81C\uAC70\uD55C \uD0DC\uADF8\uB294 \uB354\uD558\uAE30\uB85C \uBCF5\uAD6C\uD558\uC138\uC694.|\xC9tiquettes~Retirez une \xE9tiquette ou restaurez-la avec +.|Beeren-Tags~Entferne Tags und hole sie mit Plus zur\xFCck.|Etiquetas~Quita etiquetas y recup\xE9ralas con +.
Pagination|Pebble pages~Choose a page or move with the arrows.|\u5C0F\u77F3\u306E\u30DA\u30FC\u30B8~\u756A\u53F7\u307E\u305F\u306F\u77E2\u5370\u3067\u79FB\u52D5\u3057\u307E\u3059\u3002|\uC870\uC57D\uB3CC \uD398\uC774\uC9C0~\uBC88\uD638\uB098 \uD654\uC0B4\uD45C\uB85C \uC774\uB3D9\uD558\uC138\uC694.|Pages en galets~Choisissez une page ou utilisez les fl\xE8ches.|Kieselseiten~W\xE4hle die Seite direkt oder mit den Pfeilen.|P\xE1ginas de piedra~Elige p\xE1gina o usa las flechas.
Tabs|Season tabs~Change seasons with a click or the arrow keys.|\u56DB\u5B63\u30BF\u30D6~\u30AF\u30EA\u30C3\u30AF\u304B\u77E2\u5370\u3067\u5B63\u7BC0\u3092\u5207\u308A\u66FF\u3048\u307E\u3059\u3002|\uACC4\uC808 \uD0ED~\uD074\uB9AD\uD558\uAC70\uB098 \uBC29\uD5A5\uD0A4\uB85C \uACC4\uC808\uC744 \uC804\uD658\uD558\uC138\uC694.|Onglets saisonniers~Cliquez ou utilisez les fl\xE8ches pour changer de saison.|Jahreszeiten~Wechsle die Saison per Klick oder Pfeiltaste.|Pesta\xF1as~Cambia de estaci\xF3n con clic o flechas.
Steps|Growth steps~Select a stage to mark progress along the stem.|\u6210\u9577\u30B9\u30C6\u30C3\u30D7~\u6BB5\u968E\u3092\u9078\u3076\u3068\u830E\u306B\u9032\u6357\u304C\u8868\u793A\u3055\u308C\u307E\u3059\u3002|\uC131\uC7A5 \uC21C\uC11C~\uB2E8\uACC4\uB97C \uACE0\uB974\uBA74 \uC904\uAE30\uC5D0 \uC9C4\uD589 \uC0C1\uD669\uC774 \uD45C\uC2DC\uB429\uB2C8\uB2E4.|\xC9tapes~Choisissez un stade pour montrer la progression.|Wachstumsschritte~W\xE4hle eine Phase f\xFCr den Fortschritt am St\xE4ngel.|Pasos~Elige una etapa para mostrar el avance.
Breadcrumb|Forest trail~Select a level in the path. Listen for change.|\u68EE\u306E\u9053\u3057\u308B\u3079~\u968E\u5C64\u3092\u9078\u629E\u3057 change \u3067\u691C\u77E5\u3057\u307E\u3059\u3002|\uC232\uAE38 \uACBD\uB85C~\uB2E8\uACC4\uB97C \uC120\uD0DD\uD558\uBA74 change\uAC00 \uBC1C\uC0DD\uD569\uB2C8\uB2E4.|Fil d\u2019Ariane~S\xE9lectionnez un niveau et \xE9coutez change.|Brotkrumenpfad~W\xE4hle eine Ebene und nutze change.|Ruta~Elige un nivel y escucha change.
Menu|Branch menu~Choose a trail or press Escape to close.|\u679D\u306E\u30E1\u30CB\u30E5\u30FC~\u9053\u3092\u9078\u3076\u304B Escape \u3067\u9589\u3058\u307E\u3059\u3002|\uAC00\uC9C0 \uBA54\uB274~\uAE38\uC744 \uACE0\uB974\uAC70\uB098 Escape\uB85C \uB2EB\uC73C\uC138\uC694.|Menu des sentiers~Choisissez un sentier ou fermez avec \xC9chap.|Wegmen\xFC~W\xE4hle einen Weg oder schlie\xDFe mit Esc.|Men\xFA de rutas~Elige una ruta o pulsa Esc.
Collapse|Fern disclosure~Select the heading to expand or collapse.|\u30B7\u30C0\u306E\u6298\u308A\u305F\u305F\u307F~\u898B\u51FA\u3057\u3067\u958B\u9589\u3057\u307E\u3059\u3002|\uACE0\uC0AC\uB9AC \uC811\uAE30~\uC81C\uBAA9\uC744 \uB20C\uB7EC \uC5F4\uAC70\uB098 \uB2EB\uC73C\uC138\uC694.|Panneau foug\xE8re~Cliquez sur le titre pour ouvrir ou fermer.|Farnklappe~Klicke zum \xD6ffnen oder Schlie\xDFen auf den Titel.|Panel helecho~Pulsa el t\xEDtulo para abrir o cerrar.
Carousel|Insect carousel~Swipe or use the arrows to browse specimens.|\u6606\u866B\u30AB\u30EB\u30FC\u30BB\u30EB~\u30B9\u30EF\u30A4\u30D7\u304B\u77E2\u5370\u3067\u6A19\u672C\u3092\u898B\u307E\u3059\u3002|\uACE4\uCDA9 \uC2AC\uB77C\uC774\uB4DC~\uBC00\uAC70\uB098 \uD654\uC0B4\uD45C\uB85C \uD45C\uBCF8\uC744 \uC0B4\uD3B4\uBCF4\uC138\uC694.|Carrousel~Balayez ou utilisez les fl\xE8ches pour parcourir les sp\xE9cimens.|Insektenkarussell~Wische oder bl\xE4ttere mit den Pfeilen.|Carrusel~Desliza o usa las flechas para ver muestras.
Badge|Berry badge~Toggle between read and unread.|\u6728\u306E\u5B9F\u30D0\u30C3\u30B8~\u65E2\u8AAD\u3068\u672A\u8AAD\u3092\u5207\u308A\u66FF\u3048\u307E\u3059\u3002|\uC5F4\uB9E4 \uBC30\uC9C0~\uC77D\uC74C\uACFC \uC77D\uC9C0 \uC54A\uC74C\uC744 \uC804\uD658\uD569\uB2C8\uB2E4.|Badge baie~Basculez entre lu et non lu.|Beerenabzeichen~Wechsle zwischen gelesen und ungelesen.|Insignia~Alterna entre le\xEDdo y no le\xEDdo.
Tree|Branch tree~Expand the branch and choose a leaf.|\u30C4\u30EA\u30FC~\u679D\u3092\u958B\u3044\u3066\u9805\u76EE\u3092\u9078\u3073\u307E\u3059\u3002|\uB098\uBB34 \uBAA9\uB85D~\uAC00\uC9C0\uB97C \uD3B4\uACE0 \uD56D\uBAA9\uC744 \uACE0\uB974\uC138\uC694.|Arborescence~Ouvrez la branche et choisissez une entr\xE9e.|Baumansicht~\xD6ffne den Zweig und w\xE4hle einen Eintrag.|\xC1rbol~Abre la rama y elige una opci\xF3n.
Loading|Firefly loader~Set duration in milliseconds or omit it for continuous motion.|\u30DB\u30BF\u30EB\u306E\u8AAD\u307F\u8FBC\u307F~duration \u3092\u30DF\u30EA\u79D2\u3067\u6307\u5B9A\u3002\u7701\u7565\u3059\u308B\u3068\u7D99\u7D9A\u3057\u307E\u3059\u3002|\uBC18\uB527\uBD88 \uB85C\uB529~duration\uC740 \uBC00\uB9AC\uCD08\uC785\uB2C8\uB2E4. \uC0DD\uB7B5\uD558\uBA74 \uACC4\uC18D\uB429\uB2C8\uB2E4.|Lucioles~R\xE9glez duration en millisecondes ou omettez-le pour continuer.|Gl\xFChw\xFCrmchen~duration in Millisekunden setzen oder f\xFCr Dauerbetrieb weglassen.|Luci\xE9rnagas~Indica duration en milisegundos u om\xEDtelo para continuar.
Toast|Pollen toast~Show a temporary message with Senyu.notify.|\u82B1\u7C89\u30E1\u30C3\u30BB\u30FC\u30B8~Senyu.notify \u3067\u4E00\u6642\u7684\u306A\u901A\u77E5\u3092\u8868\u793A\u3057\u307E\u3059\u3002|\uAF43\uAC00\uB8E8 \uBA54\uC2DC\uC9C0~Senyu.notify\uB85C \uC7A0\uC2DC \uC54C\uB9BD\uB2C8\uB2E4.|Message pollen~Affichez un message avec Senyu.notify.|Pollenhinweis~Senyu.notify zeigt eine kurze Nachricht.|Mensaje de polen~Muestra un mensaje con Senyu.notify.
Dialog|Seed dialog~Confirm to emit confirm or close with Escape.|\u7A2E\u306E\u30C0\u30A4\u30A2\u30ED\u30B0~\u78BA\u5B9A\u3067 confirm \u3092\u9001\u51FA\u3002Escape \u3067\u9589\u3058\u307E\u3059\u3002|\uC528\uC557 \uB300\uD654\uC0C1\uC790~\uD655\uC778\uD558\uBA74 confirm\uC774 \uBC1C\uC0DD\uD569\uB2C8\uB2E4. Escape\uB85C \uB2EB\uC2B5\uB2C8\uB2E4.|Dialogue graine~Validez pour \xE9mettre confirm ou fermez avec \xC9chap.|Samendialog~Best\xE4tigen l\xF6st confirm aus. Esc schlie\xDFt.|Di\xE1logo semilla~Al aceptar se emite confirm. Esc cierra.
Drawer|Leaf drawer~Open the field guide in a side panel.|\u8449\u306E\u30C9\u30ED\u30EF\u30FC~\u6A2A\u304B\u3089\u89B3\u5BDF\u624B\u5E33\u304C\u958B\u304D\u307E\u3059\u3002|\uC78E \uC11C\uB78D~\uC606 \uD328\uB110\uC5D0\uC11C \uC218\uCCA9\uC744 \uC5FD\uB2C8\uB2E4.|Volet lat\xE9ral~Ouvrez le guide dans le volet lat\xE9ral.|Seitenleiste~\xD6ffne das Handbuch am Seitenrand.|Panel lateral~Abre la gu\xEDa en el panel lateral.
Tooltip|Forest tooltip~Hover, click or focus to see a note.|\u68EE\u306E\u30D2\u30F3\u30C8~\u30DB\u30D0\u30FC\u3001\u30AF\u30EA\u30C3\u30AF\u3001\u30D5\u30A9\u30FC\u30AB\u30B9\u3067\u8868\u793A\u3057\u307E\u3059\u3002|\uC232 \uB3C4\uC6C0\uB9D0~\uAC00\uB9AC\uD0A4\uAC70\uB098 \uD074\uB9AD\uD558\uAC70\uB098 \uD3EC\uCEE4\uC2A4\uB97C \uC774\uB3D9\uD558\uC138\uC694.|Infobulle~Survolez, cliquez ou utilisez le clavier.|Kurzinfo~Mit Maus, Klick oder Tastatur anzeigen.|Ayuda~Pasa el cursor, pulsa o enfoca para ver la nota.
Skeleton|Mist skeleton~Preview the placeholder and replay it at any time.|\u9727\u306E\u30B9\u30B1\u30EB\u30C8\u30F3~\u8AAD\u307F\u8FBC\u307F\u4E2D\u306E\u8868\u793A\u3092\u4F55\u5EA6\u3067\u3082\u518D\u751F\u3067\u304D\u307E\u3059\u3002|\uC548\uAC1C \uC790\uB9AC\uD45C\uC2DC\uC790~\uB85C\uB529 \uD654\uBA74\uC744 \uB2E4\uC2DC \uC7AC\uC0DD\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.|\xC9cran squelette~Rejouez l\u2019aper\xE7u du chargement \xE0 volont\xE9.|Platzhalter~Spiele die Ladevorschau erneut ab.|Esqueleto~Repite la vista de carga cuando quieras.
`);
  var journal = /* @__PURE__ */ catalog(`
\u81EA\u7136\u89C2\u5BDF\u672D\u8BB0|Field journal|\u81EA\u7136\u89B3\u5BDF\u30CE\u30FC\u30C8|\uC790\uC5F0 \uAD00\uCC30 \uC77C\uC9C0|Carnet de terrain|Naturtagebuch|Diario de campo
\u4E3B\u9898|Theme|\u30C6\u30FC\u30DE|\uD14C\uB9C8|Th\xE8me|Thema|Tema
\u573A\u666F|Habitat|\u74B0\u5883|\uC11C\uC2DD\uC9C0|Milieu|Lebensraum|H\xE1bitat
\u5B63\u8282|Season|\u5B63\u7BC0|\uACC4\uC808|Saison|Jahreszeit|Estaci\xF3n
\u89C2\u5BDF\u5730\u70B9|Location|\u89B3\u5BDF\u5834\u6240|\uAD00\uCC30 \uC7A5\uC18C|Lieu|Ort|Lugar
\u5199\u4E0B\u4F60\u6240\u5728\u7684\u5730\u65B9|Enter a location|\u5834\u6240\u3092\u5165\u529B|\uC7A5\uC18C \uC785\uB825|Indiquez le lieu|Ort eingeben|Indica el lugar
\u9009\u62E9\u89C2\u5BDF\u65E5|Select a date|\u89B3\u5BDF\u65E5\u3092\u9078\u629E|\uAD00\uCC30\uC77C \uC120\uD0DD|Choisir une date|Datum w\xE4hlen|Elige una fecha
\u690D\u7269\u7C7B\u522B|Plant type|\u690D\u7269\u306E\u7A2E\u985E|\uC2DD\uBB3C \uC885\uB958|Type de plante|Pflanzentyp|Tipo de planta
\u9009\u62E9\u690D\u7269|Choose a plant|\u690D\u7269\u3092\u9078\u629E|\uC2DD\uBB3C \uC120\uD0DD|Choisir une plante|Pflanze w\xE4hlen|Elige una planta
\u4E54\u6728|Trees|\u9AD8\u6728|\uAD50\uBAA9|Arbres|B\xE4ume|\xC1rboles
\u6C34\u751F\u690D\u7269|Aquatic plants|\u6C34\u751F\u690D\u7269|\uC218\uC0DD \uC2DD\uBB3C|Aquatiques|Wasserpflanzen|Acu\xE1ticas
\u8377\u82B1|Lotus|\u30CF\u30B9|\uC5F0\uAF43|Lotus|Lotus|Loto
\u7761\u83B2|Water lily|\u30B9\u30A4\u30EC\u30F3|\uC218\uB828|N\xE9nuphar|Seerose|Nen\xFAfar
\u8349\u672C|Herbs|\u8349\u672C|\uCD08\uBCF8|Herbac\xE9es|Kr\xE4uter|Hierbas
\u84B2\u516C\u82F1|Dandelion|\u30BF\u30F3\u30DD\u30DD|\uBBFC\uB4E4\uB808|Pissenlit|L\xF6wenzahn|Diente de le\xF3n
\u7D2B\u82B1\u5730\u4E01|Violet|\u30B9\u30DF\u30EC|\uC81C\uBE44\uAF43|Violette|Veilchen|Violeta
\u89C2\u5BDF\u65F6\u95F4|Time of day|\u6642\u9593\u5E2F|\uAD00\uCC30 \uC2DC\uAC04|Moment|Tageszeit|Momento
\u7A7A\u6C14\u6E7F\u5EA6|Humidity|\u6E7F\u5EA6|\uC2B5\uB3C4|Humidit\xE9|Luftfeuchte|Humedad
\u6709\u65E0\u5FAE\u98CE|Breeze|\u305D\u3088\u98A8|\uC0B0\uB4E4\uBC14\uB78C|Brise|Brise|Brisa
\u6709|Yes|\u3042\u308A|\uC608|Oui|Ja|S\xED
\u65E0|No|\u306A\u3057|\uC544\uB2C8\uC694|Non|Nein|No
\u8BB0\u5F55|Save|\u8A18\u9332|\uAE30\uB85D|Enregistrer|Speichern|Guardar
\u91CD\u586B|Reset|\u30EA\u30BB\u30C3\u30C8|\uCD08\uAE30\uD654|Effacer|Leeren|Borrar
\u8FD9\u4EFD\u793A\u4F8B\u53EA\u5728\u5F53\u524D\u9875\u9762\u751F\u6210\u8BB0\u5F55\u3002|Your entry stays on this page.|\u8A18\u9332\u306F\u3053\u306E\u30DA\u30FC\u30B8\u5185\u306B\u306E\u307F\u8868\u793A\u3055\u308C\u307E\u3059\u3002|\uAE30\uB85D\uC740 \uC774 \uD398\uC774\uC9C0\uC5D0\uB9CC \uD45C\uC2DC\uB429\uB2C8\uB2E4.|La note reste sur cette page.|Der Eintrag bleibt auf dieser Seite.|El registro se queda en esta p\xE1gina.
\u65E0\u98CE|Calm|\u7121\u98A8|\uBC14\uB78C \uC5C6\uC74C|Sans vent|Windstill|Sin viento
\u89C2\u5BDF\u8BB0\u5F55\u5DF2\u751F\u6210|Entry created|\u8A18\u9332\u3057\u307E\u3057\u305F|\uAE30\uB85D\uB428|Note cr\xE9\xE9e|Eintrag erstellt|Registro creado
`);
  var phenology = /* @__PURE__ */ catalog(`
forest|Britain~Buds and blossoms~Green acorns in shade~Acorns and falling leaves~Snow on winter buds|\u82F1\u56FD~\u82E5\u82BD\u3068\u6625\u306E\u82B1~\u6728\u9670\u306E\u9752\u3044\u5B9F~\u3069\u3093\u3050\u308A\u3068\u843D\u3061\u8449~\u51AC\u82BD\u306B\u8584\u96EA|\uC601\uAD6D~\uC0C8\uC2F9\uACFC \uBD04\uAF43~\uADF8\uB298 \uC18D \uD478\uB978 \uC5F4\uB9E4~\uB3C4\uD1A0\uB9AC\uC640 \uB099\uC5FD~\uACA8\uC6B8\uB208 \uC704\uC758 \uB208|Grande-Bretagne~Bourgeons et fleurs~Glands verts \xE0 l\u2019ombre~Glands et feuilles mortes~Neige sur les bourgeons|Gro\xDFbritannien~Knospen und Bl\xFCten~Gr\xFCne Eicheln im Schatten~Eicheln und Laub~Schnee auf Winterknospen|Gran Breta\xF1a~Brotes y flores~Bellotas verdes a la sombra~Bellotas y hojas ca\xEDdas~Nieve sobre las yemas
rain|Panama~Dry season clearings~First rains fill leaf cups~Ferns on wet branches~Morning mist returns|\u30D1\u30CA\u30DE~\u4E7E\u5B63\u672B\u306E\u6797\u51A0\u306E\u9699\u9593~\u96E8\u5B63\u306E\u59CB\u307E\u308A\u306B\u6C34\u304C\u305F\u307E\u308B~\u591A\u96E8\u671F\u306E\u7740\u751F\u30B7\u30C0~\u4E7E\u5B63\u306B\u5411\u304B\u3046\u671D\u9727|\uD30C\uB098\uB9C8~\uAC74\uAE30 \uB05D \uC232\uC758 \uBE48\uD130~\uCCAB\uBE44\uB97C \uB2F4\uC740 \uC78E~\uBE44\uC5D0 \uC816\uC740 \uCC29\uC0DD \uC591\uCE58\uB958~\uAC74\uAE30 \uCD08\uC785\uC758 \uC544\uCE68 \uC548\uAC1C|Panama~Clairi\xE8res en saison s\xE8che~Premi\xE8res pluies~Foug\xE8res \xE9piphytes~Brume matinale|Panama~Lichtungen zur Trockenzeit~Erster Regen in Blattkelchen~Aufsitzfarne im Regen~Morgennebel|Panam\xE1~Claros en la estaci\xF3n seca~Primeras lluvias~Helechos ep\xEDfitos~Niebla matinal
sand|Sonoran Desert~First white blooms~Fruit ripens in monsoon rain~Dry fruit and cooler air~Winter rain and dormancy|\u30BD\u30CE\u30E9\u7802\u6F20~\u767D\u3044\u82B1\u304C\u54B2\u304D\u59CB\u3081\u308B~\u96E8\u5B63\u306B\u5B9F\u308B\u679C\u5B9F~\u4E7E\u3044\u305F\u5B9F\u3068\u6DBC\u98A8~\u51AC\u306E\u96E8\u3068\u4F11\u7720|\uC18C\uB178\uB77C \uC0AC\uB9C9~\uCCAB \uD770 \uAF43~\uC6B0\uAE30\uC5D0 \uC775\uB294 \uC5F4\uB9E4~\uB9C8\uB978 \uC5F4\uB9E4\uC640 \uC11C\uB298\uD55C \uACF5\uAE30~\uACA8\uC6B8\uBE44\uC640 \uD734\uBA74|Sonora~Premi\xE8res fleurs blanches~Fruits m\xFBrs sous la mousson~Fruits secs et fra\xEEcheur~Pluie et repos hivernal|Sonora~Erste wei\xDFe Bl\xFCten~Reife Fr\xFCchte im Monsun~Trockenfr\xFCchte und K\xFChle~Winterregen und Ruhe|Sonora~Primeras flores blancas~Frutos maduros con el monz\xF3n~Frutos secos y aire fresco~Lluvia y reposo invernal
pond|East Asia~Furled leaves emerge~Lotus in full bloom~Seed heads ripen~Cold dew on faded leaves|\u6771\u30A2\u30B8\u30A2~\u6C34\u9762\u306B\u51FA\u308B\u5DFB\u304D\u8449~\u6E80\u958B\u306E\u30CF\u30B9~\u719F\u3057\u305F\u82B1\u6258~\u67AF\u308C\u30CF\u30B9\u306B\u5BD2\u9732|\uB3D9\uC544\uC2DC\uC544~\uBB3C \uC704\uB85C \uB098\uC628 \uB9D0\uB9B0 \uC78E~\uD65C\uC9DD \uD540 \uC5F0\uAF43~\uC775\uC5B4\uAC00\uB294 \uC5F0\uBC25~\uC2DC\uB4E0 \uC78E\uC5D0 \uCC2C \uC774\uC2AC|Asie de l\u2019Est~Feuilles enroul\xE9es~Lotus en fleurs~Graines m\xFBres~Ros\xE9e sur les feuilles fan\xE9es|Ostasien~Eingerollte Bl\xE4tter~Lotus in voller Bl\xFCte~Reife Samenst\xE4nde~Tau auf welkem Laub|Asia oriental~Hojas enrolladas~Lotos en flor~Semillas maduras~Roc\xEDo en hojas marchitas
bamboo|Southern China~Bamboo shoots appear~Young leaves unfurl~Clear bamboo shadows~Shoots beneath the soil|\u4E2D\u56FD\u5357\u90E8~\u9854\u3092\u51FA\u3059\u30BF\u30B1\u30CE\u30B3~\u82E5\u7AF9\u306E\u8449\u304C\u958B\u304F~\u6F84\u3093\u3060\u7AF9\u306E\u5F71~\u571F\u306E\u4E2D\u306E\u51AC\u7B4D|\uC911\uAD6D \uB0A8\uBD80~\uB3CB\uC544\uB098\uB294 \uC8FD\uC21C~\uC0C8\uB85C \uD3BC\uCE5C \uB313\uC78E~\uB9D1\uC740 \uB300\uB098\uBB34 \uADF8\uB9BC\uC790~\uB545\uC18D \uACA8\uC6B8 \uC8FD\uC21C|Sud de la Chine~Pousses de bambou~Jeunes feuilles~Ombres de bambou~Pousses sous terre|S\xFCdchina~Bambussprossen~Junge Bl\xE4tter entfalten sich~Bambusschatten~Sprossen unter der Erde|Sur de China~Brotes de bamb\xFA~Hojas nuevas~Sombras de bamb\xFA~Brotes bajo tierra
boreal|Alaska~Buds at snowmelt~Spruce tips~Golden birch leaves~Snow on needles|\u30A2\u30E9\u30B9\u30AB~\u96EA\u89E3\u3051\u3068\u65B0\u82BD~\u30C8\u30A6\u30D2\u306E\u65B0\u68A2~\u9EC4\u91D1\u8272\u306E\u30AB\u30D0\u30CE\u30AD~\u91DD\u8449\u306B\u7A4D\u3082\u308B\u96EA|\uC54C\uB798\uC2A4\uCE74~\uB208 \uB179\uB294 \uB0A0\uC758 \uC0C8\uC2F9~\uAC00\uBB38\uBE44\uB098\uBB34 \uC0C8\uC21C~\uD669\uAE08\uBE5B \uC790\uC791\uC78E~\uCE68\uC5FD \uC704\uC758 \uB208|Alaska~Bourgeons au d\xE9gel~Pousses d\u2019\xE9pic\xE9a~Bouleaux dor\xE9s~Neige sur les aiguilles|Alaska~Knospen zur Schneeschmelze~Fichtentriebe~Goldenes Birkenlaub~Schnee auf Nadeln|Alaska~Brotes del deshielo~Renuevos de p\xEDcea~Abedules dorados~Nieve en las ac\xEDculas
med|Italy~Wild bees on flowers~Waxy leaves in drought~Fruit and first rains~Evergreens in winter rain|\u30A4\u30BF\u30EA\u30A2~\u82B1\u306B\u96C6\u307E\u308B\u91CE\u751F\u306E\u30CF\u30C1~\u4E7E\u71E5\u306B\u8010\u3048\u308B\u308D\u3046\u8CEA\u306E\u8449~\u521D\u96E8\u3068\u679C\u5B9F~\u51AC\u96E8\u3068\u5E38\u7DD1\u6A39|\uC774\uD0C8\uB9AC\uC544~\uAF43\uC744 \uCC3E\uB294 \uC57C\uC0DD\uBC8C~\uAC00\uBB44 \uC18D \uBC00\uB78D \uC78E~\uCCAB\uBE44\uC640 \uC5F4\uB9E4~\uACA8\uC6B8\uBE44\uC640 \uC0C1\uB85D\uC218|Italie~Abeilles sauvages~Feuilles cireuses~Fruits et premi\xE8res pluies~Feuillage persistant|Italien~Wildbienen an Bl\xFCten~Wachsbl\xE4tter in der D\xFCrre~Fr\xFCchte und erster Regen~Immergr\xFCn im Winterregen|Italia~Abejas silvestres~Hojas cerosas~Frutos y primeras lluvias~Hojas verdes bajo la lluvia
gum|Australia~Curled new leaves~Summer shade~Woody capsules~Winter blooms in sunlight|\u30AA\u30FC\u30B9\u30C8\u30E9\u30EA\u30A2~\u5DFB\u3044\u305F\u82E5\u8449~\u771F\u590F\u306E\u6728\u9670~\u6728\u8CEA\u306E\u679C\u5B9F~\u51AC\u306E\u82B1\u3068\u65E5\u5DEE\u3057|\uD638\uC8FC~\uB3CC\uB3CC \uB9D0\uB9B0 \uC0C8\uC78E~\uD55C\uC5EC\uB984 \uADF8\uB298~\uB098\uBB34\uC9C8 \uC5F4\uB9E4~\uD587\uC0B4 \uC18D \uACA8\uC6B8\uAF43|Australie~Feuilles enroul\xE9es~Ombre estivale~Capsules ligneuses~Fleurs d\u2019hiver au soleil|Australien~Gerollte junge Bl\xE4tter~Sommerschatten~Holzige Kapseln~Winterbl\xFCten in der Sonne|Australia~Hojas nuevas enrolladas~Sombra estival~C\xE1psulas le\xF1osas~Flores al sol de invierno
prairie|North America~New grass~Milkweed clusters~Drifting seed silk~Frost on dry stems|\u5317\u7C73~\u8349\u306E\u82BD\u5439\u304D~\u30C8\u30A6\u30EF\u30BF\u306E\u82B1\u623F~\u821E\u3046\u7DBF\u6BDB~\u4E7E\u3044\u305F\u830E\u306B\u971C|\uBD81\uC544\uBA54\uB9AC\uCE74~\uB3CB\uC544\uB098\uB294 \uD480~\uBC15\uC8FC\uAC00\uB9AC\uB958 \uAF43\uC1A1\uC774~\uB0A0\uB9AC\uB294 \uC528\uD138~\uB9C8\uB978 \uC904\uAE30\uC640 \uC11C\uB9AC|Am\xE9rique du Nord~Jeunes herbes~Fleurs d\u2019ascl\xE9piade~Aigrettes au vent~Givre sur les tiges|Nordamerika~Frisches Gras~Seidenpflanzen in Bl\xFCte~Fliegende Samen~Reif an trockenen Halmen|Norteam\xE9rica~Hierba nueva~Flores de algodoncillo~Semillas al viento~Escarcha en los tallos
savanna|East Africa~Rains turn the grass green~Sparse dry-season shade~Short rains and fresh grass~Dry grass and pods|\u6771\u30A2\u30D5\u30EA\u30AB~\u96E8\u5B63\u306B\u7DD1\u304C\u623B\u308B~\u4E7E\u5B63\u306E\u307E\u3070\u3089\u306A\u6728\u9670~\u5C0F\u96E8\u5B63\u3068\u82E5\u8349~\u67AF\u308C\u8349\u3068\u3055\u3084|\uB3D9\uC544\uD504\uB9AC\uCE74~\uC6B0\uAE30\uC758 \uD478\uB978 \uB4E4\uD310~\uAC74\uAE30\uC758 \uC605\uC740 \uADF8\uB298~\uC9E7\uC740 \uC6B0\uAE30\uC640 \uC0C8 \uD480~\uB9C8\uB978 \uD480\uACFC \uAF2C\uD22C\uB9AC|Afrique de l\u2019Est~Retour des pluies~Ombres en saison s\xE8che~Petites pluies et herbe verte~Herbes s\xE8ches et gousses|Ostafrika~Gr\xFCnes Gras im Regen~Sp\xE4rlicher Schatten~Kurze Regenzeit~Trockenes Gras und Schoten|\xC1frica oriental~El verde tras la lluvia~Poca sombra en la sequ\xEDa~Lluvias breves y hierba nueva~Hierba seca y vainas
namib|Namibia~Morning fog on dunes~Hot sand and short shadows~Water collects on leaves~Beads of sea mist|\u30CA\u30DF\u30D3\u30A2~\u7802\u4E18\u306E\u671D\u9727~\u71B1\u3044\u7802\u3068\u77ED\u3044\u5F71~\u8449\u306B\u96C6\u307E\u308B\u6C34~\u6D77\u9727\u306E\u3057\u305A\u304F|\uB098\uBBF8\uBE44\uC544~\uBAA8\uB798\uC5B8\uB355\uC758 \uC544\uCE68 \uC548\uAC1C~\uB728\uAC70\uC6B4 \uBAA8\uB798\uC640 \uC9E7\uC740 \uADF8\uB9BC\uC790~\uC78E\uC5D0 \uBAA8\uC778 \uBB3C~\uBC14\uB2E4 \uC548\uAC1C\uAC00 \uB9FA\uD78C \uBB3C\uBC29\uC6B8|Namibie~Brume sur les dunes~Sable chaud et ombres courtes~Eau sur les feuilles~Perles de brume marine|Namibia~Morgennebel auf D\xFCnen~Hei\xDFer Sand und kurze Schatten~Wasser auf Bl\xE4ttern~Tropfen aus Seenebel|Namibia~Niebla sobre las dunas~Arena caliente y sombras cortas~Agua en las hojas~Gotas de niebla marina
tundra|Alaska~Shallow pools of meltwater~Seed down on the wind~Dwarf birches turn color~Windblown snow|\u30A2\u30E9\u30B9\u30AB~\u96EA\u89E3\u3051\u306E\u6D45\u702C~\u98A8\u306B\u821E\u3046\u7DBF\u6BDB~\u77EE\u6027\u30AB\u30D0\u30CE\u30AD\u306E\u7D05\u8449~\u5439\u96EA\u306E\u96EA\u539F|\uC54C\uB798\uC2A4\uCE74~\uB208 \uB179\uC740 \uC595\uC740 \uBB3C~\uD769\uB0A0\uB9AC\uB294 \uC528\uD138~\uBB3C\uB4DC\uB294 \uB09C\uC7C1\uC774\uC790\uC791\uB098\uBB34~\uB208\uBCF4\uB77C \uB36E\uC778 \uB545|Alaska~Mares de d\xE9gel~Duvet au vent~Bouleaux nains color\xE9s~Neige au vent|Alaska~Schmelzwassert\xFCmpel~Samenflug~Bunte Zwergbirken~Schneetreiben|Alaska~Charcos de deshielo~Pelusa al viento~Abedules enanos de colores~Nieve al viento
alpine|Rockies~Buds at the snow line~Cushion flowers~Red meadow leaves~Snowy ridges|\u30ED\u30C3\u30AD\u30FC\u5C71\u8108~\u96EA\u969B\u306E\u82BD\u5439\u304D~\u30AF\u30C3\u30B7\u30E7\u30F3\u72B6\u306E\u82B1~\u8349\u539F\u306E\u7D05\u8449~\u96EA\u306E\u5C3E\u6839|\uB85C\uD0A4\uC0B0\uB9E5~\uB208 \uAC00\uC7A5\uC790\uB9AC\uC758 \uC0C8\uC2F9~\uBC29\uC11D \uBAA8\uC591 \uAF43\uBB34\uB9AC~\uBD89\uAC8C \uBB3C\uB4E0 \uCD08\uC6D0~\uB208 \uB36E\uC778 \uB2A5\uC120|Rocheuses~Bourgeons pr\xE8s de la neige~Fleurs en coussins~Prairie rougeoyante~Cr\xEAtes enneig\xE9es|Rocky Mountains~Knospen am Schneerand~Bl\xFCtenpolster~Rote Wiesenbl\xE4tter~Verschneite Grate|Rocosas~Brotes junto a la nieve~Flores en coj\xEDn~Prado rojizo~Cumbres nevadas
flood|Pantanal~River rising~Floating leaves spread~Water recedes~Grass along the banks|\u30D1\u30F3\u30BF\u30CA\u30FC\u30EB~\u5DDD\u306E\u5897\u6C34~\u6D6E\u304D\u8449\u304C\u5E83\u304C\u308B~\u6C34\u4F4D\u306E\u4F4E\u4E0B~\u5165\u308A\u6C5F\u306E\u8349\u5730|\uD310\uD0C0\uB098\uC6B0~\uBD88\uC5B4\uB098\uB294 \uAC15\uBB3C~\uD37C\uC9C0\uB294 \uBD80\uC5FD~\uB0AE\uC544\uC9C0\uB294 \uC218\uC704~\uBB3C\uAC00\uC758 \uD480\uBC2D|Pantanal~Mont\xE9e des eaux~Feuilles flottantes~D\xE9crue~Herbes sur la rive|Pantanal~Steigendes Wasser~Schwimmbl\xE4tter~Sinkender Pegel~Gras am Ufer|Pantanal~Sube el r\xEDo~Hojas flotantes~Bajan las aguas~Hierba en la orilla
mangrove|Southeast Asia~New shoots at low tide~Moist canopy~Drifting seeds~Soft overcast light|\u6771\u5357\u30A2\u30B8\u30A2~\u5E72\u6F6E\u306E\u65B0\u68A2~\u6E7F\u3063\u305F\u6797\u51A0~\u6F02\u3046\u7A2E\u5B50~\u66C7\u308A\u7A7A\u306E\u67D4\u3089\u304B\u306A\u5149|\uB3D9\uB0A8\uC544\uC2DC\uC544~\uC370\uBB3C \uB54C\uC758 \uC0C8\uC21C~\uCD09\uCD09\uD55C \uC232 \uC9C0\uBD95~\uB5A0\uB2E4\uB2C8\uB294 \uC528\uC557~\uD750\uB9B0 \uB0A0\uC758 \uBD80\uB4DC\uB7EC\uC6B4 \uBE5B|Asie du Sud-Est~Pousses \xE0 mar\xE9e basse~Canop\xE9e humide~Graines \xE0 la d\xE9rive~Lumi\xE8re diffuse|S\xFCdostasien~Triebe bei Ebbe~Feuchte Baumkronen~Treibende Samen~Diffuses Licht|Sudeste asi\xE1tico~Brotes en bajamar~Dosel h\xFAmedo~Semillas a la deriva~Luz difusa
kelp|North Pacific~New blades~Surface canopy~Fronds torn by currents~Swaying in the swell|\u5317\u592A\u5E73\u6D0B~\u65B0\u3057\u3044\u85FB\u8449~\u6D77\u9762\u3092\u8986\u3046\u85FB\u8449~\u6D77\u6D41\u3067\u88C2\u3051\u308B\u8449~\u3046\u306D\u308A\u306B\u63FA\u308C\u308B|\uBD81\uD0DC\uD3C9\uC591~\uC0C8\uB85C \uB3CB\uC740 \uC78E~\uC218\uBA74\uC744 \uB36E\uC740 \uC78E~\uD574\uB958\uC5D0 \uAC08\uB77C\uC9C4 \uC78E~\uB108\uC6B8\uC5D0 \uD754\uB4E4\uB9AC\uB294 \uC78E|Pacifique Nord~Nouvelles lames~Canop\xE9e en surface~Frondes d\xE9chir\xE9es~Au rythme de la houle|Nordpazifik~Neue Algenbl\xE4tter~Dach an der Oberfl\xE4che~Risse durch Str\xF6mung~Wiegen im Seegang|Pac\xEDfico Norte~Nuevas l\xE1minas~Dosel en la superficie~Frondas rasgadas~Vaiv\xE9n del oleaje
`);

  // site/lang.js
  var api = window.Senyu;
  var language = () => api.getLocale();
  var zh = () => language() === "zh-CN";
  function tr(key) {
    if (zh()) return key;
    if (key === "\u641C\u7D22\u7EC4\u4EF6\u2026") return tr("\u641C\u7D22\u7EC4\u4EF6") + "\u2026";
    for (const lookup of [words, demo, journal]) {
      const translated = lookup(key, language());
      if (translated !== key) return translated;
    }
    return api.t(key);
  }
  var localMarkup = (markup) => zh() ? markup : markup.replace(
    /[\p{Script=Han}][\p{Script=Han}，。…？、]*/gu,
    (key) => api.esc(tr(key))
  );
  function translateDemo(container, source) {
    const template = document.createElement("template");
    template.innerHTML = localMarkup(source);
    const next = template.content.children;
    Array.from(container.children).forEach((el, i) => {
      if (!el.mounted || !next[i]) return;
      const replacement = next[i];
      const options = el.getAttribute("options")?.split(",");
      const updated = replacement.getAttribute("options")?.split(",");
      el.updating = true;
      try {
        if (options && updated && !["n-search", "n-timeline"].includes(el.localName)) {
          const map = (v) => updated[options.indexOf(v)] ?? v;
          const convert = (v) => v.split(",").map(map).join(",");
          if (el.value) el.setAttribute("value", convert(el.value));
          if (el.original.value) el.original.value = convert(el.original.value);
        }
        for (const attr of replacement.attributes)
          if (!["value", "checked", "name"].includes(attr.name))
            el.setAttribute(attr.name, attr.value);
        el.source = replacement.innerHTML;
      } finally {
        el.updating = false;
      }
    });
  }
  function installLanguage() {
    const select = document.querySelector("#language");
    for (const [id, name] of Object.entries(api.languages)) {
      const option = new Option(name, id);
      option.lang = id;
      select.add(option);
    }
    let saved;
    try {
      saved = localStorage.getItem("senyu-locale");
    } catch {
    }
    const query = new URLSearchParams(location.search).get("lang");
    const preferred = api.resolveLocale(query || saved || navigator.language);
    api.setLocale(preferred);
    const update = () => {
      select.value = language();
      select.setAttribute("aria-label", tr("\u8BED\u8A00"));
      select.title = tr("\u8BED\u8A00");
      select.parentElement.dataset.lang = language().split("-")[0].toUpperCase();
    };
    update();
    document.addEventListener("localechange", update);
    select.onchange = () => {
      api.setLocale(select.value);
      try {
        localStorage.setItem("senyu-locale", language());
      } catch {
      }
      const url = new URL(location.href);
      if (url.searchParams.has("lang")) {
        url.searchParams.set("lang", language());
        history.replaceState(null, "", url.href);
      }
    };
  }
  function staticLabels(scope) {
    const writes = [];
    for (const el of scope.querySelectorAll("*")) {
      if (el.matches("script,style,template") || el.closest(".nu")) continue;
      for (const node of el.childNodes) {
        if (node.nodeType !== Node.TEXT_NODE) continue;
        const key = node.data.trim();
        if (!/[\p{Script=Han}]/u.test(key)) continue;
        const source = node.data;
        writes.push(() => node.data = source.replace(key, tr(key)));
      }
      for (const attr of ["title", "aria-label", "placeholder"]) {
        const key = el.getAttribute(attr);
        if (key) writes.push(() => el.setAttribute(attr, tr(key)));
      }
    }
    return () => writes.forEach((write) => write());
  }

  // src/habitats.js
  var records = [
    [
      "forest",
      "\u6E29\u5E26\u680E\u6797",
      "\u82F1\u56FD",
      "oak",
      "oak",
      "oak",
      "acorn",
      "\u680E\u53F6",
      "\u65B0\u82BD \u6625\u82B1 / \u6797\u836B \u9752\u679C / \u6A61\u5B9E \u843D\u53F6 / \u51AC\u82BD \u8584\u96EA",
      "lime leaf gold ice"
    ],
    [
      "rain",
      "\u70ED\u5E26\u96E8\u6797",
      "\u5DF4\u62FF\u9A6C",
      "tropical",
      "banana",
      "bromeliad",
      "orchid",
      "\u9614\u53F6",
      "\u65F1\u5B63\u672B \u6797\u7A97 / \u96E8\u5B63\u521D \u84C4\u6C34 / \u591A\u96E8\u671F \u9644\u751F\u8568 / \u8F6C\u65F1\u671F \u6668\u96FE",
      "leaf jade moss teal"
    ],
    [
      "sand",
      "\u4ED9\u4EBA\u638C\u8352\u6F20",
      "\u7D22\u8BFA\u5170",
      "cactus",
      "prickly",
      "cactus",
      "pear",
      "\u4ED9\u4EBA\u638C",
      "\u767D\u82B1 \u521D\u7EFD / \u5B63\u98CE \u719F\u679C / \u5E72\u679C \u9000\u70ED / \u51AC\u96E8 \u4F11\u7720",
      "sage leaf copper teal"
    ],
    [
      "pond",
      "\u6C5F\u5357\u8377\u5858",
      "\u4E1C\u4E9A",
      "pond",
      "lotus",
      "lotus",
      "lotus",
      "\u8377\u53F6",
      "\u5377\u53F6 \u51FA\u6C34 / \u8377\u82B1 \u76DB\u653E / \u83B2\u84EC \u6210\u719F / \u6B8B\u8377 \u5BD2\u9732",
      "lime jade gold ice"
    ],
    [
      "bamboo",
      "\u6BDB\u7AF9\u6797",
      "\u4E2D\u56FD\u5357\u65B9",
      "bamboo",
      "bamboo",
      "bamboo",
      "bamboo",
      "\u7AF9\u53F6",
      "\u6625\u7B0B \u7834\u571F / \u65B0\u7AF9 \u5C55\u53F6 / \u7AF9\u5F71 \u6E05\u6717 / \u51AC\u7B0B \u85CF\u571F",
      "lime leaf moss sage"
    ],
    [
      "boreal",
      "\u5317\u65B9\u9488\u53F6\u6797",
      "\u963F\u62C9\u65AF\u52A0",
      "pine",
      "birch",
      "pine",
      "cone",
      "\u6866\u53F6",
      "\u878D\u96EA \u521D\u82BD / \u4E91\u6749 \u65B0\u68A2 / \u6866\u53F6 \u91D1\u9EC4 / \u9488\u53F6 \u8D1F\u96EA",
      "sage jade gold ice"
    ],
    [
      "med",
      "\u5730\u4E2D\u6D77\u704C\u4E1B",
      "\u610F\u5927\u5229",
      "scrub",
      "olive",
      "olive",
      "berry",
      "\u6A44\u6984\u53F6",
      "\u82B1\u5E8F \u91CE\u8702 / \u6691\u65F1 \u8721\u53F6 / \u521D\u96E8 \u679C\u5B9E / \u51AC\u96E8 \u5E38\u7EFF",
      "lime sage moss teal"
    ],
    [
      "gum",
      "\u786C\u53F6\u6797",
      "\u6FB3\u5927\u5229\u4E9A",
      "gum",
      "gum",
      "gum",
      "banksia",
      "\u6849\u53F6",
      "\u65B0\u68A2 \u5377\u53F6 / \u76DB\u590F \u53F6\u5F71 / \u6728\u8D28 \u679C\u5E8F / \u51AC\u82B1 \u6696\u9633",
      "sage teal copper leaf"
    ],
    [
      "prairie",
      "\u9AD8\u8349\u8349\u539F",
      "\u5317\u7F8E",
      "grass",
      "milkweed",
      "grass",
      "monarch",
      "\u4E73\u8349\u53F6",
      "\u8349\u82BD \u840C\u53D1 / \u4E73\u8349 \u82B1\u7403 / \u8349\u7A57 \u98DE\u7D6E / \u5E72\u79C6 \u971C\u767D",
      "lime leaf gold ice"
    ],
    [
      "savanna",
      "\u7A00\u6811\u8349\u539F",
      "\u4E1C\u975E",
      "savanna",
      "acacia",
      "acacia",
      "pod",
      "\u91D1\u5408\u6B22",
      "\u96E8\u671F \u8FD4\u9752 / \u65F1\u671F \u758F\u5F71 / \u77ED\u96E8 \u65B0\u8349 / \u5E72\u8349 \u679C\u835A",
      "lime moss jade gold"
    ],
    [
      "namib",
      "\u6D77\u5CB8\u96FE\u6C99\u6F20",
      "\u7EB3\u7C73\u6BD4\u4E9A",
      "dune",
      "reed",
      "grass",
      "beetle",
      "\u6C99\u4E18\u8349",
      "\u6668\u96FE \u6C99\u810A / \u70ED\u6C99 \u77ED\u5F71 / \u53F6\u9762 \u96C6\u6C34 / \u6D77\u96FE \u51DD\u73E0",
      "sage gold copper teal"
    ],
    [
      "tundra",
      "\u6781\u5730\u82D4\u539F",
      "\u963F\u62C9\u65AF\u52A0",
      "tundra",
      "willow",
      "grass",
      "cotton",
      "\u77EE\u67F3\u53F6",
      "\u878D\u96EA \u6D45\u6EE9 / \u679C\u6BDB \u98D8\u626C / \u77EE\u6866 \u8F6C\u8272 / \u98CE\u96EA \u8986\u5730",
      "sage leaf copper ice"
    ],
    [
      "alpine",
      "\u9AD8\u5C71\u8349\u7538",
      "\u843D\u57FA\u5C71",
      "alpine",
      "avens",
      "pine",
      "campion",
      "\u82B1\u53F6",
      "\u96EA\u7F18 \u840C\u82BD / \u57AB\u72B6 \u82B1\u7C07 / \u8349\u7538 \u7EA2\u53F6 / \u5C71\u810A \u79EF\u96EA",
      "sage lime copper ice"
    ],
    [
      "flood",
      "\u6D2A\u6CDB\u5E73\u539F",
      "\u6F58\u5854\u7EB3\u5C14",
      "flood",
      "lily",
      "lily",
      "lily",
      "\u7761\u83B2\u53F6",
      "\u6CB3\u6C34 \u521D\u6DA8 / \u6D6E\u53F6 \u6269\u5C55 / \u6C34\u7EBF \u56DE\u843D / \u6C34\u6E7E \u8349\u5730",
      "lime jade moss sage"
    ],
    [
      "mangrove",
      "\u6F6E\u95F4\u7EA2\u6811\u6797",
      "\u4E1C\u5357\u4E9A",
      "roots",
      "mangrove",
      "mangrove",
      "pod",
      "\u6D77\u6851\u53F6",
      "\u65B0\u68A2 \u4F4E\u6F6E / \u6E7F\u6DA6 \u6797\u51A0 / \u79CD\u5B50 \u6F02\u6D41 / \u9634\u5929 \u6F2B\u5C04\u5149",
      "leaf jade moss teal"
    ],
    [
      "kelp",
      "\u5DE8\u85FB\u68EE\u6797",
      "\u5317\u592A\u5E73\u6D0B",
      "sea",
      "kelp",
      "kelp",
      "star",
      "\u5DE8\u85FB",
      "\u65B0\u53F6 \u840C\u53D1 / \u8868\u5C42 \u85FB\u51A0 / \u6D77\u6D41 \u7F3A\u523B / \u6D8C\u6D6A \u6446\u52A8",
      "jade teal moss sage"
    ]
  ];
  var environments = Object.freeze(
    Object.fromEntries(
      records.map(
        ([
          id,
          title,
          place,
          horizon,
          shape,
          symbol,
          fruit,
          plant,
          notes,
          tones
        ]) => [
          id,
          {
            id,
            title,
            place,
            horizon,
            shape,
            symbol,
            fruit,
            plant,
            notes: notes.split(" / "),
            tones: tones.split(" ")
          }
        ]
      )
    )
  );
  function randomSequence(seed = 19043) {
    return () => {
      seed = seed * 16807 % 2147483647;
      return seed / 2147483647;
    };
  }

  // site/landscape.js
  function installLandscape(host) {
    let current, frame;
    let rendered;
    const render = () => {
      const { clientWidth: w, clientHeight: h } = host;
      if (!current || !w || !h) return;
      const night = document.documentElement.dataset.theme === "night";
      const key = [
        w,
        h,
        devicePixelRatio,
        current.id,
        current.season,
        night
      ].join("-");
      if (rendered === key) return;
      rendered = key;
      const canvas = document.createElement("canvas");
      const scale = Math.min(2, devicePixelRatio, 3200 / w);
      canvas.width = Math.round(w * scale);
      canvas.height = Math.round(h * scale);
      const ctx = canvas.getContext("2d");
      ctx.scale(canvas.width / 1440, canvas.height / 280);
      paint(ctx, current, night);
      const layer = document.createElement("div");
      layer.append(canvas);
      if (!current.snow && !["sea", "roots", "pond", "flood", "cactus"].includes(current.horizon)) {
        layer.append(windStems(current));
      }
      if (!current.snow && current.horizon !== "dune") {
        const pair = current.horizon === "sea" ? ["fish", "fish"] : current.wet ? ["dragonfly", "dragonfly"] : current.id === "rain" ? ["blue", "bee"] : current.id === "prairie" ? ["monarch", "bee"] : ["orange", "bee"];
        for (const kind of pair) {
          const insect = document.createElement("i");
          insect.className = kind;
          insect.innerHTML = window.Senyu.svgArt(kind, current, true);
          layer.append(insect);
        }
      }
      const old = host.firstElementChild;
      host.replaceChildren(layer);
      if (old && window.Senyu.motion()) {
        host.append(old);
        const fade = old.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 480,
          easing: "ease-out"
        });
        fade.onfinish = fade.oncancel = () => old.remove();
      }
    };
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(render);
    });
    ro.observe(host);
    return (h) => {
      current = h;
      render();
    };
  }
  function windStems(h) {
    const r = randomSequence(326);
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 1440 280");
    svg.setAttribute("preserveAspectRatio", "none");
    svg.classList.add("wind-stems");
    const blades = [];
    const ear = ["grass", "tundra", "savanna", "dune"].includes(h.horizon);
    for (const start of [30, 205, 1100, 1288]) {
      for (let j = 0; j < 7; j++) {
        const x = start + r() * 105, length = (ear ? 1.5 : 1) * (0.43 + r() * 0.65);
        const angle = r() * 57 - 24;
        const seed = ear ? '<path d="M0 -70 Q-10 -91 3 -108 Q11 -88 0 -70" fill="#d4a44b"/><path d="M0 -72 L3 -113 M1 -82 l-7 -18 M2 -84 l8 -20" stroke="#f7df98" fill="none"/>' : "";
        blades.push(
          '<g transform="translate(' + x + " 267) rotate(" + angle + ") scale(" + length + ')"><g class="stalk" style="animation-delay:-' + r() * 6 + "s;animation-duration:" + (3 + r() * 2) + 's"><path d="M0 0 Q-7 -57 1 -87 Q6 -55 0 0" fill="' + h.colors[1] + '"/><path d="M0 0 Q-4 -50 1 -85" fill="none" stroke="' + h.colors[0] + '"/>' + seed + "</g></g>"
        );
      }
    }
    svg.innerHTML = blades.join("");
    return svg;
  }
  function paint(c, h, night) {
    const k = h.horizon, desert = ["cactus", "dune"].includes(k), sea = k === "sea", snow = h.snow;
    const field = ["tundra", "alpine", "grass", "savanna", "dune"].includes(k);
    const [sun, mid, deep, shade] = h.colors;
    const rng = randomSequence(921 + k.charCodeAt(0) * 721);
    const rand = (a, b) => a + (b - a) * rng(), pick = (a) => a[Math.floor(rand(0, a.length))];
    const local = (x, y, a, s, fn) => {
      c.save();
      c.translate(x, y);
      c.rotate(a);
      c.scale(s, s);
      fn();
      c.restore();
    };
    const oval = (x, y, w, r, color, angle = 0) => {
      c.beginPath();
      c.ellipse(x, y, w, r, angle, 0, 7);
      c.fillStyle = color;
      c.fill();
    };
    const draw = (d, color, width = 0) => {
      const p = new Path2D(d);
      if (width) {
        c.strokeStyle = color;
        c.lineWidth = width;
        c.stroke(p);
      } else {
        c.fillStyle = color;
        c.fill(p);
      }
    };
    const wash = (y, z, colors) => {
      const g = c.createLinearGradient(0, y, 0, z);
      colors.forEach(
        (color, i) => g.addColorStop(i / (colors.length - 1), color)
      );
      return g;
    };
    const rect = (y, z, color) => {
      c.fillStyle = color;
      c.fillRect(0, y, 1440, z - y);
    };
    c.lineJoin = c.lineCap = "round";
    rect(
      0,
      280,
      wash(
        0,
        280,
        night ? ["#122842", "#32566a", "#77a993"] : sea ? ["#83cdbd", "#d7f1d8", "#3c8989"] : desert ? ["#f9ddb6", "#fff6d4", "#f6c380"] : ["#cde7e2", "#fff9df", "#ffe5a8"]
      )
    );
    for (let i = 0; i < 70; i++) {
      const x = rand(0, 1440), y = rand(6, 136), w = rand(25, 165), r = rand(1, 13);
      if (night) oval(x, y, w / 120, r / 9, "#ffffcacc");
      else oval(x, y, w, r, "#fffef331");
    }
    const sky = c.createRadialGradient(1030, 70, 5, 1030, 70, 100);
    sky.addColorStop(0, night ? "#d0f6ffaf" : "#fffde7");
    sky.addColorStop(1, "#fff4ab00");
    oval(1030, 70, 100, 100, sky);
    oval(1030, 70, 27, 27, night ? "#fffde2" : "#fffde6");
    for (let j = 0; j < (sea ? 0 : 4); j++) {
      const base = 115 + j * 31, amp = k === "alpine" ? 96 : desert ? 51 : 42;
      const height = (x) => base + Math.sin(x / 87 + 5 * j) * amp * 0.6 + Math.cos(x / 182 + j * 6) * amp * (desert ? 0.33 : 0.8) + (desert ? 0 : Math.sin(x / 29 + j) * 8 + Math.sin(x / 11) * 3);
      const color = (night ? ["#426079", "#325568", "#26475a", "#1b3b48"] : desert ? ["#f4c882", "#eca465", "#d4794c", "#b75e39"] : snow ? ["#dae6ee", "#b1cbd7", "#7ea7b4", "#51768b"] : ["#b8d4c3", "#83b5a5", "#569584", "#34756c"])[j];
      c.beginPath();
      c.moveTo(0, 280);
      for (let x = 0; x <= 1440; x += 3)
        c.lineTo(x, height(x) + rng() * (desert ? 0 : 3));
      c.lineTo(1440, 280);
      c.fillStyle = wash(base - 46, base + 65, [
        color,
        night ? "#5c767e" : "#fff4d5"
      ]);
      c.fill();
      if (j > 0 && !desert && !field && !sea) {
        for (let x = 0; x < 1440; x += rand(4, 11)) {
          let y = height(x) + 6;
          const s = rand(5, 15) * j;
          if (["pine", "oak", "bamboo"].includes(k))
            draw(
              "M" + x + " " + y + "l" + s * 0.19 + " -" + s + " " + s * 0.16 + " " + s,
              color + "b0"
            );
          else oval(x, y - 4, s * 0.42, s * 0.65, color + "ae");
        }
      }
    }
    if (!desert && !field && !sea) {
      rect(
        189,
        280,
        wash(
          189,
          280,
          night ? ["#426b78", "#284658", "#122b54"] : ["#afd4bb", "#75b3aa", "#509b93"]
        )
      );
      for (let j = 0; j < 160; j++)
        oval(
          rand(0, 1440),
          rand(190, 267),
          rand(5, 72),
          rand(0.2, 1.6),
          "#ffffd777"
        );
    }
    const haze = c.createLinearGradient(0, 0, 1440, 0);
    for (const [p, a] of [
      [0, 0],
      [0.14, 0.13],
      [0.25, 0.62],
      [0.36, 0.98],
      [0.5, 1],
      [0.64, 0.98],
      [0.75, 0.62],
      [0.86, 0.13],
      [1, 0]
    ])
      haze.addColorStop(
        p,
        (night ? "rgba(20,38,43," : "rgba(255,250,232,") + a + ")"
      );
    rect(0, 280, haze);
    function blade(x, y, a, len, width, color, detail = false) {
      local(x, y, a, 1, () => {
        const d = "M0 0Q" + -width + " " + -len * 0.44 + " 2 " + -len + "Q" + width + " " + -len * 0.44 + " 0 0";
        draw(d, color);
        if (detail) {
          draw(
            "M0 0Q" + -width + " " + -len * 0.44 + " 2 " + -len + "L0 0",
            "#ffef9538"
          );
          draw("M0 0L2 " + -len * 0.94, "#fff6b781", 0.77);
          for (let i = 1; i < 6; i++)
            for (const sign of [-1, 1]) {
              const t = i / 7;
              draw(
                "M" + 2 * t + " " + -len * t + "l" + sign * width * Math.sin(t * 3) * 0.38 + " " + -len * 0.14,
                "#fff5b355",
                0.55
              );
            }
        }
      });
    }
    function bloom(x, y, s, color, n = 8) {
      local(x, y, rng(), s, () => {
        for (let i = 0; i < n; i++) {
          const a = 6.28 * i / n;
          local(0, 0, a, 1, () => {
            oval(0, -6, 3.4, 6.4, color);
            oval(-0.8, -7, 1.3, 4, "#fffbdf88");
            oval(0.7, -4, 0.35, 3, "#bd613c55");
          });
        }
        oval(0, 0, 4.3, 4, "#b96c19");
        oval(-0.5, -1, 3.5, 3, "#ffbf10");
        for (let i = 0; i < 7; i++)
          oval(rand(-2, 2), rand(-3, 1), 0.55, 0.5, "#fff7be");
      });
    }
    function canopy(x, y, size) {
      for (let j = 0; j < 23; j++) {
        const a = rand(0, 6.28), r = rng() * size;
        const X = x + Math.cos(a) * r, Y = y + Math.sin(a) * r * 0.55;
        oval(X, Y, size * 0.33, size * 0.22, pick([deep, mid, shade, mid]));
        for (let m = 0; m < 18; m++)
          oval(
            X + rand(-0.31, 0.31) * size,
            Y + rand(-0.25, 0.12) * size,
            rand(2, 9),
            rand(1, 4),
            pick([mid, sun, deep, "#ffef8c88"]),
            rand(-0.76, 0.76)
          );
      }
    }
    function fork(x, y, angle, length, depth) {
      local(x, y, angle, 1, () => {
        const branch = "M0 0 q-5 " + -length * 0.57 + " 0 " + -length;
        draw(branch, "#5e4536", depth * 1.55 + 0.65);
        if (depth > 0) {
          draw(
            "M-2 0 q-5 " + -length * 0.57 + " 0 " + -length,
            "#f8feff",
            depth * 0.95
          );
          fork(0, -length, -rand(0.25, 0.81), length * 0.76, depth - 1);
          fork(0, -length, rand(0.18, 0.69), length * 0.69, depth - 1);
        } else oval(0, -length, 1.8, 3, "#974421");
      });
    }
    function tree(x, y, s) {
      local(x, y, rand(-0.08, 0.08), s, () => {
        const trunk = snow ? "M-32 4 Q-6 -15 -9 -81 T-21 -238 L-12 -244 Q-7 -125 11 -66 Q14 -6 38 5Z" : "M-32 4 Q-6 -15 -9 -81 T-22 -246 L2 -256 Q-7 -125 11 -66 Q14 -6 38 5Z";
        draw(trunk, wash(-210, 10, ["#543d29", "#89603a", "#47321e"]));
        if (snow) {
          fork(-18, -235, -0.44, 38, 3);
          fork(-13, -233, 0.69, 26, 3);
        }
        for (let i = -7; i < 8; i += 2)
          draw(
            "M" + i * 2 + " 0Q" + (i - 5) + " -80 " + (i - 4) + " -143T" + (i - 14) + " -231",
            i % 3 ? "#e3b46d65" : "#321f16bb",
            rand(0.6, 2.4)
          );
        for (let i = 0; i < 6; i++) {
          const sign = i % 2 ? 1 : -1, X = rand(36, 103) * sign, Y = rand(-245, -158);
          draw(
            "M-5 -91 Q" + X * 0.2 + " " + (Y + 45) + " " + X + " " + Y + "Q" + X * 0.22 + " " + (Y + 53) + " 5 -70",
            "#62432a"
          );
          if (k === "roots")
            draw("M0 -80 Q" + X * 0.6 + " -48 " + X + " 12", "#60432c", 6);
          if (snow) fork(X, Y, sign * 0.92, rand(28, 43), 3);
          else canopy(X, Y, rand(48, 86));
        }
      });
    }
    function fern(x, y, a, s) {
      local(x, y, a, s, () => {
        for (let i = 0; i < 18; i++) {
          const t = i / 18, side = 17 * Math.sin(t * 2.64);
          for (const sign of [-1, 1])
            blade(
              side,
              -t * 111,
              0.28 + sign * (1.35 - 0.95 * t),
              11 + Math.sin(Math.PI * t) * 22,
              6.5 * (1 - t) + 2,
              sign === 1 ? sun : mid
            );
        }
        draw("M0 3Q31 -65 5 -115", "#e9de8c", 1.7);
      });
    }
    function cactus(x, y, s) {
      local(x, y, 0, s, () => {
        for (const [d, w] of [
          ["M-2 -46Q-44 -46 -44 -74V-101", 20],
          ["M4 -80Q39 -80 39 -104V-138", 18],
          ["M0 0V-199", 35]
        ]) {
          draw(d, shade, w);
          draw(d, deep, w * 0.83);
          draw(d, mid, w * 0.53);
          draw(d, sun, w * 0.18);
        }
        for (let i = 0; i < 75; i++)
          draw(
            "M" + rand(-15, 15) + " " + rand(-193, -4) + "l-1 -2",
            "#fff6be",
            1.2
          );
        if (h.index < 2) bloom(0, -216, 0.91, "#fffceb");
      });
    }
    for (let side = 0; side < 2; side++) {
      c.save();
      if (side) {
        c.translate(1440, 0);
        c.scale(-1, 1);
      }
      if (sea) {
        for (let i = 0; i < 8; i++)
          draw("M" + i * 51 + " 0l-79 244 49 0 70 -244", "#effff42b");
        for (let i = 0; i < 63; i++) {
          const x = rand(0, 355), y = rand(11, 224), r = rand(1.4, 7);
          oval(x, y, r, r, "#dffeff63");
          oval(x - r * 0.29, y - r * 0.33, r * 0.33, r * 0.2, "white");
        }
      }
      if (!sea)
        for (let i = 0; i < 3; i++) {
          const x = 314 + i * 44 + side * 634, y = (side ? 76 : 54) - i * 9;
          local(
            x,
            y,
            rand(-0.4, 0.4),
            rand(0.5, 0.9),
            () => draw("M-13 -4Q-4 -5 0 2Q6 -5 13 -4Q4 -2 0 5Q-5 -1 -13 -4", "#536c5c")
          );
        }
      if (["oak", "tropical", "gum", "roots", "scrub"].includes(k)) {
        tree(168 - side * 41, 233, 0.67);
        tree(40, 235, 1.15);
        if (!snow && k !== "scrub") canopy(120, -9, 108);
      }
      if (k === "pine")
        for (let j = 0; j < 6; j++)
          local(j * 46, 236, 0, 1 - j * 0.11, () => {
            draw("M0 8V-229", "#5d4533", 10);
            for (let i = 0; i < 10; i++) {
              const y = -237 + i * 21, w = 19 + i * 6;
              draw(
                "M0 " + y + "l" + w + " 57 -" + w + " -9 -" + w + " 9Z",
                i % 2 ? deep : shade
              );
              if (snow) oval(-8, y + 33, w * 0.59, 6, "#f6fcff", -0.52);
            }
          });
      if (k === "bamboo")
        for (let i = 0; i < 8; i++)
          local(i * 29, 240, rand(-0.14, 0.25), 1, () => {
            for (let j = 0; j < 7; j++) {
              draw("M0 " + -j * 45 + "v-39", deep, 18);
              draw("M4 " + -j * 45 + "v-39", mid, 8);
              for (let n = 0; n < 7; n++)
                blade(
                  0,
                  -j * 45,
                  rand(-2.1, 2.1),
                  rand(24, 93),
                  10,
                  pick([mid, deep, sun])
                );
            }
          });
      if (k === "savanna") {
        draw("M95 252Q104 179 87 124M99 184L179 111M97 176L21 125", "#503a2a", 9);
        for (let i = 0; i < 6; i++) canopy(i * 41, 100 + Math.abs(3 - i) * 8, 60);
      }
      if (k === "cactus") {
        cactus(232, 217, 0.53);
        cactus(79, 244, 1);
      }
      if (!h.wet)
        draw(
          "M0 154 Q113 222 278 224T503 290H0Z",
          wash(168, 269, desert ? ["#ffc879", "#c66e38"] : [mid, shade])
        );
      for (let j = 0; j < 140; j++) {
        let x = rand(0, 408), y = rand(202, 242) + 28e-5 * x * x;
        if (k === "roots") {
          if (j % 4 === 0) {
            const height = rand(9, 40);
            draw("M" + x + " " + y + "q-7 -10 0 -" + height, "#5a4227", 3);
            oval(x, y, rand(6, 21), 1, "#e0f5d5a8");
          }
          continue;
        }
        if (h.wet && !sea) {
          oval(
            x,
            y,
            rand(8, 40),
            rand(2, 9),
            pick([mid, deep, shade, sun]),
            rand(-0.13, 0.13)
          );
          continue;
        }
        blade(
          x,
          y,
          rand(-0.64, 1.1),
          rand(11, field ? 133 : 57),
          rand(2, field ? 6 : 15),
          pick([sun, mid, deep, shade])
        );
        if (field && j % 5 === 0) {
          const Y = y - rand(73, 143);
          draw(
            "M" + x + " " + y + "Q" + x + " " + (Y + 19) + " " + (x + 24) + " " + Y,
            deep,
            1.6
          );
          oval(x + 24, Y, 4, 19, k === "tundra" ? "#fffdf0" : "#e8b763", 0.61);
        }
      }
      if (!desert && !field && !h.wet)
        for (let j = 0; j < 4; j++)
          fern(105 + j * 37, 265, rand(-0.3, 1.36), rand(0.75, 1.27));
      for (let j = 0; j < 43; j++) {
        const x = rand(-20, 370), y = rand(231, 278) + x * 17e-5 * x;
        if (sea) {
          const z = rand(30, 300) * (1 - x / 550);
          draw(
            "M" + x + " " + y + "q-46 -40 0 -" + z * 0.48 + "t1 -" + z * 0.52,
            pick([deep, shade, mid]),
            rand(5, 18)
          );
          oval(x + 11, y - z * 0.5, 6, 11, sun, 0.35);
        } else if (k === "roots") {
          if (j % 3 === 0) {
            const root = "M" + x * 0.49 + " 161 Q" + (x - 23) + " 172 " + x + " " + y;
            draw(root, "#553621", rand(8, 14));
            draw(root, "#bf8852", 2);
            oval(x, y, 19, 1.5, "#ffefbd98");
          }
        } else if (h.wet && j % 3 === 0) {
          const z = rand(51, 154);
          draw("M" + x + " " + y + "v-" + z, deep, 2);
          if (j % 2) {
            local(x, y - z, rand(-0.28, 0.28), rand(0.68, 1.3), () => {
              oval(0, 0, 48, 15, deep);
              oval(0, -4, 44, 12, mid);
              for (let m = 0; m < 16; m++) {
                const a = 6.28 * m / 16;
                draw(
                  "M0 -4L" + 42 * Math.cos(a) + " " + (11 * Math.sin(a) - 4),
                  sun,
                  0.72
                );
              }
              oval(0, -4, 3, 1.3, sun);
            });
          } else if (h.index > 1) {
            draw("M" + (x - 17) + " " + (y - z) + " l10 14h13l10 -14", "#795124");
            oval(x, y - z, 17, 7, "#c78b37");
            for (let m = 0; m < 9; m++)
              oval(
                x + Math.cos(2.4 * m) * Math.sqrt(m) * 5,
                y - z + Math.sin(2.4 * m) * Math.sqrt(m) * 1.8,
                1.8,
                1.1,
                "#573720"
              );
          } else
            for (let b = -3; b <= 3; b++)
              blade(
                x,
                y - z,
                b * 0.37,
                rand(25, 39),
                18,
                b % 2 ? "#ee8b94" : "#ffcfbf",
                true
              );
        } else
          blade(
            x,
            y,
            rand(-1.48, 1.4),
            rand(32, k === "tropical" ? 177 : 89),
            rand(11, k === "tropical" ? 71 : 31),
            pick([mid, deep, shade]),
            true
          );
      }
      if (!sea && !snow && !h.wet && k !== "dune")
        for (let j = 0; j < (h.index === 0 ? 36 : h.index === 1 ? 28 : h.index === 2 ? 12 : 6); j++) {
          const x = rand(0, 340), y = rand(157, 247) + x * 25e-5 * x;
          draw("M" + x + " " + y + "q-9 31 6 110", deep, 1.8);
          bloom(
            x,
            y,
            rand(0.43, 1.22),
            pick(["#fffdfa", "#ffcc39", "#fffbe9", "#f88776", h.bloom[0]]),
            pick([5, 8, 10])
          );
        }
      if (snow && k === "oak") {
        draw("M-10 8 Q136 2 260 28", "#573a27", 8);
        draw("M-10 3 Q136 -3 260 23", "#fff", 5);
        for (let j = 0; j < 5; j++) fork(36 + j * 48, 8 + j * 4, 2.2, 23, 2);
      } else if (["oak", "tropical", "gum", "roots", "scrub"].includes(k)) {
        draw("M-15 11Q133 -8 295 15", "#473820", 5);
        for (let i = 0; i < 32; i++) {
          const x = rand(0, 296);
          blade(
            x,
            x * 0.04 - 3,
            rand(1.25, 3.5),
            rand(29, 91) * (1 - x / 485),
            rand(12, 29),
            pick([sun, deep, mid, shade]),
            true
          );
        }
      }
      if (snow)
        for (let i = 0; i < 140; i++)
          oval(rand(0, 353), rand(0, 244), rand(0.8, 3), 2, "#ffffffab");
      c.restore();
    }
    if (night) {
      rect(0, 280, wash(0, 280, ["#17205613", "#16264522", "#0b192f6b"]));
      for (let j = 0; j < 45; j++) {
        const x = (j % 2 ? 1110 : 0) + rng() * 324, y = rand(130, 259);
        const glow = c.createRadialGradient(x, y, 1, x, y, 10);
        glow.addColorStop(0, "#fff88fb8");
        glow.addColorStop(1, "#e2f84100");
        oval(x, y, 10, 10, glow);
        oval(x, y, 1.4, 1.4, "#fffecd");
      }
    }
  }

  // site/index.js
  (() => {
    const { icon, esc, burst, notify, motion, animate } = window.Senyu;
    const $ = (sel) => document.querySelector(sel);
    const all = (sel) => [...document.querySelectorAll(sel)];
    const root = document.documentElement;
    const read = (key, fallback) => {
      try {
        return JSON.parse(localStorage.getItem("senyu-" + key)) ?? fallback;
      } catch {
        return fallback;
      }
    };
    function save(key, val) {
      try {
        localStorage.setItem("senyu-" + key, JSON.stringify(val));
      } catch {
      }
    }
    const { environments: environments2, seasons, setScene } = Senyu;
    const locationButton = $("#habitat"), places = $("#places");
    const updateLabels = staticLabels(document.body);
    installLanguage();
    updateLabels();
    const seasonKeys = ["\u6625", "\u590F", "\u79CB", "\u51AC"];
    let seasonNames = seasonKeys.map(tr);
    const seasonImages = ["cherry", "sunflower", "maple", "flake"];
    const known = read("landscape", {});
    let scene = Object.hasOwn(environments2, known.scene) ? known.scene : "forest";
    let season = seasons.includes(known.season) ? known.season : "spring";
    const bio = (key, h = Senyu.habitat()) => '<span class="bio" aria-hidden="true">' + Senyu.svgArt(key, h, true) + "</span>";
    $(".emblem").innerHTML = bio("oak") + bio("acorn");
    $("#empty").insertAdjacentHTML("afterbegin", Senyu.art("seed"));
    const landscape = installLandscape($(".landscape"));
    const labelFor = (key) => bio(environments2[key].symbol, Senyu.habitat(key, "spring")) + tr(environments2[key].title);
    function toggleMenu(show) {
      places.hidden = !show;
      locationButton.setAttribute("aria-expanded", show);
      if (show)
        animate(
          places,
          [
            { transform: "translateY(-4px)", opacity: 0 },
            { transform: "translateY(0)", opacity: 1 }
          ],
          { duration: 200 }
        );
    }
    for (const id of Object.keys(environments2)) {
      const b = document.createElement("button");
      b.dataset.place = id;
      b.innerHTML = labelFor(id) + icon("check");
      b.onclick = () => {
        toggleMenu(false);
        locationButton.focus();
        chooseClimate(id, season);
      };
      places.append(b);
    }
    locationButton.onclick = () => toggleMenu(places.hidden);
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".habitat")) toggleMenu(false);
    });
    document.addEventListener("focusin", (e) => {
      if (!e.target.closest(".habitat")) toggleMenu(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !places.hidden) {
        toggleMenu(false);
        locationButton.focus();
      }
      if (places.contains(e.target) && [
        "ArrowDown",
        "ArrowUp",
        "ArrowLeft",
        "ArrowRight",
        "Home",
        "End"
      ].includes(e.key)) {
        e.preventDefault();
        const allPlaces = [...places.children];
        const columns = getComputedStyle(places).gridTemplateColumns.split(" ").length;
        const offset = {
          ArrowDown: columns,
          ArrowUp: -columns,
          ArrowLeft: -1,
          ArrowRight: 1
        }[e.key];
        const index = e.key === "Home" ? 0 : e.key === "End" ? allPlaces.length - 1 : allPlaces.indexOf(e.target) + offset;
        allPlaces[(index + allPlaces.length) % allPlaces.length].focus();
      }
      if (e.key === "ArrowDown" && e.target === locationButton) {
        e.preventDefault();
        toggleMenu(true);
        places.querySelector("[aria-pressed=true]").focus();
      }
    });
    seasons.forEach((s, i) => {
      const btn = document.createElement("button");
      btn.innerHTML = bio(seasonImages[i], Senyu.habitat("forest", s)) + seasonNames[i];
      btn.setAttribute("aria-label", seasonNames[i] + (zh() ? "\u5B63" : ""));
      btn.onclick = () => chooseClimate(scene, s);
      $("#seasons").append(btn);
    });
    function materialName(name, id) {
      if (!zh()) return guide(id, language()).split("~")[0];
      const h = Senyu.currentHabitat();
      if (id === "Button") return h.plant + "\u6309\u94AE";
      if (id === "Checkbox")
        return (h.id === "sand" ? "\u7802\u5CA9" : h.id === "bamboo" ? "\u7AF9\u8282" : h.snow ? "\u51B0\u6676" : "\u5E74\u8F6E") + "\u590D\u9009\u6846";
      if (id === "Stepper" && scene === "forest") return name;
      if (id === "Rate" || id === "Stepper")
        return ({
          acorn: "\u6A61\u679C",
          seedpod: "\u83B2\u84EC",
          lotus: "\u8377\u82B1",
          cone: "\u677E\u679C",
          pear: "\u4ED9\u4EBA\u638C\u679C",
          berry: "\u6D46\u679C",
          pod: "\u79CD\u835A",
          bamboo: "\u7AF9\u53F6",
          star: "\u6D77\u661F",
          banksia: "\u4F5B\u5854\u82B1",
          orchid: "\u5170\u82B1",
          cotton: "\u68C9\u8349",
          campion: "\u8747\u5B50\u8349",
          monarch: "\u6591\u8776",
          beetle: "\u7532\u866B",
          lily: "\u7761\u83B2"
        }[h.fruit] || "\u679C\u5B9E") + (id === "Rate" ? "\u8BC4\u5206" : "\u8BA1\u6570\u5668");
      return name;
    }
    function atmosphere() {
      const climate = $(".weather");
      const rain = scene === "rain" && season === "summer";
      const snow = Senyu.currentHabitat().snow;
      const leaves = !["sand", "namib", "kelp"].includes(scene) && (season === "autumn" || season === "spring");
      climate.className = "weather " + (rain ? "rain" : snow ? "snow" : leaves ? "leaves" : "sunlit");
      const count = rain ? 42 : snow ? 28 : leaves ? 9 : 0;
      climate.replaceChildren();
      for (let i = 0; i < count; i++) {
        const bit = document.createElement("i");
        const size = rain ? 1 : snow ? 2 + i % 4 : 6 + i % 5;
        const seconds = rain ? 0.75 + i % 5 / 10 : 6 + i % 5;
        const x = (i % 2 ? 70 : 0) + i * 13.21 % 29;
        bit.style.cssText = `left:${x}%;width:${size}px;animation-delay:-${i * 1.24}s;animation-duration:${seconds}s`;
        climate.append(bit);
      }
    }
    let climateCaption = false;
    function observation() {
      const h = Senyu.currentHabitat();
      if (zh()) return [h.place, h.note];
      const [region, ...notes] = phenology(scene, language()).split("~");
      return [region, notes[seasons.indexOf(season)]];
    }
    function renderClimate(init) {
      const s = scene, index = seasons.indexOf(season);
      locationButton.innerHTML = labelFor(s) + icon("down");
      const h = Senyu.currentHabitat();
      const [region, note] = observation();
      locationButton.title = region + " \xB7 " + note;
      climateCaption = !init;
      if (climateCaption)
        $("#hero-caption").textContent = region + " \xB7 " + tr(h.title) + "   /   " + note;
      locationButton.setAttribute(
        "aria-label",
        tr("\u5207\u6362\u573A\u666F") + " \xB7 " + tr(environments2[s].title)
      );
      all("#places button").forEach(
        (b) => b.setAttribute("aria-pressed", b.dataset.place === s)
      );
      all("#seasons button").forEach(
        (b, i) => b.setAttribute("aria-pressed", i === index)
      );
    }
    function chooseClimate(s, t, init = false) {
      if (!init && s === scene && t === season) return;
      scene = s;
      season = t;
      setScene(scene, season);
      save("landscape", { scene, season });
      landscape(Senyu.currentHabitat());
      atmosphere();
      renderClimate(init);
      if (init) return;
      cards.forEach((card) => {
        const [name, id] = cardData.get(card);
        card.querySelector("h2").firstChild.textContent = materialName(name, id);
      });
      syncSaved();
      filter();
      if (!$("#spec").hidden) renderDesign();
      if (!motion()) return;
      const visible = all(".card:not([hidden]) .demo").filter(
        (el) => el.getBoundingClientRect().top < innerHeight
      );
      visible.forEach(
        (demo2, i) => animate(
          demo2,
          [
            { opacity: 0.4, transform: "translateY(5px) scale(.97)" },
            { opacity: 1, transform: "none" }
          ],
          { duration: 400, delay: i * 32, easing: "ease-out", fill: "backwards" }
        )
      );
      all(".falling").forEach((el) => el.remove());
      for (let k = 0; k < 10; k++) {
        const petal = document.createElement("span");
        const x = (k % 2 ? 68 : 0) + Math.random() * 29;
        petal.className = "falling";
        petal.innerHTML = Senyu.svgArt(
          Senyu.currentHabitat().snow ? "flake" : Senyu.currentHabitat().symbol,
          Senyu.currentHabitat(),
          true
        );
        petal.style.cssText = `width:${9 + Math.random() * 14}px;left:${x}%`;
        $(".motes").append(petal);
        const f = animate(
          petal,
          [
            { transform: "translateY(0)", opacity: 0 },
            { opacity: 0.94, offset: 0.25 },
            { transform: "translate(35px,140px) rotate(135deg)", offset: 0.55 },
            { transform: "translate(-8px,310px) rotate(300deg)", opacity: 0 }
          ],
          { duration: 1300 + Math.random() * 800, delay: k * 56, fill: "both" }
        );
        f.onfinish = f.oncancel = () => petal.remove();
      }
    }
    chooseClimate(scene, season, true);
    const stored = read("saved", []);
    const saved = new Set(Array.isArray(stored) ? stored : []);
    const groups = [
      ["\u5168\u90E8\u7EC4\u4EF6", "grid"],
      ["\u57FA\u7840\u64CD\u4F5C", "tap"],
      ["\u8868\u5355\u8F93\u5165", "form"],
      ["\u5BFC\u822A", "sign"],
      ["\u6570\u636E\u5C55\u793A", "layers"],
      ["\u53CD\u9988", "bell"]
    ];
    const entries = [
      [
        "\u53F6\u7247\u6309\u94AE",
        "Button",
        1,
        `<n-button>\u786E\u8BA4</n-button>
<n-button tone="gold">\u53D6\u6D88</n-button>`,
        "\u5DE6\u4FA7\u4E3A\u4E3B\u64CD\u4F5C\uFF0C\u53F3\u4FA7\u4E3A\u6B21\u64CD\u4F5C\u3002\u4EE5\u53F6\u67C4\u4E3A\u652F\u70B9\uFF0C\u6309\u4E0B\u65F6\u53F6\u7247\u5FAE\u5377\uFF0C\u677E\u624B\u65F6\u7EC6\u53F6\u6563\u5F00\u3002",
        "\u6811\u53F6 \u786E\u5B9A \u53D6\u6D88"
      ],
      [
        "\u5207\u53F6\u8681\u8FDB\u5EA6\u6761",
        "Progress",
        4,
        '<n-progress value="60" step="10" controls></n-progress>',
        "\u70B9\u64AD\u653E\uFF0C\u5207\u53F6\u8681\u80CC\u7740\u53F6\u7247\u6CBF\u679D\u6761\u884C\u8D70\u3002\u523B\u7EBF\u59CB\u7EC8\u663E\u793A\u5B9E\u9645\u8FDB\u5EA6\u3002controls \u5F00\u542F\u6F14\u793A\u64CD\u4F5C\uFF0C\u63A5\u5165\u771F\u5B9E\u4EFB\u52A1\u65F6\u53EF\u79FB\u9664\u3002",
        "\u8FDB\u5EA6 \u6606\u866B \u8682\u8681"
      ],
      [
        "\u74E2\u866B\u5F00\u5173",
        "Switch",
        1,
        `<n-switch checked label="\u6668\u5149"></n-switch>
<n-switch label="\u665A\u98CE"></n-switch>`,
        "\u74E2\u866B\u6CBF\u7740\u679D\u69FD\u79FB\u52A8\uFF0C\u7ECF\u8FC7\u7684\u5730\u65B9\u957F\u51FA\u82D4\u85D3\u3002checked \u63A7\u5236\u5F00\u5173\uFF0Con \u548C off \u53EF\u6539\u5199\u4E24\u79CD\u72B6\u6001\u7684\u6587\u5B57\u3002",
        "\u77F3\u5934 toggle \u5207\u6362"
      ],
      [
        "\u9732\u73E0\u6ED1\u5757",
        "Slider",
        1,
        `<n-slider value="65" unit="%"></n-slider>`,
        "\u62E8\u52A8\u9732\u73E0\uFF0C\u7EC6\u85E4\u6CBF\u7740\u679D\u6761\u4F38\u5C55\u3002\u53EF\u7528\u65B9\u5411\u952E\u5FAE\u8C03\uFF0C\u4E5F\u53EF\u901A\u8FC7 min\u3001max \u548C step \u8BBE\u7F6E\u8303\u56F4\u4E0E\u6B65\u957F\u3002",
        "\u6ED1\u52A8\u6761 \u62D6\u52A8 \u85E4\u8513 range"
      ],
      [
        "\u6C34\u9EFE\u6ED1\u5757",
        "WaterSlider",
        1,
        '<n-slider water value="36" unit="%"></n-slider>',
        "\u62D6\u52A8\u6C34\u9EFE\uFF0C\u6C34\u9762\u6F3E\u5F00\u4E24\u9053\u6CE2\u7EB9\u3002\u65B9\u5411\u952E\u53EF\u9010\u683C\u79FB\u52A8\u3002",
        "\u6606\u866B \u6C34\u9762 \u62D6\u52A8 range"
      ],
      [
        "\u5C3A\u8816\u8FDB\u5EA6\u6761",
        "LoopProgress",
        4,
        '<n-progress insect="worm" controls value="35" step="5"></n-progress>',
        "\u64AD\u653E\u65F6\uFF0C\u5C3A\u8816\u5148\u56FA\u5B9A\u524D\u8DB3\uFF0C\u518D\u62F1\u80CC\u6536\u8179\uFF0C\u6700\u540E\u5411\u524D\u63A2\u51FA\u5934\u90E8\u3002",
        "\u8FDB\u5EA6 \u6606\u866B \u6BDB\u6BDB\u866B"
      ],
      [
        "\u53F6\u8109\u8F93\u5165\u6846",
        "Input",
        2,
        `<n-input placeholder="\u4E3A\u690D\u7269\u53D6\u4E2A\u540D\u5B57"></n-input>`,
        "\u53F6\u8109\u6CBF\u7740\u5E95\u7EB9\u5C55\u5F00\uFF0C\u805A\u7126\u65F6\u9732\u73E0\u6ED1\u5411\u53F6\u5C16\u3002\u53EF\u8BBE\u7F6E maxlength\u3001required \u548C name\uFF0C\u7528\u4E8E\u539F\u751F\u8868\u5355\u3002",
        "\u6587\u672C textfield"
      ],
      [
        "\u679C\u5B9E\u9009\u62E9\u5668",
        "Select",
        2,
        `<n-select label="\u89C2\u6D4B\u5730\u70B9" options="\u5C71\u8C37\u6EAA\u8FB9,\u6797\u95F4\u7A7A\u5730,\u6E56\u5FC3\u5C0F\u5C9B" images="acorn,fern,lotus"></n-select>`,
        "\u89E6\u78B0\u6728\u7EB9\u94ED\u724C\uFF0C\u5C55\u5F00\u6797\u95F4\u9009\u5355\u3002\u65B9\u5411\u952E\u9884\u89C8\u9009\u9879\uFF0C\u56DE\u8F66\u9009\u53D6\uFF0CEscape \u53D6\u6D88\u3002",
        "\u4E0B\u62C9\u6846 dropdown"
      ],
      [
        "\u82B1\u671F\u65E5\u5386",
        "DatePicker",
        2,
        `<n-date label="\u89C2\u5BDF\u65E5\u671F" value="2026-04-12"></n-date>`,
        "\u70B9\u51FB\u5E74\u6708\u6807\u9898\u5207\u6362\u6708\u4EFD\u548C\u5E74\u4EFD\u3002\u65B9\u5411\u952E\u79FB\u52A8\u4E00\u5929\u6216\u4E00\u5468\uFF0CPageUp \u548C PageDown \u7FFB\u6708\u3002\u53EF\u8BBE\u7F6E min\u3001max \u9650\u5236\u53EF\u9009\u65E5\u671F\u3002",
        "\u65E5\u671F \u65F6\u95F4"
      ],
      [
        "\u6797\u95F4\u641C\u7D22\u6846",
        "Search",
        2,
        `<n-search placeholder="\u641C\u7D22\u690D\u7269" options="\u94F6\u674F,\u94F6\u83B2\u82B1,\u96EA\u677E,\u7EA2\u67AB,\u9752\u82D4" images="bud,daisy,cone,maple,fern"></n-search>`,
        "\u6C34\u6CE2\u95F4\u6572\u5165\u6587\u5B57\uFF0C\u6309\u4E0A\u4E0B\u952E\u9884\u89C8\u5EFA\u8BAE\uFF0C\u56DE\u8F66\u9009\u4E2D\u3002\u4E5F\u80FD\u8F93\u5165\u5217\u8868\u4EE5\u5916\u7684\u540D\u79F0\u3002",
        "\u67E5\u627E \u8054\u60F3"
      ],
      [
        "\u53F6\u7B3A\u6587\u672C\u57DF",
        "Textarea",
        2,
        `<n-textarea placeholder="\u8BB0\u5F55\u6B64\u523B\u7684\u98CE\u666F\u2026" maxlength="80"></n-textarea>`,
        "\u5728\u53F6\u7B3A\u4E0A\u5199\u4E00\u6BB5\u89C2\u5BDF\u7B14\u8BB0\uFF0C\u53F3\u4E0B\u65B9\u5B9E\u65F6\u663E\u793A\u5DF2\u7528\u5B57\u6570\u3002",
        "\u591A\u884C \u8F93\u5165\u6846"
      ],
      [
        "\u91C7\u96C6\u591A\u9009\u6846",
        "MultiSelect",
        2,
        '<n-multi-select label="\u91C7\u96C6\u7269" options="\u53F6\u7247,\u82B1\u74E3,\u679C\u5B9E,\u79CD\u5B50,\u82D4\u85D3" images="bud,cherry,berry,acorn,fern" value="\u53F6\u7247,\u679C\u5B9E"></n-multi-select>',
        "\u9010\u4E2A\u52FE\u9009\u91C7\u96C6\u7269\uFF0C\u6BCF\u6B21\u52FE\u9009\u90FD\u4F1A\u66F4\u65B0\u503C\u3002\u5B8C\u6210\u6536\u8D77\u83DC\u5355\uFF0C\u6E05\u7A7A\u79FB\u9664\u5168\u90E8\u9009\u62E9\u3002",
        "\u590D\u9009 \u4E0B\u62C9 \u591A\u9009"
      ],
      [
        "\u6797\u5F84\u7EA7\u8054",
        "Cascader",
        2,
        '<n-cascader label="\u9009\u62E9\u751F\u5883" options="\u5C71\u5730/\u9AD8\u5C71\u8349\u7538,\u5C71\u5730/\u9488\u53F6\u6797,\u6E7F\u5730/\u8377\u5858,\u6E7F\u5730/\u7EA2\u6811\u6797,\u6D77\u6D0B/\u5DE8\u85FB\u68EE\u6797"></n-cascader>',
        "\u659C\u7EBF\u8868\u793A\u5C42\u7EA7\uFF0C\u9017\u53F7\u5206\u9694\u4E0D\u540C\u8DEF\u5F84\u3002\u5C55\u5F00\u5206\u652F\u540E\u70B9\u9009\u672B\u7EA7\uFF0C\u6216\u7528\u5DE6\u65B9\u5411\u952E\u8FD4\u56DE\u3002",
        "\u8054\u52A8 \u4E8C\u7EA7\u83DC\u5355 \u4E0B\u62C9 \u5206\u7C7B"
      ],
      [
        "\u7269\u5019\u65E5\u671F\u8303\u56F4",
        "DateRange",
        2,
        '<n-date-range label="\u89C2\u5BDF\u5468\u671F" value="2026-04-12,2026-04-18"></n-date-range>',
        "\u5148\u70B9\u5F00\u59CB\u65E5\uFF0C\u518D\u9009\u7ED3\u675F\u65E5\u3002\u53EF\u8DE8\u6708\u6216\u9006\u5E8F\u9009\u62E9\uFF0C\u6309 Escape \u653E\u5F03\u5C1A\u672A\u5B8C\u6210\u7684\u8303\u56F4\u3002",
        "\u65E5\u5386 \u65F6\u95F4\u6BB5 \u533A\u95F4"
      ],
      [
        "\u65E5\u6677\u65F6\u95F4\u9009\u62E9",
        "TimePicker",
        2,
        '<n-time label="\u51FA\u53D1\u65F6\u95F4" value="08:30" step="5"></n-time>',
        "\u5206\u5217\u9009\u62E9\u5C0F\u65F6\u548C\u5206\u949F\uFF0C\u70B9\u786E\u5B9A\u540E\u63D0\u4EA4\u3002step \u662F\u5206\u949F\u95F4\u9694\uFF0C\u652F\u6301\u65B9\u5411\u952E\u3002",
        "\u65F6\u5206 \u65F6\u95F4\u9009\u62E9\u5668"
      ],
      [
        "\u82B1\u8272\u9009\u62E9\u5668",
        "ColorPicker",
        2,
        '<n-color value="#315f46" label="\u6807\u8BB0\u8272"></n-color>',
        "\u4ECE\u53F6\u7247\u8272\u6837\u4E2D\u9009\u62E9\u4E00\u79CD\u989C\u8272\u3002\u53EF\u901A\u8FC7 options \u6307\u5B9A\u4E00\u7EC4\u9017\u53F7\u5206\u9694\u7684\u516D\u4F4D\u5341\u516D\u8FDB\u5236\u8272\u503C\u3002",
        "\u989C\u8272 \u8C03\u8272\u677F \u8272\u5361"
      ],
      [
        "\u677E\u679C\u5BC6\u7801\u6846",
        "Password",
        2,
        '<n-password label="\u5BC6\u7801" placeholder="\u8F93\u5165\u793A\u4F8B\u5BC6\u7801"></n-password>',
        "\u70B9\u51FB\u773C\u775B\u5207\u6362\u53EF\u89C1\u6027\u3002\u6F14\u793A\u8BF7\u4F7F\u7528\u865A\u6784\u5185\u5BB9\uFF0C\u9875\u9762\u4E0D\u4F1A\u4FDD\u5B58\u8F93\u5165\u3002",
        "\u5BC6\u7801\u6846 \u663E\u793A \u9690\u85CF"
      ],
      [
        "\u5E74\u8F6E\u9A8C\u8BC1\u7801",
        "PinInput",
        2,
        '<n-pin length="6" label="\u516D\u4F4D\u9A8C\u8BC1\u7801"></n-pin>',
        "\u5728\u5E74\u8F6E\u4E0A\u8F93\u5165\u6216\u7C98\u8D34\u6570\u5B57\uFF0C\u652F\u6301\u79FB\u52A8\u7AEF\u81EA\u52A8\u586B\u5145\u3002length \u652F\u6301 3 \u5230 8 \u4F4D\u3002",
        "OTP \u6570\u5B57 \u9A8C\u8BC1\u7801"
      ],
      [
        "\u679D\u95F4\u7A7F\u68AD\u6846",
        "Transfer",
        2,
        '<n-transfer options="\u5C71\u8336,\u767D\u6866,\u680E\u6811,\u94F6\u674F" value="\u94F6\u674F"></n-transfer>',
        "\u5728\u4EFB\u610F\u4E00\u680F\u52FE\u9009\u6807\u672C\uFF0C\u70B9\u51FB\u4E2D\u95F4\u7684\u7BAD\u5934\u79FB\u52A8\u3002\u53F3\u4FA7\u4EE3\u8868\u9009\u4E2D\u7684\u6761\u76EE\u3002",
        "\u7A7F\u68AD \u79FB\u52A8\u5217\u8868"
      ],
      [
        "\u6807\u672C\u6587\u4EF6\u9009\u62E9",
        "FileUpload",
        2,
        '<n-upload label="\u9009\u62E9\u89C2\u5BDF\u8BB0\u5F55" accept=".csv,.txt,.json"></n-upload>',
        "\u672C\u5730\u9009\u62E9\u4E00\u4E2A\u6587\u4EF6\uFF0C\u53EF\u79FB\u9664\u6216\u66F4\u6362\u3002\u7528 name \u63A5\u5165 FormData\uFF0C\u4F20\u8F93\u7531\u4E1A\u52A1\u65B9\u81EA\u884C\u5904\u7406\u3002",
        "\u4E0A\u4F20\u9644\u4EF6 \u6587\u4EF6"
      ],
      [
        "\u6797\u95F4\u5206\u6BB5\u9009\u62E9",
        "Segmented",
        2,
        '<n-segmented label="\u9636\u6BB5" options="\u840C\u82BD,\u5F00\u82B1,\u7ED3\u679C" value="\u5F00\u82B1"></n-segmented>',
        "\u70B9\u51FB\u6216\u7528\u65B9\u5411\u952E\u9009\u62E9\u4E00\u4E2A\u9636\u6BB5\u3002\u5F53\u524D\u9009\u62E9\u968F\u8868\u5355\u63D0\u4EA4\u3002",
        "\u5355\u9009 \u5206\u6BB5\u5207\u6362"
      ],
      [
        "\u751F\u957F\u65F6\u95F4\u7EBF",
        "Timeline",
        4,
        '<n-timeline options="\u4E09\u6708,\u56DB\u6708,\u4E5D\u6708" notes="\u5E7C\u82BD\u7834\u571F|\u82B1\u5E8F\u8212\u5C55|\u679C\u5B9E\u6210\u719F"></n-timeline>',
        "\u6CBF\u4E3B\u830E\u6392\u5217\u4E8B\u4EF6\u3002options \u7528\u9017\u53F7\u5206\u9694\u65F6\u95F4\uFF0Cnotes \u7528\u7AD6\u7EBF\u5206\u9694\u8BF4\u660E\u3002",
        "\u8BB0\u5F55 \u65F6\u95F4\u8F74"
      ],
      [
        "\u82B1\u4FE1\u63D0\u9192",
        "Alert",
        5,
        '<n-alert message="\u82B1\u671F\u5C06\u81F3\uFF0C\u8BB0\u5F97\u590D\u8BBF"></n-alert>',
        "\u5728\u9875\u9762\u4E2D\u6301\u7EED\u663E\u793A\u4E00\u6761\u63D0\u9192\uFF0C\u5173\u95ED\u65F6\u53D1\u51FA dismiss \u4E8B\u4EF6\u3002",
        "\u8B66\u544A \u63D0\u9192 \u6A2A\u5E45"
      ],
      [
        "\u5E74\u8F6E\u590D\u9009\u6846",
        "Checkbox",
        2,
        `<n-checkbox checked>\u5FAE\u98CE</n-checkbox>
<n-checkbox>\u7EC6\u96E8</n-checkbox>
<n-checkbox checked>\u6696\u9633</n-checkbox>`,
        "\u52FE\u9009\u65F6\u6CBF\u7EB9\u7406\u523B\u4E0B\u5BF9\u53F7\uFF0C\u6728\u7247\u8FB9\u7F18\u62BD\u51FA\u4E00\u7247\u5AE9\u53F6\u3002\u6BCF\u679A\u6728\u7247\u90FD\u80FD\u72EC\u7ACB\u9009\u62E9\u3002",
        "\u52FE\u9009 \u6811\u6869 \u591A\u9009"
      ],
      [
        "\u82B1\u6735\u5355\u9009\u6846",
        "Radio",
        2,
        `<n-radio options="\u6E05\u6668,\u5348\u540E,\u9EC4\u660F" value="\u5348\u540E"></n-radio>`,
        "\u9009\u4E2D\u7684\u82B1\u6735\u8F6C\u52A8\u5E76\u8212\u5C55\u82B1\u74E3\u3002options \u4E2D\u7528\u82F1\u6587\u9017\u53F7\u5206\u9694\u9009\u9879\uFF0C\u540C\u4E00\u7EC4\u53EA\u6709\u4E00\u6735\u5F69\u8272\u7684\u82B1\u3002",
        "\u96CF\u83CA \u9009\u62E9"
      ],
      [
        "\u6A61\u679C\u8BC4\u5206",
        "Rate",
        2,
        `<n-rate value="4"></n-rate>`,
        "\u5212\u8FC7\u6807\u672C\u53EF\u4EE5\u9884\u89C8\u5206\u6570\uFF0C\u70B9\u9009\u540E\u4F9D\u6B21\u8DC3\u8D77\u3002\u7528 max \u8BBE\u7F6E\u6700\u9AD8\u5206\uFF0C\u7528 value \u8BBE\u7F6E\u5DF2\u9009\u5206\u6570\u3002",
        "rating \u6253\u5206 \u661F\u7EA7"
      ],
      [
        "\u6811\u679D\u6EDA\u52A8\u6761",
        "ScrollView",
        1,
        `<n-scroll label="\u6797\u95F4\u65E5\u8BB0">
  <p>\u6E05\u6668\uFF0C\u7B2C\u4E00\u6EF4\u9732\u6C34\u4ECE\u53F6\u5C16\u6EDA\u843D\u3002\u6CBF\u7740\u5C0F\u5F84\u5411\u524D\u8D70\uFF0C\u9E1F\u9E23\u4ECE\u6811\u68A2\u4E00\u58F0\u58F0\u4F20\u6765\u3002</p>
  <p>\u9633\u5149\u7A7F\u8FC7\u679D\u53F6\uFF0C\u5728\u77F3\u9636\u4E0A\u843D\u4E0B\u7EC6\u788E\u7684\u5149\u6591\u3002\u98CE\u6380\u5F00\u4E00\u7247\u53F6\u5B50\uFF0C\u80CC\u9762\u85CF\u7740\u4E00\u53EA\u74E2\u866B\u3002</p>
  <p>\u508D\u665A\u7684\u5929\u7A7A\u9010\u6E10\u67D3\u6210\u871C\u8272\uFF0C\u8FDC\u5904\u4F20\u6765\u6D41\u6C34\u7684\u58F0\u97F3\u3002\u5408\u4E0A\u4ECA\u5929\u7684\u81EA\u7136\u7B14\u8BB0\uFF0C\u660E\u5929\u518D\u6765\u3002</p>
</n-scroll>`,
        "\u6EDA\u52A8\u6587\u5B57\uFF0C\u6216\u6CBF\u679D\u6761\u62D6\u52A8\u679C\u5B9E\u3002\u9605\u8BFB\u4F4D\u7F6E\u4E0E\u679C\u5B9E\u9AD8\u5EA6\u540C\u6B65\uFF0C\u4E5F\u80FD\u805A\u7126\u6587\u5B57\u540E\u7528\u65B9\u5411\u952E\u7FFB\u9605\u3002",
        "\u6EDA\u52A8\u89C6\u56FE \u6EDA\u52A8\u5BB9\u5668 scrollbar"
      ],
      [
        "\u8611\u83C7\u8BA1\u6570\u5668",
        "Stepper",
        1,
        `<n-number value="3" min="0" max="6"></n-number>`,
        "\u6309\u4E00\u6B21\u52A0\u53F7\u5C31\u591A\u51FA\u4E00\u4E2A\u5C0F\u4F19\u4F34\uFF0C\u5230\u8FBE\u6570\u91CF\u8FB9\u754C\u65F6\u5BF9\u5E94\u6309\u94AE\u505C\u6B62\u54CD\u5E94\u3002",
        "\u589E\u51CF \u6570\u5B57 inputnumber"
      ],
      [
        "\u6D46\u679C\u6807\u7B7E",
        "Tag",
        4,
        `<n-tags options="\u6E7F\u6DA6,\u5411\u9633,\u8010\u5BD2"></n-tags>`,
        "\u70B9\u51FB\u4E00\u9897\u6D46\u679C\u79FB\u9664\u5C5E\u6027\uFF0C\u70B9\u52A0\u53F7\u6309\u539F\u9009\u9879\u987A\u5E8F\u8865\u56DE\u3002",
        "\u6807\u7B7E chips"
      ],
      [
        "\u5375\u77F3\u5206\u9875",
        "Pagination",
        3,
        `<n-pages total="8" value="2"></n-pages>`,
        "\u6DF1\u8272\u5375\u77F3\u6807\u8BB0\u5F53\u524D\u9875\u3002\u7FFB\u9875\u65F6\u4FDD\u7559\u90BB\u8FD1\u9875\u7801\uFF0C\u7528\u65B9\u5411\u6309\u94AE\u9010\u9875\u524D\u8FDB\u6216\u540E\u9000\u3002",
        "\u9875\u7801 page"
      ],
      [
        "\u56DB\u5B63\u9875\u7B7E",
        "Tabs",
        3,
        `<n-tabs options="\u6625,\u590F,\u79CB,\u51AC" notes="\u679D\u5934\u7684\u7B2C\u4E00\u6735\u82B1|\u9633\u5149\u7A7F\u8FC7\u5C42\u5C42\u7EFF\u53F6|\u679C\u5B9E\u538B\u5F2F\u4E86\u6811\u679D|\u971C\u82B1\u843D\u5728\u7A97\u8FB9"></n-tabs>`,
        "\u6BCF\u4E2A\u5B63\u8282\u5BF9\u5E94\u4E00\u9875\u77ED\u7B3A\u3002\u70B9\u51FB\u6216\u6309\u5DE6\u53F3\u65B9\u5411\u952E\u5207\u6362\uFF0C\u7AD6\u7EBF\u5206\u9694\u5404\u9875\u5185\u5BB9\u3002",
        "\u6807\u7B7E \u5207\u6362 \u5206\u6BB5 segmented"
      ],
      [
        "\u751F\u957F\u6B65\u9AA4\u6761",
        "Steps",
        3,
        `<n-steps options="\u53D1\u82BD,\u5C55\u53F6,\u5F00\u82B1,\u7ED3\u679C" value="\u5C55\u53F6"></n-steps>`,
        "\u6CBF\u751F\u957F\u8F68\u8FF9\u70B9\u9009\u6B65\u9AA4\uFF0C\u5DF2\u8D70\u8FC7\u7684\u9636\u6BB5\u4FDD\u6301\u5F69\u8272\uFF0C\u672A\u5230\u7684\u9636\u6BB5\u6DE1\u51FA\u3002",
        "\u6D41\u7A0B \u6B65\u8FDB"
      ],
      [
        "\u5C0F\u5F84\u5BFC\u822A",
        "Breadcrumb",
        3,
        `<n-crumb options="\u56FE\u9274,\u690D\u7269,\u53F6\u7247" value="\u53F6\u7247" notes="\u6D4F\u89C8\u5168\u90E8\u81EA\u7136\u8BB0\u5F55|\u67E5\u770B\u690D\u7269\u5206\u7C7B|\u67E5\u770B\u53F6\u7247\u7EC6\u8282"></n-crumb>`,
        "\u70B9\u9009\u8DEF\u5F84\u4E2D\u7684\u4E00\u6BB5\uFF0C\u7EFF\u53F6\u79FB\u52A8\u5230\u5F53\u524D\u5C42\u7EA7\u3002\u901A\u8FC7 change \u4E8B\u4EF6\u63A5\u5165\u9875\u9762\u8DEF\u7531\u3002",
        "\u9762\u5305\u5C51 \u8DEF\u5F84"
      ],
      [
        "\u679D\u53F6\u83DC\u5355",
        "Menu",
        3,
        `<n-menu label="\u9009\u62E9\u5C0F\u5F84" options="\u6CBF\u6EAA\u800C\u884C,\u7A7F\u8FC7\u6811\u6797,\u767B\u4E0A\u5C71\u9876"></n-menu>`,
        "\u70B9\u51FB\u5C55\u5F00\u8DEF\u5F84\uFF0C\u9009\u4E2D\u4E00\u9879\u66F4\u65B0\u6309\u94AE\u6587\u5B57\u3002\u6309 Escape \u6216\u70B9\u7A7A\u767D\u5904\u6536\u8D77\u3002",
        "\u4E0B\u62C9 \u83DC\u5355"
      ],
      [
        "\u8568\u53F6\u6298\u53E0\u9762\u677F",
        "Collapse",
        4,
        `<n-collapse label="\u8568\u53F6\u5982\u4F55\u5C55\u5F00\uFF1F">
  \u65B0\u751F\u7684\u8568\u53F6\u5377\u6210\u5C0F\u5C0F\u7684\u87BA\u65CB\uFF0C\u968F\u7740\u751F\u957F\u9010\u6E10\u8212\u5C55\u3002
</n-collapse>`,
        "\u8F7B\u89E6\u6807\u9898\uFF0C\u5185\u5BB9\u4F1A\u50CF\u8568\u53F6\u4E00\u6837\u5411\u4E0B\u8212\u5C55\u5F00\u3002\u4F7F\u7528\u539F\u751F details \u4FDD\u7559\u952E\u76D8\u4EA4\u4E92\u3002",
        "\u5C55\u5F00 \u624B\u98CE\u7434 accordion"
      ],
      [
        "\u8776\u7FFC\u8F6E\u64AD",
        "Carousel",
        4,
        `<n-carousel options="\u84DD\u8776,\u6A59\u8776,\u91D1\u9F9F\u5B50,\u871C\u8702,\u873B\u8713" images="blue,orange,beetle,bee,dragonfly"></n-carousel>`,
        "\u5DE6\u53F3\u6ED1\u52A8\u6807\u672C\u6216\u70B9\u51FB\u4E24\u4FA7\u7BAD\u5934\u5FAA\u73AF\u7FFB\u9605\u3002images \u4E2D\u7684\u7ED8\u5236\u540D\u79F0\u6309\u987A\u5E8F\u5BF9\u5E94 options \u4E2D\u7684\u6587\u5B57\u3002",
        "\u7FFB\u9875 \u8D70\u9A6C\u706F swiper"
      ],
      [
        "\u7EA2\u679C\u5FBD\u6807",
        "Badge",
        4,
        `<n-badge count="3"></n-badge>`,
        "\u7528\u4E00\u679A\u7EA2\u679C\u63D0\u793A\u672A\u8BFB\u6570\u91CF\uFF0C\u70B9\u51FB\u5207\u6362\u5DF2\u8BFB\u4E0E\u672A\u8BFB\u72B6\u6001\u3002",
        "\u89D2\u6807 \u6D88\u606F"
      ],
      [
        "\u5206\u679D\u6811\u5F62\u63A7\u4EF6",
        "Tree",
        4,
        `<n-tree label="\u81EA\u7136\u7B14\u8BB0" options="\u82B1\u6735,\u53F6\u7247,\u679C\u5B9E"></n-tree>`,
        "\u5C55\u5F00\u4E3B\u679D\u67E5\u770B\u5B50\u9879\uFF0C\u9009\u62E9\u5176\u4E2D\u4E00\u9879\u5207\u6362\u8BB0\u5F55\u7C7B\u522B\u3002",
        "\u76EE\u5F55 \u5217\u8868 \u5C42\u7EA7"
      ],
      [
        "\u8424\u706B\u866B\u52A0\u8F7D",
        "Loading",
        5,
        `<n-loading duration="3200" label="\u5DF2\u70B9\u4EAE"></n-loading>`,
        "\u8424\u706B\u866B\u4EA4\u66FF\u53D1\u5149\u8868\u793A\u7B49\u5F85\uFF0C\u5B8C\u6210\u540E\u957F\u51FA\u65B0\u82BD\u3002duration \u4EE5\u6BEB\u79D2\u8BA1\uFF0C\u7701\u7565\u65F6\u6301\u7EED\u7B49\u5F85\u3002",
        "\u7B49\u5F85 loading spinner"
      ],
      [
        "\u82B1\u4FE1\u8F7B\u63D0\u793A",
        "Toast",
        5,
        `<n-toast label="\u6536\u96C6\u82B1\u7C89" message="\u5DF2\u6536\u96C6\u4E00\u4EFD\u82B1\u7C89"></n-toast>`,
        "\u82B1\u7C89\u6563\u5F00\u7684\u540C\u65F6\uFF0C\u5728\u5E95\u90E8\u77ED\u6682\u663E\u793A\u64CD\u4F5C\u7ED3\u679C\u3002\u4E5F\u53EF\u4EE5\u76F4\u63A5\u8C03\u7528 Senyu.notify \u663E\u793A\u81EA\u5B9A\u4E49\u6D88\u606F\u3002",
        "\u6D88\u606F \u63D0\u9192 \u63D0\u793A"
      ],
      [
        "\u65B0\u82BD\u5BF9\u8BDD\u6846",
        "Dialog",
        5,
        `<n-dialog label="\u79CD\u4E0B\u79CD\u5B50" confirm="\u64AD\u79CD">
  \u7ED9\u79CD\u5B50\u7559\u4E00\u5BF8\u677E\u8F6F\u7684\u571F\u58E4\uFF0C\u7B49\u5F85\u5B83\u957F\u51FA\u7B2C\u4E00\u7247\u53F6\u5B50\u3002
</n-dialog>`,
        "\u6253\u5F00\u65F6\u7126\u70B9\u79FB\u5230\u5BF9\u8BDD\u6846\u4E2D\uFF0C\u53EF\u6309 Escape \u9000\u51FA\u3002\u4E3B\u6309\u94AE\u53D1\u51FA confirm \u4E8B\u4EF6\u3002",
        "\u5F39\u7A97 \u6A21\u6001\u6846 modal"
      ],
      [
        "\u53F6\u5F71\u62BD\u5C49",
        "Drawer",
        5,
        `<n-drawer label="\u89C2\u5BDF\u624B\u518C" confirm="\u6536\u8D77\u624B\u518C">
  \u6E05\u6668\u89C2\u5BDF\u53F6\u9762\u4E0A\u7684\u9732\u73E0\uFF0C\u5348\u540E\u8BB0\u5F55\u82B1\u6735\u671D\u5411\uFF0C\u508D\u665A\u7559\u610F\u679D\u5934\u7684\u8BBF\u5BA2\u3002
</n-drawer>`,
        "\u4FA7\u8FB9\u62BD\u5C49\u627F\u8F7D\u8865\u5145\u5185\u5BB9\uFF0C\u50CF\u7FFB\u5F00\u4E00\u672C\u7530\u91CE\u624B\u518C\u3002\u5173\u95ED\u540E\u7126\u70B9\u56DE\u5230\u539F\u6765\u7684\u6309\u94AE\u3002",
        "\u4FA7\u8FB9\u680F \u9762\u677F"
      ],
      [
        "\u6797\u95F4\u6C14\u6CE1",
        "Tooltip",
        5,
        `<n-tooltip label="\u89C2\u5BDF\u6807\u672C">\u4E00\u679A\u6765\u81EA\u5C71\u91CE\u7684\u81EA\u7136\u6807\u672C</n-tooltip>`,
        "\u60AC\u505C\u3001\u70B9\u51FB\u6216\u7528\u952E\u76D8\u805A\u7126\u6807\u672C\uFF0C\u67E5\u770B\u7B80\u77ED\u6CE8\u91CA\u3002\u6309 Escape \u6536\u8D77\u3002",
        "\u6587\u5B57\u63D0\u793A \u6C14\u6CE1 popover"
      ],
      [
        "\u6668\u96FE\u9AA8\u67B6\u5C4F",
        "Skeleton",
        5,
        `<n-skeleton duration="3200" label="\u7B14\u8BB0\u5DF2\u8F7D\u5165"></n-skeleton>`,
        "\u67D4\u5149\u626B\u8FC7\u9519\u843D\u7684\u5360\u4F4D\u884C\uFF0C\u51CF\u5C11\u5185\u5BB9\u52A0\u8F7D\u524D\u7684\u5E03\u5C40\u8DF3\u52A8\u3002\u53EF\u968F\u65F6\u91CD\u64AD\u3002",
        "\u5360\u4F4D \u52A0\u8F7D"
      ]
    ];
    const sprig = `<svg width="52" height="22" viewBox="0 0 52 22" fill="currentColor" aria-hidden="true"><path d="M1 5Q22 14 51 11" stroke="currentColor" fill="none"/><path d="M14 9C8 9 4 6 1 3Q10 3 14 9M24 10Q16 11 12 1Q22 4 24 10M34 11Q26 11 24 3Q32 5 34 11M42 11Q36 12 34 6Q40 7 42 11M20 10Q14 17 6 15Q10 10 20 10M31 11Q25 20 16 20Q22 12 31 11M41 11Q36 17 29 18Q34 12 41 11"/></svg>`;
    all(".spray").forEach((node) => node.innerHTML = sprig);
    all("[data-icon]").forEach(
      (node) => node.innerHTML = icon(node.dataset.icon)
    );
    for (let i = 0; i < 17; i++) {
      const particle = document.createElement("i");
      particle.style.cssText = `left:${i * 59 % 99}%;top:${i * 23 % 85 + 12}%;animation-duration:${6 + i % 5}s;animation-delay:-${i * 1.8}s`;
      $(".motes").append(particle);
    }
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    function setMotion(on) {
      root.dataset.motion = on ? "on" : "off";
      $("#motion").setAttribute("aria-checked", on);
      if (!on) document.getAnimations().forEach((anim) => anim.cancel());
      $("#motion").disabled = reduced.matches;
      $("#motion").title = reduced.matches ? tr("\u5DF2\u8DDF\u968F\u7CFB\u7EDF\u51CF\u5C11\u52A8\u6001\u6548\u679C") : tr("\u4EA4\u4E92\u52A8\u6548");
    }
    function setTheme(night) {
      root.dataset.theme = night ? "night" : "day";
      landscape(Senyu.currentHabitat());
      $("#theme").innerHTML = icon(night ? "sun" : "moon");
      $("#theme").title = night ? tr("\u5207\u6362\u65E5\u95F4\u6A21\u5F0F") : tr("\u5207\u6362\u591C\u95F4\u6A21\u5F0F");
      $("#theme").setAttribute("aria-label", $("#theme").title);
      $('meta[name="theme-color"]').content = night ? "#16251f" : "#faf8ef";
    }
    setMotion(!reduced.matches && read("motion", true));
    setTheme(read("night", false));
    reduced.onchange = () => setMotion(!reduced.matches && read("motion", true));
    $("#motion").onclick = () => {
      setMotion(root.dataset.motion === "off");
      save("motion", root.dataset.motion === "on");
    };
    $("#theme").onclick = () => {
      const night = root.dataset.theme !== "night";
      setTheme(night);
      save("night", night);
      if (page === "design") renderDesign();
    };
    let group = 0, page = "gallery";
    const finder = $(".finder input");
    const filterBar = $(".filters");
    const dialog = $("#details");
    const cardData = /* @__PURE__ */ new Map();
    const cards = [];
    function syncSaved() {
      $("#saved-count").textContent = saved.size || "";
      cards.forEach((card) => {
        const [baseName, id] = cardData.get(card);
        const name = materialName(baseName, id);
        card.querySelector(".inspect").setAttribute("aria-label", name + " \xB7 " + tr("\u9884\u89C8\u4E0E\u7528\u6CD5"));
        card.querySelector(".inspect").title = tr("\u9884\u89C8\u4E0E\u7528\u6CD5");
        const btn = card.querySelector(".favorite");
        btn.setAttribute("aria-pressed", saved.has(id));
        btn.title = (saved.has(id) ? tr("\u53D6\u6D88\u6536\u85CF") : tr("\u6536\u85CF")) + " " + name;
        btn.setAttribute("aria-label", btn.title);
      });
    }
    entries.forEach((entry) => {
      const [baseName, id, , example] = entry;
      const name = materialName(baseName, id);
      const card = document.createElement("article");
      card.className = "card";
      cardData.set(card, entry);
      cards.push(card);
      card.innerHTML = `<header><h2>${name}<small>${id}</small></h2>
      <button class="favorite">${icon("heart")}</button>
      <button class="inspect">${icon("expand")}</button>
    </header><div class="demo" data-kind="${id}">${localMarkup(example)}</div>`;
      card.querySelector(".favorite").onclick = (e) => {
        if (saved.has(id)) saved.delete(id);
        else {
          saved.add(id);
          burst(e.currentTarget, "maple", 3);
        }
        save("saved", [...saved]);
        syncSaved();
        if (page === "favorites") filter();
      };
      card.querySelector(".inspect").onclick = () => inspect(entry);
      $(".cards").append(card);
    });
    syncSaved();
    groups.forEach(([name, symbol], i) => {
      const btn = document.createElement("button");
      btn.innerHTML = icon(symbol) + tr(name);
      btn.onclick = () => {
        group = i;
        if (page === "gallery")
          history.replaceState(null, "", i === 2 ? "#forms" : "#gallery");
        filter(true);
        if (filterBar.scrollWidth > filterBar.clientWidth)
          filterBar.scrollTo({
            left: btn.offsetLeft - 22,
            behavior: motion() ? "smooth" : "instant"
          });
      };
      filterBar.append(btn);
    });
    function filter(enter = false) {
      const text = finder.value.toLowerCase().trim();
      $(".clear").hidden = !finder.value;
      $(".finder kbd").hidden = !!finder.value;
      all(".filters button").forEach(
        (btn, i) => btn.setAttribute("aria-pressed", i === group)
      );
      let count = 0;
      cards.forEach((card) => {
        const [title, id, category, , , keywords] = cardData.get(card);
        card.hidden = !!(page === "favorites" && !saved.has(id) || group && group !== category || !(title + materialName(title, id) + id + keywords).toLowerCase().includes(text));
        if (!card.hidden) {
          if (enter && count < 9)
            animate(
              card,
              [
                { opacity: 0.2, transform: "translateY(8px)" },
                { opacity: 1, transform: "none" }
              ],
              {
                duration: 285,
                delay: 25 * count,
                fill: "backwards",
                easing: "ease-out"
              }
            );
          count++;
        }
      });
      $("#search-status").textContent = zh() ? `\u5171 ${count} \u4E2A\u7EC4\u4EF6` : tr("\u7EC4\u4EF6\u56FE\u9274") + " \xB7 " + count;
      $("#empty").hidden = !!count;
      const none = page === "favorites" && !saved.size;
      $("#empty h2").textContent = none ? tr("\u8FD8\u6CA1\u6709\u6536\u85CF") : tr("\u6CA1\u6709\u627E\u5230\u76F8\u5173\u7EC4\u4EF6");
      $("#empty p").textContent = none ? tr("\u70B9\u51FB\u7EC4\u4EF6\u53F3\u4E0A\u89D2\u7684\u7231\u5FC3\uFF0C\u5C31\u80FD\u5728\u8FD9\u91CC\u627E\u5230\u5B83\u3002") : tr("\u8BD5\u8BD5\u5176\u4ED6\u5173\u952E\u8BCD\uFF0C\u6216\u5207\u6362\u7EC4\u4EF6\u5206\u7C7B\u3002");
      $("#empty button").textContent = none ? tr("\u6D4F\u89C8\u56FE\u9274") : tr("\u6E05\u9664\u7B5B\u9009");
      $("#empty button").onclick = () => {
        if (none) location.hash = "gallery";
        else {
          finder.value = "";
          group = 0;
          filter(true);
        }
      };
    }
    finder.oninput = () => filter();
    $(".clear").onclick = () => {
      finder.value = "";
      filter();
      finder.focus();
    };
    document.addEventListener("keydown", (e) => {
      if ($("dialog[open]") || $("input:focus, textarea:focus, select:focus") || page === "design")
        return;
      if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        finder.focus();
      }
    });
    function inspect([name, id, , example, concept]) {
      example = localMarkup(example);
      if (!zh()) concept = guide(id, language()).split("~")[1];
      $("#detail-title").innerHTML = materialName(name, id) + "<small>" + id + "</small>";
      const demo2 = $("#details .demo");
      demo2.dataset.kind = id;
      demo2.innerHTML = example;
      $(".concept").textContent = concept;
      const states = $("#progress-states");
      const progress = demo2.querySelector("n-progress");
      states.hidden = !progress;
      if (progress) {
        const select = states.querySelector("select");
        select.value = "active";
        select.onchange = () => {
          progress.setAttribute("status", select.value);
          const sample = document.createElement("div");
          sample.setAttribute("value", Math.round(+progress.value));
          if (progress.hasAttribute("insect"))
            sample.setAttribute("insect", "worm");
          sample.setAttribute("status", select.value);
          $("#details pre code").textContent = "<n-progress " + [...sample.attributes].map((a) => a.name + '="' + a.value + '"').join(" ") + "></n-progress>";
          $("#copy").innerHTML = icon("copy") + tr("\u590D\u5236\u4EE3\u7801");
        };
      }
      $("#details pre code").textContent = example;
      $("#copy").innerHTML = icon("copy") + tr("\u590D\u5236\u4EE3\u7801");
      dialog.showModal();
      dialog.scrollTop = 0;
    }
    $(".close").onclick = () => dialog.close();
    dialog.onclick = (e) => {
      if (e.target === dialog) dialog.close();
    };
    dialog.onclose = () => {
      if (!dialog.open) {
        $("#details .demo").replaceChildren();
        for (const sel of [
          "#detail-title",
          ".concept",
          "#details pre code",
          "#copy"
        ])
          $(sel).replaceChildren();
        $("#progress-states select").onchange = null;
      }
    };
    $("#copy").onclick = async () => {
      const selection = window.getSelection(), range = document.createRange();
      try {
        await navigator.clipboard.writeText($("#details pre code").textContent);
      } catch {
        range.selectNodeContents($("#details pre code"));
        selection.removeAllRanges();
        selection.addRange(range);
        if (!document.execCommand("copy")) {
          notify(tr("\u4EE3\u7801\u5DF2\u9009\u4E2D\uFF0C\u8BF7\u6309\u590D\u5236\u5FEB\u6377\u952E"));
          return;
        }
        selection.removeAllRanges();
      }
      $("#copy").innerHTML = icon("check") + tr("\u5DF2\u590D\u5236");
    };
    const snippet = () => `<link rel="stylesheet" href="./nature.css">
<script src="./nature.js" defer><\/script>

<n-button>${tr("\u786E\u8BA4")}</n-button>
<n-switch checked name="light"></n-switch>
<n-slider value="65" unit="%"></n-slider>

<script>
  document.addEventListener('DOMContentLoaded', () => {
    Senyu.setLocale('${language()}');
    Senyu.setScene('${scene}', '${season}');
  });
<\/script>`;
    function renderDesign() {
      const colors = {
        ink: "\u6B63\u6587",
        fern: "\u5F3A\u8C03",
        moss: "\u70B9\u7F00",
        paper: "\u7EB8\u8272",
        surface: "\u5361\u7247",
        edge: "\u8FB9\u7EBF"
      };
      const styles = getComputedStyle(root);
      const colorChips = Object.entries(colors).map(([key, name]) => {
        const color = styles.getPropertyValue("--" + key).trim().toUpperCase();
        return `<button class="chip" data-color="${color}" title="${tr("\u590D\u5236\u8272\u503C")} ${color}"><i style="background:var(--${key})"></i>${tr(name)}<small>${color}</small></button>`;
      }).join("");
      $("#spec").innerHTML = `
      <article class="intro">
        <h2>${tr("\u68EE\u8BED UI")} <small>Nature UI Kit</small></h2>
        <p>${zh() ? `\u68EE\u8BED\u628A\u5E38\u89C1\u7684\u7F51\u9875\u63A7\u4EF6\u505A\u6210\u53EF\u4EE5\u89E6\u78B0\u7684\u81EA\u7136\u7269\u3002\u53F6\u7247\u6309\u4E0B\u4F1A\u56DE\u5F39\uFF0C\u9732\u73E0\u6CBF\u7740\u85E4\u8513\u6EDA\u52A8\uFF0C\u82B1\u6735\u5728\u9009\u4E2D\u65F6\u7EFD\u5F00\u3002\u5171 42 \u4E2A\u81EA\u5B9A\u4E49\u5143\u7D20\u3001${entries.length} \u4E2A\u6F14\u793A\uFF0C\u63D0\u4F9B 16 \u79CD\u573A\u666F\u548C\u56DB\u4E2A\u5B63\u8282\u3002` : tr("\u7B80\u4ECB")}</p>
        <div class="intro-links"><a href="./docs/research/index.html">${tr("\u751F\u6001\u8C03\u7814")}</a><a class="primary" href="./senyu-ui.zip" download>${icon("down")}${tr("\u4E0B\u8F7D\u7EC4\u4EF6\u5E93")}</a><a href="#gallery">${tr("\u4F53\u9A8C\u5168\u90E8\u7EC4\u4EF6")} ${icon("right")}</a></div>
      </article>
      <article class="palette"><h2>${tr(environments2[scene].title)} \xB7 ${seasonNames[seasons.indexOf(season)]}<small>${tr("\u4E3B\u9898\u914D\u8272")}</small></h2>
        <p>${locationButton.title} \xB7 ${tr("\u70B9\u51FB\u8272\u5757\u590D\u5236\u8272\u503C\u3002")}</p><div class="samples">${colorChips}</div>
      </article>
      <article class="guide-motion"><h2>${tr("\u4EA4\u4E92\u8282\u594F")} <small>Motion</small></h2>
        <p>${zh() ? `\u52A8\u4F5C\u4ECE\u89E6\u70B9\u5F00\u59CB\u3002\u77ED\u6309\u8BA9\u53F6\u7247\u4E0B\u6C89\uFF0C\u5207\u6362\u8BA9\u74E2\u866B\u79FB\u52A8\uFF0C\u9009\u4E2D\u8BA9\u82B1\u74E3\u5C55\u5F00\u3002\u5173\u95ED\u9876\u90E8\u52A8\u6548\u540E\uFF0C\u6240\u6709\u72B6\u6001\u4F1A\u76F4\u63A5\u5207\u6362\u3002` : tr("\u52A8\u6548\u8BF4\u660E")}</p>
        <div class="guide-examples"><div><n-button>${tr("\u8F7B\u89E6")}</n-button><small>${tr("\u56DE\u5F39")} \xB7 470 ms</small></div><div><n-switch checked on="" off=""></n-switch><small>${tr("\u5C55\u7FC5")} \xB7 530 ms</small></div><div><n-radio options=" "></n-radio><small>${tr("\u8212\u5C55")} \xB7 480 ms</small></div></div>
      </article>
      <article class="start"><h2>${tr("\u5FEB\u901F\u63A5\u5165")} <small>Web Components</small></h2>
        <p>${zh() ? `\u4E0B\u8F7D\u5E76\u89E3\u538B\u540E\uFF0C\u5C06 nature.css \u548C nature.js \u653E\u5728\u7F51\u9875\u540C\u7EA7\u76EE\u5F55\u3002\u4F7F\u7528\u81EA\u5B9A\u4E49\u5143\u7D20\u63D2\u5165\u63A7\u4EF6\u3002\u4E0B\u65B9\u4EE3\u7801\u4F1A\u8DDF\u968F\u5F53\u524D\u573A\u666F\u4E0E\u5B63\u8282\u66F4\u65B0\u3002` : tr("\u63A5\u5165\u8BF4\u660E")}</p>
        <pre tabindex="0"><code>${esc(snippet())}</code></pre>
        <p>${zh() ? `\u7528 <code>value</code> \u8BFB\u53D6\u5F53\u524D\u503C\uFF0C\u7528 <code>checked</code> \u8BFB\u53D6\u5F00\u5173\u548C\u590D\u9009\u6846\u72B6\u6001\u3002\u76D1\u542C <code>input</code> \u53EF\u8DDF\u8E2A\u62D6\u52A8\uFF0C\u76D1\u542C <code>change</code> \u53EF\u83B7\u53D6\u6700\u7EC8\u9009\u62E9\u3002` : tr("\u4E8B\u4EF6\u8BF4\u660E")}</p>
      </article>`;
      all(".chip").forEach(
        (b) => b.onclick = async () => {
          try {
            await navigator.clipboard.writeText(b.dataset.color);
            notify(tr("\u5DF2\u590D\u5236\u8272\u503C") + " " + b.dataset.color);
          } catch {
            const range = document.createRange();
            range.selectNodeContents(b.querySelector("small"));
            window.getSelection().removeAllRanges();
            window.getSelection().addRange(range);
            notify(tr("\u5DF2\u9009\u4E2D\u8272\u503C") + " " + b.dataset.color);
          }
        }
      );
    }
    const views = {
      gallery: [
        "\u81EA\u7136\u63A7\u4EF6\u56FE\u9274",
        "Nature UI Kit",
        "\u4E00\u5957\u968F\u5730\u57DF\u4E0E\u56DB\u5B63\u53D8\u5316\u7684\u81EA\u7136\u4EA4\u4E92\u7EC4\u4EF6\u5E93"
      ],
      design: [
        "\u8BBE\u8BA1\u89C4\u8303",
        "Design Language",
        "\u4ECE\u6797\u95F4\u53D6\u8272\uFF0C\u4EE5\u8349\u6728\u7684\u751F\u957F\u8282\u594F\u56DE\u5E94\u89E6\u78B0"
      ],
      favorites: [
        "\u6211\u7684\u6536\u85CF",
        "My Collection",
        "\u628A\u559C\u6B22\u7684\u81EA\u7136\u63A7\u4EF6\uFF0C\u6536\u8FDB\u81EA\u5DF1\u7684\u56FE\u9274"
      ]
    };
    function renderTitle() {
      const [title, en, caption] = views[page];
      $("h1").textContent = tr(title);
      $("#subtitle").textContent = language() === "en" ? "Senyu UI" : en;
      if (!climateCaption) $("#hero-caption").textContent = tr(caption);
      document.title = tr(title) + " \xB7 " + tr("\u68EE\u8BED UI");
    }
    function route() {
      const hash = location.hash.slice(1);
      page = Object.hasOwn(views, hash) ? hash : "gallery";
      climateCaption = false;
      renderTitle();
      $("#library").hidden = page === "design";
      $("#spec").hidden = page !== "design";
      if (page === "design") renderDesign();
      all("nav a").forEach(
        (x) => x.setAttribute("aria-current", x.hash === "#" + page ? "page" : "false")
      );
      group = hash === "forms" ? 2 : 0;
      finder.value = "";
      filterBar.scrollLeft = 0;
      filter();
      window.scrollTo(0, 0);
    }
    document.addEventListener("senyu:localizing", () => {
      for (const card of cards)
        translateDemo(card.querySelector(".demo"), cardData.get(card)[3]);
    });
    document.addEventListener("localechange", () => {
      updateLabels();
      seasonNames = seasonKeys.map(tr);
      all("#places button").forEach(
        (b) => b.innerHTML = labelFor(b.dataset.place) + icon("check")
      );
      all("#seasons button").forEach((b, i) => {
        b.lastChild.textContent = seasonNames[i];
        b.setAttribute("aria-label", seasonNames[i] + (zh() ? "\u5B63" : ""));
      });
      renderClimate(!climateCaption);
      for (const card of cards) {
        const [name, id] = cardData.get(card);
        card.querySelector("h2").firstChild.textContent = materialName(name, id);
      }
      all(".filters button").forEach(
        (b, i) => b.innerHTML = icon(groups[i][1]) + tr(groups[i][0])
      );
      setMotion(root.dataset.motion === "on");
      setTheme(root.dataset.theme === "night");
      renderTitle();
      syncSaved();
      filter();
      if (page === "design") renderDesign();
    });
    window.onhashchange = route;
    route();
    $("#up").onclick = () => window.scrollTo({ top: 0, behavior: motion() ? "smooth" : "instant" });
    window.addEventListener(
      "scroll",
      () => $("#up").hidden = window.scrollY < 560,
      { passive: true }
    );
  })();
})();
