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
  function catalog(source2) {
    const rows = /* @__PURE__ */ new Map();
    for (const line of source2.trim().split("\n")) {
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
  function translateDemo(container, source2) {
    const template = document.createElement("template");
    template.innerHTML = localMarkup(source2);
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
    const names = Object.values(api.languages);
    const ids = Object.keys(api.languages);
    select.setAttribute("options", names.join(","));
    let saved;
    try {
      saved = localStorage.getItem("senyu-locale");
    } catch {
    }
    const query = new URLSearchParams(location.search).get("lang");
    const preferred = api.resolveLocale(query || saved || navigator.language);
    api.setLocale(preferred);
    const update2 = () => {
      select.setAttribute("label", tr("\u8BED\u8A00"));
      select.value = api.languages[language()];
      select.setAttribute("aria-label", tr("\u8BED\u8A00"));
      select.title = tr("\u8BED\u8A00");
      select.dataset.lang = language().split("-")[0].toUpperCase();
      select.style.setProperty(
        "--locale-id",
        JSON.stringify(select.dataset.lang)
      );
    };
    update2();
    document.addEventListener("localechange", update2);
    select.onchange = () => {
      api.setLocale(ids[names.indexOf(select.value)]);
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
        const source2 = node.data;
        writes.push(() => node.data = source2.replace(key, tr(key)));
      }
      for (const attr of ["title", "aria-label", "placeholder"]) {
        const key = el.getAttribute(attr);
        if (key) writes.push(() => el.setAttribute(attr, tr(key)));
      }
    }
    return () => writes.forEach((write) => write());
  }

  // site/example.js
  var main = document.querySelector("main");
  var source = document.querySelector("template").content;
  var habitats = Object.values(Senyu.environments);
  var place = source.querySelector("#place");
  var season = source.querySelector("#season");
  place.setAttribute("options", habitats.map((h) => h.title).join(","));
  place.setAttribute("images", habitats.map((h) => h.symbol).join(","));
  var controls = [...source.querySelectorAll("nav > *, form div > *")].map(
    (el) => [el, el.outerHTML]
  );
  main.append(source);
  var update = staticLabels(document.body);
  var form = document.querySelector("form");
  var note = document.querySelector("#note");
  var entry;
  function render() {
    update();
    renderEntry();
    document.title = tr("\u81EA\u7136\u89C2\u5BDF\u672D\u8BB0") + " \xB7 " + tr("\u68EE\u8BED UI");
  }
  document.addEventListener("senyu:localizing", () => {
    for (const [el, markup] of controls)
      translateDemo({ children: [el] }, markup);
  });
  document.addEventListener("localechange", render);
  installLanguage();
  render();
  function change() {
    const index = (el) => el.getAttribute("options").split(",").indexOf(el.value);
    Senyu.setScene(habitats[index(place)].id, Senyu.seasons[index(season)]);
  }
  document.querySelector("nav").onchange = change;
  change();
  document.querySelector("#clear-note").onclick = () => {
    form.reset();
    entry = null;
    note.textContent = tr("\u8FD9\u4EFD\u793A\u4F8B\u53EA\u5728\u5F53\u524D\u9875\u9762\u751F\u6210\u8BB0\u5F55\u3002");
  };
  form.onsubmit = (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const index = (name) => form.querySelector('[name="' + name + '"]').getAttribute("options").split(",").indexOf(data.get(name));
    entry = {
      place: data.get("place"),
      date: data.get("date"),
      species: index("species"),
      time: index("time"),
      humidity: data.get("humidity"),
      breeze: data.has("breeze")
    };
    renderEntry();
    Senyu.notify(tr("\u89C2\u5BDF\u8BB0\u5F55\u5DF2\u751F\u6210"));
  };
  function renderEntry() {
    if (!entry) return;
    const option = (name) => form.querySelector('[name="' + name + '"]').getAttribute("options").split(",")[entry[name]];
    const date = entry.date && new Intl.DateTimeFormat(Senyu.getLocale(), { timeZone: "UTC" }).format(
      new Date(entry.date)
    );
    note.textContent = [
      entry.place,
      date,
      option("species"),
      option("time"),
      tr("\u7A7A\u6C14\u6E7F\u5EA6") + " " + entry.humidity + "%",
      tr(entry.breeze ? "\u5FAE\u98CE" : "\u65E0\u98CE")
    ].filter(Boolean).join(" \xB7 ");
  }
})();
