/* MIDAD — the journal. Bodies are block arrays: {t:'p'|'h2'|'q', v:'...'}. */

const ARTICLES = [
  {
    id: 'a1',
    category: { ar: 'قراءة', en: 'Reading' },
    title: { ar: 'كيف نقرأ لوحة بلا عنوان', en: 'How to read an untitled painting' },
    excerpt: { ar: 'العنوان ليس مفتاحًا. ست ملاحظات من قاعة واحدة، عن النظر قبل التفسير.', en: 'A title is not a key. Six notes from a single room, on looking before explaining.' },
    author: { ar: 'دانة الحربي', en: 'Dana al-Harbi' },
    date: { ar: '٢ ديسمبر ٢٠٢٦', en: '2 December 2026' },
    read: { ar: '٦ دقائق قراءة', en: '6 min read' },
    body: {
      ar: [
        { t: 'p', v: 'في القاعة الثانية، على الجدار الشمالي، هناك لوحة بلا عنوان. لا شيء تحت الإطار يشرحها: بطاقة صغيرة تقول الاسم والسنة والوسيط، ثم تصمت. الناس يقفون أمامها مدة أطول من كل ما حولها، وهذا وحده يستحق التأمل.' },
        { t: 'p', v: 'العنوان عادةً وظيفة عملية: يميّز العمل في المخزن وفي الفهرس. لكنه أيضًا وعد. حين يُسمّى العمل «مداد لا ينتهي»، فالمشاهد يدخل ومعي عينه قرارًا مسبقًا عن معنى اللانهاية. حين يُترك بلا عنوان، يبدأ كل زائر من الصفر، ولا أحد يسبقه.' },
        { t: 'q', v: 'اللوحة التي بلا عنوان لا تُترك فارغة؛ بل يُترك المشاهد وحده معها.' },
        { t: 'p', v: 'الملاحظة الثانية: ابدأ بالمسافة. قف على بعد ثلاثة أمتار، ثم اقترب نصف متر. في معظم الأعمال الجيدة يتغيّر ما تراه تغيّرًا جذريًا بين المسافتين. ما يبدو مسطحًا من بعيد يُظهر طبقات من قريب، وما يبدو فوضى من قريب ينتظم من بعيد.' },
        { t: 'p', v: 'الثالثة: الوقت. اللوحة الزيتية تُقرأ بالثواني، أما العمل على الورق فيُقرأ بالدقائق. الورق يحتفظ بأثر اليد: موضع التوقف، موضع استعادة النَفَس. لا تحاول أن ترى كل شيء في ثلاثين ثانية.' },
        { t: 'p', v: 'الرابعة: الحواف. غالبًا ما تُهمَل الحواف لأن العين تُسرع إلى المركز. لكن الحافة هي المكان الذي يقرر فيه الفنان أن يوقف العمل. انظر إلى الزوايا الأربع: هل ينتهي اللون قبل الإطار أم يمتد تحته؟' },
        { t: 'h2', v: 'الخامسة: ماذا يفعل الفراغ' },
        { t: 'p', v: 'الفراغ في اللوحة ليس غيابًا. هو المساحة التي يمنحها الفنان للعين كي تستريح قبل أن تعود. في أعمال الحمصي، الفراغ عالٍ وطويل، وكأنه يُجبرك على رفع رأسك. في أعمال الجابري، الفراغ محسوب بالمليمتر، ويبدو كأنه نتيجة حساب لا اختيار.' },
        { t: 'p', v: 'السادسة والأخيرة: لا تسأل «ماذا يعني؟» قبل أن تسأل «ماذا أرى؟». السؤال الأول يقودك إلى النص، والثاني يقودك إلى العمل. وفي متحف، العمل أولًا.' },
        { t: 'p', v: 'في نهاية القاعة الثانية، ستمرّ أمام لوحة صغيرة بيضاء على بيضاء. لا تُقرأ إلا إذا مِلْت برأسك قليلًا مع اتجاه الضوء. جرّب. هذا كل ما يطلبه منك العمل: أن تغيّر موضعك.' }
      ],
      en: [
        { t: 'p', v: 'In room two, on the north wall, there is a painting without a title. Nothing under the frame explains it: a small label gives the name, the year and the medium, then falls silent. People stand in front of it longer than they stand anywhere else in the room, and that alone is worth thinking about.' },
        { t: 'p', v: 'A title is usually a practical thing: it tells the work apart in storage and in the index. But it is also a promise. When a work is called “Ink Without End”, the viewer walks in carrying a decision about what endlessness means. When it is untitled, every visitor starts from nothing, and nobody has been there first.' },
        { t: 'q', v: 'An untitled painting is not left empty; the viewer is left alone with it.' },
        { t: 'p', v: 'Second note: start with distance. Stand three metres back, then step half a metre closer. In most good work, what you see changes completely between those two distances. What looks flat from far away shows layers up close; what looks like chaos up close settles from far away.' },
        { t: 'p', v: 'Third: time. An oil painting is read in seconds; a work on paper is read in minutes. Paper keeps the trace of the hand, the place where it stopped, the place where it took breath. Do not try to see everything in thirty seconds.' },
        { t: 'p', v: 'Fourth: edges. Edges are usually ignored because the eye rushes to the centre. But the edge is where the artist decided to stop. Look at the four corners: does the colour end before the frame, or run under it?' },
        { t: 'h2', v: 'Fifth: what the empty space is doing' },
        { t: 'p', v: 'Empty space in a painting is not absence. It is the room the artist gives the eye to rest before returning. In al-Hamsi’s work the void is tall and slow, as if it makes you lift your head. In al-Jabri’s it is measured to the millimetre, and looks calculated rather than chosen.' },
        { t: 'p', v: 'Sixth, and last: do not ask “what does it mean?” before you ask “what do I see?”. The first question leads you to the text, the second leads you to the work. In a museum, the work comes first.' },
        { t: 'p', v: 'At the end of room two you will pass a small white painting on white. It only reads if you tilt your head slightly with the direction of the light. Try it. That is all it asks of you: to change where you stand.' }
      ]
    }
  },
  {
    id: 'a2',
    category: { ar: 'مادة', en: 'Material' },
    title: { ar: 'المداد: مادة لا أداة', en: 'Ink as material, not tool' },
    excerpt: { ar: 'من قلم الخطّاط إلى حبر الطباعة إلى صبغة النيلي. المعرض الحالي يتبع مادة واحدة عبر ثلاث قاعات.', en: 'From the calligrapher’s pen to printer’s ink to indigo dye. The current exhibition follows one material through three rooms.' },
    author: { ar: 'عمر الزهراني', en: 'Omar al-Zahrani' },
    date: { ar: '١٨ نوفمبر ٢٠٢٦', en: '18 November 2026' },
    read: { ar: '٥ دقائق قراءة', en: '5 min read' },
    body: {
      ar: [
        { t: 'p', v: 'في العربية، كلمة «مداد» لا تعني الحبر فقط؛ تعني ما يُكتب به وما يبقى بعد الكتابة. هذا الالتباس الصغير هو أصل هذا المتحف، وهو أيضًا فكرة معرضنا الحالي.' },
        { t: 'p', v: 'في القاعة الأولى، المداد أداة: قلم قصب، حبر أسود، ورق مصقول. العمل يُقاس بدقّة الحرف وبسرعة اليد. الخطأ لا يُصحَّح، لأن التصحيح أثر ثانٍ فوق الأول.' },
        { t: 'p', v: 'في القاعة السادسة، المداد مادة: يُسكب، يُغمر، يُترك ليجف. لم يعد هناك حرف يُكتب، بل سطح يتشكّل. سلمى بوعزة تغمر الورقة كاملة في حوض حبر وتعلّقها على حبل، والخط الوحيد في العمل هو حدّ الجفاف.' },
        { t: 'q', v: 'حين يصبح المداد مادة، يتوقف عن نقل المعنى ويبدأ في صناعته.' },
        { t: 'p', v: 'بين القاعتين، هناك الطباعة: حبر لزج على معدن، يُضغط على ورق تحت مكبس. هنا يفقد الحبر حريته تمامًا، ويكتسب قدرته على التكرار. طبعة سعيد الجابري الأولى (١٩٨٥) طُبعت بثلاث طبقات فقط، وأهدى نصف الطبعات لمدرسة في الرياض.' },
        { t: 'p', v: 'المعرض لا يحاول أن يقول إن مرحلة أفضل من أخرى. الترتيب الزمني ليس ترتيب تطور، بل ترتيب أسئلة: ماذا يمكن أن يفعل الحبر إذا كان أداة؟ وماذا يفعل إذا كان مادة؟ وماذا يفعل إذا أصبح صناعة؟' },
        { t: 'p', v: 'خمسة أعمال جديدة صُنعت للمعرض، وكلها تعمل بالحبر كسائل: برك، بقع، تبخّر. أحدها يُعرض في درجة حرارة الغرفة ويتبخّر ببطء على مدى ثلاثة أشهر، وسيتغيّر شكله بين افتتاح المعرض وإغلاقه. لن يرى أي زائر العمل كما رآه غيره.' }
      ],
      en: [
        { t: 'p', v: 'In Arabic the word midad does not only mean ink; it means what you write with and what remains after writing. That small ambiguity is the origin of this museum, and it is also the idea behind our current exhibition.' },
        { t: 'p', v: 'In room one, ink is a tool: a reed pen, black ink, polished paper. The work is measured by the precision of the letter and the speed of the hand. Mistakes are not corrected, because correction is a second trace laid over the first.' },
        { t: 'p', v: 'In room six, ink is material: poured, submerged, left to dry. There is no letter being written any more, only a surface forming. Salma Bouazza sinks a whole sheet into a bath of ink and hangs it on a line; the only line in the work is the tide mark of drying.' },
        { t: 'q', v: 'When ink becomes material, it stops carrying meaning and starts making it.' },
        { t: 'p', v: 'Between the two rooms sits printing: sticky ink on metal, pressed onto paper. Here ink loses its freedom completely and gains the ability to repeat. Saeed al-Jabri’s first etching (1985) was printed from only three plates, and he gave half the edition to a school in Riyadh.' },
        { t: 'p', v: 'The exhibition does not argue that one stage is better than another. Its chronology is not a sequence of progress but a sequence of questions: what can ink do when it is a tool, when it is a material, when it becomes an industry?' },
        { t: 'p', v: 'Five new works were made for the show, all treating ink as a liquid: pools, stains, evaporation. One is shown at room temperature and evaporates slowly over three months, changing shape between opening and closing. No visitor will see it as any other visitor saw it.' }
      ]
    }
  },
  {
    id: 'a3',
    category: { ar: 'عمارة', en: 'Architecture' },
    title: { ar: 'بناء متحف في مدينة تتغيّر', en: 'Building a museum in a changing city' },
    excerpt: { ar: 'سبع سنوات بين أول مخطط وأول معرض. عن الطين والخرسانة، وعن قرار أن تكون القاعات صغيرة.', en: 'Seven years between the first drawing and the first exhibition. On mud, concrete, and the decision to keep the rooms small.' },
    author: { ar: 'سارة القحطاني', en: 'Sara al-Qahtani' },
    date: { ar: '٩ أكتوبر ٢٠٢٦', en: '9 October 2026' },
    read: { ar: '٧ دقائق قراءة', en: '7 min read' },
    body: {
      ar: [
        { t: 'p', v: 'أول مخطط لمتحف مداد رُسم سنة ٢٠١٩، وكان مخططًا لمبنى واحد كبير. لم يُبنَ. السبب لم يكن الميزانية، بل أن المبنى الكبير يفرض على الزائر مسارًا واحدًا: تدخل، تمشي، تخرج.' },
        { t: 'p', v: 'القرار الثاني كان عكسه تمامًا: سبع قاعات صغيرة، بعضها لا يتجاوز مساحة شقة، متصلة بفناء مفتوح. الزائر يختار الترتيب، ويستطيع أن يخرج في أي لحظة ويعود. في مدينة حارة، الفناء ليس زخرفة معمارية، بل وظيفة.' },
        { t: 'p', v: 'الجدران من الخرسانة المصبوبة في المكان، مطلية بالجير الأبيض. الجير يسمح للجدار بالتنفّس، ويعطي سطحًا غير لامع يمتص الضوء بدلًا من أن يعكسه. هذا مهم في الرياض: الضوء هنا ليس ناعمًا.' },
        { t: 'q', v: 'سبع قاعات صغيرة أفضل من قاعة واحدة كبيرة، لأن المتحف ليس مبنى بل مسافة بين الأعمال.' },
        { t: 'p', v: 'السقف مرتفع في القاعة الخامسة فقط، حيث توضع المنحوتات. بقية القاعات بارتفاع ٤٫٢ متر، وهو ارتفاع يجعل العمل معلّقًا في مستوى العين لا فوقها. جُرّب ٦ أمتار أولًا، وبدا العمل صغيرًا في الفراغ.' },
        { t: 'p', v: 'الفتحات الضوئية علوية ومائلة، ولا يوجد أي ضوء مباشر على سطح العمل. في القاعة السابعة، حيث الفيديو، يمكن إغلاق كل الضوء. هذه هي القاعة الوحيدة التي لا يدخلها ضوء النهار.' },
        { t: 'p', v: 'بُني المتحف على أرض كانت مخزنًا لمواد البناء. احتُفظ بجزء من الجدار القديم في الفناء، لا كنصب تذكاري، بل كخط مرجعي: ٢٫٨ متر، وهو نفس ارتفاع الجدار الأول في المدينة القديمة.' },
        { t: 'p', v: 'المبنى لم ينتهِ. القاعة الثامنة مخطط لها في الجهة الشمالية، وستُفتح حين تكفي المجموعة لتعبئتها. حتى ذلك الحين، الباب مغلق، وهذا مقصود: متحف ينمو أبطأ من المدينة التي تحيط به.' }
      ],
      en: [
        { t: 'p', v: 'The first drawing for MIDAD was made in 2019, and it was a drawing for one large building. It was never built. Not because of budget, but because a large building imposes a single route on the visitor: you enter, you walk, you leave.' },
        { t: 'p', v: 'The second decision was its exact opposite: seven small rooms, some no larger than an apartment, joined by an open courtyard. The visitor chooses the order, can step out at any moment and come back. In a hot city, a courtyard is not architectural decoration; it is function.' },
        { t: 'p', v: 'The walls are concrete poured in place, lime-washed white. Lime lets the wall breathe and gives a matte surface that absorbs light rather than reflecting it. That matters in Riyadh, where the light is not gentle.' },
        { t: 'q', v: 'Seven small rooms are better than one large one, because a museum is not a building but a distance between works.' },
        { t: 'p', v: 'The ceiling lifts only in room five, where the sculpture stands. Every other room is 4.2 metres high, which puts a work at eye level rather than above it. We tested six metres first, and the work looked small inside the space.' },
        { t: 'p', v: 'The light comes from high, angled openings, and no direct sun ever falls on a surface. In room seven, where the video is shown, all light can be shut out. It is the only room daylight does not enter.' },
        { t: 'p', v: 'The museum stands on ground that used to be a builder’s yard. Part of the old wall is kept in the courtyard, not as a monument but as a reference line: 2.8 metres, the same height as the first wall in the old city.' },
        { t: 'p', v: 'The building is not finished. An eighth room is planned on the north side, and will open when the collection is large enough to fill it. Until then the door stays closed, and that is deliberate: a museum that grows more slowly than the city around it.' }
      ]
    }
  }
];

