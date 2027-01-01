// "Yenilikler": opened from Settings → About. Newest version first; keep the
// list short (what a user would notice), one entry per interface language.
export interface WhatsNew {
  version: string
  items: Record<string, string[]>
}

// i18n-ignore-start (each entry carries its own translations)
export const WHATS_NEW: WhatsNew[] = [
  {
    version: '0.8.3',
    items: {
      tr: [
        'Güvenlik: başka bir program AstroFree’yi kendi kodunu çalıştırmak için kullanamaz; uygulama kamera, mikrofon ve konum izni istemez ve alamaz. Uygulamanın kullandığı paketler de güncellendi.',
        'API anahtarları daha iyi korunuyor: yerel adrese benzeyen internet adreslerine şifresiz bağlanılmıyor. Windows’ta, yapay zekâ komutlarına yazılan ve komut olarak çalışabilecek karakterler reddediliyor.'
      ],
      en: [
        'Security: another program can no longer use AstroFree to run its own code, and the app neither asks for nor can get camera, microphone or location access. The packages it uses were updated too.',
        'API keys are better protected: the app no longer connects without encryption to internet addresses that look like local ones. On Windows, characters in the AI command settings that could run as a command are refused.'
      ],
      es: [
        'Seguridad: ningún otro programa puede usar AstroFree para ejecutar su propio código, y la aplicación no pide ni puede obtener acceso a la cámara, el micrófono o la ubicación. También se actualizaron los paquetes que utiliza.',
        'Las claves de API están mejor protegidas: la aplicación ya no se conecta sin cifrado a direcciones de internet que parecen locales. En Windows se rechazan los caracteres de los ajustes de comandos de IA que podrían ejecutarse como una orden.'
      ],
      pt: [
        'Segurança: nenhum outro programa pode usar o AstroFree para executar o próprio código, e o aplicativo não pede nem pode obter acesso à câmera, ao microfone ou à localização. Os pacotes que ele usa também foram atualizados.',
        'As chaves de API estão mais protegidas: o aplicativo não se conecta mais sem criptografia a endereços da internet que parecem locais. No Windows, são recusados os caracteres nas configurações de comandos de IA que poderiam ser executados como um comando.'
      ],
      de: [
        'Sicherheit: Andere Programme können AstroFree nicht mehr benutzen, um eigenen Code auszuführen; die App fragt nicht nach Kamera, Mikrofon oder Standort und kann auch keinen Zugriff darauf erhalten. Auch die verwendeten Pakete wurden aktualisiert.',
        'API-Schlüssel sind besser geschützt: Die App verbindet sich nicht mehr unverschlüsselt mit Internetadressen, die wie lokale aussehen. Unter Windows werden Zeichen in den KI-Befehlseinstellungen abgelehnt, die als Befehl ausgeführt werden könnten.'
      ],
      fr: [
        'Sécurité : aucun autre programme ne peut plus utiliser AstroFree pour exécuter son propre code, et l’application ne demande ni ne peut obtenir l’accès à la caméra, au micro ou à la position. Les paquets qu’elle utilise ont aussi été mis à jour.',
        'Les clés API sont mieux protégées : l’application ne se connecte plus sans chiffrement à des adresses internet qui ressemblent à des adresses locales. Sous Windows, les caractères des réglages de commandes d’IA qui pourraient être exécutés comme une commande sont refusés.'
      ],
      ru: [
        'Безопасность: другие программы больше не могут использовать AstroFree для запуска своего кода, а приложение не запрашивает и не может получить доступ к камере, микрофону и местоположению. Используемые пакеты также обновлены.',
        'Ключи API защищены лучше: приложение больше не подключается без шифрования к интернет-адресам, похожим на локальные. В Windows отклоняются символы в настройках команд ИИ, которые могли бы выполниться как команда.'
      ],
      hi: [
        'सुरक्षा: कोई दूसरा प्रोग्राम अब अपना कोड चलाने के लिए AstroFree का उपयोग नहीं कर सकता; ऐप कैमरा, माइक्रोफ़ोन या स्थान की अनुमति न माँगता है, न पा सकता है। ऐप में इस्तेमाल होने वाले पैकेज भी अपडेट किए गए हैं।',
        'API कुंजियाँ अब बेहतर सुरक्षित हैं: ऐप स्थानीय जैसे दिखने वाले इंटरनेट पतों से बिना एन्क्रिप्शन के नहीं जुड़ता। Windows पर AI कमांड सेटिंग्स के वे चिह्न अस्वीकार किए जाते हैं जो कमांड के रूप में चल सकते हैं।'
      ]
    }
  },
  {
    version: '0.8.2',
    items: {
      tr: [
        'Genel sorumluluk reddi: “uygun” gösterilen günler dahil hiçbir yazı, tarih ya da yanıt tavsiye değildir; kararların sorumluluğu size aittir. Uygun Günler, Zaman Seçimi ve Ay Takvimi’nde tarihlerin üstünde, takvime aktarılan uygun günlerde ve PDF’lerde de yazar.',
        'Açılış uyarısı her yeni sürümde bir kez daha onay ister; “Bu sürümde bir daha gösterme” işaretlenebilir.'
      ],
      en: [
        'General disclaimer: no text, date or answer, including days shown as “suitable”, is advice; the responsibility for your decisions is yours. It also appears above the dates in Good Days, Electional Search and the Moon Calendar, in suitable days exported to your calendar and in PDFs.',
        'The notice at start asks for your acceptance again with each new version; you can tick “Don’t show again for this version”.'
      ],
      es: [
        'Descargo de responsabilidad general: ningún texto, fecha o respuesta, incluidos los días mostrados como «favorables», es un consejo; la responsabilidad de sus decisiones es suya. También aparece sobre las fechas en las pantallas de días favorables, búsqueda de momentos y calendario lunar, en los días exportados a su calendario y en los PDF.',
        'El aviso inicial vuelve a pedir su aceptación con cada nueva versión; puede marcar «No volver a mostrar en esta versión».'
      ],
      pt: [
        'Isenção geral de responsabilidade: nenhum texto, data ou resposta, incluindo os dias mostrados como “favoráveis”, é um conselho; a responsabilidade pelas suas decisões é sua. Também aparece acima das datas nas telas de dias favoráveis, busca de momentos e calendário lunar, nos dias exportados para a sua agenda e nos PDFs.',
        'O aviso inicial pede sua aceitação novamente a cada nova versão; você pode marcar “Não mostrar novamente nesta versão”.'
      ],
      de: [
        'Allgemeiner Haftungsausschluss: Kein Text, kein Termin und keine Antwort ist eine Empfehlung, auch nicht die als „günstig“ angezeigten Tage; die Verantwortung für Ihre Entscheidungen liegt bei Ihnen. Er steht auch über den Terminen bei den günstigen Tagen, der Zeitwahl und im Mondkalender, in exportierten günstigen Tagen und in PDFs.',
        'Der Hinweis beim Start verlangt bei jeder neuen Version erneut Ihre Zustimmung; Sie können „In dieser Version nicht mehr anzeigen“ ankreuzen.'
      ],
      fr: [
        'Clause générale de non-responsabilité : aucun texte, aucune date et aucune réponse, y compris les jours présentés comme « favorables », ne constitue un conseil ; la responsabilité de vos décisions vous appartient. Elle figure aussi au-dessus des dates dans les jours favorables, la recherche de moments et le calendrier lunaire, dans les jours exportés vers votre agenda et dans les PDF.',
        'L’avertissement au démarrage redemande votre accord à chaque nouvelle version ; vous pouvez cocher « Ne plus afficher pour cette version ».'
      ],
      ru: [
        'Общий отказ от ответственности: никакой текст, дата или ответ, включая дни, показанные как «подходящие», не является советом; ответственность за решения лежит на вас. Он также указан над датами в подходящих днях, выборе времени и лунном календаре, в днях, экспортированных в календарь, и в PDF.',
        'Предупреждение при запуске снова запрашивает согласие с каждой новой версией; можно отметить «Больше не показывать в этой версии».'
      ],
      hi: [
        'सामान्य अस्वीकरण: “अनुकूल” दिखाए गए दिनों सहित कोई भी पाठ, तारीख़ या उत्तर सलाह नहीं है; आपके निर्णयों की ज़िम्मेदारी आपकी है। यह अनुकूल दिनों, समय चयन और चंद्र कैलेंडर में तारीख़ों के ऊपर, आपके कैलेंडर में निर्यात किए गए अनुकूल दिनों में और PDF में भी लिखा है।',
        'शुरुआती सूचना हर नए संस्करण में फिर से आपकी स्वीकृति माँगती है; आप “इस संस्करण में फिर न दिखाएँ” चुन सकते हैं।'
      ]
    }
  },
  {
    version: '0.8.1',
    items: {
      tr: [
        'Açılışta önemli bir uyarı var: yazılar, yorumlar ve yapay zekâ sohbetleri gerçeği yansıtmayabilir ve eğlence amaçlıdır; kişisel kararlardan önce bir uzmana danışın. “Bir daha gösterme” işaretlenene kadar her açılışta onay ister.',
        'Sürüm notları güncellemeden sonra kendiliğinden açılmıyor; Ayarlar → Hakkında bölümünden okunabilir.'
      ],
      en: [
        'An important notice at start: the texts, interpretations and AI chats may not reflect reality and are for entertainment; consult an expert before personal decisions. It asks for your acceptance at every start until you tick “Don’t show again”.',
        'Release notes no longer open on their own after an update; read them in Settings → About.'
      ],
      es: [
        'Un aviso importante al iniciar: los textos, las interpretaciones y los chats con IA pueden no reflejar la realidad y tienen fines de entretenimiento; consulte a un experto antes de tomar decisiones personales. Pide su aceptación en cada inicio hasta que marque «No volver a mostrar».',
        'Las notas de la versión ya no se abren solas tras una actualización; léalas en Ajustes → Acerca de.'
      ],
      pt: [
        'Um aviso importante ao iniciar: os textos, as interpretações e as conversas com IA podem não refletir a realidade e têm fins de entretenimento; consulte um especialista antes de tomar decisões pessoais. Pede sua aceitação a cada início até você marcar “Não mostrar novamente”.',
        'As notas da versão não abrem mais sozinhas após uma atualização; leia-as em Configurações → Sobre.'
      ],
      de: [
        'Ein wichtiger Hinweis beim Start: Texte, Deutungen und KI-Chats entsprechen möglicherweise nicht der Wirklichkeit und dienen der Unterhaltung; ziehen Sie vor persönlichen Entscheidungen eine Fachperson zurate. Er verlangt bei jedem Start Ihre Zustimmung, bis Sie „Nicht mehr anzeigen“ ankreuzen.',
        'Die Versionshinweise öffnen sich nach einem Update nicht mehr von selbst; Sie finden sie unter Einstellungen → Über.'
      ],
      fr: [
        'Un avertissement important au démarrage : les textes, les interprétations et les conversations avec l’IA peuvent ne pas refléter la réalité et sont destinés au divertissement ; consultez un spécialiste avant toute décision personnelle. Il demande votre accord à chaque démarrage tant que « Ne plus afficher » n’est pas coché.',
        'Les notes de version ne s’ouvrent plus d’elles-mêmes après une mise à jour ; lisez-les dans Réglages → À propos.'
      ],
      ru: [
        'Важное предупреждение при запуске: тексты, толкования и чаты с ИИ могут не соответствовать действительности и предназначены для развлечения; перед личными решениями обратитесь к специалисту. Согласие запрашивается при каждом запуске, пока не отмечено «Больше не показывать».',
        'Примечания к выпуску больше не открываются сами после обновления; их можно прочитать в разделе Настройки → О программе.'
      ],
      hi: [
        'शुरू होने पर एक महत्वपूर्ण सूचना: हो सकता है कि लेख, फलादेश और AI चैट वास्तविकता को न दर्शाएँ; ये मनोरंजन के लिए हैं। व्यक्तिगत निर्णय से पहले विशेषज्ञ से सलाह लें। जब तक “फिर न दिखाएँ” न चुना जाए, हर बार खोलने पर स्वीकृति माँगी जाती है।',
        'अपडेट के बाद रिलीज़ नोट्स अब अपने आप नहीं खुलते; इन्हें सेटिंग्स → परिचय में पढ़ें।'
      ]
    }
  },
  {
    version: '0.8.0',
    items: {
      tr: [
        'Yeni: üç boyutlu Güneş Sistemi (sol menüde). Gezegenleri seçtiğiniz anda, bugün ya da doğum anında görün; sürükleyerek döndürün, zamanı oynatın.',
        'Güneş Sistemi’nde “Dünya merkezli” bakış, her gezegenin hangi burçta göründüğünü ve retro döngüsünü çizer.',
        'Düzeltme: Ay Takvimi’nde bazı yeni ay ve dolunayların burcu yanlış yazılıyordu; yaz saati uygulanan yerlerde bazı günlerin sınırı kayıyordu. İkisi de düzeltildi.',
        'Ay Takvimi’nde gün renkleri açıklamadaki renklerle aynı; Uygun Günler dar pencerede takvimi sıkıştırmıyor.',
        'Bir bölümde hata çıkarsa uygulamanın tamamı kapanmıyor; yalnızca o bölüm yeniden açılıyor.'
      ],
      en: [
        'New: the Solar System in 3D (in the left menu). See the planets at any moment, today or at birth; drag to turn, and play time.',
        'In the Solar System, “From the Earth” draws the sign each planet is seen in and its retrograde loop.',
        'Fix: the Moon Calendar gave the wrong sign for some new and full Moons, and some day borders were shifted in places with daylight saving time. Both are corrected.',
        'Day colours in the Moon Calendar now match its legend, and Good Days no longer squeezes the calendar in a narrow window.',
        'If one section runs into an error, the whole app no longer goes down; only that section is reopened.'
      ],
      es: [
        'Nuevo: el Sistema Solar en 3D (en el menú de la izquierda). Vea los planetas en cualquier momento, hoy o al nacer; arrastre para girar y reproduzca el tiempo.',
        'En el Sistema Solar, «Desde la Tierra» dibuja el signo en el que se ve cada planeta y su bucle retrógrado.',
        'Corrección: el Calendario lunar indicaba mal el signo de algunas lunas nuevas y llenas, y algunos límites de día se desplazaban en lugares con horario de verano. Ambos están corregidos.',
        'Los colores de los días del Calendario lunar coinciden ahora con su leyenda, y Días favorables ya no comprime el calendario en una ventana estrecha.',
        'Si una sección falla, ya no se cae toda la aplicación; solo se vuelve a abrir esa sección.'
      ],
      pt: [
        'Novo: o Sistema Solar em 3D (no menu à esquerda). Veja os planetas em qualquer momento, hoje ou no nascimento; arraste para girar e reproduza o tempo.',
        'No Sistema Solar, “A partir da Terra” desenha o signo em que cada planeta é visto e seu laço retrógrado.',
        'Correção: o Calendário lunar mostrava o signo errado de algumas luas novas e cheias, e alguns limites de dia se deslocavam em lugares com horário de verão. Ambos foram corrigidos.',
        'As cores dos dias no Calendário lunar agora correspondem à legenda, e Dias favoráveis não comprime mais o calendário em uma janela estreita.',
        'Se uma seção falhar, o aplicativo inteiro não cai mais; apenas essa seção é reaberta.'
      ],
      de: [
        'Neu: das Sonnensystem in 3D (im linken Menü). Sehen Sie die Planeten zu jedem Zeitpunkt, heute oder bei der Geburt; ziehen Sie zum Drehen und spielen Sie die Zeit ab.',
        'Im Sonnensystem zeichnet „Von der Erde aus“, in welchem Zeichen jeder Planet erscheint, und seine Rückläufigkeitsschleife.',
        'Korrektur: Der Mondkalender nannte bei einigen Neu- und Vollmonden das falsche Zeichen, und an Orten mit Sommerzeit waren manche Tagesgrenzen verschoben. Beides ist behoben.',
        'Die Tagesfarben im Mondkalender entsprechen jetzt der Legende, und Gute Tage staucht den Kalender in einem schmalen Fenster nicht mehr.',
        'Tritt in einem Bereich ein Fehler auf, fällt nicht mehr die ganze App aus; nur dieser Bereich wird neu geöffnet.'
      ],
      fr: [
        'Nouveau : le Système solaire en 3D (dans le menu de gauche). Voyez les planètes à tout moment, aujourd’hui ou à la naissance ; glissez pour tourner et faites défiler le temps.',
        'Dans le Système solaire, « Depuis la Terre » dessine le signe où l’on voit chaque planète et sa boucle rétrograde.',
        'Correction : le Calendrier lunaire donnait un signe erroné pour certaines nouvelles et pleines lunes, et certaines limites de jour étaient décalées dans les lieux qui appliquent l’heure d’été. Les deux sont corrigés.',
        'Les couleurs des jours du Calendrier lunaire correspondent maintenant à la légende, et Jours favorables ne comprime plus le calendrier dans une fenêtre étroite.',
        'Si une section rencontre une erreur, toute l’application ne s’arrête plus ; seule cette section est rouverte.'
      ],
      ru: [
        'Новое: Солнечная система в 3D (в меню слева). Смотрите планеты в любой момент, сегодня или при рождении; перетаскивайте, чтобы повернуть, и запускайте время.',
        'В Солнечной системе вид «От Земли» показывает, в каком знаке видна каждая планета, и её петлю ретроградности.',
        'Исправление: Лунный календарь указывал неверный знак для некоторых новолуний и полнолуний, а в местах с летним временем границы некоторых дней смещались. Обе ошибки исправлены.',
        'Цвета дней в Лунном календаре теперь совпадают с легендой, а Удачные дни больше не сжимают календарь в узком окне.',
        'Если в одном разделе возникает ошибка, всё приложение больше не закрывается; заново открывается только этот раздел.'
      ],
      hi: [
        'नया: 3D में सौर मंडल (बाएँ मेनू में)। ग्रहों को किसी भी क्षण, आज या जन्म के समय देखें; खींचकर घुमाएँ और समय चलाएँ।',
        'सौर मंडल में “पृथ्वी से” दृश्य दिखाता है कि हर ग्रह किस राशि में दिखता है और उसका वक्री लूप कैसा है।',
        'सुधार: चंद्र कैलेंडर कुछ अमावस्या और पूर्णिमा की राशि गलत बताता था, और डेलाइट सेविंग वाले स्थानों में कुछ दिनों की सीमा खिसक जाती थी। दोनों ठीक कर दिए गए हैं।',
        'चंद्र कैलेंडर में दिनों के रंग अब उसकी व्याख्या से मेल खाते हैं, और शुभ दिन सँकरी विंडो में कैलेंडर को नहीं दबाता।',
        'किसी एक भाग में त्रुटि आने पर पूरा ऐप बंद नहीं होता; केवल वही भाग फिर से खुलता है।'
      ]
    }
  },
  {
    version: '0.7.1',
    items: {
      tr: [
        'Düzeltme: Ay’ın boşlukta olduğu süre bazı günlerde olduğundan erken başlıyor görünüyordu; Ay Takvimi ve Uygun Günler artık doğru saati gösteriyor.',
        'Sohbet: yanıt, siz başka bir haritaya geçseniz ya da paneli kapatsanız da sorulduğu haritanın sohbetine kaydediliyor; yukarı kaydırınca sohbet yerinde kalıyor.',
        'Sohbet daha az token harcıyor: harita verisi ve bilgi bankası kayıtları her soruda yeniden gönderilmiyor.',
        'Uzun hesaplar (Transit Takvimi, Uygun Günler gibi) sürerken uygulama takılmıyor.'
      ],
      en: [
        'Fix: on some days the void-of-course Moon appeared to begin earlier than it really does; the Moon Calendar and Good Days now show the right time.',
        'Chat: an answer is saved in the chat of the chart it was asked in, even if you switch charts or close the panel; the chat stays where it is when you scroll up.',
        'Chat uses fewer tokens: chart data and knowledge base entries are no longer sent again with every question.',
        'The app stays responsive during long calculations (such as the Transit Calendar and Good Days).'
      ],
      es: [
        'Corrección: algunos días la Luna vacía de curso parecía empezar antes de lo real; el Calendario lunar y Días favorables muestran ahora la hora correcta.',
        'Chat: la respuesta se guarda en el chat de la carta en la que se hizo la pregunta, aunque cambie de carta o cierre el panel; al desplazarse hacia arriba, el chat se queda en su sitio.',
        'El chat gasta menos tokens: los datos de la carta y las entradas de la base de conocimiento ya no se envían de nuevo con cada pregunta.',
        'La aplicación no se bloquea durante los cálculos largos (como el Calendario de tránsitos y Días favorables).'
      ],
      pt: [
        'Correção: em alguns dias a Lua fora de curso parecia começar antes da hora real; o Calendário lunar e Dias favoráveis mostram agora a hora certa.',
        'Chat: a resposta é salva no chat do mapa em que a pergunta foi feita, mesmo que você mude de mapa ou feche o painel; ao rolar para cima, o chat fica no lugar.',
        'O chat gasta menos tokens: os dados do mapa e as entradas da base de conhecimento não são mais enviados de novo a cada pergunta.',
        'O aplicativo não trava durante cálculos longos (como o Calendário de trânsitos e Dias favoráveis).'
      ],
      de: [
        'Korrektur: An manchen Tagen schien der leerlaufende Mond früher zu beginnen, als es tatsächlich der Fall ist; Mondkalender und Gute Tage zeigen jetzt die richtige Zeit.',
        'Chat: Eine Antwort wird im Chat des Horoskops gespeichert, in dem gefragt wurde, auch wenn Sie das Horoskop wechseln oder den Bereich schließen; beim Hochscrollen bleibt der Chat an seiner Stelle.',
        'Der Chat verbraucht weniger Tokens: Horoskopdaten und Einträge der Wissensbasis werden nicht mehr mit jeder Frage neu gesendet.',
        'Die App bleibt bei langen Berechnungen (etwa Transitkalender und Gute Tage) flüssig bedienbar.'
      ],
      fr: [
        'Correction : certains jours, la Lune vide de course semblait commencer plus tôt qu’en réalité ; le Calendrier lunaire et Jours favorables affichent maintenant la bonne heure.',
        'Chat : la réponse est enregistrée dans le chat du thème où la question a été posée, même si vous changez de thème ou fermez le panneau ; le chat reste en place quand vous remontez.',
        'Le chat consomme moins de tokens : les données du thème et les entrées de la base de connaissances ne sont plus renvoyées à chaque question.',
        'L’application reste fluide pendant les longs calculs (comme le Calendrier des transits et Jours favorables).'
      ],
      ru: [
        'Исправление: в некоторые дни Луна без курса начиналась раньше, чем на самом деле; Лунный календарь и Удачные дни теперь показывают верное время.',
        'Чат: ответ сохраняется в чате той карты, в которой задан вопрос, даже если открыть другую карту или закрыть панель; при прокрутке вверх чат остаётся на месте.',
        'Чат расходует меньше токенов: данные карты и записи базы знаний больше не отправляются заново с каждым вопросом.',
        'Приложение не подвисает во время долгих расчётов (например, Календарь транзитов и Удачные дни).'
      ],
      hi: [
        'सुधार: कुछ दिनों में चंद्र शून्य मार्ग असल समय से पहले शुरू होता दिखता था; चंद्र कैलेंडर और शुभ दिन अब सही समय दिखाते हैं।',
        'चैट: उत्तर उसी कुंडली की चैट में सहेजा जाता है जिसमें प्रश्न पूछा गया था, चाहे आप दूसरी कुंडली खोलें या पैनल बंद करें; ऊपर स्क्रॉल करने पर चैट अपनी जगह रहती है।',
        'चैट कम टोकन खर्च करती है: कुंडली का डेटा और ज्ञान आधार की प्रविष्टियाँ हर प्रश्न के साथ दोबारा नहीं भेजी जातीं।',
        'लंबी गणनाओं (जैसे गोचर कैलेंडर और शुभ दिन) के दौरान ऐप अटकता नहीं।'
      ]
    }
  },
  {
    version: '0.7.0',
    items: {
      tr: [
        'Yeni düzen: solda ana menü (katmanlar, harita ayarları, kullanım modu), yanında açılıp kapanan Haritalar ve Gökyüzü paneli; zaman çubuğu en üstte.',
        'Bu gece gökyüzünde penceresi baştan tasarlandı: gece boyunca oynatılan gökyüzü haritası, ekliptik, yükseklik grafiği ve her gezegenin o andaki konumu.',
        'Haritalar paneli: Tümü / Kişiler / Olaylar sekmesi, Yeni ekle düğmesi ve her satırda simgeli seçenek menüsü; sinastri partneri listeden seçiliyor.',
        'Daha kolay tarih seçimi: yıl ve ay ızgarası, ▲▼ saat ve dakika; kişi ekleme penceresi sadeleştirildi.',
        'Haritada burç, ev ve köşe etiketlerinin üzerine gelince açıklama.',
        'Düzeltme: Bu gece penceresinin bazı bilgisayarlarda hesaplamaları bozan bellek hatası giderildi; Şimdi ve Canlı kayıtlı haritada transit zamanını şu ana getiriyor.',
        'Evler tablosunda her evin konusu; satıra tıklayınca evin açıklaması, yöneticisi ve içindeki gezegenlerin yorumu.',
        'Açı listesinden haritada gösterilecek açı türleri seçilebiliyor (ör. yalnız ana açılar ya da kareler gizli); açı tablosunda satır ve sütun vurgusu.',
        'Bütün açılır listeler yeni ve aramalı tasarımda; sohbetin yazma alanı ve sağlayıcı seçimi sadeleştirildi.'
      ],
      en: [
        'New layout: a main menu on the left (layers, chart settings, usage mode) with a Charts and Sky panel that opens and closes beside it; the time bar is at the top.',
        'In tonight’s sky, redesigned: a sky map that plays through the night, the ecliptic, an altitude chart and where each planet is at that moment.',
        'Charts panel: All / People / Events tabs, an Add new button and an options menu with icons on every row; the synastry partner is chosen from the list.',
        'Easier date picking: year and month grids, ▲▼ hours and minutes; a simpler window for adding a person.',
        'Hover over sign, house and angle labels on the wheel for an explanation.',
        'Fix: a memory error in In tonight’s sky that could break calculations on some computers; Now and Live bring the transit time to now on a saved chart.',
        'Houses table: each house’s topics, and a click on a row shows what the house is about, its ruler and the reading for each planet in it.',
        'Choose which aspect kinds are drawn on the wheel from the aspect list (e.g. major aspects only, or squares hidden); row and column highlight in the aspect grid.',
        'All dropdowns have a new, searchable design; the chat input and provider choice are simpler.'
      ],
      es: [
        'Nuevo diseño: un menú principal a la izquierda (capas, ajustes de la carta, modo de uso) con un panel de Cartas y Cielo que se abre y se cierra a su lado; la barra de tiempo está arriba.',
        'En el cielo esta noche, rediseñado: un mapa del cielo que avanza durante la noche, la eclíptica, un gráfico de altura y la posición de cada planeta en ese momento.',
        'Panel de cartas: pestañas Todos / Personas / Eventos, un botón Añadir y un menú de opciones con iconos en cada fila; la pareja de la sinastría se elige de la lista.',
        'Elegir fechas es más fácil: cuadrículas de años y meses, ▲▼ para horas y minutos; una ventana más sencilla para añadir una persona.',
        'Al pasar sobre los signos, las casas y los ángulos de la rueda aparece una explicación.',
        'Corrección: un error de memoria en En el cielo esta noche que podía romper los cálculos en algunos equipos; Ahora y En vivo llevan la hora del tránsito al momento actual en una carta guardada.',
        'Tabla de casas: los temas de cada casa; al hacer clic en una fila se ve qué trata la casa, su regente y la lectura de cada planeta en ella.',
        'Desde la lista de aspectos se eligen los tipos que se dibujan en la rueda (p. ej. solo los mayores, o sin cuadraturas); resaltado de fila y columna en la tabla de aspectos.',
        'Todas las listas desplegables tienen un diseño nuevo con búsqueda; el campo del chat y la elección de proveedor son más sencillos.'
      ],
      pt: [
        'Novo layout: um menu principal à esquerda (camadas, ajustes do mapa, modo de uso) com um painel de Mapas e Céu que abre e fecha ao lado; a barra de tempo fica no topo.',
        'No céu esta noite, redesenhado: um mapa do céu que avança pela noite, a eclíptica, um gráfico de altura e a posição de cada planeta naquele momento.',
        'Painel de mapas: abas Todos / Pessoas / Eventos, um botão Adicionar e um menu de opções com ícones em cada linha; o parceiro da sinastria é escolhido na lista.',
        'Escolher datas ficou mais fácil: grades de anos e meses, ▲▼ para horas e minutos; uma janela mais simples para adicionar uma pessoa.',
        'Passe o mouse sobre signos, casas e ângulos da roda para ver uma explicação.',
        'Correção: um erro de memória em No céu esta noite que podia quebrar os cálculos em alguns computadores; Agora e Ao vivo trazem a hora do trânsito para agora num mapa salvo.',
        'Tabela de casas: os temas de cada casa; um clique na linha mostra do que trata a casa, seu regente e a leitura de cada planeta nela.',
        'Na lista de aspectos escolhem-se os tipos desenhados na roda (ex.: só os maiores, ou sem quadraturas); destaque de linha e coluna na tabela de aspectos.',
        'Todas as listas suspensas têm um novo design com busca; o campo do chat e a escolha do provedor ficaram mais simples.'
      ],
      de: [
        'Neues Layout: links ein Hauptmenü (Ebenen, Horoskop-Einstellungen, Nutzungsmodus), daneben ein auf- und zuklappbarer Bereich für Horoskope und Himmel; die Zeitleiste steht oben.',
        'Heute am Himmel, neu gestaltet: eine Himmelskarte, die durch die Nacht läuft, die Ekliptik, ein Höhendiagramm und die Position jedes Planeten zum jeweiligen Zeitpunkt.',
        'Horoskop-Bereich: Reiter Alle / Personen / Ereignisse, eine Schaltfläche Neu hinzufügen und in jeder Zeile ein Optionsmenü mit Symbolen; der Synastrie-Partner wird aus der Liste gewählt.',
        'Einfachere Datumswahl: Jahres- und Monatsraster, ▲▼ für Stunden und Minuten; ein schlichteres Fenster zum Hinzufügen einer Person.',
        'Zeichen, Häuser und Achsen im Rad zeigen beim Darüberfahren eine Erklärung.',
        'Korrektur: ein Speicherfehler in Heute am Himmel, der auf manchen Rechnern die Berechnungen stören konnte; Jetzt und Live setzen bei einem gespeicherten Horoskop die Transitzeit auf jetzt.',
        'Häusertabelle: die Themen jedes Hauses; ein Klick auf eine Zeile zeigt, worum es im Haus geht, seinen Herrscher und die Deutung jedes Planeten darin.',
        'In der Aspektliste lässt sich wählen, welche Aspektarten im Rad gezeigt werden (z. B. nur Hauptaspekte oder ohne Quadrate); Zeilen- und Spaltenhervorhebung in der Aspekttabelle.',
        'Alle Auswahllisten haben ein neues Design mit Suche; Chat-Eingabe und Anbieterwahl sind schlichter.'
      ],
      fr: [
        'Nouvelle disposition : un menu principal à gauche (couches, réglages du thème, mode d’utilisation) avec à côté un panneau Thèmes et Ciel qui s’ouvre et se ferme ; la barre de temps est en haut.',
        'Dans le ciel ce soir, repensé : une carte du ciel qui défile au fil de la nuit, l’écliptique, un graphique de hauteur et la position de chaque planète à cet instant.',
        'Panneau des thèmes : onglets Tous / Personnes / Événements, un bouton Ajouter et sur chaque ligne un menu d’options avec icônes ; le partenaire de synastrie se choisit dans la liste.',
        'Choix des dates plus simple : grilles des années et des mois, ▲▼ pour les heures et les minutes ; une fenêtre plus simple pour ajouter une personne.',
        'Survolez les signes, les maisons et les angles de la roue pour voir une explication.',
        'Correction : une erreur de mémoire dans Dans le ciel ce soir qui pouvait fausser les calculs sur certains ordinateurs ; Maintenant et En direct ramènent l’heure du transit à maintenant sur un thème enregistré.',
        'Tableau des maisons : les thèmes de chaque maison ; un clic sur une ligne montre ce dont parle la maison, son maître et la lecture de chaque planète qui s’y trouve.',
        'Dans la liste des aspects, on choisit les types tracés sur la roue (ex. seulement les majeurs, ou sans carrés) ; surlignage de ligne et de colonne dans le tableau des aspects.',
        'Toutes les listes déroulantes ont un nouveau design avec recherche ; la saisie du chat et le choix du fournisseur sont plus simples.'
      ],
      ru: [
        'Новый интерфейс: слева главное меню (слои, настройки карты, режим), рядом раскрывающаяся панель «Карты» и «Небо»; панель времени вверху.',
        '«На небе сегодня ночью» переработано: карта неба, которая проигрывается в течение ночи, эклиптика, график высоты и положение каждой планеты в выбранный момент.',
        'Панель карт: вкладки «Все / Люди / События», кнопка «Добавить» и меню с иконками в каждой строке; партнёр для синастрии выбирается из списка.',
        'Выбирать даты проще: сетки лет и месяцев, ▲▼ для часов и минут; окно добавления человека стало проще.',
        'При наведении на знаки, дома и углы карты появляется пояснение.',
        'Исправление: ошибка памяти в окне «На небе сегодня ночью», которая на некоторых компьютерах могла нарушать расчёты; «Сейчас» и «В реальном времени» переводят время транзита на текущий момент в сохранённой карте.',
        'Таблица домов: темы каждого дома; по щелчку на строке — описание дома, его управитель и толкование каждой планеты в нём.',
        'В списке аспектов можно выбрать, какие виды аспектов рисовать на карте (например, только мажорные или без квадратов); подсветка строки и столбца в таблице аспектов.',
        'Все выпадающие списки получили новый вид с поиском; поле ввода чата и выбор поставщика стали проще.'
      ],
      hi: [
        'नया रूप: बाईं ओर मुख्य मेनू (परतें, कुंडली सेटिंग, उपयोग मोड) और उसके बगल में खुलने-बंद होने वाला कुंडलियाँ और आकाश पैनल; समय पट्टी सबसे ऊपर।',
        'आज रात आकाश में — नए रूप में: रात भर चलने वाला आकाश मानचित्र, क्रांतिवृत्त, ऊँचाई का ग्राफ़ और उस क्षण हर ग्रह की स्थिति।',
        'कुंडलियाँ पैनल: सभी / लोग / घटनाएँ टैब, नया जोड़ें बटन और हर पंक्ति में आइकन वाला विकल्प मेनू; सिनास्ट्री साथी सूची से चुना जाता है।',
        'तिथि चुनना आसान: वर्ष और महीने की ग्रिड, घंटे और मिनट के लिए ▲▼; व्यक्ति जोड़ने की विंडो सरल हुई।',
        'चक्र पर राशि, भाव और कोण लेबल पर माउस ले जाने से विवरण दिखता है।',
        'सुधार: आज रात आकाश में एक मेमोरी त्रुटि जो कुछ कंप्यूटरों पर गणना बिगाड़ सकती थी; सहेजी गई कुंडली में अभी और लाइव ट्रांज़िट समय को अभी पर ले आते हैं।',
        'भाव तालिका: हर भाव के विषय; पंक्ति पर क्लिक करने से भाव का अर्थ, उसका स्वामी और उसमें हर ग्रह की व्याख्या दिखती है।',
        'दृष्टि-योग सूची से चुनें कि चक्र पर कौन-से प्रकार दिखें (जैसे केवल प्रमुख, या वर्ग छिपे); दृष्टि-योग तालिका में पंक्ति और स्तंभ हाइलाइट।',
        'सभी ड्रॉपडाउन नए, खोज वाले रूप में; चैट इनपुट और प्रदाता चयन सरल हुए।'
      ]
    }
  },
  {
    version: '0.5.0',
    items: {
      tr: [
        'Ay Takvimi: her günün Ay evresi, burcu, burç geçiş ve boşluk saatleri, tutulmalar ve geleneksel bahçe günleri; PDF ve takvime (.ics) aktarım.',
        'Bu gece gökyüzünde: hangi gezegenin hangi saatte, hangi yönde görülebileceği, yakın görünen gezegenler, meteor yağmurları ve görülecek tutulmalar.',
        'Doğum saatini bul: Olaylarım’daki tarihlerden en olası doğum saatlerini gerekçeleriyle sıralar; yaklaşık bir sonuç verir.',
        'Kişiler ve olaylar penceresi: notlar ve olaylar dahil her şeyde arama, sıralama, sabitleme, toplu düzenleme ve kopyaları birleştirme. Profesyonel modda danışan kartı ve seans notları.',
        'İçe aktarım düzeltildi: astro.com AAF dosyalarındaki tarihler artık atlanmıyor; önizleme, kopya denetimi, yapıştırarak içe aktarma ve AAF / CSV olarak dışa aktarma.'
      ],
      en: [
        'Moon Calendar: each day’s Moon phase, sign, ingress and void-of-course times, eclipses and traditional garden days; export to PDF or your calendar (.ics).',
        'Tonight’s sky: which planets may be seen, when and in which direction, close pairs, meteor showers and upcoming visible eclipses.',
        'Find my birth time: ranks the most likely birth times from the dates in My events, with the reasons; the result is approximate.',
        'People and events window: search everything including notes and events, sort, pin, edit in bulk and merge duplicates. In Professional mode, a client card with session notes.',
        'Import fixed: dates in astro.com AAF files are no longer skipped; preview, duplicate check, import by pasting, and export as AAF / CSV.'
      ],
      es: [
        'Calendario lunar: la fase, el signo, las horas de ingreso y de Luna vacía de cada día, los eclipses y los días tradicionales de jardín; exportable a PDF o a su calendario (.ics).',
        'El cielo de esta noche: qué planetas podrían verse, a qué hora y en qué dirección, parejas cercanas, lluvias de meteoros y próximos eclipses visibles.',
        'Encontrar mi hora de nacimiento: ordena las horas más probables a partir de las fechas de Mis acontecimientos, con sus motivos; el resultado es aproximado.',
        'Ventana de personas y acontecimientos: búsqueda en todo, notas y acontecimientos incluidos, orden, fijar, edición en bloque y fusión de duplicados. En modo Profesional, ficha de cliente con notas de sesión.',
        'Importación corregida: las fechas de los archivos AAF de astro.com ya no se omiten; vista previa, control de duplicados, importar pegando texto y exportar como AAF / CSV.'
      ],
      pt: [
        'Calendário lunar: a fase, o signo, os horários de ingresso e de Lua fora de curso de cada dia, os eclipses e os dias tradicionais de jardim; exportável em PDF ou para sua agenda (.ics).',
        'O céu desta noite: quais planetas podem ser vistos, a que horas e em que direção, pares próximos, chuvas de meteoros e próximos eclipses visíveis.',
        'Encontrar minha hora de nascimento: ordena as horas mais prováveis a partir das datas em Meus acontecimentos, com os motivos; o resultado é aproximado.',
        'Janela de pessoas e acontecimentos: busca em tudo, inclusive notas e acontecimentos, ordenação, fixar, edição em lote e mesclagem de duplicados. No modo Profissional, ficha de cliente com notas de sessão.',
        'Importação corrigida: datas em arquivos AAF do astro.com não são mais ignoradas; pré-visualização, verificação de duplicados, importar colando texto e exportar como AAF / CSV.'
      ],
      de: [
        'Mondkalender: Mondphase, Zeichen, Zeichenwechsel und Leerlauf des Mondes für jeden Tag, Finsternisse und die traditionellen Gartentage; Export als PDF oder in den Kalender (.ics).',
        'Der Himmel heute Nacht: welche Planeten wann und in welcher Richtung zu sehen sein könnten, nahe Paare, Meteorströme und kommende sichtbare Finsternisse.',
        'Geburtszeit finden: ordnet die wahrscheinlichsten Geburtszeiten anhand der Daten in Meine Ereignisse, mit Begründung; das Ergebnis ist eine Näherung.',
        'Fenster Personen und Ereignisse: Suche in allem einschließlich Notizen und Ereignissen, Sortieren, Anheften, Sammelbearbeitung und Zusammenführen von Doppelten. Im Profi-Modus eine Klientenkarte mit Sitzungsnotizen.',
        'Import korrigiert: Daten in AAF-Dateien von astro.com werden nicht mehr übersprungen; Vorschau, Doppelprüfung, Import durch Einfügen und Export als AAF / CSV.'
      ],
      fr: [
        'Calendrier lunaire : la phase, le signe, les heures d’entrée et de Lune vide de chaque jour, les éclipses et les jours traditionnels de jardinage ; export en PDF ou vers votre agenda (.ics).',
        'Le ciel de cette nuit : quelles planètes pourraient être vues, à quelle heure et dans quelle direction, rapprochements, pluies d’étoiles filantes et prochaines éclipses visibles.',
        'Trouver mon heure de naissance : classe les heures les plus probables à partir des dates de Mes événements, avec leurs raisons ; le résultat est approximatif.',
        'Fenêtre Personnes et événements : recherche partout, notes et événements compris, tri, épinglage, modification groupée et fusion des doublons. En mode Professionnel, une fiche client avec notes de séance.',
        'Import corrigé : les dates des fichiers AAF d’astro.com ne sont plus ignorées ; aperçu, contrôle des doublons, import par collage et export en AAF / CSV.'
      ],
      ru: [
        'Лунный календарь: фаза, знак, время перехода в знак и Луны без курса на каждый день, затмения и традиционные садовые дни; экспорт в PDF или в календарь (.ics).',
        'Небо этой ночью: какие планеты можно увидеть, когда и в какой стороне, близкие пары, метеорные потоки и ближайшие видимые затмения.',
        'Найти время рождения: по датам из раздела «Мои события» показывает наиболее вероятные времена рождения с пояснениями; результат приблизительный.',
        'Окно «Люди и события»: поиск по всему, включая заметки и события, сортировка, закрепление, массовое редактирование и объединение дубликатов. В профессиональном режиме — карточка клиента с заметками о сессиях.',
        'Импорт исправлен: даты в файлах AAF с astro.com больше не пропускаются; предпросмотр, проверка дубликатов, импорт вставкой текста и экспорт в AAF / CSV.'
      ],
      hi: [
        'चंद्र कैलेंडर: हर दिन की चंद्र कला, राशि, राशि-प्रवेश और शून्य-गति का समय, ग्रहण और पारंपरिक बागवानी दिन; PDF या कैलेंडर (.ics) में निर्यात।',
        'आज रात का आकाश: कौन-से ग्रह कब और किस दिशा में दिख सकते हैं, पास-पास दिखने वाले ग्रह, उल्का वर्षा और आने वाले दृश्य ग्रहण।',
        'जन्म समय खोजें: मेरी घटनाएँ की तिथियों से सबसे संभावित जन्म समय कारणों सहित क्रम में दिखाता है; परिणाम अनुमानित है।',
        'लोग और घटनाएँ विंडो: नोट्स और घटनाओं सहित हर चीज़ में खोज, क्रम, पिन, एक साथ संपादन और दोहराव मिलाना। पेशेवर मोड में सत्र नोट्स के साथ क्लाइंट कार्ड।',
        'आयात ठीक किया गया: astro.com की AAF फ़ाइलों की तिथियाँ अब छूटती नहीं; पूर्वावलोकन, दोहराव जाँच, चिपकाकर आयात और AAF / CSV में निर्यात।'
      ]
    }
  },
  {
    version: '0.4.0',
    items: {
      tr: [
        'İki kullanım modu: Amatör sade ekranlar ve gündelik dil; Profesyonel tüm teknik araçlar. Üst çubuktan tek tıkla değiştirilebilir.',
        'Uygun Günler: nikâh, diyet, saç, alışveriş, sözleşme, yolculuk ya da taşınma için uygun olabilecek günler takvimde, nedenleriyle; yapay zekâ gerekmez. Takvime .ics olarak aktarılabilir.',
        'Olaylarım: hayatınızdaki önemli olayları kaydedin, o günün gökyüzünü haritanızla birlikte görün.',
        'Doğum günü raporu: bir doğum gününden ötekine yılın sade bir özeti; PDF olarak kaydedilebilir.',
        'Haftalık özet bildirimi: haftanın gökyüzü olayları ve sizi en çok ilgilendirebilecek transit.',
        'AstroHermes: hazır yapay zekâ sağlayıcısı; yalnızca anahtarınızı yapıştırmanız yeterli.',
        'Doğum saatini bilmeyenler için rehber; Amatör yanıtlar uzun ya da yönlendirici çıkarsa tek tıkla kısaltma.'
      ],
      en: [
        'Two modes: Amateur keeps screens simple with everyday language; Professional shows every technical tool. Switch with one click in the top bar.',
        'Good Days: days that may suit a wedding, diet, haircut, shopping, a contract, a trip or a move, on a calendar with the reasons; no AI needed. Export to your calendar as .ics.',
        'My events: record important events in your life and see that day’s sky alongside your chart.',
        'Birthday report: a plain summary of the year from one birthday to the next; can be saved as PDF.',
        'Weekly summary notification: the week’s sky events and the transit that may concern you most.',
        'AstroHermes: a ready-made AI provider; just paste your key.',
        'A guide for those who don’t know their birth time; one-click shortening when an Amateur answer comes out long or directive.'
      ],
      es: [
        'Dos modos: Aficionado mantiene pantallas sencillas y lenguaje cotidiano; Profesional muestra todas las herramientas técnicas. Se cambia con un clic en la barra superior.',
        'Días favorables: los días que podrían convenir para una boda, una dieta, el pelo, compras, un contrato, un viaje o una mudanza, en un calendario con sus motivos; sin IA. Exportables a su calendario como .ics.',
        'Mis acontecimientos: registre los acontecimientos importantes de su vida y vea el cielo de ese día junto a su carta.',
        'Informe de cumpleaños: un resumen sencillo del año de un cumpleaños al siguiente; se puede guardar en PDF.',
        'Notificación semanal: los eventos del cielo de la semana y el tránsito que más podría afectarle.',
        'AstroHermes: un proveedor de IA listo para usar; basta con pegar su clave.',
        'Una guía para quien no conoce su hora de nacimiento; acortar con un clic cuando una respuesta del nivel Aficionado sale larga o directiva.'
      ],
      pt: [
        'Dois modos: Amador mantém telas simples e linguagem do dia a dia; Profissional mostra todas as ferramentas técnicas. Troque com um clique na barra superior.',
        'Dias favoráveis: dias que podem favorecer casamento, dieta, cabelo, compras, contrato, viagem ou mudança, num calendário com os motivos; sem IA. Exportáveis para sua agenda como .ics.',
        'Meus acontecimentos: registre acontecimentos importantes da sua vida e veja o céu daquele dia junto ao seu mapa.',
        'Relatório de aniversário: um resumo simples do ano de um aniversário ao seguinte; pode ser salvo em PDF.',
        'Notificação semanal: os eventos do céu da semana e o trânsito que mais pode lhe dizer respeito.',
        'AstroHermes: um provedor de IA pronto; basta colar sua chave.',
        'Um guia para quem não sabe a hora de nascimento; encurtar com um clique quando uma resposta do nível Amador sai longa ou diretiva.'
      ],
      de: [
        'Zwei Modi: Einsteiger mit schlichten Ansichten und Alltagssprache; Profi mit allen technischen Werkzeugen. Umschalten mit einem Klick in der oberen Leiste.',
        'Günstige Tage: Tage, die sich für Hochzeit, Diät, Friseur, Einkauf, Vertrag, Reise oder Umzug eignen könnten, im Kalender mit Begründung; ohne KI. Export in den Kalender als .ics.',
        'Meine Ereignisse: wichtige Ereignisse Ihres Lebens festhalten und den Himmel jenes Tages mit Ihrem Horoskop sehen.',
        'Geburtstagsbericht: eine schlichte Übersicht über das Jahr von einem Geburtstag zum nächsten; als PDF speicherbar.',
        'Wöchentliche Übersicht: die Himmelsereignisse der Woche und der Transit, der Sie am meisten betreffen könnte.',
        'AstroHermes: ein fertig eingerichteter KI-Anbieter; nur den Schlüssel einfügen.',
        'Eine Hilfe für alle, die ihre Geburtszeit nicht kennen; Kürzen mit einem Klick, wenn eine Einsteiger-Antwort zu lang oder zu direktiv ausfällt.'
      ],
      fr: [
        'Deux modes : Amateur garde des écrans simples et un langage courant ; Professionnel affiche tous les outils techniques. Changement en un clic dans la barre du haut.',
        'Jours favorables : les jours qui pourraient convenir à un mariage, un régime, les cheveux, un achat, un contrat, un voyage ou un déménagement, sur un calendrier avec leurs raisons ; sans IA. Export vers votre agenda en .ics.',
        'Mes événements : notez les événements importants de votre vie et voyez le ciel de ce jour-là avec votre thème.',
        'Rapport d’anniversaire : un résumé simple de l’année d’un anniversaire au suivant ; enregistrable en PDF.',
        'Résumé hebdomadaire : les événements célestes de la semaine et le transit qui pourrait vous concerner le plus.',
        'AstroHermes : un fournisseur d’IA prêt à l’emploi ; il suffit de coller votre clé.',
        'Un guide pour qui ne connaît pas son heure de naissance ; raccourcir en un clic une réponse Amateur trop longue ou trop directive.'
      ],
      ru: [
        'Два режима: «Любитель» — простые экраны и обычный язык; «Профессионал» — все технические инструменты. Переключение одним щелчком на верхней панели.',
        'Удачные дни: дни, которые могут подойти для свадьбы, диеты, стрижки, покупок, договора, поездки или переезда, — в календаре с причинами; без ИИ. Экспорт в календарь в формате .ics.',
        'Мои события: записывайте важные события жизни и смотрите небо того дня вместе со своей картой.',
        'Отчёт ко дню рождения: простой обзор года от одного дня рождения до следующего; можно сохранить в PDF.',
        'Еженедельная сводка: небесные события недели и транзит, который может касаться вас больше всего.',
        'AstroHermes: готовый поставщик ИИ — достаточно вставить ключ.',
        'Подсказка для тех, кто не знает времени рождения; сокращение одним щелчком, если ответ уровня «Любитель» получился длинным или директивным.'
      ],
      hi: [
        'दो मोड: शौक़िया — सरल स्क्रीन और रोज़मर्रा की भाषा; पेशेवर — सभी तकनीकी उपकरण। ऊपरी पट्टी में एक क्लिक से बदलें।',
        'शुभ दिन: विवाह, डाइट, बाल, ख़रीदारी, अनुबंध, यात्रा या घर बदलने के लिए उपयुक्त हो सकने वाले दिन, कारणों सहित कैलेंडर में; AI की ज़रूरत नहीं। .ics के रूप में कैलेंडर में निर्यात करें।',
        'मेरी घटनाएँ: जीवन की महत्वपूर्ण घटनाएँ दर्ज करें और उस दिन का आकाश अपनी कुंडली के साथ देखें।',
        'जन्मदिन रिपोर्ट: एक जन्मदिन से अगले तक वर्ष का सरल सार; PDF के रूप में सहेजा जा सकता है।',
        'साप्ताहिक सारांश सूचना: सप्ताह की आकाशीय घटनाएँ और वह गोचर जो आपसे सबसे अधिक जुड़ा हो सकता है।',
        'AstroHermes: तैयार AI प्रदाता; बस अपनी कुंजी चिपकाएँ।',
        'जन्म समय न जानने वालों के लिए मार्गदर्शिका; शौक़िया उत्तर लंबा या निर्देशात्मक हो तो एक क्लिक में छोटा करें।'
      ]
    }
  },
  {
    version: '0.3.0',
    items: {
      tr: [
        'Yeni diller: Portekizce, Almanca, Fransızca, Rusça ve Hintçe. Yapay zekâ varsayılan olarak arayüz dilinde yanıt verir.',
        'Yanıt düzeyi: Amatör kısa, sade ve teknik terimsiz yanıtlar verir; Profesyonel dereceler, orb’lar ve tekniklerle ayrıntılı yanıtlar. Amatör yanıtların altında “Biraz daha ayrıntılı” düğmesi.',
        '“Ne zaman?” soruları: nikâh, diyet, saç, telefon alma, sözleşme, yolculuk ya da taşınma için sorduğunuz döneme (en çok 18 ay) göre uygun olabilecek günler geleneksel ölçütlerle hesaplanır.',
        'Haritaları gruplama: kişi ve olayları Aile, Arkadaşlar, Danışanlar, Ünlüler, İş ya da kendi grubunuza ayırın.',
        'Paylaşım kartları: X, LinkedIn ve Pinterest boyutları; yaklaşan gökyüzü olayları için yeni kart.',
        'Gelişmiş Vedik araçlar (Ayarlar → Genel, varsayılan kapalı): Kuzey/Güney Hint çarkı, doğum Panchangı, Ashtakoota eşleştirme.',
        'Düzeltme: İspanyolca, Portekizce ve Fransızca arayüzde “O” (batı) harfli boylamlar doğu okunuyordu.'
      ],
      en: [
        'New languages: Portuguese, German, French, Russian and Hindi. The AI answers in the interface language by default.',
        'Answer level: Amateur gives short, plain answers without jargon; Professional gives detailed answers with degrees, orbs and techniques. A “A little more detail” button under Amateur answers.',
        '“When?” questions: days that may suit a wedding, diet, haircut, buying a phone, signing a contract, a trip or a move are worked out by traditional criteria for the period you ask about (up to 18 months).',
        'Chart groups: sort people and events into Family, Friends, Clients, Famous, Work or your own group.',
        'Share cards: X, LinkedIn and Pinterest sizes; a new card for upcoming sky events.',
        'Advanced Vedic tools (Settings → General, off by default): North/South Indian chart, birth Panchang, Ashtakoota matching.',
        'Fix: in the Spanish, Portuguese and French interface, longitudes marked “O” (west) were read as east.'
      ],
      es: [
        'Nuevos idiomas: portugués, alemán, francés, ruso e hindi. La IA responde por defecto en el idioma de la interfaz.',
        'Nivel de respuesta: Aficionado da respuestas breves, sencillas y sin tecnicismos; Profesional, respuestas detalladas con grados, orbes y técnicas. Botón “Un poco más de detalle” bajo las respuestas del nivel Aficionado.',
        'Preguntas de “¿cuándo?”: se calculan con criterios tradicionales los días que podrían convenir para una boda, una dieta, el pelo, comprar un móvil, firmar un contrato, un viaje o una mudanza en el periodo que pregunte (hasta 18 meses).',
        'Grupos de cartas: ordene personas y eventos en Familia, Amigos, Clientes, Famosos, Trabajo o su propio grupo.',
        'Tarjetas para compartir: tamaños para X, LinkedIn y Pinterest; nueva tarjeta para próximos eventos del cielo.',
        'Herramientas védicas avanzadas (Ajustes → General, desactivadas por defecto): carta del norte/sur de la India, Panchang natal, emparejamiento Ashtakoota.',
        'Corrección: en la interfaz en español, portugués y francés, las longitudes con “O” (oeste) se leían como este.'
      ],
      pt: [
        'Novos idiomas: português, alemão, francês, russo e hindi. A IA responde por padrão no idioma da interface.',
        'Nível de resposta: Amador dá respostas curtas, simples e sem jargão; Profissional, respostas detalhadas com graus, orbes e técnicas. Botão “Um pouco mais de detalhe” sob as respostas do nível Amador.',
        'Perguntas de “quando?”: os dias que podem favorecer casamento, dieta, cabelo, comprar um celular, assinar contrato, viagem ou mudança são calculados por critérios tradicionais para o período perguntado (até 18 meses).',
        'Grupos de mapas: organize pessoas e eventos em Família, Amigos, Clientes, Famosos, Trabalho ou seu próprio grupo.',
        'Cartões para compartilhar: tamanhos para X, LinkedIn e Pinterest; novo cartão para próximos eventos do céu.',
        'Ferramentas védicas avançadas (Configurações → Geral, desligadas por padrão): mapa do norte/sul da Índia, Panchang natal, compatibilidade Ashtakoota.',
        'Correção: na interface em espanhol, português e francês, longitudes com “O” (oeste) eram lidas como leste.'
      ],
      de: [
        'Neue Sprachen: Portugiesisch, Deutsch, Französisch, Russisch und Hindi. Die KI antwortet standardmäßig in der Sprache der Oberfläche.',
        'Antwortstufe: Einsteiger erhält kurze, einfache Antworten ohne Fachbegriffe; Profi ausführliche Antworten mit Graden, Orben und Techniken. Unter Einsteiger-Antworten die Schaltfläche „Etwas ausführlicher“.',
        '„Wann?“-Fragen: Tage, die sich für Hochzeit, Diät, Friseur, Handykauf, Vertrag, Reise oder Umzug eignen könnten, werden nach traditionellen Kriterien für den gefragten Zeitraum (bis 18 Monate) berechnet.',
        'Horoskop-Gruppen: Personen und Ereignisse in Familie, Freunde, Klienten, Prominente, Arbeit oder eine eigene Gruppe einordnen.',
        'Teilen-Karten: Formate für X, LinkedIn und Pinterest; neue Karte für kommende Himmelsereignisse.',
        'Erweiterte vedische Werkzeuge (Einstellungen → Allgemein, standardmäßig aus): nord-/südindisches Horoskop, Geburts-Panchang, Ashtakoota-Abgleich.',
        'Korrektur: In der spanischen, portugiesischen und französischen Oberfläche wurden Längen mit „O“ (West) als Ost gelesen.'
      ],
      fr: [
        'Nouvelles langues : portugais, allemand, français, russe et hindi. L’IA répond par défaut dans la langue de l’interface.',
        'Niveau de réponse : Amateur donne des réponses courtes, simples et sans jargon ; Professionnel, des réponses détaillées avec degrés, orbes et techniques. Bouton « Un peu plus de détails » sous les réponses Amateur.',
        'Questions « quand ? » : les jours qui pourraient convenir à un mariage, un régime, les cheveux, l’achat d’un téléphone, un contrat, un voyage ou un déménagement sont calculés selon des critères traditionnels pour la période demandée (jusqu’à 18 mois).',
        'Groupes de thèmes : classez personnes et événements en Famille, Amis, Clients, Célébrités, Travail ou votre propre groupe.',
        'Cartes de partage : formats X, LinkedIn et Pinterest ; nouvelle carte pour les prochains événements du ciel.',
        'Outils védiques avancés (Réglages → Général, désactivés par défaut) : thème d’Inde du Nord/du Sud, Panchang de naissance, compatibilité Ashtakoota.',
        'Correction : dans l’interface espagnole, portugaise et française, les longitudes marquées « O » (ouest) étaient lues comme est.'
      ],
      ru: [
        'Новые языки: португальский, немецкий, французский, русский и хинди. ИИ по умолчанию отвечает на языке интерфейса.',
        'Уровень ответа: «Любитель» — короткие простые ответы без терминов; «Профессионал» — подробные ответы с градусами, орбисами и техниками. Под ответами уровня «Любитель» — кнопка «Чуть подробнее».',
        'Вопросы «когда?»: дни, которые могут подойти для свадьбы, диеты, стрижки, покупки телефона, договора, поездки или переезда, рассчитываются по традиционным критериям для указанного периода (до 18 месяцев).',
        'Группы карт: распределяйте людей и события по группам «Семья», «Друзья», «Клиенты», «Знаменитости», «Работа» или своей.',
        'Карточки для соцсетей: размеры для X, LinkedIn и Pinterest; новая карточка для ближайших небесных событий.',
        'Расширенные ведические инструменты (Настройки → Общие, по умолчанию выключены): североиндийская/южноиндийская карта, натальный Панчанг, совместимость Аштакута.',
        'Исправление: в испанском, португальском и французском интерфейсе долготы с буквой «O» (запад) читались как восточные.'
      ],
      hi: [
        'नई भाषाएँ: पुर्तगाली, जर्मन, फ़्रेंच, रूसी और हिंदी। AI डिफ़ॉल्ट रूप से इंटरफ़ेस की भाषा में उत्तर देता है।',
        'उत्तर का स्तर: शौक़िया को छोटे, सरल, बिना तकनीकी शब्दों के उत्तर; पेशेवर को अंश, ओर्ब और तकनीकों के साथ विस्तृत उत्तर। शौक़िया उत्तरों के नीचे “थोड़ा और विस्तार से” बटन।',
        '“कब?” वाले सवाल: शादी, डाइट, बाल, फ़ोन ख़रीदने, अनुबंध, यात्रा या घर बदलने के लिए अनुकूल हो सकने वाले दिन पूछी गई अवधि (18 महीने तक) के लिए पारंपरिक मानदंडों से निकाले जाते हैं।',
        'कुंडली समूह: लोगों और घटनाओं को परिवार, दोस्त, क्लाइंट, प्रसिद्ध व्यक्ति, काम या अपने समूह में बाँटें।',
        'शेयर कार्ड: X, LinkedIn और Pinterest के आकार; आने वाली आकाशीय घटनाओं के लिए नया कार्ड।',
        'उन्नत वैदिक उपकरण (सेटिंग्स → सामान्य, डिफ़ॉल्ट रूप से बंद): उत्तर/दक्षिण भारतीय कुंडली, जन्म पंचांग, अष्टकूट मिलान।',
        'सुधार: स्पेनिश, पुर्तगाली और फ़्रेंच इंटरफ़ेस में “O” (पश्चिम) वाले देशांतर पूर्व पढ़े जा रहे थे।'
      ]
    }
  },
  {
    version: '0.2.1',
    items: {
      tr: [
        'Sohbet oturumları: her harita için birden çok sohbet; yeni sohbet açın, eskilere dönün, adlandırın ya da silin. Sohbetler yedeğe de dahil.',
        'Daha hızlı ve daha az token: harita verisi yalnızca değişince gönderilir, uzun sohbetlerde eski mesajlar kısaltılır ve sağlayıcının önbelleği kullanılır.',
        'Her yanıtın altında gerçek token kullanımı ve önbellekten okunan oran; beklerken geçen süre görünür.',
        'Claude Code için varsayılan model Sonnet (daha hızlı); Codex daha kısa düşünerek yanıt verir.'
      ],
      en: [
        'Chat sessions: several chats per chart; start a new one, go back to older ones, rename or delete them. Chats are included in backups.',
        'Faster and fewer tokens: chart data is sent only when it changes, older messages are shortened in long chats, and the provider’s cache is used.',
        'Real token usage and the share read from the cache under every answer; the waiting time is shown.',
        'Sonnet is the default model for Claude Code (faster); Codex thinks more briefly before answering.'
      ],
      es: [
        'Sesiones de chat: varios chats por carta; empiece uno nuevo, vuelva a los anteriores, cámbieles el nombre o elimínelos. Los chats se incluyen en las copias de seguridad.',
        'Más rápido y con menos tokens: los datos de la carta solo se envían cuando cambian, los mensajes antiguos se acortan en chats largos y se usa la caché del proveedor.',
        'Uso real de tokens y la parte leída de la caché bajo cada respuesta; se muestra el tiempo de espera.',
        'Sonnet es el modelo predeterminado de Claude Code (más rápido); Codex piensa menos antes de responder.'
      ],
      de: [
        'Chat-Sitzungen: mehrere Chats pro Horoskop; neue beginnen, zu älteren zurückkehren, umbenennen oder löschen. Chats sind in den Sicherungen enthalten.',
        'Schneller und weniger Tokens: Horoskopdaten werden nur bei Änderungen gesendet, ältere Nachrichten in langen Chats gekürzt und der Cache des Anbieters genutzt.',
        'Unter jeder Antwort die tatsächliche Token-Nutzung und der Anteil aus dem Cache; die Wartezeit wird angezeigt.',
        'Sonnet ist das Standardmodell für Claude Code (schneller); Codex denkt vor der Antwort kürzer nach.'
      ],
      fr: [
        'Sessions de discussion : plusieurs discussions par thème ; ouvrez-en une nouvelle, revenez aux anciennes, renommez-les ou supprimez-les. Les discussions sont incluses dans les sauvegardes.',
        'Plus rapide, moins de jetons : les données du thème ne sont envoyées que lorsqu’elles changent, les anciens messages sont raccourcis dans les longues discussions et le cache du fournisseur est utilisé.',
        'Sous chaque réponse, l’usage réel de jetons et la part lue depuis le cache ; le temps d’attente est affiché.',
        'Sonnet est le modèle par défaut de Claude Code (plus rapide) ; Codex réfléchit moins longtemps avant de répondre.'
      ],
      pt: [
        'Sessões de conversa: várias conversas por mapa; comece uma nova, volte às anteriores, renomeie ou exclua. As conversas entram nos backups.',
        'Mais rápido e com menos tokens: os dados do mapa só são enviados quando mudam, mensagens antigas são encurtadas em conversas longas e o cache do provedor é usado.',
        'Uso real de tokens e a parte lida do cache sob cada resposta; o tempo de espera é mostrado.',
        'Sonnet é o modelo padrão do Claude Code (mais rápido); o Codex pensa menos antes de responder.'
      ],
      ru: [
        'Сеансы чата: несколько чатов для каждой карты; начните новый, вернитесь к прежним, переименуйте или удалите их. Чаты входят в резервные копии.',
        'Быстрее и меньше токенов: данные карты отправляются только при изменении, старые сообщения в длинных чатах сокращаются, используется кэш провайдера.',
        'Под каждым ответом — реальный расход токенов и доля из кэша; показывается время ожидания.',
        'Sonnet — модель по умолчанию для Claude Code (быстрее); Codex думает перед ответом меньше.'
      ],
      hi: [
        'चैट सत्र: हर कुंडली के लिए कई चैट; नई शुरू करें, पुरानी पर लौटें, नाम बदलें या हटाएँ। चैट बैकअप में भी शामिल हैं।',
        'तेज़ और कम टोकन: कुंडली डेटा केवल बदलने पर भेजा जाता है, लंबी चैट में पुराने संदेश छोटे करके भेजे जाते हैं और प्रदाता का कैश इस्तेमाल होता है।',
        'हर उत्तर के नीचे असली टोकन उपयोग और कैश से पढ़ा गया हिस्सा; प्रतीक्षा का समय दिखता है।',
        'Claude Code के लिए डिफ़ॉल्ट मॉडल Sonnet है (तेज़); Codex उत्तर देने से पहले कम सोचता है।'
      ]
    }
  },
  {
    version: '0.2.0',
    items: {
      tr: [
        'Temel Yorum: yapay zekâ olmadan, çevrimdışı çalışan doğum haritası yorumu; sinastri açıkken ilişki özeti de burada.',
        'Bugün: günün gökyüzü, bugün etkili transitler ve önümüzdeki 30 günün önemli tarihleri.',
        'Paylaşım kartı: haritanızı Instagram/WhatsApp için gönderi, hikâye ya da kare görsel olarak kaydedin.',
        'Vedik bölüm: nakshatra, navamsa (D9) ve Vimshottari dasha (Natal Bilgiler).',
        'Astroloji sözlüğü: 90’dan fazla terimin açıklaması (Bilgi Bankası).',
        'İspanyolca arayüz.',
        'Kenar çubuğu yenilendi: kişiler ve gökyüzü ayrı bölmelerde; gökyüzü tam ekran açılabilir.',
        'Verileriniz daha güvende: her kayıtta yedek, sürüm yükseltmesinden önce otomatik kopya.',
        'Yardım → Sorun bildir: hata bilgisini görerek GitHub’a ya da e-postayla iletin.'
      ],
      en: [
        'Basic Reading: an offline birth-chart reading that needs no AI; with synastry on, a relationship summary too.',
        'Today: today’s sky, the transits in effect today and key dates for the next 30 days.',
        'Share card: save your chart as a post, story or square image for Instagram/WhatsApp.',
        'Vedic section: nakshatras, navamsa (D9) and Vimshottari dasha (Natal Info).',
        'Astrology glossary: explanations of more than 90 terms (Knowledge Base).',
        'Spanish interface.',
        'Redesigned sidebar: people and sky in separate panes; the sky can open full size.',
        'Safer data: a backup on every save and an automatic copy before each upgrade.',
        'Help → Report a problem: review the error details and send them via GitHub or email.'
      ],
      es: [
        'Lectura básica: una lectura de la carta natal sin conexión que no necesita IA; con la sinastría activa, también un resumen de la relación.',
        'Hoy: el cielo de hoy, los tránsitos vigentes y las fechas clave de los próximos 30 días.',
        'Tarjeta para compartir: guarde su carta como publicación, historia o imagen cuadrada para Instagram/WhatsApp.',
        'Sección védica: nakshatras, navamsa (D9) y Vimshottari dasha (Datos natales).',
        'Glosario de astrología: explicaciones de más de 90 términos (Base de conocimiento).',
        'Interfaz en español.',
        'Barra lateral renovada: personas y cielo en paneles separados; el cielo puede abrirse a tamaño completo.',
        'Datos más seguros: una copia en cada guardado y una copia automática antes de cada actualización.',
        'Ayuda → Informar de un problema: revise los detalles del error y envíelos por GitHub o correo.'
      ],
      de: [
        'Grunddeutung: eine Offline-Deutung des Geburtshoroskops ohne KI; bei aktiver Synastrie auch eine Beziehungsübersicht.',
        'Heute: der heutige Himmel, die heute wirksamen Transite und wichtige Daten der nächsten 30 Tage.',
        'Teilen-Karte: Speichern Sie Ihr Horoskop als Beitrag, Story oder quadratisches Bild für Instagram/WhatsApp.',
        'Vedischer Bereich: Nakshatras, Navamsa (D9) und Vimshottari-Dasha (Radix-Infos).',
        'Astrologie-Glossar: Erklärungen zu mehr als 90 Begriffen (Wissensbasis).',
        'Spanische Oberfläche.',
        'Neue Seitenleiste: Personen und Himmel in getrennten Bereichen; der Himmel lässt sich in voller Größe öffnen.',
        'Sicherere Daten: eine Sicherung bei jedem Speichern und eine automatische Kopie vor jedem Update.',
        'Hilfe → Problem melden: Fehlerdetails prüfen und per GitHub oder E-Mail senden.'
      ],
      fr: [
        'Lecture de base : une lecture du thème natal hors ligne, sans IA ; avec la synastrie activée, aussi un résumé de la relation.',
        'Aujourd’hui : le ciel du jour, les transits actifs aujourd’hui et les dates clés des 30 prochains jours.',
        'Carte à partager : enregistrez votre thème en publication, story ou image carrée pour Instagram/WhatsApp.',
        'Section védique : nakshatras, navamsa (D9) et Vimshottari dasha (Infos natales).',
        'Glossaire d’astrologie : explications de plus de 90 termes (Base de connaissances).',
        'Interface en espagnol.',
        'Barre latérale repensée : personnes et ciel dans des volets séparés ; le ciel peut s’ouvrir en grand.',
        'Données plus sûres : une sauvegarde à chaque enregistrement et une copie automatique avant chaque mise à jour.',
        'Aide → Signaler un problème : consultez les détails de l’erreur et envoyez-les via GitHub ou par e-mail.'
      ],
      pt: [
        'Leitura básica: uma leitura do mapa natal offline, sem IA; com a sinastria ativa, também um resumo do relacionamento.',
        'Hoje: o céu de hoje, os trânsitos em vigor hoje e as datas importantes dos próximos 30 dias.',
        'Cartão para compartilhar: salve seu mapa como post, story ou imagem quadrada para Instagram/WhatsApp.',
        'Seção védica: nakshatras, navamsa (D9) e Vimshottari dasha (Dados natais).',
        'Glossário de astrologia: explicações de mais de 90 termos (Base de conhecimento).',
        'Interface em espanhol.',
        'Barra lateral renovada: pessoas e céu em painéis separados; o céu pode abrir em tamanho cheio.',
        'Dados mais seguros: um backup a cada salvamento e uma cópia automática antes de cada atualização.',
        'Ajuda → Relatar um problema: veja os detalhes do erro e envie pelo GitHub ou por e-mail.'
      ],
      ru: [
        'Базовое толкование: офлайн-толкование натальной карты без ИИ; при включённой синастрии — также обзор отношений.',
        'Сегодня: небо дня, транзиты, действующие сегодня, и важные даты на ближайшие 30 дней.',
        'Карточка для соцсетей: сохраните карту как пост, сторис или квадратное изображение для Instagram/WhatsApp.',
        'Ведический раздел: накшатры, навамша (D9) и вимшоттари-даша (Натальные сведения).',
        'Астрологический словарь: пояснения к более чем 90 терминам (База знаний).',
        'Испанский интерфейс.',
        'Обновлённая боковая панель: люди и небо в отдельных панелях; небо можно открыть во весь экран.',
        'Данные надёжнее: резервная копия при каждом сохранении и автоматическая копия перед каждым обновлением.',
        'Справка → Сообщить о проблеме: просмотрите сведения об ошибке и отправьте их через GitHub или по почте.'
      ],
      hi: [
        'मूल फलादेश: बिना AI के, ऑफ़लाइन जन्म कुंडली का फलादेश; सिनैस्ट्री चालू होने पर रिश्ते का सार भी।',
        'आज: आज का आकाश, आज असर डालने वाले गोचर और अगले 30 दिनों की मुख्य तारीख़ें।',
        'शेयर कार्ड: अपनी कुंडली को Instagram/WhatsApp के लिए पोस्ट, स्टोरी या चौकोर तस्वीर के रूप में सहेजें।',
        'वैदिक भाग: नक्षत्र, नवांश (D9) और विंशोत्तरी दशा (जन्म जानकारी)।',
        'ज्योतिष शब्दकोश: 90 से अधिक शब्दों की व्याख्या (ज्ञान आधार)।',
        'स्पेनिश इंटरफ़ेस।',
        'नया साइडबार: लोग और आकाश अलग-अलग पैनल में; आकाश पूरे आकार में खुल सकता है।',
        'डेटा अधिक सुरक्षित: हर सहेजने पर बैकअप और हर अपडेट से पहले अपने-आप एक प्रति।',
        'सहायता → समस्या बताएँ: त्रुटि का विवरण देखें और GitHub या ईमेल से भेजें।'
      ]
    }
  }
]
// i18n-ignore-end
