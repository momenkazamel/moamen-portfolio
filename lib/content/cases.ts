import type { Locale } from "@/lib/i18n";

export type CaseCopy = {
  title: string;
  metaTitle: string;
  description: string;
  client: string;
  goal: string;
  role: string[];
  sections: { title: string; body: string[] }[];
  deliverables: string[];
  result?: string;
};

export type CaseStudy = {
  slug: string;
  /** Video file name in editing-data / work-data. */
  work: string;
  year: string;
  tools: string[];
  services: string[];
  copy: Record<Locale, CaseCopy>;
};

/**
 * Finished work only. Clients are described, not named, the same way the home
 * page already shows them. A result appears only when a file backs it (the
 * 7M+ figure comes from the CV and the original post).
 */
export const cases: CaseStudy[] = [
  {
    slug: "before-the-first-sip-ai-commercial",
    work: "first-sip",
    year: "2026",
    tools: ["AI video generation", "Adobe Premiere Pro"],
    services: ["ai-video-production", "commercial-video-production"],
    copy: {
      en: {
        title: "Before the First Sip: an AI coffee commercial",
        metaTitle: "AI Coffee Commercial with 7M+ Views: Case Study | Moamen Kazamel",
        description:
          "How an AI-generated coffee commercial passed 7 million organic views: the idea, the production and the edit, by Moamen Kazamel at AiBrush Studio.",
        client: "Made while I was AI media creator at AiBrush Studio (Sweden, remote)",
        goal: "Get people to stop for a coffee ad in a feed full of coffee ads, without a filming budget.",
        role: ["Concept", "Prompting and direction", "AI production", "Editing", "Publishing and performance review"],
        sections: [
          {
            title: "The idea",
            body: [
              "A cup of coffee is ordinary, so filming the cup is the least interesting choice. The film goes the other way and imagines the enormous effort hidden behind it. The viewer is watching something epic before understanding that it's about a morning drink.",
              "That gap between the scale of the picture and the size of the subject is what holds attention. The reveal only works because the opening doesn't explain itself.",
            ],
          },
          {
            title: "The production",
            body: [
              "Every shot is AI-generated. The work was in making separate generations belong to the same film: the same world, similar light, and movement that continues from one shot to the next.",
              "Then came a normal edit. Weak shots were cut, the pace was set by hand, and the film ended before the idea could wear out.",
            ],
          },
          {
            title: "What I'd repeat",
            body: [
              "Start from a contradiction, not from a tool. The question was never what the AI could generate. It was what nobody expects to see in a coffee ad.",
            ],
          },
        ],
        deliverables: ["Vertical commercial for Instagram"],
        result: "More than 7 million organic views on Instagram.",
      },
      ar: {
        title: "قبل أول رشفة: إعلان قهوة بالذكاء الاصطناعي",
        metaTitle: "إعلان قهوة بالذكاء الاصطناعي تخطى 7 ملايين مشاهدة | مؤمن قزامل",
        description:
          "كيف تخطى إعلان قهوة مولّد بالذكاء الاصطناعي 7 ملايين مشاهدة: الفكرة والإنتاج والمونتاج، من عمل مؤمن قزامل في AiBrush Studio.",
        client: "أُنتج أثناء عملي صانع محتوى بالذكاء الاصطناعي في AiBrush Studio (السويد، عن بُعد)",
        goal: "أن يتوقف الناس عند إعلان قهوة وسط عشرات إعلانات القهوة، من غير ميزانية تصوير.",
        role: ["الفكرة", "كتابة البرومبت والإخراج", "إنتاج بالذكاء الاصطناعي", "المونتاج", "النشر ومتابعة الأداء"],
        sections: [
          {
            title: "الفكرة",
            body: [
              "فنجان القهوة شيء عادي، فتصوير الفنجان هو أقل الاختيارات إثارة. لذلك يسير الفيلم في الاتجاه العكسي ويتخيّل المجهود الهائل المختبئ خلفه. يشاهد المتفرج شيئًا ملحميًا قبل أن يفهم أنه عن مشروب الصباح.",
              "المسافة بين ضخامة الصورة وبساطة الموضوع هي ما يحافظ على الانتباه، والكشف ينجح لأن الافتتاحية لا تشرح نفسها.",
            ],
          },
          {
            title: "الإنتاج",
            body: [
              "كل اللقطات مولّدة بالذكاء الاصطناعي. كان العمل الحقيقي أن تنتمي لقطات منفصلة إلى فيلم واحد: العالم نفسه، وإضاءة متقاربة، وحركة تكمل من لقطة إلى التالية.",
              "ثم جاء مونتاج عادي: حذف اللقطات الضعيفة، وضبط الإيقاع يدويًا، وإنهاء الفيلم قبل أن تُستهلك الفكرة.",
            ],
          },
          {
            title: "ما سأكرره",
            body: ["البداية من مفارقة لا من أداة. لم يكن السؤال ماذا يستطيع الذكاء الاصطناعي أن يولّد، بل ما الذي لا يتوقعه أحد في إعلان قهوة."],
          },
        ],
        deliverables: ["إعلان رأسي لإنستجرام"],
        result: "أكثر من 7 ملايين مشاهدة على إنستجرام من غير إعلان ممول.",
      },
    },
  },
  {
    slug: "medical-lab-offer-reel",
    work: "biolab-genetic-fitness",
    year: "2026",
    tools: ["Adobe Premiere Pro", "Adobe After Effects", "AI B-roll"],
    services: ["commercial-video-production", "short-form-video-editing", "motion-graphics"],
    copy: {
      en: {
        title: "A 30-second offer reel for a Saudi medical lab",
        metaTitle: "Medical Lab Offer Reel in Arabic: Case Study | Moamen Kazamel",
        description:
          "Turning nearly two minutes of a specialist talking to camera into a 30-second Arabic offer reel that follows a Saudi medical lab's brand guidelines.",
        client: "A medical laboratory in Saudi Arabia",
        goal: "Explain a genetic fitness test and its offer in half a minute, with the lab's own specialist as the face of it.",
        role: ["Editing", "Motion graphics", "Colour", "Audio clean-up", "Sound design"],
        sections: [
          {
            title: "The starting point",
            body: [
              "The footage was one vertical recording of just under two minutes, with the specialist repeating some lines in several takes and a constant noise under the voice. The final reel had to be 30 seconds.",
              "So the first job was choosing: the clearest take of each sentence, then removing every sentence the offer could live without. The noise was cleaned before any sound effect was added.",
            ],
          },
          {
            title: "Designing inside a brand book",
            body: [
              "The lab has a detailed guideline, with its own Arabic typeface, colour values, a molecule pattern and strict logo rules. All titles, captions and graphics were built from it.",
              "One problem only showed up on screen. White captions disappeared against the specialist's white coat. Moving them would have covered the face, so the captions sit on solid shapes in the brand colours instead.",
            ],
          },
          {
            title: "What the notes changed",
            body: [
              "After the first version, the opening moved to the specialist's own footage instead of an illustrative shot, the picture became darker and less saturated so the coat kept its detail, and B-roll was limited to two or three seconds and only where it showed fitness or the body's response.",
              "Those notes made the reel better. In medical content, the person is the proof, and graphics should support them without competing.",
            ],
          },
        ],
        deliverables: ["30-second 9:16 reel", "Arabic captions in the brand's type and colours", "Cleaned voice and original sound effects"],
      },
      ar: {
        title: "ريل عرض في 30 ثانية لمختبر طبي سعودي",
        metaTitle: "ريل إعلاني لمختبر طبي سعودي: دراسة حالة | مؤمن قزامل",
        description:
          "تحويل تسجيل من دقيقتين تقريبًا لأخصائي أمام الكاميرا إلى ريل عرض عربي مدته 30 ثانية، مطابق لدليل هوية مختبر طبي سعودي.",
        client: "مختبر طبي في السعودية",
        goal: "شرح فحص اللياقة الجيني وعرضه في نصف دقيقة، بوجه أخصائي المختبر نفسه.",
        role: ["المونتاج", "الموشن جرافيك", "التلوين", "تنظيف الصوت", "تصميم الصوت"],
        sections: [
          {
            title: "نقطة البداية",
            body: [
              "كان التصوير تسجيلًا رأسيًا واحدًا أقل من دقيقتين، يكرر فيه الأخصائي بعض الجمل أكثر من مرة، مع ضوضاء ثابتة تحت الصوت. والمطلوب ريل من 30 ثانية.",
              "لذلك كانت الخطوة الأولى هي الاختيار: أوضح إعادة لكل جملة، ثم حذف كل جملة يستغني عنها العرض. ونُظفت الضوضاء قبل إضافة أي مؤثر صوتي.",
            ],
          },
          {
            title: "التصميم داخل دليل الهوية",
            body: [
              "للمختبر دليل مفصّل: خط عربي خاص ودرجات ألوان ونمط جزيئات وقواعد صارمة للوجو. بُنيت منه كل العناوين والكابشن والجرافيك.",
              "ظهرت مشكلة واحدة على الشاشة فقط: الكابشن الأبيض يختفي فوق المعطف الأبيض. تحريكه كان سيغطي الوجه، فوضعته على أشكال مصمتة بألوان البراند.",
            ],
          },
          {
            title: "ما غيّرته الملاحظات",
            body: [
              "بعد النسخة الأولى انتقلت الافتتاحية إلى لقطة الأخصائي نفسه بدل لقطة توضيحية، وصارت الصورة أغمق وأقل تشبعًا ليحتفظ المعطف بتفاصيله، واقتصر الـB-roll على ثانيتين أو ثلاث وفقط حين يعرض اللياقة أو استجابة الجسم.",
              "هذه الملاحظات حسّنت الريل. في المحتوى الطبي الشخص هو الدليل، والجرافيك يدعمه ولا ينافسه.",
            ],
          },
        ],
        deliverables: ["ريل 9:16 مدته 30 ثانية", "كابشن عربي بخط البراند وألوانه", "صوت منظّف ومؤثرات صوتية أصلية"],
      },
    },
  },
  {
    slug: "abu-dhabi-real-estate-investigation",
    work: "realestate-abu-dhabi",
    year: "2026",
    tools: ["Adobe Premiere Pro", "Adobe After Effects"],
    services: ["real-estate-video-editing", "youtube-video-editing", "motion-graphics"],
    copy: {
      en: {
        title: "A 16-minute real estate investigation in Abu Dhabi",
        metaTitle: "Abu Dhabi Real Estate YouTube Episode: Case Study | Moamen Kazamel",
        description:
          "Editing a 16-minute Arabic real estate episode about Abu Dhabi: on-location presenting, news archive, sales-figure graphics and drone shots in one story.",
        client: "An Arabic real estate host on YouTube",
        goal: "Keep a viewer interested through 16 minutes of market information, and leave them with a clear picture of it.",
        role: ["Editing", "Motion graphics", "Data graphics", "Sound design"],
        sections: [
          {
            title: "An investigation, not a tour",
            body: [
              "The material came from different worlds: the host presenting on location, news-style archive, sales figures and drone shots. Put in the order they were recorded, they'd feel like separate videos.",
              "The episode is cut like an investigation instead. Each part answers a question and opens the next, so the archive and numbers arrive as evidence when the viewer already wants them.",
            ],
          },
          {
            title: "The rule for every shot",
            body: [
              "Each B-roll shot, zoom, card and sound effect has to serve the exact sentence being said. When the host talks about returns or payment plans, a random skyline is filler, so the screen shows the figure, the place or the document instead.",
              "Before delivery, the episode is checked shot by shot against the transcript with that single question: why is this picture here, on this sentence?",
            ],
          },
          {
            title: "Numbers you can read",
            body: [
              "Sales figures are animated in the order the host explains them, and they stay long enough to be read. One number at a time is slower to design and much faster to understand.",
            ],
          },
        ],
        deliverables: ["16-minute YouTube episode in 16:9", "Animated sales-figure and price graphics", "Mixed voice, music and sound effects"],
      },
      ar: {
        title: "تحقيق عقاري في 16 دقيقة عن أبوظبي",
        metaTitle: "حلقة يوتيوب عقارية عن أبوظبي: دراسة حالة | مؤمن قزامل",
        description:
          "مونتاج حلقة عقارية عربية مدتها 16 دقيقة عن أبوظبي: تقديم من الموقع وأرشيف إخباري وجرافيك أرقام مبيعات ولقطات درون في قصة واحدة.",
        client: "مقدّم محتوى عقاري عربي على يوتيوب",
        goal: "أن يتابع المشاهد 16 دقيقة من معلومات السوق ويخرج منها بصورة واضحة.",
        role: ["المونتاج", "الموشن جرافيك", "جرافيك البيانات", "تصميم الصوت"],
        sections: [
          {
            title: "تحقيق وليس جولة",
            body: [
              "جاءت المادة من عوالم مختلفة: المقدّم في الموقع، وأرشيف إخباري، وأرقام مبيعات، ولقطات درون. ولو رُتبت كما صُوّرت لبدت فيديوهات منفصلة.",
              "لذلك بُنيت الحلقة كتحقيق: كل جزء يجيب عن سؤال ويفتح التالي، فيصل الأرشيف والأرقام كدليل في اللحظة التي ينتظرها المشاهد.",
            ],
          },
          {
            title: "قاعدة كل لقطة",
            body: [
              "كل لقطة B-roll وزووم وكارت ومؤثر صوتي يجب أن يخدم الجملة التي تُقال. حين يتحدث المقدّم عن العائد أو خطة الدفع، تكون لقطة أبراج عشوائية حشوًا، فتعرض الشاشة الرقم أو المكان أو المستند.",
              "وقبل التسليم تُراجع الحلقة لقطة بلقطة على التفريغ بسؤال واحد: لماذا هذه الصورة هنا، على هذه الجملة؟",
            ],
          },
          {
            title: "أرقام تُقرأ",
            body: ["تتحرك أرقام المبيعات بترتيب شرح المقدّم، وتبقى مدة تكفي لقراءتها. رقم واحد في كل مرة أبطأ في التصميم، لكنه أسرع كثيرًا في الفهم."],
          },
        ],
        deliverables: ["حلقة يوتيوب 16:9 مدتها 16 دقيقة", "جرافيك متحرك للمبيعات والأسعار", "مكساج للصوت والموسيقى والمؤثرات"],
      },
    },
  },
  {
    slug: "render-to-reality-interior-reel",
    work: "zad-render-to-place",
    year: "2026",
    tools: ["Adobe Premiere Pro", "Adobe After Effects", "AI transitions"],
    services: ["real-estate-video-editing", "short-form-video-editing"],
    copy: {
      en: {
        title: "From render to reality: a 22-second interior design reel",
        metaTitle: "Render-to-Reality Interior Reel: Case Study | Moamen Kazamel",
        description:
          "A 22-second reel for an interior design studio in which a printed render held up on site turns into the finished room, with Arabic titles on each reveal.",
        client: "An interior design studio",
        goal: "Show that what the client approves on paper is what gets built.",
        role: ["Editing", "AI transitions", "Animated Arabic titles"],
        sections: [
          {
            title: "One promise, one movement",
            body: [
              "Interior studios all post finished rooms. What a future client worries about is whether the real room will look like the render. So the reel is built on that comparison and nothing else.",
              "A hand holds the printed render in the empty site, lined up with the real walls, and the paper dissolves into the finished space. The viewer sees the promise and the proof in the same frame.",
            ],
          },
          {
            title: "Making the match believable",
            body: [
              "The effect depends on alignment. Edges, perspective and light in the render and the room have to meet at the moment of the change, or the eye reads it as a filter. AI was used for the transition itself, and the timing and titles were built by hand.",
              "The Arabic titles appear with each reveal, not before it, so the text confirms what the viewer has just noticed.",
            ],
          },
        ],
        deliverables: ["22-second 9:16 reel", "Animated Arabic titles"],
      },
      ar: {
        title: "من الرندر للواقع: ريل تصميم داخلي في 22 ثانية",
        metaTitle: "ريل تصميم داخلي من الرندر للواقع: دراسة حالة | مؤمن قزامل",
        description:
          "ريل مدته 22 ثانية لاستوديو تصميم داخلي: رندر مطبوع مرفوع في الموقع يتحول إلى الغرفة بعد التنفيذ، وعناوين عربية مع كل كشف.",
        client: "استوديو تصميم داخلي",
        goal: "إثبات أن ما يعتمده العميل على الورق هو ما يُنفَّذ.",
        role: ["المونتاج", "انتقالات بالذكاء الاصطناعي", "عناوين عربية متحركة"],
        sections: [
          {
            title: "وعد واحد وحركة واحدة",
            body: [
              "كل استوديوهات الديكور تنشر الغرف بعد التنفيذ. أما ما يقلق العميل الجديد فهو: هل ستشبه الغرفة الحقيقية الرندر؟ لذلك بُني الريل على هذه المقارنة وحدها.",
              "يد ترفع الرندر المطبوع داخل الموقع الفارغ، مضبوطًا على الجدران الحقيقية، ثم تذوب الورقة في المكان بعد التنفيذ. يرى المشاهد الوعد والدليل في الكادر نفسه.",
            ],
          },
          {
            title: "تطابق يصدّقه المشاهد",
            body: [
              "نجاح الحركة يعتمد على المحاذاة. الحواف والمنظور والإضاءة في الرندر والغرفة يجب أن تلتقي لحظة التحول، وإلا قرأتها العين كفلتر. استُخدم الذكاء الاصطناعي في الانتقال نفسه، أما التوقيت والعناوين فعمل يدوي.",
              "وتظهر العناوين العربية مع كل كشف لا قبله، ليؤكد النص ما لاحظه المشاهد للتو.",
            ],
          },
        ],
        deliverables: ["ريل 9:16 مدته 22 ثانية", "عناوين عربية متحركة"],
      },
    },
  },
  {
    slug: "ronaldo-football-documentary",
    work: "football-doc-ronaldo",
    year: "2026",
    tools: ["Adobe Premiere Pro", "Adobe After Effects", "Adobe Photoshop"],
    services: ["documentary-video-production", "youtube-video-editing", "motion-graphics"],
    copy: {
      en: {
        title: "An 11-minute Arabic football documentary about Ronaldo",
        metaTitle: "Arabic Football Documentary Editing: Case Study | Moamen Kazamel",
        description:
          "Editing an 11-minute Arabic YouTube documentary on Ronaldo from voice-over, archive and statistics, with captions and kinetic type synced word for word.",
        client: "An Arabic football channel on YouTube",
        goal: "Hold attention for 11 minutes with a voice-over and archive, and no presenter on screen.",
        role: ["Editing", "Motion graphics", "Captions", "Sound design"],
        sections: [
          {
            title: "The voice is the timeline",
            body: [
              "With no presenter, the voice-over carries the film, so it was laid down first and everything else was timed to it. Cuts, captions and graphics land on the word they belong to, not a beat before or after.",
              "At 11 minutes, small delays add up. A statistic that appears half a second late makes the viewer read and listen to two different things.",
            ],
          },
          {
            title: "Type that does the acting",
            body: [
              "Kinetic typography takes the place a presenter's face would have. Important words grow, names arrive with the player, and quiet passages are left almost empty so the next one has weight.",
              "Arabic needs its own treatment here. Words are animated whole or by line, because splitting Arabic letter by letter breaks the joins.",
            ],
          },
          {
            title: "Archive and statistics",
            body: ["Archive footage gives the story its time and place, and statistic graphics give it an argument. They alternate, so the film never stays in one texture for long."],
          },
        ],
        deliverables: ["11-minute YouTube documentary in 16:9", "Word-synced Arabic captions", "Statistics and title graphics"],
      },
      ar: {
        title: "وثائقي كروي عربي في 11 دقيقة عن رونالدو",
        metaTitle: "مونتاج وثائقي كرة قدم عربي: دراسة حالة | مؤمن قزامل",
        description:
          "مونتاج وثائقي يوتيوب عربي مدته 11 دقيقة عن رونالدو من تعليق صوتي وأرشيف وإحصائيات، بكابشن وتايبوجرافي متزامنين كلمة بكلمة.",
        client: "قناة كرة قدم عربية على يوتيوب",
        goal: "الحفاظ على انتباه المشاهد 11 دقيقة بتعليق صوتي وأرشيف، من غير مقدّم على الشاشة.",
        role: ["المونتاج", "الموشن جرافيك", "الكابشن", "تصميم الصوت"],
        sections: [
          {
            title: "الصوت هو التايملاين",
            body: [
              "من غير مقدّم، يحمل التعليق الصوتي الفيلم كله، لذلك وُضع أولًا وضُبط عليه كل شيء. القطعات والكابشن والجرافيك تصل مع الكلمة التي تخصها، لا قبلها ولا بعدها.",
              "في 11 دقيقة تتراكم التأخيرات الصغيرة. الإحصائية التي تتأخر نصف ثانية تجعل المشاهد يقرأ شيئًا ويسمع شيئًا آخر.",
            ],
          },
          {
            title: "كتابة تؤدي دور الممثل",
            body: [
              "التايبوجرافي المتحرك يأخذ مكان وجه المقدّم. الكلمات المهمة تكبر، والأسماء تصل مع اللاعب، والمقاطع الهادئة تُترك شبه فارغة ليكون لما بعدها وزن.",
              "والعربية تحتاج معاملة خاصة: تتحرك الكلمات كاملة أو بالسطر، لأن تقطيع الحروف يكسر اتصالها.",
            ],
          },
          {
            title: "الأرشيف والإحصائيات",
            body: ["لقطات الأرشيف تعطي القصة زمانها ومكانها، وجرافيك الإحصائيات يعطيها الحجة. يتبادلان الظهور حتى لا يبقى الفيلم على ملمس واحد طويلًا."],
          },
        ],
        deliverables: ["وثائقي يوتيوب 16:9 مدته 11 دقيقة", "كابشن عربي متزامن بالكلمة", "جرافيك إحصائيات وعناوين"],
      },
    },
  },
];

export const getCase = (slug: string) => cases.find((c) => c.slug === slug);
