/*! Senyu UI | MIT | Generated from src/ by npm run build */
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
  var getLocale = () => locale;
  function catalog(source) {
    const rows = /* @__PURE__ */ new Map();
    for (const line2 of source.trim().split("\n")) {
      const row = line2.trim().split("|");
      if (row.length !== tags.length || row.some((word) => !word) || rows.has(row[0]))
        throw Error("Invalid translation row: " + line2);
      rows.set(row[0], row);
    }
    return (key, language = locale) => rows.get(key)?.[tags.indexOf(language)] ?? key;
  }
  function setLocale(tag) {
    const next = resolveLocale(tag), previous = locale;
    document.documentElement.lang = next;
    if (next === previous) return;
    locale = next;
    document.dispatchEvent(
      new CustomEvent("senyu:localizing", { detail: { locale, previous } })
    );
    for (const el of document.querySelectorAll(".nu")) {
      if (!el.mounted) continue;
      if (el.localize) {
        el.localize();
        continue;
      }
      const active2 = el.contains(document.activeElement) ? document.activeElement : null;
      const scroll = el.querySelector(".nu-reading")?.scrollTop;
      el.redraw();
      if (scroll) el.querySelector(".nu-reading").scrollTop = scroll;
      if (active2)
        el.querySelector(active2.localName)?.focus({ preventScroll: true });
    }
    document.dispatchEvent(
      new CustomEvent("localechange", { detail: { locale, previous } })
    );
  }
  var t = /* @__PURE__ */ catalog(`
\u8F93\u5165\u6587\u5B57|Enter text|\u30C6\u30AD\u30B9\u30C8\u3092\u5165\u529B|\uD14D\uC2A4\uD2B8 \uC785\uB825|Saisir du texte|Text eingeben|Escribe texto
\u8F93\u5165\u5185\u5BB9|Enter a note|\u5185\u5BB9\u3092\u5165\u529B|\uB0B4\uC6A9 \uC785\uB825|Saisir une note|Notiz eingeben|Escribe una nota
\u641C\u7D22|Search|\u691C\u7D22|\uAC80\uC0C9|Rechercher|Suchen|Buscar
\u9009\u62E9\u4E00\u9879|Select an option|\u9805\u76EE\u3092\u9078\u629E|\uD56D\uBAA9 \uC120\uD0DD|Choisir une option|Option w\xE4hlen|Elige una opci\xF3n
\u9009\u62E9\u591A\u9879|Select options|\u8907\u6570\u9078\u629E|\uC5EC\uB7EC \uD56D\uBAA9 \uC120\uD0DD|Choisir des options|Optionen w\xE4hlen|Elige opciones
\u9009\u62E9\u8DEF\u5F84|Select a path|\u30D1\u30B9\u3092\u9078\u629E|\uACBD\uB85C \uC120\uD0DD|Choisir un chemin|Pfad w\xE4hlen|Elige una ruta
\u9009\u62E9\u65E5\u671F|Select a date|\u65E5\u4ED8\u3092\u9078\u629E|\uB0A0\uC9DC \uC120\uD0DD|Choisir une date|Datum w\xE4hlen|Elige una fecha
\u9009\u62E9\u65E5\u671F\u8303\u56F4|Select dates|\u671F\u9593\u3092\u9078\u629E|\uAE30\uAC04 \uC120\uD0DD|Choisir une p\xE9riode|Zeitraum w\xE4hlen|Elige un intervalo
\u9009\u62E9\u65F6\u95F4|Select a time|\u6642\u523B\u3092\u9078\u629E|\uC2DC\uAC04 \uC120\uD0DD|Choisir une heure|Uhrzeit w\xE4hlen|Elige una hora
\u9009\u62E9\u989C\u8272|Select a color|\u8272\u3092\u9078\u629E|\uC0C9\uC0C1 \uC120\uD0DD|Choisir une couleur|Farbe w\xE4hlen|Elige un color
\u5BC6\u7801|Password|\u30D1\u30B9\u30EF\u30FC\u30C9|\uBE44\uBC00\uBC88\uD638|Mot de passe|Passwort|Contrase\xF1a
\u83DC\u5355|Menu|\u30E1\u30CB\u30E5\u30FC|\uBA54\uB274|Menu|Men\xFC|Men\xFA
\u663E\u793A\u5BC6\u7801|Show password|\u30D1\u30B9\u30EF\u30FC\u30C9\u3092\u8868\u793A|\uBE44\uBC00\uBC88\uD638 \uD45C\uC2DC|Afficher le mot de passe|Passwort anzeigen|Mostrar contrase\xF1a
\u9690\u85CF\u5BC6\u7801|Hide password|\u30D1\u30B9\u30EF\u30FC\u30C9\u3092\u96A0\u3059|\uBE44\uBC00\uBC88\uD638 \uC228\uAE30\uAE30|Masquer le mot de passe|Passwort verbergen|Ocultar contrase\xF1a
\u8BF7\u586B\u5199|Required field|\u5FC5\u9808\u9805\u76EE|\uD544\uC218 \uD56D\uBAA9|Champ obligatoire|Pflichtfeld|Campo obligatorio
\u5DF2\u9009 {n} \u9879|Selected: {n}|{n} \u4EF6\u9078\u629E\u4E2D|{n}\uAC1C \uC120\uD0DD\uB428|S\xE9lection : {n}|Ausgew\xE4hlt: {n}|Selecci\xF3n: {n}
\u6E05\u7A7A|Clear|\u30AF\u30EA\u30A2|\uC9C0\uC6B0\uAE30|Effacer|L\xF6schen|Borrar
\u5B8C\u6210|Done|\u5B8C\u4E86|\uC644\uB8CC|Termin\xE9|Fertig|Listo
\u786E\u5B9A|OK|\u6C7A\u5B9A|\uD655\uC778|Valider|OK|Aceptar
\u8FD4\u56DE\u4E0A\u7EA7|Back|\u623B\u308B|\uC774\uC804 \uB2E8\uACC4|Retour|Zur\xFCck|Volver
\u6CA1\u6709\u5339\u914D\u7684\u9009\u9879|No matches|\u8A72\u5F53\u306A\u3057|\uC77C\uCE58\uD558\uB294 \uD56D\uBAA9 \uC5C6\uC74C|Aucun r\xE9sultat|Keine Treffer|Sin resultados
\u5C0F\u65F6|Hours|\u6642|\uC2DC|Heures|Stunden|Horas
\u5206\u949F|Minutes|\u5206|\uBD84|Minutes|Minuten|Minutos
\u4E0A\u4E00\u9875|Previous page|\u524D\u306E\u30DA\u30FC\u30B8|\uC774\uC804 \uD398\uC774\uC9C0|Page pr\xE9c\xE9dente|Vorige Seite|P\xE1gina anterior
\u4E0B\u4E00\u9875|Next page|\u6B21\u306E\u30DA\u30FC\u30B8|\uB2E4\uC74C \uD398\uC774\uC9C0|Page suivante|N\xE4chste Seite|P\xE1gina siguiente
\u4ECA\u5929|Today|\u4ECA\u65E5|\uC624\uB298|Aujourd\u2019hui|Heute|Hoy
\u9009\u62E9\u6708\u4EFD|Choose a month|\u6708\u3092\u9078\u629E|\uC6D4 \uC120\uD0DD|Choisir un mois|Monat w\xE4hlen|Elegir mes
\u9009\u62E9\u5E74\u4EFD|Choose a year|\u5E74\u3092\u9078\u629E|\uC5F0\uB3C4 \uC120\uD0DD|Choisir une ann\xE9e|Jahr w\xE4hlen|Elegir a\xF1o
\u8FD4\u56DE\u65E5\u5386|Back to calendar|\u30AB\u30EC\u30F3\u30C0\u30FC\u306B\u623B\u308B|\uB2EC\uB825\uC73C\uB85C \uB3CC\uC544\uAC00\uAE30|Retour au calendrier|Zum Kalender|Volver al calendario
\u9009\u62E9\u5F00\u59CB\u65E5\u671F|Start date|\u958B\u59CB\u65E5\u3092\u9078\u629E|\uC2DC\uC791\uC77C \uC120\uD0DD|D\xE9but|Startdatum|Fecha inicial
\u9009\u62E9\u7ED3\u675F\u65E5\u671F|End date|\u7D42\u4E86\u65E5\u3092\u9078\u629E|\uC885\uB8CC\uC77C \uC120\uD0DD|Fin|Enddatum|Fecha final
\u4E0D\u53EF\u9009|Unavailable|\u9078\u629E\u4E0D\u53EF|\uC120\uD0DD \uBD88\uAC00|Indisponible|Nicht verf\xFCgbar|No disponible
\u5F00\u5173|Switch|\u30B9\u30A4\u30C3\u30C1|\uC2A4\uC704\uCE58|Interrupteur|Schalter|Interruptor
\u5F00\u542F|On|\u30AA\u30F3|\uCF1C\uC9D0|Activ\xE9|Ein|S\xED
\u5173\u95ED|Close|\u9589\u3058\u308B|\uB2EB\uAE30|Fermer|Schlie\xDFen|Cerrar
\u5173\u6001|Off|\u30AA\u30D5|\uAEBC\uC9D0|D\xE9sactiv\xE9|Aus|No
\u6570\u503C|Value|\u5024|\uAC12|Valeur|Wert|Valor
\u6EDA\u52A8\u5185\u5BB9|Scrollable text|\u30B9\u30AF\u30ED\u30FC\u30EB\u9818\u57DF|\uC2A4\uD06C\uB864 \uC601\uC5ED|Texte d\xE9filant|Scrollbereich|Texto desplazable
\u51CF\u5C11|Decrease|\u6E1B\u3089\u3059|\uC904\uC774\uAE30|Diminuer|Verringern|Reducir
\u589E\u52A0|Increase|\u5897\u3084\u3059|\uB298\uB9AC\uAE30|Augmenter|Erh\xF6hen|Aumentar
\u79FB\u9664|Remove|\u524A\u9664|\uC81C\uAC70|Retirer|Entfernen|Quitar
\u6DFB\u52A0\u6807\u7B7E|Add tag|\u30BF\u30B0\u3092\u8FFD\u52A0|\uD0DC\uADF8 \uCD94\uAC00|Ajouter une \xE9tiquette|Tag hinzuf\xFCgen|A\xF1adir etiqueta
\u5C55\u5F00|Expand|\u5C55\u958B|\uD3BC\uCE58\uAE30|D\xE9velopper|Aufklappen|Expandir
\u524D\u4E00\u4E2A|Previous|\u524D\u3078|\uC774\uC804|Pr\xE9c\xE9dent|Zur\xFCck|Anterior
\u540E\u4E00\u4E2A|Next|\u6B21\u3078|\uB2E4\uC74C|Suivant|Weiter|Siguiente
\u65B0\u6D88\u606F|New messages|\u65B0\u7740|\uC0C8 \uBA54\uC2DC\uC9C0|Nouveaux messages|Neue Nachrichten|Mensajes nuevos
\u5168\u90E8\u5DF2\u8BFB|All read|\u3059\u3079\u3066\u65E2\u8AAD|\uBAA8\uB450 \uC77D\uC74C|Tout lu|Alles gelesen|Todo le\xEDdo
\u6807\u4E3A\u5DF2\u8BFB|Mark as read|\u65E2\u8AAD\u306B\u3059\u308B|\uC77D\uC74C\uC73C\uB85C \uD45C\uC2DC|Marquer comme lu|Als gelesen markieren|Marcar como le\xEDdo
\u6062\u590D\u672A\u8BFB|Mark as unread|\u672A\u8AAD\u306B\u623B\u3059|\uC77D\uC9C0 \uC54A\uC74C\uC73C\uB85C \uD45C\uC2DC|Marquer comme non lu|Als ungelesen markieren|Marcar como no le\xEDdo
\u81EA\u7136\u7B14\u8BB0|Nature notes|\u81EA\u7136\u30CE\u30FC\u30C8|\uC790\uC5F0 \uB178\uD2B8|Carnet nature|Naturnotizen|Diario natural
\u6253\u5F00|Open|\u958B\u304F|\uC5F4\uAE30|Ouvrir|\xD6ffnen|Abrir
\u663E\u793A\u63D0\u793A|Show message|\u30E1\u30C3\u30BB\u30FC\u30B8\u3092\u8868\u793A|\uBA54\uC2DC\uC9C0 \uD45C\uC2DC|Afficher le message|Hinweis zeigen|Mostrar mensaje
\u5DF2\u5B8C\u6210|Complete|\u5B8C\u4E86|\uC644\uB8CC\uB428|Termin\xE9|Abgeschlossen|Completado
\u77E5\u9053\u4E86|Got it|\u4E86\u89E3|\uD655\uC778|Compris|Verstanden|Entendido
\u91CD\u64AD\u52A0\u8F7D\u52A8\u753B|Replay loading animation|\u8AAD\u307F\u8FBC\u307F\u30A2\u30CB\u30E1\u3092\u518D\u751F|\uB85C\uB529 \uC560\uB2C8\uBA54\uC774\uC158 \uB2E4\uC2DC \uBCF4\uAE30|Rejouer le chargement|Ladeanimation wiederholen|Repetir animaci\xF3n de carga
\u52A0\u8F7D\u5B8C\u6210|Loaded|\u8AAD\u307F\u8FBC\u307F\u5B8C\u4E86|\uB85C\uB529 \uC644\uB8CC|Charg\xE9|Geladen|Cargado
\u91CD\u64AD|Replay|\u518D\u751F|\uB2E4\uC2DC \uC7AC\uC0DD|Rejouer|Wiederholen|Repetir
\u5206\u6BB5\u9009\u62E9|Segmented control|\u30BB\u30B0\u30E1\u30F3\u30C8\u9078\u629E|\uBD84\uD560 \uC120\uD0DD|Choix segment\xE9|Segmentauswahl|Selector segmentado
\u9A8C\u8BC1\u7801|Verification code|\u8A8D\u8A3C\u30B3\u30FC\u30C9|\uC778\uC99D \uCF54\uB4DC|Code de v\xE9rification|Best\xE4tigungscode|C\xF3digo de verificaci\xF3n
\u8BF7\u8F93\u5165 {n} \u4F4D\u6570\u5B57|Enter {n} digits|{n} \u6841\u306E\u6570\u5B57\u3092\u5165\u529B|\uC22B\uC790 {n}\uC790\uB9AC \uC785\uB825|Saisissez {n} chiffres|{n} Ziffern eingeben|Escribe {n} d\xEDgitos
\u53EF\u9009|Available|\u5019\u88DC|\uBAA9\uB85D|Disponibles|Verf\xFCgbar|Disponibles
\u5DF2\u9009|Selected|\u9078\u629E\u6E08\u307F|\uC120\uD0DD\uB428|S\xE9lection|Auswahl|Selecci\xF3n
\u79FB\u5165|Add selection|\u8FFD\u52A0|\uCD94\uAC00|Ajouter|Hinzuf\xFCgen|A\xF1adir
\u79FB\u51FA|Remove selection|\u9664\u5916|\uBE7C\uAE30|Retirer|Entfernen|Quitar
\u9009\u62E9\u6587\u4EF6|Choose file|\u30D5\u30A1\u30A4\u30EB\u3092\u9078\u629E|\uD30C\uC77C \uC120\uD0DD|Choisir un fichier|Datei w\xE4hlen|Elegir archivo
\u79FB\u9664\u6587\u4EF6|Remove file|\u30D5\u30A1\u30A4\u30EB\u3092\u524A\u9664|\uD30C\uC77C \uC81C\uAC70|Retirer le fichier|Datei entfernen|Quitar archivo
\u8BF7\u9009\u62E9\u6587\u4EF6|Choose a file|\u30D5\u30A1\u30A4\u30EB\u3092\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044|\uD30C\uC77C\uC744 \uC120\uD0DD\uD558\uC138\uC694|Choisissez un fichier|Datei ausw\xE4hlen|Elige un archivo
\u8BB0\u5F55\u5DF2\u4FDD\u5B58|Entry saved|\u8A18\u9332\u3092\u4FDD\u5B58\u3057\u307E\u3057\u305F|\uAE30\uB85D\uC774 \uC800\uC7A5\uB418\uC5C8\uC2B5\uB2C8\uB2E4|Note enregistr\xE9e|Eintrag gespeichert|Registro guardado
\u91CD\u65B0\u663E\u793A|Show again|\u518D\u8868\u793A|\uB2E4\uC2DC \uD45C\uC2DC|R\xE9afficher|Erneut anzeigen|Volver a mostrar
\u51CF\u5C11\u8FDB\u5EA6|Decrease progress|\u9032\u6357\u3092\u623B\u3059|\uC9C4\uD589\uB960 \uB0AE\uCD94\uAE30|R\xE9duire la progression|Fortschritt verringern|Reducir progreso
\u589E\u52A0\u8FDB\u5EA6|Increase progress|\u9032\u6357\u3092\u9032\u3081\u308B|\uC9C4\uD589\uB960 \uB192\uC774\uAE30|Augmenter la progression|Fortschritt erh\xF6hen|Aumentar progreso
\u4EFB\u52A1\u8FDB\u5EA6|Task progress|\u9032\u6357\u72B6\u6CC1|\uC791\uC5C5 \uC9C4\uD589\uB960|Progression|Fortschritt|Progreso
\u64AD\u653E|Play|\u518D\u751F|\uC7AC\uC0DD|Lire|Start|Iniciar
\u6682\u505C|Pause|\u4E00\u6642\u505C\u6B62|\uC77C\uC2DC \uC815\uC9C0|Pause|Pause|Pausa
\u5DF2\u6682\u505C|Paused|\u505C\u6B62\u4E2D|\uC77C\uC2DC \uC815\uC9C0\uB428|En pause|Pausiert|En pausa
\u5904\u7406\u4E2D|Working|\u51E6\u7406\u4E2D|\uCC98\uB9AC \uC911|En cours|L\xE4uft|En curso
\u51FA\u9519|Error|\u30A8\u30E9\u30FC|\uC624\uB958|Erreur|Fehler|Error
`);

  // src/habitats.js
  var seasons = ["spring", "summer", "autumn", "winter"];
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
          place2,
          horizon2,
          shape,
          symbol,
          fruit2,
          plant,
          notes,
          tones
        ]) => [
          id,
          {
            id,
            title,
            place: place2,
            horizon: horizon2,
            shape,
            symbol,
            fruit: fruit2,
            plant,
            notes: notes.split(" / "),
            tones: tones.split(" ")
          }
        ]
      )
    )
  );
  var colors = {
    lime: ["#c1d954", "#629827", "#346b1c", "#164822"],
    leaf: ["#9eca4b", "#458632", "#1e6125", "#103b1d"],
    jade: ["#81ce77", "#23905c", "#006146", "#0b4536"],
    moss: ["#c3bc50", "#838934", "#56692e", "#274423"],
    gold: ["#ffd572", "#d4801c", "#a24a0e", "#732608"],
    copper: ["#ffab44", "#d65020", "#972b16", "#5f180c"],
    sage: ["#cbdb8b", "#85a662", "#4d793c", "#264729"],
    teal: ["#a5d6b2", "#579e87", "#276454", "#133e3e"],
    ice: ["#d3eff4", "#81a9b6", "#427482", "#143852"],
    pink: ["#ffb7af", "#e05d60", "#ab2b41", "#711633"]
  };
  function habitat(scene = "forest", season = "spring") {
    if (!Object.hasOwn(environments, scene) || !seasons.includes(season))
      throw new RangeError("\u672A\u77E5\u573A\u666F\u6216\u5B63\u8282");
    const base = environments[scene], index = seasons.indexOf(season), tone = base.tones[index];
    const accent = ["pink", "gold", "copper", "teal"][index];
    const fruit2 = scene === "pond" && index > 1 ? "seedpod" : scene === "forest" && index === 3 ? "berry" : base.fruit;
    return {
      ...base,
      fruit: fruit2,
      season,
      index,
      tone,
      colors: colors[tone],
      alt: colors[scene === "rain" ? "pink" : tone === "gold" ? "copper" : "gold"],
      bloom: colors[accent],
      snow: tone === "ice",
      wet: ["pond", "flood", "kelp", "mangrove"].includes(scene),
      note: base.notes[index]
    };
  }
  function randomSequence(seed = 19043) {
    return () => {
      seed = seed * 16807 % 2147483647;
      return seed / 2147483647;
    };
  }

  // src/botany.js
  var repeat = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  var num = (n) => +n.toFixed(2);
  var pt = (x, y) => num(x) + " " + num(y);
  var path = (d, fill, stroke = "none", width = 1, opacity = 1) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" opacity="${opacity}" stroke-linecap="round" stroke-linejoin="round"/>`;
  var line = (d, color, width = 1, opacity = 1) => path(d, "none", color, width, opacity);
  var oval = (x, y, rx, ry, fill, opacity = 1) => `<ellipse cx="${num(x)}" cy="${num(y)}" rx="${num(rx)}" ry="${num(ry)}" fill="${fill}" opacity="${opacity}"/>`;
  var group = (transform, inside, cls = "") => `<g class="${cls}" transform="${transform}">${inside}</g>`;
  var place = (x, y, angle, scale, inside) => group(`translate(${x} ${y}) rotate(${angle}) scale(${scale})`, inside);
  var dew = (x, y, r) => '<g class="nu-dew" data-x="' + x + '">' + oval(x, y + 1, r, r, "#001d2d", 0.29) + oval(x, y, r, r, "url(#@drop)") + oval(x - r * 0.31, y - r * 0.48, r * 0.29, r * 0.18, "#fff", 0.93) + "</g>";
  function gradient(name, colors2, radial = false) {
    const tag = radial ? "radialGradient" : "linearGradient";
    return `<${tag} id="@${name}" ${radial ? 'cx=".34" cy=".22" r=".82"' : 'x1=".25" y1="0" x2=".39" y2="1"'}>${colors2.map((c, i) => `<stop offset="${i / (colors2.length - 1)}" stop-color="${c}"/>`).join("")}</${tag}>`;
  }
  var dropFill = ["#ffffff", "#c1e7e1", "#4aa1aa", "#9be6ea", "#42778a"];
  var wood = ["#ffd787", "#cd9253", "#905030", "#502914"];
  function lamina(shape, colors2, winter, season = 1) {
    const [light, mid, dark, edge] = colors2;
    const rnd = randomSequence(130);
    const pad = ["prickly", "lotus", "lily"].includes(shape);
    const parallel = [
      "bamboo",
      "reed",
      "kelp",
      "gum",
      "banana",
      "olive"
    ].includes(shape);
    const axis = (t2) => 53 - 4 * Math.sin(t2 * 3.5) - 8 * t2;
    const xy = (t2, y = 0) => pt(22 + 212 * t2, axis(t2) + y);
    function height(t2, side) {
      const phase = Math.PI * t2, u = phase * 2;
      let h = Math.sin(phase) ** (pad ? 0.4 : parallel ? 0.82 : 0.63);
      if (shape === "oak")
        h *= 0.93 + 0.138 * Math.cos(7 * u + side * 0.65) - 0.043 * Math.cos(14 * u + side);
      if (["birch", "willow", "avens"].includes(shape))
        h *= 0.97 + 0.036 * Math.sin(u * 34);
      if (shape === "kelp") h *= 0.92 + 0.11 * Math.cos(u * 9);
      if (shape === "banana")
        h *= 0.98 - 0.24 * Math.pow(Math.max(0, Math.sin(u * 7.4 + side)), 12);
      if (shape === "acacia") h *= 0.88 + 0.14 * Math.sin(u * 12);
      if (shape === "milkweed" || shape === "mangrove")
        h *= 1.02 - 0.16 * Math.cos(phase);
      if (shape === "lily" && t2 < 0.14) h *= 1.36;
      if (shape === "lotus") h *= 0.96 + 0.045 * Math.cos(9 * u + side);
      if (shape === "olive" || shape === "bamboo") h *= 0.83;
      if (shape === "gum") h *= 0.91 + side * 0.23 * Math.sin(phase * 2);
      if (!pad && season === 0) h *= 0.91 + 0.048 * Math.sin(u * 3 + side);
      if (!pad && season === 2)
        h *= 1 - 0.145 * Math.pow(Math.max(0, Math.sin(5 * u + side)), 24);
      if (winter) h *= 0.89;
      return side * (42 + side * 1.7) * h;
    }
    const outline = (side) => "M" + xy(0) + repeat(144, (i) => {
      const t2 = (i + 1) / 144;
      return " L" + xy(t2, height(t2, side));
    });
    const shapePath = outline(-1) + " " + repeat(144, (i) => {
      const t2 = 1 - (i + 1) / 144;
      return " L" + xy(t2, height(t2, 1));
    }) + "Z";
    let s = gradient("leaf", colors2) + path(shapePath, "url(#@leaf)", edge, 1.4);
    s += path(outline(1) + " Q123 42 22 53", edge, "none", 0, 0.17);
    s += line(outline(-1), light, 1.5, 0.82);
    if (shape === "prickly") {
      s += repeat(30, (i) => {
        const t2 = 0.08 + i % 8 * 0.116 + Math.floor(i / 8) * 0.01;
        const y = height(t2, 1) * (0.49 * Math.floor(i / 8) - 0.72);
        return group(
          "translate(" + xy(t2, y) + ")",
          oval(0, 0, 4, 3, edge, 0.54) + line("M-4 -5L0 0 3 -8M0 0L6 1", "#ffe5a5", 1.3)
        );
      });
    } else if (pad) {
      s += repeat(22, (i) => {
        const t2 = (i % 11 + 0.5) / 11, sign = i < 11 ? -1 : 1;
        return line(
          "M109 49 Q" + xy((t2 + 0.4) / 2, height(t2, sign) * 0.27) + " " + xy(t2, height(t2, sign) * 0.97),
          light,
          1.3,
          0.62
        );
      }) + oval(109, 49, 5, 3, light);
      if (shape === "lily") s += path("M21 43 L101 49 L22 59Z", edge);
    } else {
      for (const side of [-1, 1]) {
        const n = parallel ? 36 : 10;
        if (parallel && shape !== "banana") {
          s += repeat(12, (i) => {
            let curve = "M" + xy(0);
            for (let j = 1; j <= 36; j++)
              curve += " L" + xy(j / 36, height(j / 36, side) * i / 12);
            return line(curve, light, 0.9, 0.34);
          });
        } else {
          s += repeat(n, (i) => {
            const t2 = (i + 0.85) / n, from = t2 - (shape === "banana" ? 0.065 : 0.21) * (1 - t2 * 0.62);
            const base = Math.max(0.01, from);
            const y = height(t2, side) * 0.98;
            const vein = "M" + xy(base) + " Q" + xy((base + t2) / 2, y * 0.29) + " " + xy(t2, y);
            let v = line(vein, edge, parallel ? 1 : 2.8, 0.21) + line(vein, light, parallel ? 0.7 : 1.15, 0.63);
            if (!parallel)
              v += repeat(4, (j) => {
                const f = 0.25 + j * 0.16, u = base + (t2 - base) * f;
                return line(
                  "M" + xy(u, y * (0.58 * f + 0.42 * f * f)) + " q8 " + side * 6 + " 16 " + side * 5,
                  light,
                  0.7,
                  0.33
                );
              });
            return v;
          });
        }
      }
      s += line("M4 61 Q17 53 33 53 Q103 44 230 46", edge, 3.7, 0.86) + line("M4 59 Q17 51 33 51 Q103 42 229 46", light, 1.8, 0.85);
    }
    s += repeat(78, () => {
      const t2 = 0.07 + rnd() * 0.84;
      return oval(
        22 + t2 * 212,
        axis(t2) + height(t2, rnd() > 0.5 ? 1 : -1) * rnd() * 0.93,
        rnd() * 1.6,
        0.65,
        light,
        0.31
      );
    });
    if (winter)
      s += line(outline(-1), "#f1fcff", 4, 0.91) + repeat(31, (i) => {
        const t2 = 0.05 + i * 0.03;
        return oval(
          22 + 212 * t2,
          axis(t2) + height(t2, -1),
          2 + rnd() * 3,
          1 + rnd() * 3,
          "#f7ffff",
          0.85
        );
      });
    else if (season === 2)
      s += repeat(35, () => {
        const t2 = 0.13 + rnd() * 0.69;
        return oval(
          22 + t2 * 212,
          axis(t2) + height(t2, rnd() > 0.5 ? -1 : 1) * rnd() * 0.84,
          1 + rnd() * 2.5,
          1 + rnd() * 1.4,
          edge,
          0.21
        );
      });
    else if (shape !== "prickly" && shape !== "kelp")
      s += dew(63, 36, 4) + dew(74, 27, 2) + dew(183, 63, 5.2);
    return s;
  }
  function flower(type, h) {
    const palette2 = {
      daisy: ["#fffeef", "#fff8df", "#dbcca2", "#bc9d65"],
      cherry: ["#ffe3da", "#ffafae", "#df576c", "#9b2839"],
      sunflower: ["#fff7aa", "#ffc51c", "#e3720b", "#a34004"],
      lotus: ["#fff6f7", "#ffc1d4", "#e75c95", "#891958"],
      orchid: ["#ffced9", "#fb819f", "#c32f65", "#721747"],
      campion: ["#feeaff", "#df9cdc", "#b14a96", "#661952"]
    }[type] || h.bloom;
    const count = { cherry: 5, sunflower: 17, daisy: 13, orchid: 5, campion: 5, lotus: 9 }[type] || 8;
    const p = count === 5 ? "M0 0 C-16 -8 -36 -35 -7 -48 L0 -42 7 -48 C36 -35 16 -8 0 0" : "M0 0 Q-25 -33 0 -48 Q23 -35 0 0";
    const floret = path(p, "url(#@petal)", palette2[3], 0.6) + line(
      "M0 -8L0 -39M-1 -12Q-7 -22 -6 -31M1 -11Q6 -20 7 -30",
      palette2[3],
      1,
      0.36
    );
    const ring = (scale, offset) => repeat(
      count,
      (i) => place(
        50,
        50,
        i * 360 / count + offset,
        scale * (i % 2 ? 0.96 : 1),
        floret
      )
    );
    return gradient("petal", palette2) + gradient("pollen", ["#ffeb80", "#ffb82b", "#9c470a"], true) + ring(1, 0) + (count >= 8 ? ring(0.78, 180 / count) : "") + oval(50, 50, 14, 14, "url(#@pollen)") + repeat(
      32,
      (i) => oval(
        50 + Math.cos(i * 2.4) * Math.sqrt(i) * 2.4,
        50 + Math.sin(i * 2.4) * Math.sqrt(i) * 2.4,
        1.5,
        1.4,
        i % 2 ? "#ffe67e" : "#b3620b"
      )
    );
  }
  function sprout(x, y, a, k = 1, fill = "url(#@green)") {
    return place(
      x,
      y,
      a,
      k,
      path("M0 0 Q-7 -28 26 -36 Q33 -4 0 0", fill, "#39632b", 1) + line("M0 0L23 -31 M10 -13L11 -24 M13 -17L21 -19", "#e5f399", 1, 0.8)
    );
  }
  function frond(type) {
    let s = line("M19 96 Q35 33 83 7", "#386629", 4);
    const thin = type === "pine" || type === "grass";
    if (["pine", "fern", "bamboo", "grass", "kelp", "acacia"].includes(type)) {
      const n = thin ? 17 : type === "bamboo" ? 4 : 10;
      return s + repeat(n, (i) => {
        const t2 = i / n, x = 19 + 32 * t2 + 32 * t2 * t2, y = 96 - 126 * t2 + 37 * t2 * t2;
        return [-1, 1].map(
          (sign) => place(
            x,
            y,
            -5 + sign * 56,
            1,
            path(
              "M0 0 Q" + pt(5, thin ? -4 : -14) + " " + pt(39 - 15 * t2, -3) + " Q20 " + (thin ? 2 : 10) + " 0 0",
              "url(#@green)",
              "#31522a",
              0.6
            )
          )
        ).join("");
      });
    }
    return s + sprout(29, 65, -71, 1.38) + sprout(28, 65, 35, 1.4) + sprout(44, 37, -15, 0.88);
  }
  function crossSection(type) {
    const stone = type === "stone", frozen = type === "ice", bamboo = type === "bamboo";
    const palette2 = frozen ? dropFill : bamboo ? ["#fbeb9e", "#d0de65", "#729139", "#33552b"] : wood;
    const rings = repeat(13, (i) => {
      const r = 4 + i * 3.47;
      return line(
        "M" + repeat(100, (j) => {
          const a = j / 99 * 2 * Math.PI, R = r * (1 + 0.024 * Math.sin(a * 5) + 0.03 * Math.sin(a * 3 + i * 0.19));
          return pt(49 + R * Math.cos(a), 51 + R * Math.sin(a)) + " ";
        }),
        palette2[3],
        i % 4 ? 1.1 : 2,
        0.55
      );
    });
    return gradient("ring", palette2, true) + oval(50, 50, 48, 48, palette2[3]) + repeat(
      35,
      (i) => place(
        50,
        50,
        i * 360 / 35,
        1,
        oval(0, 42, 5, 7, i % 3 ? palette2[2] : palette2[3])
      )
    ) + oval(50, 50, 42, 42, "url(#@ring)") + (stone || frozen ? repeat(
      8,
      (i) => line("M18 " + (30 + i * 6) + " q25 9 64 -6", "#ffebce", 1.5, 0.5)
    ) : bamboo ? oval(50, 50, 29, 29, "#ffe7a2") : rings + line(
      "M22 15L34 32 35 28 40 36M72 89L63 73M93 45L79 47",
      "#733910",
      1.7
    ));
  }
  function fruit(type) {
    if (type === "seedpod")
      return line("M54 55L59 94", "#48672a", 6) + path("M8 34L33 78Q57 90 72 65L93 22Z", "#829534", "#394e1c", 2) + group(
        "rotate(-8 50 36)",
        oval(50, 34, 44, 24, "url(#@green)") + repeat(13, (i) => {
          const x = 50 + Math.cos(i * 2.4) * 10 * Math.sqrt(i), y = 34 + Math.sin(i * 2.4) * 5 * Math.sqrt(i);
          return oval(x, y, 6, 4, "#384618") + oval(x, y - 2, 4, 3, "#c4d370");
        })
      );
    if (type === "acorn")
      return gradient("nut", ["#ffcd70", "#c9752a", "#984712", "#55230e"], true) + group(
        "rotate(25 50 50)",
        path("M19 40 Q17 84 50 97 Q83 84 81 40Z", "url(#@nut)", "#643215", 2) + line("M28 57Q28 76 45 86", "#ffe499", 3, 0.6) + line("M50 22Q46 11 53 5", "#572919", 7) + path("M13 47Q12 13 49 14Q88 12 87 47Q50 59 13 47", "#733b18") + repeat(
          4,
          (j) => repeat(
            5 + j,
            (i) => oval(
              50 + (i - (4 + j) * 0.5) * 9,
              22 + 7 * j + i % 2 * 2,
              5,
              4,
              "url(#@nut)"
            )
          )
        )
      );
    if (type === "cone" || type === "banksia")
      return gradient(
        "cone",
        type === "cone" ? wood : ["#fff4ae", "#e2a820", "#b6521b"],
        true
      ) + oval(50, 50, 27, 41, "#693c25") + repeat(
        8,
        (j) => repeat(
          5,
          (i) => oval(
            49 + (i - 2) * Math.sin((j + 1) * 0.35) * 13,
            89 - j * 10 - i % 2 * 3,
            9,
            10,
            "url(#@cone)"
          )
        )
      );
    if (type === "pod")
      return path("M7 79Q56 92 90 4Q42 53 7 79", "#789028") + repeat(
        5,
        (i) => oval(22 + 13 * i, 72 - i * i * 1.8 - i * 4, 7, 7, "url(#@green)")
      );
    if (type === "mushroom")
      return path(
        "M41 45Q43 73 33 89 Q49 99 68 88Q57 69 59 48",
        "#f7e2b9",
        "#995f39",
        2
      ) + path(
        "M4 51Q13 5 50 6Q88 7 96 51Q54 66 4 51",
        "url(#@red)",
        "#812514",
        2
      ) + repeat(
        8,
        (i) => oval(
          22 + i % 4 * 18,
          28 + 15 * Math.floor(i / 4) + 5 * Math.sin(i),
          4,
          3.3,
          "#fff5d6"
        )
      );
    if (type === "cotton")
      return frond("grass") + repeat(
        8,
        (i) => oval(43 + i % 3 * 11, 20 + Math.floor(i / 3) * 10, 11, 12, "#fffcdf")
      );
    return line("M23 59Q54 28 61 9", "#74401f", 4) + sprout(54, 22, 60, 0.92) + repeat(
      type === "pear" ? 1 : 3,
      (i) => oval(
        type === "pear" ? 50 : 30 + i * 20,
        55 + i % 2 * 17,
        type === "pear" ? 30 : 22,
        type === "pear" ? 39 : 21,
        "url(#@red)"
      )
    );
  }
  function visitor(kind) {
    if (kind === "fish") {
      return path(
        "M5 29Q22 47 32 45Q62 16 96 48Q68 81 32 55L5 69Q14 49 5 29",
        "#33726d",
        "#143c3c",
        2
      ) + path("M34 48Q60 25 87 46Q61 37 34 48", "#9fcf80") + oval(82, 46, 3, 3, "#122f2b") + line("M66 40Q60 50 68 58", "#245351", 2);
    }
    const bee = kind === "bee";
    let result = "";
    for (const sign of [-1, 1]) {
      const wing = path(
        bee ? "M1 0C-3 -24 35 -46 41 -28Q48 -15 1 0Z" : "M0 0Q34 -24 48 -12Q49 -2 0 0Z",
        "#e7fcfa",
        "#506669",
        1.2,
        0.85
      ) + line(
        bee ? "M0 0L38 -25M13 -8L22 -25M20 -12L34 -14" : "M0 0L43 -10M9 -2L22 -11M26 -5L33 -12",
        "#65978f",
        0.85
      );
      result += group(
        "translate(50 40) scale(" + sign + " 1)",
        line("M2 2L15 -2 20 -9M4 5L21 9 27 6M2 7L16 22 24 21", "#322a20", 2.2) + group("", group("rotate(31)", wing) + wing, "nu-wing") + line("M0 -11Q1 -22 11 -25", "#301412", 1.8)
      );
    }
    return result + (bee ? path("M50 92Q14 47 50 42Q86 47 50 92", "#382511") + line("M35 58Q50 52 65 58 M39 72Q50 67 61 72", "#ffc931", 7) + oval(50, 39, 15, 14, "#905018") + repeat(
      38,
      (i) => oval(
        50 + 12 * Math.cos(i * 2.4),
        39 + 12 * Math.sin(i * 2.4),
        1.9,
        2.2,
        i % 3 ? "#f3b836" : "#c37f28"
      )
    ) : repeat(
      9,
      (i) => oval(50, 45 + 6 * i, 4 - i * 0.19, 4, "#1d4346") + oval(49, 45 + 6 * i, 2.3, 2.5, "#4db4cb")
    ) + oval(50, 37, 6, 12, "#206479")) + oval(50, 25, bee ? 10 : 7, 8, "#282218") + repeat(
      2,
      (i) => oval(43 + i * 14, 23, 5, 5, bee ? "#3b3121" : "#0a807c") + oval(42 + i * 14, 21, 1.5, 1.4, "#fff")
    );
  }
  function animal(type) {
    if (["dragonfly", "bee", "fish"].includes(type)) return visitor(type);
    const bug = type === "ladybug" || type === "beetle";
    if (type === "star")
      return path(
        "M50 4L62 35L98 37L69 60L80 95L50 73L18 95L30 60L2 37L38 35Z",
        "url(#@red)"
      );
    const wing = type === "blue" ? "#339dde" : type === "monarch" ? "#ed8a21" : "#fbb638";
    let s = "";
    for (const k of [-1, 1]) {
      const mirror = "translate(50 50) scale(" + k + " 1)";
      if (bug) {
        s += group(
          mirror,
          line(
            "M4 -21L22 -29 30 -26 M6 1L32 -2 40 -9 M9 16L35 24 37 34",
            "#30231b",
            4
          ) + line("M3 -28Q0 -41 17 -43", "#2f2010", 2.3)
        );
      } else {
        s += group(
          mirror,
          line("M1 -14 Q5 -37 13 -40", "#301d18", 2) + group(
            "",
            path(
              "M1 0C5 -34 44 -50 48 -37Q48 -10 27 3C57 23 22 59 4 22Z",
              wing,
              "#261c1b",
              4
            ) + line(
              "M2 1Q30 -14 45 -32M1 0L26 3M4 1Q28 11 32 27M4 3L18 35M5 -5L23 -32M17 -10L37 -10",
              "#281916",
              2
            ) + repeat(
              6,
              (i) => oval(38 - i * 5, -37 + i * 3, 1.5, 2, "#fff7ce")
            ),
            "nu-wing"
          )
        );
      }
    }
    if (!bug)
      return s + oval(50, 53, 4, 26, "#281c14") + oval(50, 29, 5, 6, "#35291f");
    s += oval(50, 23, 21, 17, "#211e19") + oval(50, 59, 32, 36, "#271813") + oval(35, 20, 6, 5, "#fff9da") + oval(65, 20, 6, 5, "#fff9da");
    for (const k of [-1, 1]) {
      s += group(
        "translate(50 25) scale(" + k + " 1)",
        group(
          "",
          path("M0 0Q41 14 16 68 Q3 50 0 0", "#efdb9e", "#7e5626") + line("M3 11L17 53 M8 20L21 28", "#885b31", 1),
          "nu-membrane"
        ) + group(
          "",
          path(
            "M0 0Q29 -2 34 30 Q35 70 0 70Z",
            type === "ladybug" ? "url(#@red)" : "url(#@green)",
            "#331713",
            1.8
          ) + oval(12, 14, 6, 6, "#271f1b") + oval(23, 33, 7, 7, "#271f1b") + oval(12, 52, 5, 5, "#271f1b") + line("M8 4Q19 6 24 13", "#fff8de", 2.8, 0.8),
          "nu-shell"
        )
      );
    }
    return s;
  }
  function track(on, h) {
    const colors2 = on ? h.colors : wood;
    const r = randomSequence();
    return gradient("trough", [colors2[3], colors2[2], colors2[1], colors2[0]]) + `<rect x="2" y="3" width="196" height="87" rx="44" fill="${colors2[3]}"/><rect x="3" y="1" width="194" height="84" rx="42" fill="${colors2[1]}" stroke="${colors2[2]}" stroke-width="2"/><rect x="11" y="10" width="178" height="66" rx="33" fill="url(#@trough)"/>` + repeat(on ? 105 : 15, (i) => {
      const y = r() * 60 + 12, x = 30 + r() * (on ? 140 : 84);
      return on ? oval(
        x,
        y,
        1 + r() * 5,
        1 + r() * 3,
        i % 2 ? colors2[0] : colors2[2],
        0.62
      ) : line(`M${x} ${y}q21 ${r() * 10} 46 0`, "#6a3615", 1.7, 0.43);
    }) + (on ? sprout(42, 13, -60, 0.7) + sprout(43, 14, 16, 0.64) + repeat(
      3,
      (i) => place(
        47 + i * 13,
        65 + i % 2 * 8,
        i * 25,
        0.63,
        repeat(
          5,
          (j) => place(0, 0, j * 72, 1, oval(0, -6, 3, 6, "#fff8df"))
        ) + oval(0, 0, 4, 4, "#edad12")
      )
    ) : "");
  }
  function twig(green, h) {
    const c = green ? h.colors : wood;
    let d = "M6 46Q79 48 149 44 T348 45";
    let s = line(d, c[3], 11) + line(d, c[1], 7) + line("M5 43 Q121 44 152 41 T348 42", c[0], 1.7) + repeat(
      23,
      (i) => line(`M${9 + i * 14} 43l${5 + i % 4} ${i % 3}`, c[2], 2, 0.86)
    );
    if (green)
      s += line(
        "M11 43q12 -12 22 1t27 0t30 0t32 0t35 0t40 0t42 0t40 0t40 0",
        c[2],
        2
      );
    if (h.snow)
      return s + line("M11 40Q136 34 245 40T346 39", "#f6fcff", 4) + sprout(31, 42, -50, 0.46);
    const bud = place(16, 5, 0, 0.32, flower("cherry", h));
    if (h.id === "sand") return s + place(24, 13, 0, 0.3, frond("grass"));
    if (h.index === 2) return s + place(12, 12, 0, 0.29, fruit("berry"));
    return s + sprout(36, 42, -79, 0.71) + sprout(35, 43, 6, 0.79) + (h.index === 0 ? bud : "");
  }
  var serial = 0;
  var cache = /* @__PURE__ */ new Map();
  function specimen(key, h) {
    let w = 100, height = 100;
    const c = h.colors;
    let drawing;
    const item = {
      acorn: h.fruit,
      bud: h.symbol,
      seed: h.symbol,
      fern: "fern",
      marigold: h.id === "pond" ? "lotus" : h.id === "rain" ? "orchid" : "bloom",
      mushroom: h.id === "forest" ? "mushroom" : h.fruit,
      log: h.id === "sand" ? "stone" : h.id === "bamboo" ? "bambooRing" : h.snow ? "ice" : "log",
      accent: "bloom",
      pine: "cone",
      maple: "oak",
      sprig: h.symbol,
      shoot: "seedling"
    }[key] || key;
    if (["leaf", "autumn"].includes(item)) {
      w = 240;
      drawing = lamina(h.shape, item === "leaf" ? c : h.alt, h.snow, h.index);
    } else if (["twig", "vine"].includes(item)) {
      w = 354;
      height = 54;
      drawing = twig(item === "vine", h);
    } else if (["wood", "moss"].includes(item)) {
      w = 200;
      height = 92;
      drawing = track(item === "moss", h);
    } else if (["stone", "ice", "log", "bambooRing"].includes(item)) {
      drawing = crossSection(item === "bambooRing" ? "bamboo" : item);
    } else if (item === "dew" || item === "amber") {
      drawing = dew(50, 49, 46) + line("M70 78Q81 71 85 60", "#fff", 4, 0.85);
    } else if (item === "pebble") {
      const r = randomSequence(83);
      drawing = gradient("rock", ["#fffef0", "#eee0bf", "#cbb397", "#917352"], true) + oval(50, 50, 47, 47, "url(#@rock)") + repeat(42, () => {
        const a = r() * 6.28, d = r() * 43;
        return oval(
          50 + d * Math.cos(a),
          50 + d * Math.sin(a),
          1 + r(),
          1,
          "#6f5731",
          0.37
        );
      });
    } else if ([
      "daisy",
      "bloom",
      "cherry",
      "campion",
      "sunflower",
      "orchid",
      "lotus",
      "lily"
    ].includes(item)) {
      drawing = flower(item, h);
    } else if ([
      "monarch",
      "ladybug",
      "beetle",
      "blue",
      "orange",
      "star",
      "dragonfly",
      "bee",
      "fish"
    ].includes(item)) {
      drawing = animal(item);
    } else if ([
      "acorn",
      "cone",
      "banksia",
      "pear",
      "mushroom",
      "berry",
      "pod",
      "cotton",
      "seedpod"
    ].includes(item)) {
      drawing = fruit(item);
    } else if (item === "flake") {
      drawing = repeat(
        6,
        (i) => place(
          50,
          50,
          60 * i,
          1,
          line("M0 0V-44M-13 -32L0 -21 13 -32", "#69a8c4", 5)
        )
      );
    } else if (item === "bromeliad") {
      drawing = repeat(
        12,
        (i) => place(
          45,
          85,
          (i - 6) * 13,
          1,
          path("M0 0Q-12 -51 13 -74Q5 -60 6 0", "url(#@green)")
        )
      ) + line("M49 76V28", c[2], 4) + repeat(
        8,
        (i) => place(
          49,
          54 - 5 * i,
          (i % 2 ? 1 : -1) * 43,
          0.68,
          path("M0 0Q-12 -14 1 -26Q15 -9 0 0", "url(#@red)")
        )
      );
    } else if (item === "cactus") {
      drawing = repeat(
        3,
        (i) => place(
          47,
          89,
          (i - 1) * 33,
          i === 1 ? 1 : 0.72,
          path("M-9 0V-65 A11 11 0 0 1 13 -65V0Z", "url(#@green)") + line("M1 -72V0", "#ccd975", 2) + repeat(
            5,
            (j) => line("M-13 " + -j * 12 + "l6 2M12 0l4 -4", "#ce9c3c", 2)
          )
        )
      );
    } else if (["oak", "milkweed", "willow", "gum", "olive", "mangrove"].includes(item)) {
      drawing = group(
        "translate(-12 58) rotate(-43) scale(.49 .56)",
        lamina(item, c, false)
      );
    } else drawing = frond(item);
    const defs = gradient("green", c) + gradient("red", ["#ff9d46", "#ef4421", "#c01e10", "#6a160c"], true) + gradient(
      "drop",
      h.tone === "gold" || h.id === "sand" ? ["#fffbd7", "#ffdf78", "#cd6e08", "#ffba33", "#ac5305"] : dropFill,
      true
    );
    return { w, height, markup: `<defs>${defs}</defs>${drawing}` };
  }
  var active = habitat();
  var atlas;
  var local = /* @__PURE__ */ new Set([
    "leaf",
    "autumn",
    "ladybug",
    "blue",
    "orange",
    "beetle",
    "bee",
    "dragonfly"
  ]);
  var safeKey = (key) => /^[a-z]+$/i.test(key) ? key : "bud";
  function svgArt(key, h = active, inline = false) {
    key = safeKey(key);
    const code = h.id + "-" + h.season + "-" + key;
    let record = cache.get(code);
    const instance = inline || local.has(key);
    if (!record || instance) {
      const { w, height, markup } = specimen(key, h);
      const id = "senyu-" + ++serial;
      const body = markup.replaceAll("@", id + "-");
      const vb = 'viewBox="0 0 ' + w + " " + height + '"' + (w > 100 ? ' preserveAspectRatio="none"' : "");
      if (instance) return `<svg aria-hidden="true" ${vb}>${body}</svg>`;
      if (!atlas?.isConnected) {
        atlas = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        atlas.setAttribute(
          "style",
          "position:absolute;width:0;height:0;overflow:hidden;pointer-events:none"
        );
        atlas.setAttribute("aria-hidden", "true");
        document.body.prepend(atlas);
      }
      atlas.insertAdjacentHTML(
        "beforeend",
        `<symbol id="${id}" ${vb}>${body}</symbol>`
      );
      record = `<svg aria-hidden="true" ${vb}><use href="#${id}"/></svg>`;
      cache.set(code, record);
    }
    return record;
  }
  function art(key, cls = "") {
    if (!/^[a-zA-Z0-9 _-]*$/.test(cls)) throw new TypeError("Invalid class");
    return `<span aria-hidden="true" class="nu-art ${cls}" data-nature="${safeKey(key)}">${svgArt(key)}</span>`;
  }
  function setScene(scene = "forest", season = "spring") {
    const next = habitat(scene, season);
    if (active.id !== scene || active.season !== season) {
      active = next;
      cache.clear();
      atlas?.replaceChildren();
      document.querySelectorAll(".nu-art[data-nature]").forEach((el) => el.innerHTML = svgArt(el.dataset.nature));
    }
    const root = document.documentElement;
    root.dataset.scene = scene;
    root.dataset.season = season;
    root.dataset.tone = active.tone;
    document.dispatchEvent(
      new CustomEvent("scenechange", { detail: { scene, season } })
    );
  }
  var currentHabitat = () => active;

  // src/kinematics.js
  function stepAt(distance, phase, stride = 18, duty = 0.61) {
    const u = ((distance / stride + phase) % 1 + 1) % 1;
    if (u < duty) return { x: stride * (duty / 2 - u), y: 0, stance: true };
    const t2 = (u - duty) / (1 - duty);
    return {
      x: stride * duty * (t2 * t2 * (3 - 2 * t2) - 0.5),
      y: -3.5 * Math.sin(Math.PI * t2) ** 1.65,
      stance: false
    };
  }
  function knee(x, y, footX, footY, a, b, side) {
    const dx = footX - x, dy = footY - y, d = Math.max(1e-4, Math.hypot(dx, dy));
    const angle = Math.atan2(dy, dx) + side * Math.acos(
      Math.min(1, Math.max(-1, (d * d + a * a - b * b) / (2 * d * a)))
    );
    return [x + a * Math.cos(angle), y + a * Math.sin(angle)];
  }
  function ratio(value, max) {
    return Number.isFinite(value) && max > 0 && Number.isFinite(max) ? Math.min(1, Math.max(0, value / max)) : 0;
  }
  function looper(distance) {
    const a = distance / 21, t2 = a - Math.floor(a);
    const ease = (x) => x * x * (3 - 2 * x);
    const tail = 21 * Math.floor(a) + 21 * ease(Math.min(1, t2 * 2));
    const head = 21 * Math.floor(a) + 37 + 21 * ease(Math.max(0, t2 * 2 - 1));
    const arch = Math.sqrt(Math.max(0, 37 ** 2 - (head - tail) ** 2)) * 0.49;
    return Array.from({ length: 10 }, (_, i) => {
      const f = i / 9;
      return [tail + (head - tail) * f - 18, -3 - arch * Math.sin(Math.PI * f)];
    });
  }

  // src/motion.js
  var motion = () => document.documentElement.dataset.motion !== "off" && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  var round = (x) => Math.round(x * 100) / 100;
  var times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  function insect(root, worm) {
    const legs = times(
      3,
      () => '<path fill="none" stroke-linejoin="round" stroke-linecap="round"/>'
    );
    root.innerHTML = worm ? times(
      10,
      (i) => `<circle r="${i === 9 ? 4.5 : 3.8}" fill="${i === 9 ? "#ad5a24" : i % 2 ? "#afcf31" : "#81af28"}" stroke="#405526" stroke-width=".9"/>`
    ) + '<path class="face" stroke="#302213" stroke-width="1.4" stroke-linecap="round" d="M1 -1h.3M2 -4l1 -2"/>' : `<g stroke="#87502f" stroke-width="1.45">${legs}</g>
 <g class="thorax" fill="#773218" stroke="#421908" stroke-width="1">
 <ellipse cx="-12" cy="-14" rx="8.4" ry="6.4" fill="#57220e"/>
 <path d="M-15 -19q-5 5 0 10M-10 -20q-4 6 0 11" stroke="#ae5e2d" fill="none"/>
 <path d="M-6 -15l3 -3 -2 -5 5 4 3 -3 1 3q6 1 6 5l-8 3z"/>
 <g class="neck"><g transform="translate(19 -17)"><g class="cargo"><path d="M0 0Q-16 4 -40 -4L-37 -13l6 1 4 -3 5 3 2 -1Q-8 -10 0 0Z" fill="#80b62a" stroke="#345d11"/><path d="M0 0L-37 -8M-14 -3l-5 -6M-24 -5l-5 3M-26 -6l-4 -4M-13 -3l-5 3" stroke="#ceeb6d" fill="none"/></g></g>
 <ellipse cx="12" cy="-17" rx="6.5" ry="6.4" fill="#a74619"/><circle cx="14" cy="-18" r="1.6" fill="#251609"/><circle cx="14" cy="-18.5" r=".62" stroke="none" fill="white"/>
 <path d="M16 -13l5 -4 -1 3z"/><path class="feelers" d="M15 -20l5 -8 6 2M16 -18l8 -5 7 4" fill="none"/>
 </g></g><g stroke="#421c11" stroke-width="1.9">${legs}</g>`;
    const feet = worm ? [] : [...root.firstElementChild.children, ...root.lastElementChild.children];
    const circles = [...root.querySelectorAll("circle")];
    const set = (el, a, x, y) => el.setAttribute("transform", `rotate(${round(a)} ${x} ${y})`);
    const body = root.querySelector(".thorax"), head = root.querySelector(".neck"), feel = root.querySelector(".feelers"), cargo = root.querySelector(".cargo");
    return (dist, finished) => {
      if (worm) {
        const chain = looper(dist);
        chain.forEach(([x, y], i) => {
          circles[i].setAttribute("cx", x - dist);
          circles[i].setAttribute("cy", y);
        });
        root.lastChild.setAttribute(
          "transform",
          `translate(${chain[9][0] - dist} ${chain[9][1]})`
        );
        return;
      }
      const angle = dist / 18 * Math.PI * 2, bob = Math.sin(angle * 2) * 0.8;
      body.setAttribute("transform", "translate(0 " + bob + ")");
      set(head, 3 * Math.sin(angle), 7, -15);
      set(feel, 7 * Math.sin(angle + 0.9), 15, -19);
      set(cargo, finished ? -5 : 30 + 3 * Math.sin(angle - 0.48), 0, 0);
      feet.forEach((leg, j) => {
        const i = j % 3, far = j < 3;
        const step = stepAt(
          dist,
          (i === 1 ? 0.5 : 0) + (far ? 0.5 : 0) + i * 0.015
        );
        const x = step.x + [17, 1, -17][i] + (far ? -1 : 1);
        const y = step.y;
        const hx = [5, 0, -3][i], hy = -14 + bob;
        const ax = x + (i === 2 ? 2 : -2);
        const [kx, ky] = knee(
          hx,
          hy,
          ax,
          y - 1,
          [12, 8, 14][i],
          [11, 11, 12][i],
          i === 0 ? -1 : 1
        );
        leg.setAttribute(
          "d",
          `M${hx} ${round(hy)}L${round(kx)} ${round(ky)} ${round(ax)} ${round(y - 1)} ${round(x)} ${round(y)}`
        );
      });
    };
  }
  function progress(el, a, $) {
    const max = Number(a("max", 100)) > 0 && Number.isFinite(+a("max", 100)) ? +a("max", 100) : 100;
    const worm = a("insect") === "worm", demo = el.hasAttribute("controls");
    el.innerHTML = `<progress class="nu-native" max="${max}"></progress>
 <div class="nu-route" aria-hidden="true">${art("twig")}${art("vine")}<b></b><svg class="nu-walker" viewBox="-32 -54 64 54"></svg></div>
 <div class="nu-modify">${demo ? `<button type="button" class="nu-round" aria-label="${t("\u51CF\u5C11\u8FDB\u5EA6")}">\u2212</button>` : ""}<output></output>${demo ? `<button type="button" class="nu-round" aria-label="${t("\u589E\u52A0\u8FDB\u5EA6")}">+</button><button type="button" class="nu-run"></button>` : ""}</div>`;
    const meter = $("progress"), walker = $(".nu-walker"), route = $(".nu-route");
    const draw = insect(walker, worm);
    meter.setAttribute("aria-label", a("label", t("\u4EFB\u52A1\u8FDB\u5EA6")));
    let shown = 0, target = 0, frame2 = 0, running = false, prev = null, visible = false, px = 0, travel = 0;
    const run = $(".nu-run"), [minus, plus] = el.querySelectorAll("button");
    const step = Math.abs(+a("step", 10)) || 10;
    const status = () => ["paused", "error", "indeterminate"].includes(a("status")) ? a("status") : "active";
    function toggle(play) {
      running = play;
      prev = null;
      if (run) {
        run.textContent = play ? t("\u6682\u505C") : t("\u64AD\u653E");
        run.setAttribute("aria-pressed", play);
      }
      if (play) schedule();
    }
    function schedule() {
      if (!frame2 && visible && !document.hidden)
        frame2 = requestAnimationFrame(tick);
    }
    function pose() {
      walker.style.left = shown * 100 + "%";
      draw(travel, shown === 1 || status() === "error");
    }
    function tick(now) {
      frame2 = 0;
      const dt = prev == null ? 0 : Math.min(48, now - prev);
      prev = now;
      if (running) set(Math.min(max, +el.value + max * dt / 7e3), "input");
      const delta = target - shown;
      const advance = Math.min(Math.abs(delta), dt * 0.105 / Math.max(px, 1)) * Math.sign(delta);
      if (!motion() || status() !== "active" || delta < 0 || delta > 0.45)
        shown = target;
      else {
        shown += advance;
        travel += advance * px;
        if (Math.abs(target - shown) < 1e-5) shown = target;
      }
      pose();
      if (running || shown !== target) schedule();
      else prev = null;
    }
    function set(n, event) {
      const unknown = status() === "indeterminate";
      target = ratio(Number(n), max);
      const v = Number.isFinite(+n) ? Math.min(max, Math.max(0, +n)) : 0;
      if (unknown) meter.removeAttribute("value");
      else meter.value = v;
      if (status() === "paused" || unknown || status() === "error") {
        meter.setAttribute(
          "aria-label",
          a("label", t("\u4EFB\u52A1\u8FDB\u5EA6")) + " \xB7 " + (unknown ? t("\u5904\u7406\u4E2D") : status() === "error" ? t("\u51FA\u9519") : t("\u5DF2\u6682\u505C"))
        );
      } else if (!running)
        meter.setAttribute("aria-label", a("label", t("\u4EFB\u52A1\u8FDB\u5EA6")));
      const label = unknown ? t("\u5904\u7406\u4E2D") : (status() === "error" ? t("\u51FA\u9519") + " \xB7 " : status() === "paused" ? t("\u5DF2\u6682\u505C") + " \xB7 " : "") + (target === 1 ? 100 : Math.floor(target * 100 + 1e-8)) + "%";
      if ($("output").textContent !== label) $("output").textContent = label;
      route.style.setProperty("--level", target * 100 + "%");
      if (demo) {
        minus.disabled = unknown || v <= 0;
        plus.disabled = unknown || v >= max;
        run.disabled = status() !== "active";
      }
      if ((target >= 1 || status() !== "active") && running) toggle(false);
      if (route.classList.contains("complete") !== (target === 1 && status() === "active"))
        route.classList.toggle("complete", target === 1 && status() === "active");
      if (!motion() || !visible || status() !== "active" || target < shown || target - shown > 0.45) {
        shown = target;
        pose();
      } else if (target !== shown) schedule();
      el.update(v, event);
    }
    el.syncProgress = () => set(+el.value);
    const resize = new ResizeObserver((rows) => {
      px = rows[0].contentRect.width;
      pose();
    });
    resize.observe(route);
    let first = true;
    const observer = new IntersectionObserver((rows) => {
      visible = rows[0].isIntersecting;
      if (visible) {
        if (first && motion() && demo && status() === "active")
          shown = Math.max(0, target - 0.34);
        first = false;
        prev = null;
        schedule();
      } else {
        cancelAnimationFrame(frame2);
        frame2 = 0;
        prev = null;
      }
    });
    observer.observe(el);
    if (demo) {
      minus.onclick = () => {
        toggle(false);
        set(+el.value - step, "change");
      };
      plus.onclick = () => {
        toggle(false);
        set(+el.value + step, "change");
      };
      run.onclick = () => {
        if (target === 1) set(0, "change");
        toggle(!running);
      };
    }
    el.localize = () => {
      if (run) {
        run.textContent = running ? t("\u6682\u505C") : t("\u64AD\u653E");
        minus.setAttribute("aria-label", t("\u51CF\u5C11\u8FDB\u5EA6"));
        plus.setAttribute("aria-label", t("\u589E\u52A0\u8FDB\u5EA6"));
      }
      meter.setAttribute("aria-label", a("label", t("\u4EFB\u52A1\u8FDB\u5EA6")));
      set(+el.value);
    };
    const wake = () => {
      prev = null;
      if (!document.hidden) schedule();
    };
    document.addEventListener("visibilitychange", wake);
    toggle(false);
    set(+a("value", 0));
    el.cleanup = () => {
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame2);
      document.removeEventListener("visibilitychange", wake);
      el.syncProgress = null;
    };
  }
  function flexibleLeaf(button) {
    let frame2 = 0, deflection = 0, velocity = 0, goal = 0, previous;
    let nodes = [];
    function start(d) {
      if (!motion() && !deflection) return;
      goal = d;
      if (frame2) return;
      if (!nodes.length || !button.contains(nodes[0][0])) {
        nodes = [
          ...button.querySelectorAll(".nu-art:first-child > svg > path")
        ].map((p) => [p, p.getAttribute("d")]);
      }
      previous = performance.now();
      frame2 = requestAnimationFrame(step);
    }
    function step(now) {
      const dt = Math.min(0.03, (now - previous) / 1e3);
      previous = now;
      velocity += (490 * (goal - deflection) - 29 * velocity) * dt;
      deflection += velocity * dt;
      const done = !motion() || Math.abs(velocity) < 0.025 && Math.abs(goal - deflection) < 0.02;
      if (done) deflection = motion() ? goal : 0;
      const warp = (x, y) => deflection * Math.sin(Math.PI * (x - 4) / 232) * (1 + 3e-3 * (y - 50));
      for (const [node, d] of nodes)
        node.setAttribute(
          "d",
          !deflection ? d : d.replace(
            /(-?[\d.]+) (-?[\d.]+)/g,
            (_, x, y) => x + " " + round(+y + warp(+x, +y))
          )
        );
      button.querySelectorAll(".nu-art:first-child > svg > ellipse").forEach(
        (e) => e.setAttribute(
          "transform",
          "translate(0 " + warp(+e.getAttribute("cx"), +e.getAttribute("cy")) + ")"
        )
      );
      button.querySelectorAll(".nu-art:first-child > svg > .nu-dew").forEach((drop, i) => {
        const x = +drop.dataset.x;
        drop.setAttribute(
          "transform",
          "translate(" + deflection * (i === 2 ? -0.52 : 0.36) + " " + warp(x, 50) + ")"
        );
      });
      frame2 = done ? 0 : requestAnimationFrame(step);
    }
    button.onpointerdown = () => start(11);
    function release() {
      velocity = -90;
      start(0);
    }
    button.onpointerup = button.onpointercancel = button.onlostpointercapture = release;
    button.onpointerleave = () => {
      if (goal) release();
    };
    return () => cancelAnimationFrame(frame2);
  }
  function pond(el, input) {
    const rail = el.querySelector(".nu-rail");
    rail.className = "nu-pond";
    rail.innerHTML = `<svg class="nu-strider" viewBox="0 0 64 40" stroke="#47351f" stroke-linecap="round" stroke-width="1.3" fill="none" aria-hidden="true">
 <path d="M28 20L13 10 3 11M28 20L13 30 3 29M38 20L45 13 50 15M38 20L45 27 50 25"/>
 <g><path d="M32 20L28 6 20 2 M32 20L28 34 20 38"/></g>
 <path d="M19 20 Q33 13 41 20 Q33 27 19 20" fill="#63371b"/><path d="M25 20H36" stroke="#ffc163"/><circle cx="41" cy="20" r="2.2" fill="#22170b"/>
 <path d="M42 20l8 -3m-8 3 8 3"/></svg>`;
    el.querySelector(".nu-thumb .nu-art").remove();
    const legs = rail.querySelector("g");
    let last = 0, previous = +input.value;
    input.addEventListener("input", () => {
      const current = input.valueAsNumber;
      rail.querySelector("svg").style.scale = current >= previous ? "1 1" : "-1 1";
      previous = current;
      if (!motion() || performance.now() - last < 86) return;
      last = performance.now();
      legs.animate(
        [
          { transform: "scaleX(-.68)" },
          { transform: "scaleX(1.36)" },
          { transform: "scaleX(1)" }
        ],
        { duration: 190 }
      );
      for (const dy of [-10, 10]) {
        const wake = document.createElement("i");
        wake.style.cssText = "left:" + el.style.getPropertyValue("--value") + ";margin-top:" + dy + "px;";
        rail.append(wake);
        const wave = wake.animate(
          [
            { opacity: 1, transform: "translateX(-50%) scale(.4)" },
            { opacity: 0, transform: "translateX(-50%) scale(3.8)" }
          ],
          { duration: 630, easing: "ease-out" }
        );
        wave.onfinish = wave.oncancel = () => wake.remove();
      }
    });
  }

  // src/ui.js
  var paths = {
    wind: "M2 8h9a3 3 0 1 0-3-3 M3 12h16a3 3 0 1 0-3-3 M4 16h9a3 3 0 1 1-3 3",
    sun: "M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0",
    moon: "M20.9 14A9 9 0 0 1 10 3.1 9.1 9.1 0 1 0 20.9 14Z M17 2.3v5.4M14.3 5h5.4M21 8.5v2.8M19.6 9.9h2.8",
    search: "M17.5 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM16 16l5 5",
    grid: "M5 3h4q1 0 1 1v5q0 1-1 1H4q-1 0-1-1V5q0-2 2-2ZM15 3h4q2 0 2 2v4q0 1-1 1h-5q-1 0-1-1V4q0-1 1-1ZM4 14h5q1 0 1 1v5q0 1-1 1H5q-2 0-2-2v-4q0-1 1-1ZM15 14h5q1 0 1 1v4q0 2-2 2h-4q-1 0-1-1v-5q0-1 1-1Z",
    tap: "M9 12V7a2 2 0 0 1 4 0v5-2a2 2 0 0 1 4 0v2a2 2 0 0 1 4 0v3c0 5-2 7-6 7h-2q-3 0-5-2l-4-5q-1-3 2-3l3 2v-2 M4 8a7 7 0 0 1 13-4",
    form: "M11 4H5q-2 0-2 2v13q0 2 2 2h13q2 0 2-2v-6M9 15l4-1 9-9-3-3-9 9-1 4Z",
    sign: "M12 2v2m0 5v3m0 5v5M4 4h14l3 2.5L18 9H4ZM20 12H6l-3 2.5L6 17h14Z",
    layers: "M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5",
    bell: "M5.5 9a6.5 6.5 0 1 1 13 0q0 5 2.5 7 1 2-1 2H4q-2 0-1-2 2.5-2 2.5-7M10 21q2 2 4 0",
    heart: "M20.8 5.8a5.5 5.5 0 0 0-7.8 0L12 7l-1.1-1.2a5.5 5.5 0 0 0-7.8 7.8l8 7.4q.9.8 1.8 0l8-7.4a5.5 5.5 0 0 0-.1-7.8Z",
    code: "M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16",
    expand: "M14 4h6v6m0-6-6 6M10 20H4v-6m0 6 6-6",
    copy: "M10 8h9q2 0 2 2v9q0 2-2 2h-9q-2 0-2-2v-9q0-2 2-2ZM15 5V4q0-1-2-1H5q-2 0-2 2v9q0 2 2 2",
    plus: "M5 12h14M12 5v14",
    minus: "M5 12h14",
    check: "M4 12l5 5L20 6",
    x: "M6 6l12 12M18 6 6 18",
    up: "M5 11l7-7 7 7M12 4v16",
    left: "M15 5l-7 7 7 7",
    right: "M9 5l7 7-7 7",
    down: "M5 9l7 7 7-7",
    reset: "M3 10a9 9 0 1 1 2 8M3 3v7h7",
    calendar: "M6 5h12q3 0 3 3v10q0 3-3 3H6q-3 0-3-3V8q0-3 3-3ZM7 3v4m10-4v4M3 11h18M7 15h2m4 0h2",
    leaf: "M20 3C16 6 7 3 4 11s7 13 13 7c4-4 4-10 3-15ZM2 22 14 10",
    eye: "M1.5 12Q12-4 22.5 12 12 28 1.5 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
    menu: "M3 6h18M3 12h18M3 18h18",
    panel: "M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM14 4v16",
    send: "M21 3 2 10l8 4 4 8ZM10 14 21 3"
  };
  var icon = (name) => `<svg class="nu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name] || paths.x}"/></svg>`;
  var esc = (text) => String(text).replace(
    /[&<>"']/g,
    (symbol) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[symbol]
  );

  // src/field-art.js
  var series = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join("");
  function frame(id, material, specimen2) {
    const random = randomSequence(864);
    const shape = material === "wood" ? "M3 15 Q8 2 29 4 C76 7 107 1 162 4 S249 1 291 6 Q302 17 296 34 Q299 56 277 56 C193 53 148 61 74 56 Q34 54 16 56 Q0 55 3 39Z" : material === "leaf" ? "M2 36Q6 3 41 4 Q102 1 177 4 T296 11Q299 55 267 56 Q182 59 99 56T9 50Z" : "M3 29Q3 3 32 4Q149 0 269 4Q298 4 297 31Q295 58 267 56Q160 60 26 56Q2 55 3 29Z";
    const texture = material === "wood" ? series(23, (i) => {
      const y = 2 + i * 2.6;
      return `<path d="M0 ${y} Q43 ${y - 6 * random()} 90 ${y} T181 ${y - 1} Q211 ${y + random() * 9 - 4} 244 ${y} T305 ${y - 1}" opacity="${0.08 + random() * 0.19}" />`;
    }) + series(
      6,
      (i) => `<ellipse cx="252" cy="10" rx="${7 + i * 5}" ry="${1 + i * 1.8}" opacity=".25"/>`
    ) : material === "water" ? series(
      15,
      (i) => `<path d="M${random() * 260} ${random() * 55}q12 2 32 0t37 0" opacity=".24"/>`
    ) : series(
      18,
      (i) => `<path d="M${i * 18 - 8} 57q27 -23 32 -56m-19 39l24 -11m-14 -6l-6 -17" opacity=".18"/>`
    );
    return `<span aria-hidden="true" class="nu-frame" data-material="${material}"><svg viewBox="0 0 300 60" preserveAspectRatio="none">
 <defs><linearGradient id="${id}-wash" x1="0" y1="0" x2=".04" y2="1"><stop stop-color="var(--rim)"/><stop offset=".19" stop-color="var(--sheet)"/><stop offset=".68" stop-color="var(--surface)"/><stop offset="1" stop-color="var(--rim)"/></linearGradient>
 <clipPath id="${id}-cut"><path d="${shape}"/></clipPath></defs>
 <path d="${shape}" fill="url(#${id}-wash)" stroke="var(--line)" stroke-width="1.15"/>
 <g clip-path="url(#${id}-cut)" stroke="var(--line)" stroke-width=".77" fill="none">
 ${texture}
 <path d="${shape}" stroke="var(--glow)" stroke-width="5"/>
 <path d="${shape}" transform="translate(4 3) scale(.973 .90)" opacity=".5"/>
 </g></svg>
 <span class="nu-sprig">${art(material === "water" ? "lotus" : "bud")}${art(specimen2)}</span>
 <span class="nu-beads"></span></span>`;
  }
  function vista() {
    const h = currentHabitat();
    const ridge = horizon(h) || series(21, (i) => {
      const x = i < 11 ? i * 8 : 328 - (i - 11) * 8, y = 12 + Math.abs(i - 10) * 2 + i % 3 * 4;
      return `<path transform="translate(${x} 65)" d="M-9 0L0 -${y}L9 0Z" opacity=".${i % 5 + 2}"/>`;
    });
    return `<span class="nu-vista" aria-hidden="true"><svg viewBox="0 0 328 66" preserveAspectRatio="none">
 <circle cx="245" cy="19" r="12" fill="#ffcb6b" opacity=".67"/>
 <g fill="var(--moss)"><path d="M0 15 Q47 6 91 44T190 51Q225 42 256 29T328 14V66H0" opacity=".16"/>
 <path d="M0 20Q65 39 94 53T200 58Q302 38 328 22V66H0" opacity=".28"/>${ridge}</g>
 <path d="M0 44Q46 50 63 58T194 63Q302 59 328 44V66H0" fill="var(--fern)" opacity=".45"/>
 <path d="M65 12q5 0 7 4q2 -4 7 -4m-22 10q3 0 5 3q2 -3 6 -3" fill="none" stroke="var(--fern)"/>
 </svg>${art(["dune", "cactus", "sea", "pond", "flood"].includes(h.horizon) ? "bud" : "fern")}${art("bud")}${art("marigold")}</span>`;
  }
  function horizon(h) {
    const dry = h.horizon === "dune" || h.horizon === "cactus";
    const water = h.wet;
    if (dry)
      return `<path fill="#d99958" opacity=".45" d="M0 30Q39 17 114 59T280 37Q305 22 328 26V66H0Z"/><path stroke="var(--fern)" stroke-width="6" stroke-linecap="round" fill="none" d="M40 61V23M40 43Q29 43 29 34M40 49Q54 48 54 37M282 60V31M282 45Q270 45 270 38"/>`;
    if (water)
      return `<path d="M0 45Q95 67 328 44V66H0" fill="#60a7b8" opacity=".49"/><path stroke="var(--surface)" d="M16 48h50m33 9h19m24 3h55m35 -6h36m-6 -4h28"/><g fill="var(--moss)">${series(7, (i) => `<ellipse cx="${i < 4 ? i * 21 : 320 - 24 * (i - 4)}" cy="${56 + 5 * Math.sin(i * 3.7)}" rx="15" ry="3"/>`)}</g>`;
    if (["alpine", "tundra"].includes(h.horizon))
      return '<path fill="var(--moss)" d="M0 33L42 11 72 35 95 30 138 65H0M328 17L260 53 247 37 189 65H328"/><path fill="#fff" d="M22 22L42 11 62 27 47 21 43 25 40 19Z"/>';
    if (["savanna", "grass"].includes(h.horizon))
      return series(
        12,
        (i) => `<path transform="translate(${i < 6 ? i * 9 : 328 - (i - 6) * 10} 65)" d="M0 0q1 -12 10 -${18 + i % 3 * 10}" stroke="var(--moss)" stroke-width="2" fill="none"/>`
      );
    return "";
  }

  // src/dates.js
  var DAY = 864e5;
  var formatDay = (n) => new Date(n * DAY).toISOString().slice(0, 10);
  function parseDay(s) {
    if (!/^[1-9]\d{3}-\d{2}-\d{2}$/.test(s)) return null;
    const n = Date.parse(s + "T00:00:00Z") / DAY;
    return Number.isInteger(n) && formatDay(n) === s ? n : null;
  }
  var localDay = (now = /* @__PURE__ */ new Date()) => Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / DAY;
  function parts(n) {
    const d = new Date(n * DAY);
    return {
      year: d.getUTCFullYear(),
      month: d.getUTCMonth(),
      day: d.getUTCDate(),
      weekday: (d.getUTCDay() + 6) % 7
    };
  }
  function shiftMonth(n, delta) {
    const { year, month, day } = parts(n);
    return Date.UTC(
      year,
      month + delta,
      Math.min(
        day,
        new Date(Date.UTC(year, month + delta + 1, 0)).getUTCDate()
      )
    ) / DAY;
  }
  function monthGrid(n, firstDay = 0) {
    const start = n - parts(n).day + 1;
    return Array.from(
      { length: 42 },
      (_, i) => start - (parts(start).weekday - firstDay + 7) % 7 + i
    );
  }

  // src/calendar.js
  function calendar({
    el,
    a,
    panel,
    button,
    commit,
    display,
    close,
    position
  }) {
    const locale2 = getLocale();
    const firstDay = ["en", "ja", "ko"].includes(locale2) ? 6 : 0;
    const dateFormat = (opts) => new Intl.DateTimeFormat(locale2, { timeZone: "UTC", ...opts });
    const monthName = dateFormat({ month: "short" }), yearName = dateFormat({ year: "numeric" }), heading = dateFormat({ year: "numeric", month: "long" });
    const full = dateFormat({ dateStyle: "long" }), short = dateFormat({ year: "numeric", month: "2-digit", day: "2-digit" });
    const week = dateFormat({
      weekday: ["zh-CN", "ja", "ko"].includes(locale2) ? "narrow" : "short"
    });
    const weekdays = Array.from(
      { length: 7 },
      (_, i) => week.format(Date.UTC(2024, 0, 1 + firstDay + i))
    );
    const range = el.localName === "n-date-range";
    const min = parseDay(a("min")) ?? parseDay("1000-01-01");
    const max = Math.max(min, parseDay(a("max")) ?? parseDay("9999-12-31"));
    const inside = (n) => n !== null && n >= min && n <= max;
    const clamp2 = (n) => Math.min(max, Math.max(min, n));
    const raw = a("value").split(",").map(parseDay);
    let chosen = raw.length === (range ? 2 : 1) && raw.every(inside) ? raw.sort((x, y) => x - y) : [];
    let cursor, anchor = null, view = "days", today;
    function save(fire) {
      const text = chosen.map(formatDay);
      display(
        text.length ? range ? short.formatRange(chosen[0] * 864e5, chosen[1] * 864e5) : short.format(chosen[0] * 864e5) : ""
      );
      commit(text.join(","), fire);
    }
    save(false);
    panel.classList.add("nu-calendar");
    const title = panel.querySelector(".nu-caption");
    const body = panel.querySelector(".nu-body");
    const header = title.parentElement;
    const nav2 = (dir, name) => `<button type="button" data-jump="${dir}" aria-label="${name}">${icon(dir < 0 ? "left" : "right")}</button>`;
    header.insertAdjacentHTML(
      "beforeend",
      `<div class="nu-monthbar">${nav2(-1, t("\u4E0A\u4E00\u9875"))}<button type="button" class="nu-period" aria-live="polite"></button>${nav2(1, t("\u4E0B\u4E00\u9875"))}</div>`
    );
    title.hidden = true;
    const period = header.querySelector(".nu-period");
    panel.insertAdjacentHTML(
      "beforeend",
      `<div class="nu-cal-actions"><button type="button" data-clear>${t("\u6E05\u7A7A")}</button><span aria-live="polite"></span><button type="button" data-now>${t("\u4ECA\u5929")}</button></div>`
    );
    const tip = panel.querySelector(".nu-cal-actions span");
    const now = panel.querySelector("[data-now]");
    const gridFocus = () => body.querySelector('[tabindex="0"]')?.focus({ preventScroll: true });
    function render(focus = false) {
      const { year, month } = parts(cursor);
      const decade = Math.floor(year / 10) * 10;
      const days = view === "days";
      period.textContent = days ? heading.format(cursor * 864e5) : view === "months" ? yearName.format(cursor * 864e5) : decade + " \u2013 " + (decade + 9);
      period.setAttribute(
        "aria-label",
        period.textContent + " \xB7 " + (days ? t("\u9009\u62E9\u6708\u4EFD") : view === "months" ? t("\u9009\u62E9\u5E74\u4EFD") : t("\u8FD4\u56DE\u65E5\u5386"))
      );
      const bounds = days ? [
        cursor - parts(cursor).day + 1,
        shiftMonth(cursor - parts(cursor).day + 1, 1) - 1
      ] : [
        Date.UTC(view === "months" ? year : decade, 0, 1) / 864e5,
        Date.UTC(view === "months" ? year + 1 : decade + 10, 0, 1) / 864e5 - 1
      ];
      header.querySelector('[data-jump="-1"]').disabled = bounds[0] <= min;
      header.querySelector('[data-jump="1"]').disabled = bounds[1] >= max;
      tip.textContent = range ? anchor === null ? t("\u9009\u62E9\u5F00\u59CB\u65E5\u671F") : t("\u9009\u62E9\u7ED3\u675F\u65E5\u671F") : chosen.map((d) => short.format(d * 864e5)).join("");
      now.disabled = !inside(today);
      if (days) {
        const cells = monthGrid(cursor, firstDay).map((n) => {
          const d = parts(n), selected = anchor === null ? chosen.includes(n) : anchor === n;
          const between = range && anchor === null && n > chosen[0] && n < chosen[1];
          const iso = inside(n) ? formatDay(n) : "";
          return `<td aria-selected="${selected || between}" class="${between ? "nu-between" : ""}"><button type="button" data-day="${iso}" aria-label="${iso ? full.format(n * 864e5) : t("\u4E0D\u53EF\u9009")}" tabindex="${n === cursor ? 0 : -1}" ${n === today ? 'aria-current="date"' : ""} ${inside(n) ? "" : "disabled"} class="${d.month !== month ? "nu-adjacent " : ""}${selected ? "nu-picked" : ""}">${d.day}</button></td>`;
        });
        const rows = Array.from(
          { length: 6 },
          (_, i) => "<tr>" + cells.slice(i * 7, i * 7 + 7).join("") + "</tr>"
        );
        body.innerHTML = `<table role="grid" aria-label="${period.textContent}" ${range ? 'aria-multiselectable="true"' : ""}><thead><tr>${weekdays.map((v) => '<th scope="col">' + v + "</th>").join("")}</tr></thead><tbody>${rows.join("")}</tbody></table>`;
      } else {
        const months = view === "months";
        body.innerHTML = '<div class="nu-periods">' + Array.from({ length: months ? 12 : 10 }, (_, i) => {
          const start = Date.UTC(months ? year : decade + i, months ? i : 0, 1) / 864e5;
          const ok = shiftMonth(start, months ? 1 : 12) - 1 >= min && start <= max;
          const current = months ? i === month : decade + i === year;
          return `<button type="button" data-period="${i}" tabindex="${current ? 0 : -1}" aria-pressed="${current}" ${ok ? "" : "disabled"}>${months ? art(["flake", "bud", "cherry", "marigold", "fern", "lotus", "sunflower", "sprig", "acorn", "maple", "cone", "flake"][i]) + monthName.format(Date.UTC(year, i, 1)) : decade + i}</button>`;
        }).join("") + "</div>";
      }
      position();
      if (focus) gridFocus();
    }
    function pick(n) {
      if (!inside(n)) return;
      if (range && anchor === null) {
        anchor = n;
        cursor = n;
        render(true);
        return;
      }
      chosen = range ? [Math.min(n, anchor), Math.max(n, anchor)] : [n];
      close(true);
      save(true);
    }
    panel.onclick = (e) => {
      const b = e.target.closest("button");
      if (!b || b.disabled) return;
      if (b.hasAttribute("data-clear")) {
        chosen = [];
        close(true);
        save(true);
        return;
      }
      if (b === now) {
        pick(today);
        return;
      }
      if (b.dataset.day) {
        pick(parseDay(b.dataset.day));
        return;
      }
      if (b === period) {
        view = view === "days" ? "months" : view === "months" ? "years" : "days";
        render();
        return;
      }
      if (b.dataset.jump) {
        cursor = clamp2(
          shiftMonth(
            cursor,
            Number(b.dataset.jump) * { days: 1, months: 12, years: 120 }[view]
          )
        );
        render();
        if (b.disabled) period.focus();
        return;
      }
      if (b.hasAttribute("data-period")) {
        const { year, month } = parts(cursor);
        const months = view === "months";
        cursor = clamp2(
          shiftMonth(
            cursor,
            months ? +b.dataset.period - month : (+b.dataset.period - year % 10) * 12
          )
        );
        view = months ? "days" : "months";
        render(true);
      }
    };
    body.onpointerover = (e) => {
      const hover = parseDay(e.target.closest("button")?.dataset.day);
      if (anchor === null || hover === null) return;
      for (const b of body.querySelectorAll("[data-day]:enabled")) {
        const n = parseDay(b.dataset.day);
        b.parentElement.classList.toggle(
          "nu-between",
          n >= Math.min(hover, anchor) && n <= Math.max(hover, anchor)
        );
      }
    };
    body.onkeydown = (e) => {
      const weekday = (parts(cursor).weekday - firstDay + 7) % 7;
      const stride = view === "days" ? 7 : 3;
      const jumps = {
        ArrowLeft: -1,
        ArrowRight: 1,
        ArrowUp: -stride,
        ArrowDown: stride,
        Home: -weekday,
        End: 6 - weekday
      };
      if (e.key === "PageUp" || e.key === "PageDown") {
        const stride2 = view === "years" ? 120 : view === "months" || e.shiftKey ? 12 : 1;
        cursor = clamp2(shiftMonth(cursor, e.key === "PageUp" ? -stride2 : stride2));
      } else if (Object.hasOwn(jumps, e.key)) {
        const n = jumps[e.key];
        cursor = clamp2(
          view === "days" ? cursor + n : shiftMonth(cursor, view === "months" ? n : n * 12)
        );
      } else return;
      e.preventDefault();
      render(true);
    };
    return () => {
      today = localDay();
      cursor = chosen[0] ?? clamp2(today);
      anchor = null;
      view = "days";
      render(true);
    };
  }

  // src/fields.js
  var values = (s) => [
    ...new Set(
      s.split(",").map((v) => v.trim()).filter(Boolean)
    )
  ];
  var labels = {
    input: "\u8F93\u5165\u6587\u5B57",
    textarea: "\u8F93\u5165\u5185\u5BB9",
    search: "\u641C\u7D22",
    select: "\u9009\u62E9\u4E00\u9879",
    "multi-select": "\u9009\u62E9\u591A\u9879",
    cascader: "\u9009\u62E9\u8DEF\u5F84",
    date: "\u9009\u62E9\u65E5\u671F",
    "date-range": "\u9009\u62E9\u65E5\u671F\u8303\u56F4",
    time: "\u9009\u62E9\u65F6\u95F4",
    color: "\u9009\u62E9\u989C\u8272",
    password: "\u5BC6\u7801",
    menu: "\u83DC\u5355"
  };
  var draws = {
    input: "marigold",
    textarea: "fern",
    search: "dew",
    select: "acorn",
    date: "marigold",
    "date-range": "cherry",
    time: "sunflower",
    "multi-select": "berry",
    color: "marigold",
    password: "cone",
    menu: "bud",
    cascader: "fern"
  };
  function popup(el, button, panel) {
    let listeners, enter;
    const calendar2 = el.localName.startsWith("n-date");
    const toggle = (flag) => button.setAttribute("aria-expanded", String(flag));
    function position() {
      if (panel.hidden) return;
      const rect = button.getBoundingClientRect();
      if (!rect.width || rect.bottom < 0 || rect.top > innerHeight) {
        close();
        return;
      }
      const vp = window.visualViewport;
      const top = vp?.offsetTop || 0, left = vp?.offsetLeft || 0;
      const width = vp?.width || innerWidth, height = vp?.height || innerHeight;
      const below = height + top - rect.bottom - 14, above = rect.top - top - 14;
      const w = Math.min(width - 16, Math.max(rect.width, calendar2 ? 338 : 269));
      panel.style.width = w + "px";
      const size = panel.scrollHeight + 2;
      const up = below < size && above > below;
      const center = Math.max(above, below) < Math.min(size, calendar2 ? 360 : 195);
      const h = Math.min(size, center ? height - 16 : Math.max(above, below));
      panel.style.maxHeight = Math.max(1, h) + "px";
      panel.style.left = Math.max(
        left + 8,
        Math.min(rect.left + rect.width / 2 - w / 2, left + width - w - 8)
      ) + "px";
      panel.style.top = (center ? top + (height - h) / 2 : up ? rect.top - h - 6 : rect.bottom + 6) + "px";
      panel.style.transformOrigin = up ? "bottom center" : "top center";
    }
    function close(restore = false) {
      if (panel.hidden) return;
      listeners?.abort();
      enter?.cancel();
      if (panel.hidePopover && panel.matches(":popover-open"))
        panel.hidePopover();
      panel.hidden = true;
      toggle(false);
      button.removeAttribute("aria-activedescendant");
      if (restore) button.focus({ preventScroll: true });
    }
    function open() {
      if (!panel.hidden || el.inert) return;
      listeners = new AbortController();
      const listen = (node, type, fn, capture = false) => node?.addEventListener(type, fn, { capture, signal: listeners.signal });
      const outside = (e) => {
        if (!el.contains(e.target)) close();
      };
      listen(document, "pointerdown", outside, true);
      listen(document, "visibilitychange", () => {
        if (document.hidden) close();
      });
      listen(document, "focusin", outside, true);
      listen(el, "keydown", (e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopPropagation();
          close(true);
        }
      });
      listen(window, "resize", position);
      listen(window.visualViewport, "resize", position);
      listen(window.visualViewport, "scroll", position);
      listen(
        window,
        "scroll",
        (e) => {
          if (!panel.contains(e.target)) position();
        },
        true
      );
      panel.querySelector(".nu-vista")?.remove();
      panel.querySelector(".nu-cover").insertAdjacentHTML("afterbegin", vista());
      panel.hidden = false;
      if (panel.showPopover) {
        panel.setAttribute("popover", "manual");
        panel.showPopover();
      }
      if (button.getAttribute("role") === "combobox")
        button.focus({ preventScroll: true });
      toggle(true);
      panel.scrollTop = 0;
      api.prepare();
      position();
      if (motion())
        enter = panel.animate(
          [
            { opacity: 0, transform: "scale(.965) translateY(-4px)" },
            { opacity: 1, transform: "none" }
          ],
          { duration: 215, easing: "cubic-bezier(.19,.85,.27,1)" }
        );
    }
    const api = { position, open, close };
    button.setAttribute("aria-controls", panel.id);
    toggle(false);
    el.cleanup = () => close();
    el.closePanel = close;
    return api;
  }
  function field(el, a, $) {
    const type = el.localName.slice(2), label = a("label", a("placeholder", t(labels[type])));
    const search = type === "search", text = ["input", "search", "textarea", "password"].includes(type);
    const hasPanel = !text || search;
    const isDate = type.startsWith("date");
    const material = search || type === "time" ? "water" : ["select", "menu", "multi-select", "cascader", "password"].includes(
      type
    ) ? "wood" : isDate ? "petal" : "leaf";
    const placeholder = a("placeholder", a("label", t(labels[type])));
    const control = text ? type === "textarea" ? '<textarea rows="3"></textarea>' : `<input type="${type === "password" ? "password" : search ? "search" : "text"}">` : `<button type="button" class="nu-trigger"><span></span>${icon(isDate ? "calendar" : "down")}</button>`;
    const more = search ? icon("search") : type === "password" ? `<button class="nu-reveal" type="button" aria-label="${t("\u663E\u793A\u5BC6\u7801")}" aria-pressed="false">${icon("eye")}</button>` : "";
    el.innerHTML = `<div class="nu-field">${frame(el.uid, material, draws[type])}${control}${more}</div>${type === "textarea" ? "<output></output>" : ""}`;
    const button = $("input,textarea,button");
    const needed = el.hasAttribute("required");
    button.setAttribute("aria-label", label);
    if (needed) button.setAttribute("aria-required", "true");
    const commit = (v, fire) => {
      const changed = v !== el.value;
      if (type === "password") {
        el.secret = v;
        el.formField?.setFormValue(v);
      } else el.update(v);
      const missing = needed && !v;
      el.formField?.setValidity(
        missing ? { valueMissing: true } : {},
        missing ? t("\u8BF7\u586B\u5199") + " \xB7 " + label : "",
        button
      );
      if (fire && changed)
        for (const event of ["input", "change"])
          el.dispatchEvent(new Event(event, { bubbles: true }));
    };
    function display(value) {
      if (text) {
        button.value = value;
        return;
      }
      const name = button.querySelector("span");
      name.textContent = value || placeholder;
      button.classList.toggle("nu-blank", !value);
      button.setAttribute(
        "aria-label",
        value ? label + (getLocale() === "zh-CN" ? "\uFF0C" : ", ") + value : label
      );
    }
    if (text) {
      button.placeholder = a("placeholder");
      button.maxLength = Math.min(
        1e5,
        Math.max(
          1,
          Math.floor(+a("maxlength", type === "password" ? 256 : 60)) || 60
        )
      );
      button.required = needed;
      if (search) button.autocomplete = "off";
      if (type === "password") {
        button.autocomplete = a("autocomplete", "current-password");
        const reveal = $(".nu-reveal");
        reveal.onclick = () => {
          const show = button.type === "password";
          button.type = show ? "text" : "password";
          reveal.setAttribute("aria-label", show ? t("\u9690\u85CF\u5BC6\u7801") : t("\u663E\u793A\u5BC6\u7801"));
          reveal.setAttribute("aria-pressed", show);
          button.focus();
        };
      }
      button.value = el.value;
      const sync = () => {
        commit(button.value, false);
        if (type === "textarea")
          $("output").textContent = button.value.length + " / " + button.maxLength;
      };
      button.oninput = button.onchange = sync;
      sync();
    }
    if (!hasPanel) return;
    el.insertAdjacentHTML(
      "beforeend",
      `<div hidden class="nu-panel" id="${el.uid}"><div class="nu-cover"><b class="nu-caption">${esc(label)}</b></div><div class="nu-body"></div></div>`
    );
    const panel = $(".nu-panel");
    const api = popup(el, button, panel);
    const ctx = { ...api, el, a, panel, button, commit, display, label };
    const list = ["select", "multi-select", "search"].includes(type);
    button.setAttribute("aria-haspopup", list ? "listbox" : "dialog");
    if (!list) {
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-label", label);
    }
    api.prepare = isDate ? calendar(ctx) : type === "color" ? palette(ctx) : type === "time" ? timePicker(ctx) : choices(ctx, type);
    if (!search) {
      button.onclick = () => panel.hidden ? api.open() : api.close(true);
      button.addEventListener("keydown", (e) => {
        if (panel.hidden && ["ArrowDown", "ArrowUp"].includes(e.key)) {
          e.preventDefault();
          api.open();
        }
      });
    }
  }
  function choices({ el, a, panel, button, commit, display, open, close, position, label }, type) {
    const all = values(a("options")), multi = type === "multi-select", search = type === "search", cascade = type === "cascader", menu = type === "menu";
    const list = !cascade && !menu;
    const body = panel.querySelector(".nu-body"), title = panel.querySelector(".nu-caption");
    const names = [
      "bud",
      "fern",
      "marigold",
      "acorn",
      "mushroom",
      "lotus",
      "sprig",
      "berry"
    ];
    const images = a("images").split(",").map((s) => s.trim());
    const specimens2 = new Map(
      all.map((option, i) => [option, images[i] || names[i % names.length]])
    );
    let path2 = [], active2 = 0, items = [], matches = [], query = "", lastKey = 0;
    if (list) {
      button.setAttribute("role", "combobox");
      if (search) button.setAttribute("aria-autocomplete", "list");
      body.id = el.uid + "-list";
      button.setAttribute("aria-controls", body.id);
      body.setAttribute("role", "listbox");
      body.setAttribute("aria-label", label);
      if (multi) body.setAttribute("aria-multiselectable", "true");
    }
    const initial = a("value") || (type === "select" && !a("placeholder") ? all[0] || "" : "");
    let selected = multi ? values(initial).filter((v) => all.includes(v)) : all.includes(initial) ? [initial] : [];
    function save(fire) {
      const text = cascade ? selected.join("").replaceAll("/", " \u203A ") : selected.join(["ja", "zh-CN"].includes(getLocale()) ? "\u3001" : ", ");
      if (type === "select" && a("images")) {
        const chosen = specimens2.get(selected[0]) || "acorn";
        el.querySelector(".nu-sprig").lastElementChild.outerHTML = art(chosen);
      }
      display(
        multi && text.length > 12 ? t("\u5DF2\u9009 {n} \u9879").replace("{n}", selected.length) : text
      );
      commit(selected.join(","), fire);
    }
    if (!search) save(false);
    if (multi) {
      panel.insertAdjacentHTML(
        "beforeend",
        `<div class="nu-cal-actions"><button type="button">${t("\u6E05\u7A7A")}</button><span aria-live="polite"></span><button type="button">${t("\u5B8C\u6210")}</button></div>`
      );
      const actions = panel.lastElementChild;
      actions.firstElementChild.onclick = () => {
        selected = [];
        save(true);
        render();
      };
      actions.lastElementChild.onclick = () => close(true);
    }
    function highlight(index, scroll) {
      active2 = Math.max(0, Math.min(items.length - 1, index));
      items.forEach(
        (node, i) => node.classList.toggle("nu-current", i === active2)
      );
      if (!items.length) {
        button.removeAttribute("aria-activedescendant");
        return;
      }
      const item = items[active2];
      if (list) button.setAttribute("aria-activedescendant", item.id);
      else if (scroll) item.focus({ preventScroll: true });
      if (scroll) item.scrollIntoView({ block: "nearest" });
    }
    function select(i) {
      const v = matches[i];
      if (v == null) return;
      if (cascade) {
        if (v === "..") {
          path2.pop();
          render();
          return;
        }
        const key = [...path2, v].join("/");
        if (!all.includes(key)) {
          path2.push(v);
          render();
          return;
        }
        selected = [key];
      } else if (multi) {
        selected = selected.includes(v) ? selected.filter((x) => x !== v) : [...selected, v];
        save(true);
        render(i);
        return;
      } else selected = [v];
      close(true);
      save(true);
    }
    function render(index) {
      const prefix = path2.length ? path2.join("/") + "/" : "";
      matches = cascade ? [
        ...path2.length ? [".."] : [],
        ...new Set(
          all.filter((s) => s.startsWith(prefix)).map((s) => s.slice(prefix.length).split("/")[0])
        )
      ] : search ? all.filter(
        (s) => s.toLowerCase().includes(button.value.trim().toLowerCase())
      ) : all;
      if (cascade) title.textContent = path2.join(" \u203A ") || label;
      if (multi)
        panel.querySelector(".nu-cal-actions span").textContent = t(
          "\u5DF2\u9009 {n} \u9879"
        ).replace("{n}", selected.length);
      const chosen = search ? button.value : selected[0];
      body.innerHTML = matches.map((v, i) => {
        const back = cascade && v === "..";
        const on = search ? v === chosen : selected.includes(prefix + v);
        const child = cascade && !back && !all.includes(prefix + v);
        return `<button type="button" id="${el.uid}-o-${i}" ${list ? 'role="option" aria-selected="' + on + '" tabindex="-1"' : ""} class="nu-option ${on ? "nu-picked" : ""}" style="--order:${Math.min(6, i)}">${back ? icon("left") : art(specimens2.get(prefix + v) || names[i % names.length])}<span>${back ? t("\u8FD4\u56DE\u4E0A\u7EA7") : esc(v)}</span>${child ? icon("right") : on ? icon("check") : ""}</button>`;
      }).join("") || `<div class="nu-empty" role="status">${t("\u6CA1\u6709\u5339\u914D\u7684\u9009\u9879")}</div>`;
      items = [...body.querySelectorAll("button")];
      items.forEach((node, i) => {
        if (list) node.onmousedown = (e) => e.preventDefault();
        node.onpointermove = () => {
          if (i !== active2) highlight(i, false);
        };
        node.onclick = () => select(i);
      });
      position();
      highlight(index ?? matches.indexOf(chosen), true);
    }
    if (search) {
      button.addEventListener("click", () => {
        if (panel.hidden) open();
      });
      button.addEventListener("input", (e) => {
        if (!e.isComposing) panel.hidden ? open() : render();
      });
      button.addEventListener(
        "compositionend",
        () => panel.hidden ? open() : render()
      );
    }
    const keydown = (e) => {
      if (e.isComposing) return;
      if (panel.hidden) {
        if (search && ["ArrowDown", "ArrowUp"].includes(e.key)) {
          e.preventDefault();
          open();
        }
        return;
      }
      if (e.key === "Tab" && list) {
        close();
        return;
      }
      if (!search && e.key.length === 1 && e.key !== " " && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const time = performance.now();
        query = (time - lastKey < 650 ? query : "") + e.key.toLocaleLowerCase();
        lastKey = time;
        const index = matches.findIndex(
          (v) => v.toLocaleLowerCase().startsWith(query)
        );
        if (index >= 0) {
          e.preventDefault();
          highlight(index, true);
        }
        return;
      }
      if (["ArrowDown", "ArrowUp"].includes(e.key)) {
        e.preventDefault();
        highlight(
          (active2 + (e.key === "ArrowDown" ? 1 : -1) + items.length) % Math.max(1, items.length),
          true
        );
      } else if (!search && ["Home", "End"].includes(e.key)) {
        e.preventDefault();
        highlight(e.key === "Home" ? 0 : items.length - 1, true);
      } else if (list && (e.key === "Enter" || !search && e.key === " ")) {
        e.preventDefault();
        if (matches.length) select(active2);
        else close();
      } else if (cascade && path2.length && e.key === "ArrowLeft") {
        e.preventDefault();
        path2.pop();
        render();
      } else if (cascade && e.key === "ArrowRight") {
        e.preventDefault();
        select(active2);
      }
    };
    (list ? button : body).addEventListener("keydown", keydown);
    return () => {
      path2 = [];
      render();
    };
  }
  function timePicker({ a, panel, commit, display, close, position }) {
    const body = panel.querySelector(".nu-body");
    const two = (n) => String(n).padStart(2, "0");
    const step = Math.min(59, Math.max(1, Math.floor(+a("step", 1)) || 1));
    let saved = /^([01]\d|2[0-3]):[0-5]\d$/.test(a("value")) ? a("value") : "";
    let draft;
    const save = (v, fire) => {
      saved = v;
      display(v);
      commit(v, fire);
    };
    if (saved && Number(saved.slice(3)) % step) saved = "";
    save(saved, false);
    const groups = [t("\u5C0F\u65F6"), t("\u5206\u949F")];
    body.classList.add("nu-clock");
    body.innerHTML = groups.map(
      (label, i) => `<div><b>${label}</b><div role="group" aria-label="${label}">${Array.from({ length: i ? Math.ceil(60 / step) : 24 }, (_, n) => `<button type="button">${two(i ? n * step : n)}</button>`).join("")}</div></div>`
    ).join("");
    const columns = [...body.querySelectorAll("[role=group]")];
    function update(i, v) {
      draft[i] = v;
      for (const node of columns[i].children) {
        const on = node.textContent === v;
        node.tabIndex = on ? 0 : -1;
        node.setAttribute("aria-pressed", on);
        if (on) columns[i].scrollTop = node.offsetTop - 55;
      }
    }
    columns.forEach((col, i) => {
      col.onclick = (e) => {
        if (e.target.matches("button")) update(i, e.target.textContent);
      };
      col.onkeydown = (e) => {
        if (!["ArrowDown", "ArrowUp"].includes(e.key)) return;
        e.preventDefault();
        const next = e.key === "ArrowDown" ? e.target.nextElementSibling : e.target.previousElementSibling;
        if (next) {
          update(i, next.textContent);
          next.focus();
        }
      };
    });
    panel.insertAdjacentHTML(
      "beforeend",
      `<div class="nu-cal-actions"><button type="button">${t("\u6E05\u7A7A")}</button><button type="button">${t("\u786E\u5B9A")}</button></div>`
    );
    panel.lastElementChild.firstElementChild.onclick = () => {
      close(true);
      save("", true);
    };
    panel.lastElementChild.lastElementChild.onclick = () => {
      close(true);
      save(draft.join(":"), true);
    };
    return () => {
      draft = (saved || "08:00").split(":");
      draft[1] = two(Math.floor(+draft[1] / step) * step);
      position();
      draft.forEach((v, i) => update(i, v));
      body.querySelector('[tabindex="0"]').focus({ preventScroll: true });
    };
  }
  function palette({ a, button, panel, commit, display, close, position }) {
    const body = panel.querySelector(".nu-body");
    const colors2 = values(
      a(
        "options",
        "#315f46,#6c9540,#afc655,#d79235,#df773b,#ba4838,#d98691,#ac739a,#725e97,#3c7794,#50a4a2,#90bcbb,#ab9264,#805437,#5d594f,#344454"
      )
    ).filter((v) => /^#[a-f\d]{6}$/i.test(v));
    const mark = document.createElement("i");
    button.prepend(mark);
    function save(v, fire) {
      mark.style.background = v || "transparent";
      display(v);
      commit(v, fire);
    }
    save(colors2.includes(a("value")) ? a("value") : "", false);
    body.className += " nu-palette";
    body.innerHTML = colors2.map(
      (v) => `<button type="button" style="--pigment:${v}" aria-label="${v}" title="${v}">${icon("check")}</button>`
    ).join("");
    const swatches = [...body.children];
    swatches.forEach(
      (b, i) => b.onclick = () => {
        close(true);
        save(colors2[i], true);
      }
    );
    return () => {
      swatches.forEach(
        (b, i) => b.setAttribute("aria-pressed", colors2[i] === a("value"))
      );
      position();
      (swatches[colors2.indexOf(a("value"))] || swatches[0])?.focus({
        preventScroll: true
      });
    };
  }

  // src/extras.js
  var specimens = ["bud", "marigold", "acorn", "fern", "mushroom", "berry"];
  function segmented(el, a, $) {
    const options2 = values(a("options"));
    if (!options2.length) return;
    el.setAttribute("role", "radiogroup");
    el.setAttribute("aria-label", a("label", t("\u5206\u6BB5\u9009\u62E9")));
    el.innerHTML = options2.map(
      (text, i) => `<button type="button" role="radio">${art(specimens[i % 6])}${esc(text)}</button>`
    ).join("");
    const buttons = [...el.children];
    function choose(index, fire) {
      buttons.forEach((b, i) => {
        b.tabIndex = i === index ? 0 : -1;
        b.setAttribute("aria-checked", i === index);
      });
      if (fire) buttons[index].focus({ preventScroll: true });
      el.update(
        options2[index],
        fire && options2[index] !== el.value ? "change" : null
      );
    }
    buttons.forEach((b, i) => {
      b.onclick = () => choose(i, true);
      b.onkeydown = (e) => {
        const d = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
        if (!d) return;
        e.preventDefault();
        choose((i + d + buttons.length) % buttons.length, true);
      };
    });
    choose(Math.max(options2.indexOf(a("value")), 0), false);
  }
  function pin(el, a, $) {
    const size = Math.min(8, Math.max(3, Math.floor(+a("length")) || 6));
    el.innerHTML = `<input inputmode="numeric" autocomplete="one-time-code" aria-label="${esc(a("label", t("\u9A8C\u8BC1\u7801")))}" pattern="[0-9]{${size}}" ${el.hasAttribute("required") ? "required" : ""}>` + Array.from(
      { length: size },
      () => `<span aria-hidden="true">${art("log")}<b></b></span>`
    ).join("");
    const input = $("input"), slots = [...el.querySelectorAll("b")];
    input.value = el.value;
    function caret() {
      const pos = Math.min(size - 1, input.selectionStart);
      slots.forEach(
        (b, i) => b.parentElement.classList.toggle(
          "nu-at",
          i === pos || i >= pos && i < input.selectionEnd
        )
      );
    }
    function sync() {
      const pos = input.value.slice(0, input.selectionStart).replace(/\D/g, "").length;
      const v = input.value.replace(/\D/g, "").slice(0, size);
      if (v !== input.value) {
        input.value = v;
        input.setSelectionRange(pos, pos);
      }
      slots.forEach((b, i) => b.textContent = v[i] || "");
      el.secret = v;
      el.formField?.setFormValue(v);
      el.formField?.setValidity(
        input.validity.valid ? {} : { customError: true },
        t("\u8BF7\u8F93\u5165 {n} \u4F4D\u6570\u5B57").replace("{n}", size),
        input
      );
      caret();
    }
    input.oninput = sync;
    input.onfocus = input.onkeyup = input.onselect = caret;
    input.onclick = (e) => {
      const pos = Math.floor(e.offsetX / input.offsetWidth * size);
      input.setSelectionRange(pos, pos);
      caret();
    };
    sync();
  }
  function transfer(el, a, $) {
    const options2 = values(a("options"));
    const saved = new Set(values(a("value")));
    el.innerHTML = `<div role="group" aria-label="${t("\u53EF\u9009")}"><b>${t("\u53EF\u9009")}</b></div><section><button type="button" aria-label="${t("\u79FB\u5165")}">${icon("right")}</button><button type="button" aria-label="${t("\u79FB\u51FA")}">${icon("left")}</button></section><div role="group" aria-label="${t("\u5DF2\u9009")}"><b>${t("\u5DF2\u9009")}</b></div>`;
    const cols = [el.firstElementChild, el.lastElementChild];
    const actions = [...el.querySelectorAll("button")];
    const selected = (col) => [...col.querySelectorAll("input:checked")];
    const paint = () => actions.forEach((b, i) => b.disabled = !selected(cols[i]).length);
    options2.forEach((v, i) => {
      cols[+saved.has(v)].insertAdjacentHTML(
        "beforeend",
        `<label><input type="checkbox" value="${esc(v)}">${art(specimens[i % 6])}<span>${esc(v)}</span></label>`
      );
    });
    for (const input of el.querySelectorAll("input")) {
      input.oninput = (e) => e.stopPropagation();
      input.onchange = (e) => {
        e.stopPropagation();
        paint();
      };
    }
    const update = (event) => el.update(
      [...cols[1].querySelectorAll("input")].map((node) => node.value).join(","),
      event
    );
    actions.forEach(
      (b, i) => b.onclick = () => {
        for (const input of selected(cols[i])) {
          input.checked = false;
          cols[1 - i].append(input.parentElement);
        }
        paint();
        update("change");
        cols[1 - i].querySelector("label:last-child input")?.focus({ preventScroll: true });
      }
    );
    paint();
    update();
  }
  function upload(el, a, $) {
    let label = a("label", t("\u9009\u62E9\u6587\u4EF6"));
    el.innerHTML = `<label>${art("fern")}<input type="file" aria-label="${esc(label)}" accept="${esc(a("accept"))}" ${el.hasAttribute("required") ? "required" : ""}><span></span></label><button type="button" aria-label="${t("\u79FB\u9664\u6587\u4EF6")}">${icon("x")}</button>`;
    const input = $("input"), clear = $("button");
    const update = () => {
      const file = input.files[0];
      $("label>span:last-child").textContent = file ? file.name : label;
      clear.hidden = !file;
      el.formField?.setFormValue(file || null);
      el.formField?.setValidity(
        input.validity.valid ? {} : { valueMissing: true },
        t("\u8BF7\u9009\u62E9\u6587\u4EF6"),
        input
      );
    };
    clear.onclick = () => {
      input.value = "";
      update();
      input.focus();
      el.dispatchEvent(new Event("change", { bubbles: true }));
    };
    el.localize = () => {
      label = a("label", t("\u9009\u62E9\u6587\u4EF6"));
      input.setAttribute("aria-label", label);
      clear.setAttribute("aria-label", t("\u79FB\u9664\u6587\u4EF6"));
      update();
    };
    input.oninput = input.onchange = update;
    update();
  }
  function timeline(el, a) {
    const notes = a("notes").split("|");
    el.innerHTML = "<ol>" + a("options").split(",").map(
      (text, i) => `<li>${art(specimens[i % 6])}<b>${esc(text)}</b><span>${esc(notes[i] || "")}</span></li>`
    ).join("") + "</ol>";
  }
  function alertBox(el, a, $) {
    el.innerHTML = `<div role="status">${art("marigold")}<span>${esc(a("message", t("\u8BB0\u5F55\u5DF2\u4FDD\u5B58")))}</span><button type="button" aria-label="${t("\u5173\u95ED")}">${icon("x")}</button></div><button type="button" hidden>${t("\u91CD\u65B0\u663E\u793A")}</button>`;
    const box = $("div"), again = el.lastElementChild;
    $("div button").onclick = () => {
      box.hidden = true;
      again.hidden = false;
      again.focus();
      el.dispatchEvent(new CustomEvent("dismiss", { bubbles: true }));
    };
    again.onclick = () => {
      box.hidden = false;
      again.hidden = true;
      $("div button").focus();
    };
  }

  // src/index.js
  var clamp = (v, lo = 0, hi = 100) => Number.isFinite(v) ? Math.max(lo, Math.min(v, hi)) : lo;
  var animate = (el, frames, options2) => motion() && el.animate(frames, options2);
  var stepButton = (iconName, label) => `<button type="button" class="nu-round" aria-label="${label}">${icon(iconName)}</button>`;
  var uid = 0;
  function define(name, mount) {
    customElements.define(
      "n-" + name,
      class extends HTMLElement {
        static formAssociated = true;
        static get observedAttributes() {
          return [
            "value",
            "checked",
            "status",
            "max",
            "min",
            "step",
            "options",
            "insect",
            "controls",
            "water",
            "tone",
            "required",
            "maxlength",
            "placeholder",
            "label",
            "unit",
            "type",
            "on",
            "off",
            "images",
            "total",
            "notes",
            "duration",
            "confirm",
            "message",
            "count",
            "accept",
            "length",
            "autocomplete"
          ];
        }
        attributeChangedCallback(key, old, value) {
          if (this.updating || !this.mounted || old === value) return;
          if (key === "value") this.secret = void 0;
          if (this.syncProgress && (key === "value" || key === "status"))
            this.syncProgress();
          else if (this.syncSlider && key === "value") this.syncSlider();
          else this.redraw();
        }
        constructor() {
          super();
          this.formField = this.attachInternals?.();
          this.uid = "forest-" + ++uid;
        }
        connectedCallback() {
          if (this.mounted) return;
          this.mounted = true;
          this.classList.add("nu");
          this.source ??= this.innerHTML;
          this.original ??= {
            value: this.getAttribute("value"),
            checked: this.hasAttribute("checked")
          };
          this.replaceChildren();
          const a = (key, fallback = "") => this.getAttribute(key) ?? fallback;
          mount(this, a, (sel) => this.querySelector(sel));
          if (this.hasAttribute("disabled")) this.inert = true;
        }
        disconnectedCallback() {
          this.cleanup?.();
          this.cleanup = null;
          this.localize = null;
          this.syncSlider = null;
          this.closePanel = null;
          this.mounted = false;
        }
        formResetCallback() {
          this.secret = void 0;
          this.updating = true;
          if (this.original.value == null) this.removeAttribute("value");
          else this.setAttribute("value", this.original.value);
          this.toggleAttribute("checked", this.original.checked);
          this.updating = false;
          this.redraw();
        }
        formDisabledCallback(disabled) {
          if (disabled) this.closePanel?.();
          this.inert = disabled;
        }
        redraw() {
          if (!this.isConnected) return;
          this.disconnectedCallback();
          this.connectedCallback();
        }
        get value() {
          return this.secret ?? this.getAttribute("value") ?? "";
        }
        set value(v) {
          if (name === "password" || name === "pin") {
            this.secret = String(v ?? "");
            this.redraw();
            return;
          }
          this.setAttribute("value", v);
        }
        get checked() {
          return this.hasAttribute("checked");
        }
        set checked(v) {
          this.toggleAttribute("checked", v);
        }
        update(value, eventName) {
          this.updating = true;
          const toggle = typeof value === "boolean";
          if (toggle) this.toggleAttribute("checked", value);
          else this.setAttribute("value", value);
          this.updating = false;
          this.formField?.setFormValue(
            toggle ? value ? this.value || "on" : null : String(value)
          );
          if (eventName)
            this.dispatchEvent(new Event(eventName, { bubbles: true }));
        }
      }
    );
  }
  function burst(origin, type = "bud", count = 7) {
    if (!motion()) return;
    const root = origin.closest("dialog") || document.body;
    const r = origin.getBoundingClientRect(), base = root === document.body ? { x: 0, y: 0 } : root.getBoundingClientRect();
    for (let i = 0; i < count; i++) {
      const bit = document.createElement("i");
      const size = i % 3 ? 8 + Math.random() * 8 : 5;
      bit.className = "nu-particle";
      bit.style.cssText = `position:${root === document.body ? "fixed" : "absolute"};left:${r.x - base.x + r.width / 2 - size / 2}px;top:${r.y - base.y + r.height * 0.48 + (root === document.body ? 0 : root.scrollTop)}px;width:${size}px;height:${size}px`;
      if (i % 3) bit.innerHTML = art(type);
      else bit.classList.add("nu-light");
      root.append(bit);
      const dx = (i - (count - 1) / 2) * 22 + Math.random() * 14, dy = -35 - Math.random() * 40;
      const frame2 = (x, y, rotate, scale, opacity) => ({
        transform: `translate(${x}px,${y}px) rotate(${rotate}deg) scale(${scale})`,
        opacity
      });
      const fall = bit.animate(
        [
          frame2(dx * 0.2, 0, 0, 0, 0),
          { ...frame2(dx * 0.75, dy, dx * 2, 1, 1), offset: 0.36 },
          frame2(dx, dy + 10, dx * 3, 0.8, 0.9),
          frame2(dx + 10, dy + 55, dx * 4, 0.25, 0)
        ],
        {
          duration: 690 + Math.random() * 380,
          easing: "cubic-bezier(.17,.6,.38,1)",
          delay: i * 18,
          fill: "both"
        }
      );
      fall.onfinish = fall.oncancel = () => bit.remove();
    }
  }
  var toastTimer;
  function notify(text, kind = "seed") {
    let toast = document.getElementById("nu-notice");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "nu-notice";
      toast.setAttribute("role", "status");
      toast.className = "nu nu-notice";
    }
    const root = [...document.querySelectorAll("dialog[open]")].pop() || document.body;
    root.append(toast);
    toast.innerHTML = art(kind) + `<span>${esc(text)}</span>`;
    toast.classList.add("visible");
    animate(
      toast,
      [
        { opacity: 0, transform: "translate(-50%,16px)" },
        { opacity: 1, transform: "translate(-50%,-3px)" },
        { opacity: 1, transform: "translate(-50%,0)" }
      ],
      { duration: 360, easing: "ease-out" }
    );
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("visible"), 2200);
  }
  window.Senyu = {
    setLocale,
    getLocale,
    languages,
    resolveLocale,
    t,
    environments,
    seasons,
    habitat,
    setScene,
    currentHabitat,
    icon,
    art,
    svgArt,
    notify,
    esc,
    burst,
    motion,
    animate
  };
  define("button", (el, a, $) => {
    const gold = a("tone") === "gold";
    el.innerHTML = `<button type="button" class="nu-leaf">${art(gold ? "autumn" : "leaf")}${gold ? "" : art("accent", "nu-accent")}<span>${el.source}</span></button>`;
    const btn = $("button");
    el.cleanup = flexibleLeaf(btn);
    btn.onclick = () => {
      burst(btn, gold ? "maple" : "bud");
      animate(
        btn,
        [
          { transform: "scale(.91) rotate(-3deg)" },
          { transform: "scale(1.055) rotate(2deg)", offset: 0.38 },
          { transform: "scale(.99) rotate(-1deg)" },
          { transform: "scale(1)" }
        ],
        { duration: 470, easing: "ease-out" }
      );
      if (a("message")) notify(a("message"), gold ? "maple" : "bud");
      if (a("type") === "submit") el.formField?.form?.requestSubmit();
    };
  });
  define("switch", (el, a, $) => {
    el.innerHTML = `<label class="nu-choice">
      <input type="checkbox" role="switch" aria-label="${esc(a("label", t("\u5F00\u5173")))}">
      <span class="nu-track">${art("wood", "nu-wood")}${art("moss", "nu-moss")}${art("ladybug", "nu-rock")}</span>
      <span class="nu-label"></span></label>`;
    const input = $("input");
    input.checked = el.checked;
    function paint() {
      el.update(input.checked);
      $(".nu-label").textContent = input.checked ? a("on", t("\u5F00\u542F")) : a("off", getLocale() === "zh-CN" ? t("\u5173\u95ED") : t("\u5173\u6001"));
    }
    input.onchange = () => {
      paint();
      if (motion()) {
        el.querySelectorAll(".nu-shell,.nu-membrane").forEach((wing) => {
          const shell = wing.classList.contains("nu-shell");
          animate(
            wing,
            [
              { transform: "rotate(0)" },
              {
                transform: "rotate(" + (shell ? -58 : -33) + "deg)",
                offset: 0.34
              },
              { transform: "rotate(0)" }
            ],
            { duration: 530, easing: "ease-out" }
          );
        });
      }
    };
    paint();
  });
  define("slider", (el, a, $) => {
    const min = Number(a("min", 0)) || 0, max = Math.max(min, Number(a("max", 100)) || 0);
    el.innerHTML = `<div class="nu-slider">
      <div class="nu-rail">${art("twig")}${art("vine")}${art("accent", "nu-tip")}</div>
      <span class="nu-thumb">${art("dew")}<output></output></span>
      <input type="range" min="${min}" max="${max}" step="${+a("step", 1)}" value="${+a("value", 50)}" aria-label="${esc(a("label", t("\u6570\u503C")))}">
      <span class="nu-scale"><span>${min}</span><span>${max}</span></span>
    </div>`;
    const input = $("input");
    function paint() {
      const n = (input.valueAsNumber - min) / (max - min || 1);
      el.style.setProperty("--value", n * 100 + "%");
      el.style.setProperty("--turn", n * 270 + "deg");
      $("output").textContent = input.value + a("unit");
      input.setAttribute("aria-valuetext", $("output").textContent);
      el.update(input.value);
    }
    el.syncSlider = () => {
      input.value = a("value", 50);
      paint();
    };
    input.oninput = paint;
    if (el.hasAttribute("water")) pond(el, input);
    input.onchange = () => !el.hasAttribute("water") && animate(
      $(".nu-thumb .nu-art"),
      [
        { transform: "scale(1.15,.8)" },
        { transform: "scale(.93,1.12)" },
        { transform: "scale(1)" }
      ],
      { duration: 350 }
    );
    paint();
  });
  define("checkbox", (el, a, $) => {
    el.innerHTML = `<label class="nu-choice">
      <input type="checkbox"><span class="nu-check">${art("log")}${art("bud")}${icon("check")}</span>
      <span class="nu-label">${el.source}</span></label>`;
    const box = $("input");
    box.checked = el.checked;
    el.update(box.checked);
    box.onchange = () => {
      el.update(box.checked);
      animate(
        $(".nu-check"),
        [
          { transform: "translateY(2px) scale(.9)" },
          { transform: "translateY(-3px) rotate(5deg)" },
          { transform: "none" }
        ],
        { duration: 340, easing: "ease-out" }
      );
    };
  });
  var options = (a) => a("options").split(",").map((s) => s.trim());
  define("radio", (el, a) => {
    const items = options(a);
    el.innerHTML = items.map(
      (item, i) => `<label class="nu-choice">
      <input type="radio" form="" name="${el.uid}" value="${esc(item)}" ${a("value", items[0]) === item ? "checked" : ""}>
      <span class="nu-flower">${art("daisy")}${art("marigold")}</span>
      <span class="nu-label">${esc(item)}</span></label>`
    ).join("");
    el.update(a("value", items[0]));
    el.onchange = (e) => el.update(e.target.value);
  });
  define("rate", (el, a, $) => {
    const max = Math.floor(clamp(+a("max", 5) || 5, 1, 10)), initial = clamp(+a("value", 0), 0, max);
    el.innerHTML = `<div class="nu-rating">${Array.from({ length: max }, (_, i) => `<button type="button" aria-label="${i + 1} / ${max}" aria-pressed="false">${art("acorn")}</button>`).join("")}</div><output class="nu-label"></output>`;
    const nuts = [...el.querySelectorAll("button")];
    function preview(n) {
      nuts.forEach((btn, i) => btn.classList.toggle("ripe", i < n));
      $("output").textContent = n + " / " + max;
    }
    function choose(n, emit) {
      nuts.forEach((btn, i) => btn.setAttribute("aria-pressed", i + 1 === n));
      preview(n);
      el.update(n, emit);
    }
    nuts.forEach((btn, i) => {
      btn.onpointerenter = (e) => {
        if (e.pointerType === "mouse") preview(i + 1);
      };
      btn.onclick = () => {
        choose(i + 1, "change");
        nuts.slice(0, i + 1).forEach(
          (nut, j) => animate(
            nut,
            [
              { transform: "translateY(0)" },
              { transform: "translateY(-9px) rotate(-10deg)" },
              { transform: "translateY(0)" }
            ],
            { duration: 310, delay: j * 45 }
          )
        );
      };
    });
    $(".nu-rating").onpointerleave = () => preview(+el.value);
    choose(initial);
  });
  define("scroll", (el, a, $) => {
    el.innerHTML = `<section class="nu-reading" tabindex="0" aria-label="${esc(a("label", t("\u6EDA\u52A8\u5185\u5BB9")))}">${el.source}</section>
      <div class="nu-stem" aria-hidden="true">${art("twig")}${art("acorn")}</div>`;
    const pane = $("section"), stem = $(".nu-stem");
    function move() {
      const ratio2 = pane.scrollTop / Math.max(pane.scrollHeight - pane.clientHeight, 1);
      el.style.setProperty("--scroll", ratio2 * 100 + "%");
      stem.hidden = pane.scrollHeight <= pane.clientHeight;
    }
    const observer = new ResizeObserver(move);
    observer.observe(pane);
    pane.onscroll = move;
    const drag = (e) => {
      const r = stem.getBoundingClientRect();
      pane.scrollTop = clamp((e.clientY - r.top) / r.height, 0, 1) * (pane.scrollHeight - pane.clientHeight);
    };
    stem.onpointerdown = (e) => {
      stem.setPointerCapture(e.pointerId);
      drag(e);
    };
    stem.onpointermove = (e) => {
      if (stem.hasPointerCapture(e.pointerId)) drag(e);
    };
    el.cleanup = () => observer.disconnect();
    requestAnimationFrame(move);
  });
  define("progress", progress);
  [
    "input",
    "select",
    "date",
    "textarea",
    "search",
    "password",
    "multi-select",
    "date-range",
    "time",
    "color",
    "cascader",
    "menu"
  ].forEach((name) => define(name, field));
  define("number", (el, a, $) => {
    const min = +a("min", 0), max = +a("max", 8);
    el.innerHTML = `<div class="nu-colony"></div><div class="nu-modify">${stepButton("minus", t("\u51CF\u5C11"))}<output aria-live="polite"></output>${stepButton("plus", t("\u589E\u52A0"))}</div>`;
    const [minus, plus] = el.querySelectorAll("button");
    function set(n, fire) {
      const v = clamp(n, min, max);
      minus.disabled = v <= min;
      plus.disabled = v >= max;
      const colony = $(".nu-colony");
      $("output").textContent = v;
      const count = clamp(Math.floor(v), 0, 12);
      while (colony.childElementCount > count) colony.lastChild.remove();
      while (colony.childElementCount < count) {
        colony.insertAdjacentHTML("beforeend", art("mushroom"));
        if (fire)
          animate(
            colony.lastChild,
            [{ scale: "0.2 0" }, { scale: "1.12 1.25" }, { scale: "1" }],
            { duration: 350, easing: "ease-out" }
          );
      }
      el.update(v, fire);
    }
    minus.onclick = () => set(+el.value - 1, "change");
    plus.onclick = () => set(+el.value + 1, "change");
    set(+a("value", 1));
  });
  define("tags", (el, a, $) => {
    const choices2 = [...new Set(options(a).filter(Boolean))];
    let active2 = [
      ...new Set(
        a("value", a("options")).split(",").map((x) => x.trim()).filter((x) => choices2.includes(x))
      )
    ];
    function draw(fire) {
      el.innerHTML = active2.map(
        (v) => `<button type="button" aria-label="${t("\u79FB\u9664")} ${esc(v)}">${art("berry")}${esc(v)}${icon("x")}</button>`
      ).join("");
      el.querySelectorAll("button").forEach(
        (btn, i) => btn.onclick = () => {
          active2.splice(i, 1);
          draw("change");
        }
      );
      if (active2.length < choices2.length) {
        el.insertAdjacentHTML("beforeend", stepButton("plus", t("\u6DFB\u52A0\u6807\u7B7E")));
        $(".nu-round").onclick = () => {
          active2.push(choices2.find((v) => !active2.includes(v)));
          active2.sort((a2, b) => choices2.indexOf(a2) - choices2.indexOf(b));
          draw("change");
        };
      }
      el.update(active2.join(","), fire);
    }
    draw();
  });
  define("pages", (el, a) => {
    const total = Math.floor(clamp(+a("total", 5), 1, 999));
    function draw(n, fire) {
      const v = Math.floor(clamp(n, 1, total)), start = clamp(v - 1, 1, Math.max(1, total - 2));
      el.innerHTML = stepButton("left", t("\u4E0A\u4E00\u9875")) + Array.from(
        { length: Math.min(3, total) },
        (_, idx) => `<button type="button" aria-current="${idx + start === v ? "page" : "false"}">${art("pebble")}${start + idx}</button>`
      ).join("") + stepButton("right", t("\u4E0B\u4E00\u9875"));
      const buttons = el.querySelectorAll("button");
      buttons[0].disabled = v === 1;
      buttons[buttons.length - 1].disabled = v === total;
      buttons.forEach(
        (btn, i) => btn.onclick = () => draw(
          !i ? v - 1 : i === buttons.length - 1 ? v + 1 : start + i - 1,
          "change"
        )
      );
      if (fire)
        el.querySelector("[aria-current=page]").focus({ preventScroll: true });
      el.update(v, fire);
    }
    draw(+a("value", 1));
  });
  var nav = (el, a, $) => {
    const items = options(a);
    const type = el.localName.slice(2);
    const names = ["shoot", "sprig", "marigold", "berry"];
    const symbol = (i) => type === "steps" ? names[i % names.length] : type === "tabs" ? ["cherry", "sunflower", "maple", "flake"][i % 4] : "bud";
    el.innerHTML = `<div class="nu-nav">${items.map((v, i) => `<button type="button">${art(symbol(i))}${esc(v)}</button>`).join("")}</div><output></output>`;
    const buttons = [...el.querySelectorAll("button")];
    function select(i, fire) {
      buttons.forEach((btn, j) => {
        btn.setAttribute("aria-pressed", j === i);
        btn.classList.toggle("past", j < i);
        btn.tabIndex = j === i ? 0 : -1;
      });
      if (fire) buttons[i].focus({ preventScroll: true });
      $("output").textContent = a("notes").split("|")[i] || "";
      if (fire)
        animate(
          $("output"),
          [
            { opacity: 0.2, transform: "translateY(4px)" },
            { opacity: 1, transform: "none" }
          ],
          { duration: 230 }
        );
      el.update(items[i], fire);
    }
    buttons.forEach((btn, i) => btn.onclick = () => select(i, "change"));
    el.onkeydown = (e) => {
      if (["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) {
        const i = items.indexOf(el.value);
        e.preventDefault();
        select(
          e.key === "Home" ? 0 : e.key === "End" ? items.length - 1 : (i + (e.key === "ArrowLeft" ? -1 : 1) + items.length) % items.length,
          "change"
        );
      }
    };
    select(Math.max(0, items.indexOf(a("value"))));
  };
  ["tabs", "steps", "crumb"].forEach((name) => define(name, nav));
  define("collapse", (el, a, $) => {
    el.innerHTML = `<details><summary>${art("fern")}${esc(a("label", t("\u5C55\u5F00")))}${icon("down")}</summary><div>${el.source}</div></details>`;
    const details = $("details");
    details.open = el.hasAttribute("open");
    details.ontoggle = () => {
      el.toggleAttribute("open", details.open);
      if (details.open)
        animate(
          $("div"),
          [
            { opacity: 0, transform: "translateY(-7px)" },
            { opacity: 1, transform: "none" }
          ],
          { duration: 320 }
        );
    };
  });
  define("carousel", (el, a, $) => {
    const items = options(a);
    const images = a("images", "blue,orange,fern").split(",").filter((k) => /^[a-z]+$/.test(k));
    el.innerHTML = stepButton("left", t("\u524D\u4E00\u4E2A")) + '<figure aria-live="polite"></figure>' + stepButton("right", t("\u540E\u4E00\u4E2A"));
    const [prev, next] = el.querySelectorAll("button");
    function show(i, dir) {
      const frame2 = $("figure");
      frame2.innerHTML = art(images[i % images.length] || "bud") + "<figcaption>" + esc(items[i]) + "</figcaption>";
      if (dir)
        animate(
          frame2,
          [
            {
              transform: `translateX(${dir * 27}px) rotate(${dir * 6}deg)`,
              opacity: 0
            },
            { transform: "none", opacity: 1 }
          ],
          { duration: 350, easing: "ease-out" }
        );
      el.update(items[i], dir ? "change" : void 0);
    }
    const go = (dir) => show((items.indexOf(el.value) + items.length + dir) % items.length, dir);
    prev.onclick = () => go(-1);
    next.onclick = () => go(1);
    let x = 0;
    $("figure").onpointerdown = (e) => {
      x = e.clientX;
      e.currentTarget.setPointerCapture(e.pointerId);
    };
    $("figure").onpointerup = (e) => {
      if (Math.abs(e.clientX - x) > 35) go(e.clientX < x ? 1 : -1);
    };
    show(Math.max(0, items.indexOf(a("value"))), 0);
  });
  define("badge", (el, a, $) => {
    const count = clamp(+a("count", 3), 1, 99);
    el.innerHTML = `<button type="button">${art("mushroom")}<b></b></button><output></output>`;
    function show(n, fire) {
      $("b").textContent = n;
      $("b").hidden = !n;
      $("output").textContent = n ? t("\u65B0\u6D88\u606F") + " \xB7 " + n : t("\u5168\u90E8\u5DF2\u8BFB");
      $("button").setAttribute("aria-label", n ? t("\u6807\u4E3A\u5DF2\u8BFB") : t("\u6062\u590D\u672A\u8BFB"));
      el.update(n, fire);
    }
    $("button").onclick = () => show(+el.value ? 0 : count, "change");
    show(+a("value", count));
  });
  define("tree", (el, a) => {
    el.innerHTML = `<details open><summary>${icon("down")}${art("bud")}${esc(a("label", t("\u81EA\u7136\u7B14\u8BB0")))}</summary><div>${options(
      a
    ).map((v) => `<button type="button">${art("seed")}${esc(v)}</button>`).join("")}</div></details>`;
    const nodes = el.querySelectorAll("button");
    function select(v, fire) {
      nodes.forEach((b) => b.setAttribute("aria-pressed", b.textContent === v));
      el.update(v, fire);
    }
    nodes.forEach(
      (btn) => btn.onclick = () => select(btn.textContent, "change")
    );
    select(a("value", options(a)[0]));
  });
  function popover(el, a, $) {
    el.innerHTML = `<button type="button" class="nu-opener" aria-expanded="false" aria-describedby="${el.uid}">${art("mushroom")}${esc(a("label", t("\u6253\u5F00")))}</button><div role="tooltip" class="nu-float" id="${el.uid}" hidden>${el.source}</div>`;
    const opener = $(".nu-opener"), panel = $(".nu-float");
    function open(flag) {
      panel.hidden = !flag;
      opener.setAttribute("aria-expanded", flag);
      if (flag)
        animate(
          panel,
          [
            { opacity: 0, translate: "0 5px" },
            { opacity: 1, translate: "0 0" }
          ],
          { duration: 180 }
        );
    }
    opener.onpointerenter = (e) => {
      if (e.pointerType === "mouse") open(true);
    };
    opener.onpointerleave = () => open(false);
    opener.onfocus = () => {
      if (opener.matches(":focus-visible")) open(true);
    };
    opener.onclick = () => open(true);
    el.onkeydown = (e) => {
      if (e.key === "Escape") {
        opener.focus();
        open(false);
      }
    };
    const dismiss = (e) => {
      if (!el.contains(e.target)) open(false);
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    el.cleanup = () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }
  define("tooltip", popover);
  define("toast", (el, a, $) => {
    el.innerHTML = `<button type="button" class="nu-opener">${art("marigold")}${esc(a("label", t("\u663E\u793A\u63D0\u793A")))}</button>`;
    $("button").onclick = () => {
      burst($("button"), "daisy", 5);
      notify(a("message", t("\u5DF2\u5B8C\u6210")), "marigold");
    };
  });
  function overlay(el, a, $) {
    const drawer = el.localName === "n-drawer";
    const title = esc(a("label", t("\u6253\u5F00")));
    el.innerHTML = `<button type="button" class="nu-opener" aria-haspopup="dialog">${art(drawer ? "fern" : "seed")}${title}${icon(drawer ? "panel" : "expand")}</button>
      <dialog aria-label="${title}" class="nu-overlay">
        <div class="nu-overlay-body">${stepButton("x", t("\u5173\u95ED"))}${art(drawer ? "fern" : "seed")}<h3>${title}</h3>
        <div>${el.source}</div><button type="button" class="nu-opener">${esc(a("confirm", t("\u77E5\u9053\u4E86")))}</button></div>
      </dialog>`;
    const panel = $("dialog");
    $(".nu-opener").onclick = () => panel.showModal();
    panel.onclick = (e) => {
      if (e.target === panel) panel.close();
    };
    $(".nu-round").onclick = () => panel.close();
    panel.querySelector(".nu-opener").onclick = () => {
      panel.close();
      el.dispatchEvent(new CustomEvent("confirm", { bubbles: true }));
    };
  }
  ["dialog", "drawer"].forEach((name) => define(name, overlay));
  function pending(el, a, $) {
    const flower2 = el.localName === "n-loading";
    el.innerHTML = `<button type="button" aria-label="${t("\u91CD\u64AD\u52A0\u8F7D\u52A8\u753B")}">
      <span class="nu-busy">${flower2 ? '<span class="nu-swarm">' + art("fern") + "<i></i><i></i><i></i></span>" : "<i></i><i></i><i></i>"}</span>
      <span class="nu-complete" hidden>${flower2 ? art("seed") : art("bud")}${esc(a("label", t("\u52A0\u8F7D\u5B8C\u6210")))}</span>
      <span class="nu-again">${icon("reset")}${t("\u91CD\u64AD")}</span></button>`;
    let timer;
    const stop = () => {
      $(".nu-busy").hidden = true;
      $(".nu-complete").hidden = false;
      el.setAttribute("aria-busy", "false");
    };
    const play = () => {
      clearTimeout(timer);
      $(".nu-busy").hidden = false;
      $(".nu-complete").hidden = true;
      el.setAttribute("aria-busy", "true");
      if (a("duration")) timer = setTimeout(stop, +a("duration"));
    };
    $("button").onclick = play;
    const watcher = new IntersectionObserver((items) => {
      if (items[0].isIntersecting) {
        play();
        watcher.disconnect();
      }
    });
    watcher.observe(el);
    el.cleanup = () => {
      watcher.disconnect();
      clearTimeout(timer);
    };
  }
  ["loading", "skeleton"].forEach((name) => define(name, pending));
  for (const [name, mount] of Object.entries({
    segmented,
    pin,
    transfer,
    upload,
    timeline,
    alert: alertBox
  }))
    define(name, mount);
})();
