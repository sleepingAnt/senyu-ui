// Catalog columns: Simplified Chinese, English, Japanese, Korean, French, German, Spanish.
export const languages = Object.freeze({
  "zh-CN": "简体中文",
  en: "English",
  ja: "日本語",
  ko: "한국어",
  fr: "Français",
  de: "Deutsch",
  es: "Español",
});
const tags = Object.keys(languages);
export function resolveLocale(tag) {
  const base = String(tag).trim().toLowerCase().split(/[-_]/)[0];
  return tags.find((key) => key.split("-")[0] === base) || "zh-CN";
}
let locale = resolveLocale(globalThis.document?.documentElement.lang);
export const getLocale = () => locale;
export function catalog(source) {
  const rows = new Map();
  for (const line of source.trim().split("\n")) {
    const row = line.trim().split("|");
    if (
      row.length !== tags.length ||
      row.some((word) => !word) ||
      rows.has(row[0])
    )
      throw Error("Invalid translation row: " + line);
    rows.set(row[0], row);
  }
  return (key, language = locale) =>
    rows.get(key)?.[tags.indexOf(language)] ?? key;
}
export function setLocale(tag) {
  const next = resolveLocale(tag),
    previous = locale;
  document.documentElement.lang = next;
  if (next === previous) return;
  locale = next;
  document.dispatchEvent(
    new CustomEvent("senyu:localizing", { detail: { locale, previous } }),
  );
  for (const el of document.querySelectorAll(".nu")) {
    if (!el.mounted) continue;
    if (el.localize) {
      el.localize();
      continue;
    }
    const active = el.contains(document.activeElement)
      ? document.activeElement
      : null;
    const scroll = el.querySelector(".nu-reading")?.scrollTop;
    el.redraw();
    if (scroll) el.querySelector(".nu-reading").scrollTop = scroll;
    if (active)
      el.querySelector(active.localName)?.focus({ preventScroll: true });
  }
  document.dispatchEvent(
    new CustomEvent("localechange", { detail: { locale, previous } }),
  );
}
export const t = /* @__PURE__ */ catalog(`
输入文字|Enter text|テキストを入力|텍스트 입력|Saisir du texte|Text eingeben|Escribe texto
输入内容|Enter a note|内容を入力|내용 입력|Saisir une note|Notiz eingeben|Escribe una nota
搜索|Search|検索|검색|Rechercher|Suchen|Buscar
选择一项|Select an option|項目を選択|항목 선택|Choisir une option|Option wählen|Elige una opción
选择多项|Select options|複数選択|여러 항목 선택|Choisir des options|Optionen wählen|Elige opciones
选择路径|Select a path|パスを選択|경로 선택|Choisir un chemin|Pfad wählen|Elige una ruta
选择日期|Select a date|日付を選択|날짜 선택|Choisir une date|Datum wählen|Elige una fecha
选择日期范围|Select dates|期間を選択|기간 선택|Choisir une période|Zeitraum wählen|Elige un intervalo
选择时间|Select a time|時刻を選択|시간 선택|Choisir une heure|Uhrzeit wählen|Elige una hora
选择颜色|Select a color|色を選択|색상 선택|Choisir une couleur|Farbe wählen|Elige un color
密码|Password|パスワード|비밀번호|Mot de passe|Passwort|Contraseña
菜单|Menu|メニュー|메뉴|Menu|Menü|Menú
显示密码|Show password|パスワードを表示|비밀번호 표시|Afficher le mot de passe|Passwort anzeigen|Mostrar contraseña
隐藏密码|Hide password|パスワードを隠す|비밀번호 숨기기|Masquer le mot de passe|Passwort verbergen|Ocultar contraseña
请填写|Required field|必須項目|필수 항목|Champ obligatoire|Pflichtfeld|Campo obligatorio
已选 {n} 项|Selected: {n}|{n} 件選択中|{n}개 선택됨|Sélection : {n}|Ausgewählt: {n}|Selección: {n}
清空|Clear|クリア|지우기|Effacer|Löschen|Borrar
完成|Done|完了|완료|Terminé|Fertig|Listo
确定|OK|決定|확인|Valider|OK|Aceptar
返回上级|Back|戻る|이전 단계|Retour|Zurück|Volver
没有匹配的选项|No matches|該当なし|일치하는 항목 없음|Aucun résultat|Keine Treffer|Sin resultados
小时|Hours|時|시|Heures|Stunden|Horas
分钟|Minutes|分|분|Minutes|Minuten|Minutos
上一页|Previous page|前のページ|이전 페이지|Page précédente|Vorige Seite|Página anterior
下一页|Next page|次のページ|다음 페이지|Page suivante|Nächste Seite|Página siguiente
今天|Today|今日|오늘|Aujourd’hui|Heute|Hoy
选择月份|Choose a month|月を選択|월 선택|Choisir un mois|Monat wählen|Elegir mes
选择年份|Choose a year|年を選択|연도 선택|Choisir une année|Jahr wählen|Elegir año
返回日历|Back to calendar|カレンダーに戻る|달력으로 돌아가기|Retour au calendrier|Zum Kalender|Volver al calendario
选择开始日期|Start date|開始日を選択|시작일 선택|Début|Startdatum|Fecha inicial
选择结束日期|End date|終了日を選択|종료일 선택|Fin|Enddatum|Fecha final
不可选|Unavailable|選択不可|선택 불가|Indisponible|Nicht verfügbar|No disponible
开关|Switch|スイッチ|스위치|Interrupteur|Schalter|Interruptor
开启|On|オン|켜짐|Activé|Ein|Sí
关闭|Close|閉じる|닫기|Fermer|Schließen|Cerrar
关态|Off|オフ|꺼짐|Désactivé|Aus|No
数值|Value|値|값|Valeur|Wert|Valor
滚动内容|Scrollable text|スクロール領域|스크롤 영역|Texte défilant|Scrollbereich|Texto desplazable
减少|Decrease|減らす|줄이기|Diminuer|Verringern|Reducir
增加|Increase|増やす|늘리기|Augmenter|Erhöhen|Aumentar
移除|Remove|削除|제거|Retirer|Entfernen|Quitar
添加标签|Add tag|タグを追加|태그 추가|Ajouter une étiquette|Tag hinzufügen|Añadir etiqueta
展开|Expand|展開|펼치기|Développer|Aufklappen|Expandir
前一个|Previous|前へ|이전|Précédent|Zurück|Anterior
后一个|Next|次へ|다음|Suivant|Weiter|Siguiente
新消息|New messages|新着|새 메시지|Nouveaux messages|Neue Nachrichten|Mensajes nuevos
全部已读|All read|すべて既読|모두 읽음|Tout lu|Alles gelesen|Todo leído
标为已读|Mark as read|既読にする|읽음으로 표시|Marquer comme lu|Als gelesen markieren|Marcar como leído
恢复未读|Mark as unread|未読に戻す|읽지 않음으로 표시|Marquer comme non lu|Als ungelesen markieren|Marcar como no leído
自然笔记|Nature notes|自然ノート|자연 노트|Carnet nature|Naturnotizen|Diario natural
打开|Open|開く|열기|Ouvrir|Öffnen|Abrir
显示提示|Show message|メッセージを表示|메시지 표시|Afficher le message|Hinweis zeigen|Mostrar mensaje
已完成|Complete|完了|완료됨|Terminé|Abgeschlossen|Completado
知道了|Got it|了解|확인|Compris|Verstanden|Entendido
重播加载动画|Replay loading animation|読み込みアニメを再生|로딩 애니메이션 다시 보기|Rejouer le chargement|Ladeanimation wiederholen|Repetir animación de carga
加载完成|Loaded|読み込み完了|로딩 완료|Chargé|Geladen|Cargado
重播|Replay|再生|다시 재생|Rejouer|Wiederholen|Repetir
分段选择|Segmented control|セグメント選択|분할 선택|Choix segmenté|Segmentauswahl|Selector segmentado
验证码|Verification code|認証コード|인증 코드|Code de vérification|Bestätigungscode|Código de verificación
请输入 {n} 位数字|Enter {n} digits|{n} 桁の数字を入力|숫자 {n}자리 입력|Saisissez {n} chiffres|{n} Ziffern eingeben|Escribe {n} dígitos
可选|Available|候補|목록|Disponibles|Verfügbar|Disponibles
已选|Selected|選択済み|선택됨|Sélection|Auswahl|Selección
移入|Add selection|追加|추가|Ajouter|Hinzufügen|Añadir
移出|Remove selection|除外|빼기|Retirer|Entfernen|Quitar
选择文件|Choose file|ファイルを選択|파일 선택|Choisir un fichier|Datei wählen|Elegir archivo
移除文件|Remove file|ファイルを削除|파일 제거|Retirer le fichier|Datei entfernen|Quitar archivo
请选择文件|Choose a file|ファイルを選択してください|파일을 선택하세요|Choisissez un fichier|Datei auswählen|Elige un archivo
记录已保存|Entry saved|記録を保存しました|기록이 저장되었습니다|Note enregistrée|Eintrag gespeichert|Registro guardado
重新显示|Show again|再表示|다시 표시|Réafficher|Erneut anzeigen|Volver a mostrar
减少进度|Decrease progress|進捗を戻す|진행률 낮추기|Réduire la progression|Fortschritt verringern|Reducir progreso
增加进度|Increase progress|進捗を進める|진행률 높이기|Augmenter la progression|Fortschritt erhöhen|Aumentar progreso
任务进度|Task progress|進捗状況|작업 진행률|Progression|Fortschritt|Progreso
播放|Play|再生|재생|Lire|Start|Iniciar
暂停|Pause|一時停止|일시 정지|Pause|Pause|Pausa
已暂停|Paused|停止中|일시 정지됨|En pause|Pausiert|En pausa
处理中|Working|処理中|처리 중|En cours|Läuft|En curso
出错|Error|エラー|오류|Erreur|Fehler|Error
`);