ARTICLES.push(
  {
    id: 'a4',
    category: { ar: 'تصميم', en: 'Design' },
    title: { ar: 'سبع قاعات، سبع درجات من الضوء', en: 'Seven rooms, seven degrees of light' },
    excerpt: { ar: 'كيف تُصمَّم الإضاءة لعمل لا يجب أن يُرى كاملًا في المرة الأولى.', en: 'How you light a work that should not be seen whole the first time.' },
    author: { ar: 'فيصل الدوسري', en: 'Faisal al-Dosari' },
    date: { ar: '٢١ سبتمبر ٢٠٢٦', en: '21 September 2026' },
    read: { ar: '٤ دقائق قراءة', en: '4 min read' },
    body: {
      ar: [
        { t: 'p', v: 'في المتاحف، الإضاءة ليست مسألة رؤية بل مسألة كم. كل عمل يتحمّل قدرًا محدودًا من الضوء قبل أن يبدأ التلف، والميزانية تُحسب باللوكس في الساعة، لا بالشمعة.' },
        { t: 'p', v: 'الأعمال على الورق هي الأكثر حساسية: ٥٠ لوكس، أي ما يعادل ضوء غرفة نوم في ليلة مقمرة. هذا يعني أن القاعة السادسة يجب أن تكون داكنة أكثر من غيرها، وأن العين تحتاج نحو دقيقتين لتتكيّف عند الدخول.' },
        { t: 'q', v: 'العمل الذي يُرى كاملًا من الباب لا يحتاج إلى قاعة، بل إلى صورة.' },
        { t: 'p', v: 'في القاعة الثانية، حيث اللوحات الزيتية، المسموح ١٥٠ لوكس. لكن الرقم لا يحلّ المشكلة الجمالية: لوحة الحمصي الكبيرة تُقرأ بشكل مختلف إذا كان الضوء مسطحًا. لذلك جعلنا مصدر الضوء مائلًا ٣٠ درجة، ليظهر نسيج القماش.' },
        { t: 'p', v: 'القاعة السابعة مظلمة تمامًا، وفيها ثلاثة مقاعد خشبية لا أكثر. الفيديو مدته ٩ دقائق و٤٠ ثانية، والزائر الذي يدخل في المنتصف يفقد البداية. هذا ليس عيبًا في التصميم؛ الفيلم يعمل على حلقة، والدخول المتأخر هو التجربة الطبيعية.' },
        { t: 'p', v: 'أصعب قرار كان لون الجدران. الأبيض النقي يبدو نظيفًا في الصور ويقسو على الأعمال الورقية. اخترنا جيرًا أبيض بميل بسيط إلى الرمادي الدافئ، وهو لون لا يُلاحظ إلا عند مقارنته بورقة بيضاء.' },
        { t: 'p', v: 'قاعدة واحدة نتبعها: لا ضوء مباشر على سطح، ولا ظلّ ليد الزائر على العمل. لذلك كل الإضاءة من أعلى، ومائلة، وخارج مجال الوقوف.' }
      ],
      en: [
        { t: 'p', v: 'In museums, lighting is not a question of visibility but of quantity. Every work tolerates a limited amount of light before it starts to degrade, and the budget is counted in lux-hours, not candles.' },
        { t: 'p', v: 'Works on paper are the most sensitive: 50 lux, roughly a bedroom on a moonlit night. That means room six has to be darker than the others, and the eye needs about two minutes to adjust as you come in.' },
        { t: 'q', v: 'A work that can be seen whole from the doorway does not need a room, it needs a photograph.' },
        { t: 'p', v: 'In room two, where the oil paintings hang, 150 lux is allowed. But the number does not settle the aesthetic problem: al-Hamsi’s large canvas reads differently under flat light. So we set the source at 30 degrees, to bring up the weave of the canvas.' },
        { t: 'p', v: 'Room seven is entirely dark, with three wooden benches and nothing else. The video runs 9 minutes 40 seconds, and anyone who walks in halfway through misses the start. That is not a design flaw; the film loops, and arriving late is the normal experience.' },
        { t: 'p', v: 'The hardest decision was wall colour. Pure white looks clean in photographs and is harsh on paper. We chose a lime white with a slight lean to warm grey, a colour you only notice next to a sheet of white paper.' },
        { t: 'p', v: 'One rule holds throughout: no direct light on a surface, and no visitor’s hand shadow on a work. All light comes from above, at an angle, and from outside the standing zone.' }
      ]
    }
  },
  {
    id: 'a5',
    category: { ar: 'زيارة', en: 'Visit' },
    title: { ar: 'دليل الزائر الأول', en: 'A first visitor’s guide' },
    excerpt: { ar: 'ماذا تلبس، متى تأتي، وأين تجلس. كل ما نُسأل عنه في الاستقبال.', en: 'What to wear, when to come, where to sit. Everything we are asked at reception.' },
    author: { ar: 'فريق خدمات الزوار', en: 'Visitor services' },
    date: { ar: '٤ سبتمبر ٢٠٢٦', en: '4 September 2026' },
    read: { ar: '٣ دقائق قراءة', en: '3 min read' },
    body: {
      ar: [
        { t: 'p', v: 'الدخول إلى المجموعة مجاني. تذاكر المعارض المؤقتة تبدأ من ٦٠ ريالًا، وتُحجز عبر الموقع بحسب الوقت. الحجز ليس إلزاميًا، لكن في عطلة نهاية الأسبوع تُغلق بعض الفترات قبل الظهر.' },
        { t: 'p', v: 'المتحف مغلق يوم الاثنين. أفضل وقت للزيارة الهادئة هو الثلاثاء بين العاشرة والظهيرة: القاعات شبه فارغة، والضوء من الشمال ثابت.' },
        { t: 'p', v: 'لا يوجد زي رسمي. الحقيبة الكبيرة تُترك في الأمانات عند المدخل، والمظلات أيضًا. التصوير مسموح بدون فلاش في كل القاعات، إلا القاعة السابعة حيث الفيديو.' },
        { t: 'q', v: 'لا تبدأ بالقاعة الأولى. ابدأ بالفناء.' },
        { t: 'p', v: 'في الفناء مقاعد ظليلة ومقهى صغير يفتح مع المتحف. يمكنك الدخول والخروج كما تشاء في اليوم نفسه بتذكرة واحدة، وهذا مقصود: القاعات صغيرة، والزيارة على مراحل أفضل من زيارة واحدة طويلة.' },
        { t: 'p', v: 'للأطفال: ورشة السبت للأعمار ٦–١٢ سنة، والدخول مجاني لمن هم أقل من ١٢ سنة. عربة الأطفال مسموحة في كل القاعات، والمصاعد في الجهة الشمالية.' },
        { t: 'p', v: 'المواقف مجانية لساعتين، والمدخل من طريق الملك فهد. أقرب محطة مترو على بعد ٨ دقائق سيرًا.' }
      ],
      en: [
        { t: 'p', v: 'Entry to the collection is free. Temporary exhibition tickets start at 60 SAR and are booked online by time slot. Booking is not compulsory, but at weekends some slots close before noon.' },
        { t: 'p', v: 'The museum is closed on Mondays. The quietest time is Tuesday between ten and noon: the rooms are almost empty and the north light is steady.' },
        { t: 'p', v: 'There is no dress code. Large bags and umbrellas go in the lockers at the entrance. Photography without flash is allowed in every room except room seven, where the video is shown.' },
        { t: 'q', v: 'Do not start in room one. Start in the courtyard.' },
        { t: 'p', v: 'The courtyard has shaded seating and a small café that opens with the museum. One ticket lets you come and go through the day, which is deliberate: the rooms are small, and a visit in stages beats one long one.' },
        { t: 'p', v: 'For children: a Saturday workshop for ages 6 to 12, and free entry under 12. Prams are welcome in every room, and the lifts are on the north side.' },
        { t: 'p', v: 'Parking is free for two hours, with the entrance on King Fahd Road. The nearest metro station is an eight-minute walk.' }
      ]
    }
  }
);
