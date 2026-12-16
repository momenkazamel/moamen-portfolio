import type { Locale } from "@/lib/i18n";

export type ServiceCopy = {
  h1: string;
  /** <title>, unique per page */
  title: string;
  description: string;
  /** One-sentence answer to "what is this and who does it". */
  lead: string;
  intro: string[];
  forWho: string[];
  deliverables: string[];
  process: { title: string; text: string }[];
  /** What moves the price and the schedule, with no invented numbers. */
  factors: string[];
  tools: string;
  faq: { q: string; a: string }[];
  whatsapp: string;
};

export type Service = {
  slug: string;
  /** Video file names from editing-data / work-data. */
  work: string[];
  cases: string[];
  episodes?: string[];
  related: string[];
  copy: { en: ServiceCopy; ar?: ServiceCopy };
};

export const services: Service[] = [
  {
    slug: "video-editing",
    work: ["realestate-abu-dhabi", "football-doc-united-youth", "deutsch-kurs-ep01", "biolab-genetic-fitness"],
    cases: ["abu-dhabi-real-estate-investigation", "medical-lab-offer-reel"],
    related: ["youtube-video-editing", "short-form-video-editing", "motion-graphics"],
    copy: {
      en: {
        h1: "Freelance video editing from Egypt, for clients anywhere",
        title: "Freelance Video Editor in Egypt for Remote Projects | Moamen Kazamel",
        description:
          "Hire a freelance video editor in Egypt for YouTube episodes, courses, reels and brand videos in Arabic or English. One editor from raw footage to final export.",
        lead: "I'm Moamen Kazamel, a freelance video editor based in Egypt. You send raw footage, I send back a finished video: cut, graphics, captions, colour and sound, done by one person.",
        intro: [
          "Most video problems are decided before any effect is added: which take to keep, what to say first, where a viewer would leave. That is where I spend the first part of every job. Graphics, music and transitions come after the story already works as a plain cut.",
          "Working with one editor instead of a chain of people also keeps a series consistent. The fonts, the caption style, the pace and the sound level of episode ten match episode one, because the same person built both.",
        ],
        forWho: [
          "YouTube hosts and presenters who record regularly and need a steady editor",
          "Teachers and course creators with long recordings",
          "Companies that need product, offer or brand videos",
          "Agencies that need an Arabic-speaking editor on their team for a project",
        ],
        deliverables: [
          "Finished video in the sizes you publish: 16:9, 9:16 or 1:1",
          "Animated titles and on-screen captions in Arabic, English or both",
          "Cleaned, levelled dialogue with music and sound effects that fit the scene",
          "Colour correction and a consistent look across the series",
          "Project files when that is agreed in the quote",
        ],
        process: [
          { title: "Send the material", text: "A Drive link to the footage, one or two videos whose style you like, and where the video will be published." },
          { title: "Agree on scope", text: "I reply with what the job includes, the price and the delivery date. Nothing starts before you approve it." },
          { title: "First cut", text: "You see the story and the pacing before the detailed graphics are built, when changes are still easy." },
          { title: "Finish and deliver", text: "Graphics, captions, colour and sound, then your notes, then the final export." },
        ],
        factors: [
          "Length of the raw footage, not only the length of the final video",
          "Number of cameras and how clean the audio is",
          "How much motion graphics the video needs",
          "One video or a monthly package",
          "Rush delivery",
        ],
        tools: "Adobe Premiere Pro for editing, After Effects for motion, Photoshop for stills and cut-outs.",
        faq: [
          { q: "Can you work with clients outside Egypt?", a: "Yes. The work is remote: footage arrives through Google Drive, notes happen on WhatsApp or email. I have worked with clients in Saudi Arabia, the UAE, Lebanon, the UK, France, Sweden and India." },
          { q: "Do you take single videos or only monthly work?", a: "Both. A single video is a good way to test the fit. Monthly packages suit channels and brands that publish every week." },
          { q: "What do you need to give me a price?", a: "One raw clip, the length you want, the platform, and an example of a video you like. You get a quote within 24 hours." },
        ],
        whatsapp: "Hi Moamen, I need a freelance video editor. My project is: ",
      },
      ar: {
        h1: "مونتير فيديو فريلانسر في مصر",
        title: "مونتير فيديو محترف في مصر للعمل عن بُعد | مؤمن قزامل",
        description:
          "مونتير فيديو فريلانسر في مصر لحلقات يوتيوب والدورات والريلز وفيديوهات الشركات. مونتاج وموشن جرافيك وكابشن وصوت مع شخص واحد من الخام للتسليم.",
        lead: "أنا مؤمن قزامل، مونتير فيديو فريلانسر من مصر. ترسل التصوير الخام، ويصلك فيديو جاهز للنشر: قصّ وجرافيك وكابشن وتلوين وصوت، من شخص واحد.",
        intro: [
          "أغلب مشاكل الفيديو تُحل قبل إضافة أي مؤثر: أي لقطة نحتفظ بها، وبماذا نبدأ، وأين قد يملّ المشاهد. لذلك أبدأ بالقصة والإيقاع، ثم يأتي الجرافيك والموسيقى بعد أن يستقيم المونتاج والإيقاع وحدهما.",
          "والعمل مع مونتير واحد يحافظ على شكل السلسلة. الخطوط وأسلوب الكابشن والإيقاع ومستوى الصوت في الحلقة العاشرة تطابق الأولى، لأن الشخص نفسه عمل عليها كلها.",
        ],
        forWho: [
          "مقدّمو يوتيوب الذين يصوّرون باستمرار ويحتاجون مونتيرًا ثابتًا",
          "المدرّسون وصنّاع الدورات أصحاب التسجيلات الطويلة",
          "الشركات التي تحتاج فيديو لمنتج أو عرض أو تعريف بالشركة",
          "الوكالات التي تحتاج مونتيرًا عربيًا ضمن فريقها",
        ],
        deliverables: [
          "فيديو نهائي بالمقاسات التي تنشر بها: 16:9 أو 9:16 أو 1:1",
          "عناوين متحركة وكابشن على الشاشة بالعربية أو الإنجليزية أو كلتيهما",
          "صوت منظّف ومتوازن، مع موسيقى ومؤثرات تناسب المشهد",
          "تصحيح ألوان وشكل موحّد للسلسلة",
          "ملفات المشروع إذا اتفقنا عليها في عرض السعر",
        ],
        process: [
          { title: "ترسل المادة", text: "رابط Drive للتصوير، وفيديو أو اثنان يعجبك أسلوبهما، والمنصة التي ستنشر عليها." },
          { title: "نتفق على التفاصيل", text: "أرد عليك بما يشمله العمل والسعر وموعد التسليم، ولا أبدأ قبل موافقتك." },
          { title: "القطع الأول", text: "ترى القصة والإيقاع قبل بناء الجرافيك التفصيلي، حين يكون التعديل سهلًا." },
          { title: "التشطيب والتسليم", text: "الجرافيك والكابشن والألوان والصوت، ثم ملاحظاتك، ثم النسخة النهائية." },
        ],
        factors: [
          "مدة التصوير الخام، وليس مدة الفيديو النهائي فقط",
          "عدد الكاميرات وجودة الصوت",
          "كمية الموشن جرافيك المطلوبة",
          "فيديو واحد أم باقة شهرية",
          "التسليم المستعجل",
        ],
        tools: "Adobe Premiere Pro للمونتاج، وAfter Effects للموشن، وPhotoshop للصور وقص العناصر.",
        faq: [
          { q: "هل تعمل مع عملاء خارج مصر؟", a: "نعم، العمل كله عن بُعد: الملفات عبر Google Drive والملاحظات على واتساب أو الإيميل. عملت مع عملاء في السعودية والإمارات ولبنان وبريطانيا وفرنسا والسويد والهند." },
          { q: "هل تقبل فيديو واحدًا أم الباقات الشهرية فقط؟", a: "الاثنان. الفيديو الواحد تجربة جيدة قبل الاتفاق الطويل، والباقة الشهرية أنسب لمن ينشر كل أسبوع." },
          { q: "ماذا تحتاج لتعطيني سعرًا؟", a: "مقطع خام واحد، والمدة المطلوبة، والمنصة، ومثال لفيديو يعجبك. يصلك عرض السعر خلال 24 ساعة." },
        ],
        whatsapp: "أهلًا مؤمن، أحتاج مونتير فيديو. تفاصيل المشروع: ",
      },
    },
  },
  {
    slug: "arabic-video-editing",
    work: ["football-doc-ronaldo", "realestate-sharjah", "football-reel", "vocab-unit-one"],
    cases: ["ronaldo-football-documentary"],
    related: ["video-editing", "youtube-video-editing", "short-form-video-editing"],
    copy: {
      en: {
        h1: "Arabic video editing by a native speaker",
        title: "Arabic Video Editor for Brands, Channels & Agencies | Moamen Kazamel",
        description:
          "Native Arabic video editor for companies and channels that publish in Arabic: correct captions, right-to-left titles, dialect-aware cuts and bilingual versions.",
        lead: "If your video speaks Arabic and your team doesn't, the edit needs someone who understands every sentence. I'm a native Arabic speaker, and I work with clients in English.",
        intro: [
          "Arabic breaks in predictable ways when the editor can't read it. Letters come out disconnected or reversed, captions split a phrase in the wrong place, and cuts land in the middle of a thought. Viewers notice within seconds.",
          "I edit by meaning: the cut follows the sentence, the caption breaks where a speaker would breathe, and the highlighted word is the one that carries the point. Automatic transcripts of Egyptian and Gulf speech are only a first draft, so I check the words against the audio by ear.",
        ],
        forWho: [
          "International brands launching in Egypt, Saudi Arabia or the UAE",
          "Agencies that need Arabic versions of an existing campaign",
          "YouTube channels with Arabic presenters or voice-over",
          "Teachers and course makers who mix Arabic with another language",
        ],
        deliverables: [
          "Arabic captions checked against the audio, burned in or as an SRT file",
          "Right-to-left titles with fonts designed for Arabic",
          "Bilingual on-screen text, such as Arabic with English or German",
          "Arabic and English versions of the same video with matching design",
        ],
        process: [
          { title: "Brief in English or Arabic", text: "Tell me the audience and the country. Egyptian colloquial, Gulf Arabic and formal Arabic each need different wording on screen." },
          { title: "Transcript first", text: "I transcribe the audio, correct it, and mark the sentences worth keeping. You can review the meaning in English before the cut is final." },
          { title: "Edit and captions", text: "The cut, titles and captions are built together, so text never covers a face or fights the graphics." },
          { title: "Language check", text: "A last read of every word on screen, apart from the design review." },
        ],
        factors: [
          "Minutes of speech to transcribe and correct",
          "One language on screen or two",
          "Whether a translated version is needed",
          "Amount of animated text",
        ],
        tools: "Premiere Pro and After Effects with proper Arabic shaping, plus local speech-to-text for the first transcript draft.",
        faq: [
          { q: "Can I give notes in English on an Arabic video?", a: "Yes. I can send a transcript with the meaning in English and timecodes, so you can comment without reading Arabic." },
          { q: "Which dialects do you understand?", a: "Egyptian is my own, and I regularly edit content made for Gulf audiences. Tell me the dialect early so the on-screen wording matches it." },
          { q: "Can you add Arabic captions to a video that's already finished?", a: "Yes, if you can send a clean version without burned-in text. Otherwise the new captions have to work around the old ones." },
        ],
        whatsapp: "Hi Moamen, I need an Arabic video edited. Details: ",
      },
    },
  },
  {
    slug: "youtube-video-editing",
    work: ["football-doc-ronaldo", "documentary-ep097", "realestate-sharjah", "deutsch-kurs-ep01"],
    cases: ["ronaldo-football-documentary", "abu-dhabi-real-estate-investigation"],
    related: ["documentary-video-production", "motion-graphics", "short-form-video-editing"],
    copy: {
      en: {
        h1: "YouTube video editing for long-form channels",
        title: "YouTube Video Editor for Arabic & English Channels | Moamen Kazamel",
        description:
          "Long-form YouTube editing for Arabic and English channels: openings, structure, motion graphics, captions and sound for episodes of 10 to 25 minutes.",
        lead: "I edit full YouTube episodes, not just the highlights: documentaries, explainers, on-location series and lessons, usually between 10 and 25 minutes.",
        intro: [
          "A long video is lost in the first half minute or in the slow stretch in the middle. So I start by finding the strongest sentence in the recording, build the opening from it, and then check each section: does it move the story, or does it only repeat the one before?",
          "Graphics on YouTube have a job. A number needs a chart, a place needs a map, a name needs a face. If a shot doesn't explain the sentence being said, I take it out.",
        ],
        forWho: [
          "Hosts who talk to camera and need structure around the talk",
          "Documentary and explainer channels with a voice-over",
          "Educational channels that turn a long recording into a clear lesson",
          "Channels that also want shorts cut from each episode",
        ],
        deliverables: [
          "Full episode in 16:9, ready to upload",
          "Opening built from the strongest moment in the recording",
          "Chapter cards, maps, data graphics and captions where they help",
          "B-roll selected, or generated when no real footage exists",
          "Thumbnail and vertical shorts from the same episode, if included in the quote",
        ],
        process: [
          { title: "Watch everything", text: "I go through the whole recording, mark the best takes and note where the presenter repeats or stumbles." },
          { title: "Structure", text: "The order of ideas and the opening are settled before any graphic is made." },
          { title: "Build the episode", text: "Cut, graphics, B-roll, captions, music and sound, section by section." },
          { title: "Set the template", text: "From the second episode, titles and graphics reuse the channel's own system, so episodes get faster and stay consistent." },
        ],
        factors: [
          "Final length and hours of raw recording",
          "Talking head only, or maps, data and archive",
          "How many episodes a month",
          "Whether shorts and thumbnails are included",
        ],
        tools: "Premiere Pro, After Effects and Photoshop. AI-generated B-roll only where real footage doesn't exist.",
        faq: [
          { q: "Do you edit Arabic and English channels?", a: "Both. My work includes an Arabic football documentary, an English one about Manchester United's academy, and a German-language course." },
          { q: "Can you keep my channel's existing style?", a: "Yes. Send two or three episodes you're happy with and I match the fonts, pace and graphics before suggesting any change." },
          { q: "Can you guarantee more views?", a: "No editor can. I can make the opening clearer, the pacing tighter and the graphics more useful. Topic, title and consistency matter just as much." },
        ],
        whatsapp: "Hi Moamen, I need an editor for my YouTube channel: ",
      },
      ar: {
        h1: "مونتاج فيديوهات يوتيوب الطويلة",
        title: "مونتير فيديوهات يوتيوب للقنوات العربية والإنجليزية | مؤمن قزامل",
        description:
          "مونتاج حلقات يوتيوب الطويلة: افتتاحية قوية، وترتيب واضح، وموشن جرافيك وكابشن وصوت، للحلقات من 10 إلى 25 دقيقة.",
        lead: "أمنتج حلقات يوتيوب كاملة: وثائقيات وشروحات وسلاسل مصوّرة في الموقع ودروس، غالبًا بين 10 و25 دقيقة.",
        intro: [
          "الفيديو الطويل يخسر مشاهديه في أول نصف دقيقة، أو في الجزء البطيء في المنتصف. لذلك أبحث أولًا عن أقوى جملة في التسجيل وأبني منها الافتتاحية، ثم أراجع كل جزء: هل يحرّك القصة أم يكرر ما قبله؟",
          "وللجرافيك وظيفة. الرقم يحتاج رسمًا بيانيًا، والمكان يحتاج خريطة، والاسم يحتاج صورة. وإذا كانت اللقطة لا تشرح الجملة التي تُقال، أحذفها.",
        ],
        forWho: [
          "المقدّمون الذين يتحدثون للكاميرا ويحتاجون بناءً حول الكلام",
          "قنوات الوثائقيات والشروحات المعتمدة على التعليق الصوتي",
          "القنوات التعليمية التي تحوّل تسجيلًا طويلًا إلى درس واضح",
          "القنوات التي تريد شورتس من كل حلقة",
        ],
        deliverables: [
          "حلقة كاملة بمقاس 16:9 جاهزة للرفع",
          "افتتاحية مبنية من أقوى لحظة في التسجيل",
          "كروت فصول وخرائط وجرافيك بيانات وكابشن حيث تفيد",
          "B-roll مختار، أو مولّد بالذكاء الاصطناعي إذا لم توجد لقطات حقيقية",
          "صورة مصغّرة وشورتس من الحلقة نفسها إذا دخلت في الاتفاق",
        ],
        process: [
          { title: "مشاهدة كل المادة", text: "أشاهد التسجيل كاملًا، وأحدد أفضل اللقطات ومواضع التكرار والتلعثم." },
          { title: "ترتيب الحلقة", text: "ترتيب الأفكار والافتتاحية يُحسمان قبل تصميم أي جرافيك." },
          { title: "بناء الحلقة", text: "القطع والجرافيك والـB-roll والكابشن والموسيقى والصوت، جزءًا بعد جزء." },
          { title: "تثبيت القالب", text: "من الحلقة الثانية نستخدم نظام القناة نفسه في العناوين والجرافيك، فيصبح العمل أسرع والشكل ثابتًا." },
        ],
        factors: [
          "مدة الحلقة وعدد ساعات التسجيل الخام",
          "كلام للكاميرا فقط، أم خرائط وبيانات وأرشيف",
          "عدد الحلقات في الشهر",
          "هل يشمل العمل الشورتس والصور المصغّرة",
        ],
        tools: "Premiere Pro وAfter Effects وPhotoshop، وB-roll مولّد بالذكاء الاصطناعي فقط عند غياب اللقطات الحقيقية.",
        faq: [
          { q: "هل تمنتج قنوات عربية وإنجليزية؟", a: "الاثنتان. من أعمالي وثائقي كروي بالعربية وآخر بالإنجليزية، وسلسلة عقارية عربية، ودورة لتعليم الألمانية." },
          { q: "هل تلتزم بأسلوب قناتي الحالي؟", a: "نعم. أرسل حلقتين أو ثلاثًا تعجبك، وألتزم بالخطوط والإيقاع والجرافيك قبل اقتراح أي تغيير." },
          { q: "هل تضمن زيادة المشاهدات؟", a: "لا يوجد مونتير يضمن ذلك. أضمن افتتاحية أوضح وإيقاعًا أسرع وجرافيك يفيد، أما الموضوع والعنوان والاستمرارية فلها الأثر نفسه." },
        ],
        whatsapp: "أهلًا مؤمن، أحتاج مونتير لقناتي على يوتيوب: ",
      },
    },
  },
  {
    slug: "short-form-video-editing",
    work: ["football-reel", "biolab-genetic-fitness", "german-board", "zad-halfmoon-console"],
    cases: ["medical-lab-offer-reel", "render-to-reality-interior-reel"],
    related: ["commercial-video-production", "motion-graphics", "real-estate-video-editing"],
    copy: {
      en: {
        h1: "Reels, TikTok and Shorts editing",
        title: "Short-Form Video Editor: Reels, TikTok & Shorts | Moamen Kazamel",
        description:
          "Short-form video editing for Instagram Reels, TikTok and YouTube Shorts, with Arabic or English captions, for brands and creators who publish every week.",
        lead: "I edit vertical videos from 15 to 90 seconds for brands, clinics, interior studios and creators, with captions people can follow on mute.",
        intro: [
          "A reel is decided in its first two seconds, so I choose the opening first and cut the rest to support it. That might be the finished room before the empty one, or the surprising number before the explanation.",
          "I don't use stock caption packs. Each brand gets its own type, colours and movement, so a viewer recognises the account before reading its name.",
        ],
        forWho: [
          "Brands that publish several reels a week",
          "Clinics, labs and consultants who explain a service on camera",
          "Interior designers and contractors with before-and-after work",
          "Podcasters and YouTubers who want clips from long episodes",
        ],
        deliverables: [
          "9:16 video for Reels, TikTok and Shorts, with text kept clear of the app buttons",
          "Word-timed captions in Arabic, English or both",
          "A cover frame that fits the profile grid",
          "A caption and title system designed for your brand",
        ],
        process: [
          { title: "One message per reel", text: "We agree on the single thing the viewer should remember or do." },
          { title: "Hook options", text: "The opening is tested on paper before the edit. If the first line is weak, effects won't save it." },
          { title: "Edit and sound", text: "Fast cut, captions, and sound effects that match what's on screen." },
          { title: "Batch delivery", text: "Monthly clients receive reels in batches with a simple publishing order." },
        ],
        factors: [
          "Number of reels a month",
          "Footage ready, or a long video that needs mining for clips",
          "Simple captions, or full motion graphics",
          "Whether AI-generated shots are needed",
        ],
        tools: "Premiere Pro and After Effects, with captions timed from a corrected transcript.",
        faq: [
          { q: "Can you cut reels from my long videos?", a: "Yes. Send the episode and I pick the moments that make sense on their own, then rebuild the opening of each one." },
          { q: "Will the captions be correct in Arabic?", a: "Yes, they're corrected by ear, not published straight from an automatic transcript." },
          { q: "Do you handle posting too?", a: "The main service is the edit. Titles, descriptions and a publishing plan can be added to a monthly package." },
        ],
        whatsapp: "Hi Moamen, I need reels edited. About this many per month: ",
      },
      ar: {
        h1: "مونتاج ريلز وتيك توك وشورتس",
        title: "مونتير ريلز وتيك توك وشورتس للبراندات | مؤمن قزامل",
        description:
          "مونتاج ريلز إنستجرام وتيك توك ويوتيوب شورتس بكابشن عربي أو إنجليزي مضبوط، للبراندات وصنّاع المحتوى الذين ينشرون كل أسبوع.",
        lead: "أمنتج الفيديوهات الرأسية من 15 إلى 90 ثانية للبراندات والعيادات واستوديوهات الديكور وصنّاع المحتوى، بكابشن يُفهم حتى من غير صوت.",
        intro: [
          "الريل يُحسم في أول ثانيتين، لذلك أختار الافتتاحية أولًا ثم أبني الباقي ليخدمها. قد تكون الغرفة بعد التنفيذ قبل أن نراها فارغة، أو الرقم المفاجئ قبل شرحه.",
          "ولا أستخدم قوالب كابشن جاهزة. لكل براند خطه وألوانه وحركته، ليعرف المشاهد الحساب قبل أن يقرأ اسمه.",
        ],
        forWho: [
          "البراندات التي تنشر عدة ريلز كل أسبوع",
          "العيادات والمختبرات والاستشاريون الذين يشرحون خدمة أمام الكاميرا",
          "مصممو الديكور والمقاولون أصحاب أعمال قبل وبعد",
          "أصحاب البودكاست واليوتيوب الذين يريدون مقاطع من حلقاتهم",
        ],
        deliverables: [
          "فيديو 9:16 للريلز وتيك توك وشورتس، والنص بعيد عن أزرار التطبيق",
          "كابشن متزامن مع الكلام بالعربية أو الإنجليزية أو كلتيهما",
          "غلاف مناسب لشكل الحساب",
          "نظام كابشن وعناوين مصمم للبراند",
        ],
        process: [
          { title: "رسالة واحدة لكل ريل", text: "نتفق على شيء واحد يتذكره المشاهد أو يفعله." },
          { title: "اختيار الهوك", text: "نجرّب الافتتاحية على الورق قبل المونتاج. إذا كانت الجملة الأولى ضعيفة فلن تنقذها المؤثرات." },
          { title: "المونتاج والصوت", text: "قطع سريع وكابشن ومؤثرات صوت تطابق ما يظهر على الشاشة." },
          { title: "التسليم دفعات", text: "عملاء الباقات الشهرية يستلمون الريلز على دفعات مع ترتيب نشر بسيط." },
        ],
        factors: [
          "عدد الريلز في الشهر",
          "تصوير جاهز، أم فيديو طويل نستخرج منه المقاطع",
          "كابشن بسيط أم موشن جرافيك كامل",
          "هل نحتاج لقطات مولّدة بالذكاء الاصطناعي",
        ],
        tools: "Premiere Pro وAfter Effects، والكابشن مبني على تفريغ مصحّح.",
        faq: [
          { q: "هل تستخرج ريلز من فيديوهاتي الطويلة؟", a: "نعم. أرسل الحلقة، وأختار اللحظات المفهومة وحدها، ثم أعيد بناء افتتاحية كل مقطع." },
          { q: "هل يكون الكابشن العربي صحيحًا؟", a: "نعم، أراجعه بالسمع ولا أنشره كما يخرج من التفريغ الآلي." },
          { q: "هل تتولى النشر أيضًا؟", a: "الخدمة الأساسية هي المونتاج. يمكن إضافة العناوين والوصف وخطة النشر إلى الباقة الشهرية." },
        ],
        whatsapp: "أهلًا مؤمن، أحتاج مونتاج ريلز. العدد التقريبي في الشهر: ",
      },
    },
  },
  {
    slug: "real-estate-video-editing",
    work: ["realestate-abu-dhabi", "realestate-dubai-sanzen", "zad-render-to-place", "zad-kitchen-triangle"],
    cases: ["abu-dhabi-real-estate-investigation", "render-to-reality-interior-reel"],
    related: ["short-form-video-editing", "youtube-video-editing", "motion-graphics"],
    copy: {
      en: {
        h1: "Real estate video editing for the Gulf and Egypt",
        title: "Real Estate Video Editor for the UAE, Saudi & Egypt | Moamen Kazamel",
        description:
          "Real estate video editing for developers, brokers, hosts and interior studios: market episodes, project launches, price graphics, maps and before-and-after reels.",
        lead: "I edit real estate content people can make a decision from: market episodes, project launches, unit tours and interior reels for audiences in the UAE, Saudi Arabia and Egypt.",
        intro: [
          "Property viewers ask the same questions: where is it, what does it cost, when is it delivered, and can I trust who's talking? A skyline shot answers none of them. I build the video around those answers, with prices, payment plans and locations shown on screen at the moment they're mentioned.",
          "I work on two sides of this field. One is long episodes with a presenter on location. The other is short reels for interior and fit-out studios, where the whole story is the distance between the drawing and the finished room.",
        ],
        forWho: [
          "Developers launching a project",
          "Brokers and agencies that publish units and market updates",
          "Real estate hosts and analysts on YouTube",
          "Interior design and fit-out studios",
        ],
        deliverables: [
          "Episodes, launch films, tours or reels in horizontal and vertical versions",
          "Animated prices, areas, payment plans and timelines from your data sheet",
          "Location maps and distances",
          "Render-to-reality and before-and-after transitions",
        ],
        process: [
          { title: "Data sheet first", text: "You send approved prices, areas and dates. I put only those numbers on screen, and you check them again before delivery." },
          { title: "Choose the angle", text: "Investment, living or design. A video that tries to sell all three sells none." },
          { title: "Cut the proof", text: "Presenter, drone, site and graphics are matched to the sentence being said." },
          { title: "Versions", text: "A full version for YouTube or the website, and shorter cuts for social media." },
        ],
        factors: [
          "Episode length or number of units",
          "How much data needs to be animated",
          "Drone and site footage ready or missing",
          "Arabic only, or Arabic and English versions",
        ],
        tools: "Premiere Pro, After Effects for maps and data graphics, and AI video tools for scenes that can't be filmed yet.",
        faq: [
          { q: "Can you make a video before the building exists?", a: "Yes. Renders, site plans and drone footage can be combined with motion graphics or AI-generated scenes. Anything that isn't real footage should be labelled as a visualisation." },
          { q: "Do you film on site?", a: "No, I handle editing and post-production remotely. I can send your videographer a shot list so the footage fits the edit." },
          { q: "Can you update prices later?", a: "Yes. Price and payment graphics are built as separate elements, so a new price doesn't mean a new edit." },
        ],
        whatsapp: "Hi Moamen, I need a real estate video edited. Project: ",
      },
      ar: {
        h1: "مونتاج فيديوهات عقارية للخليج ومصر",
        title: "مونتير فيديوهات عقارية في السعودية والإمارات ومصر | مؤمن قزامل",
        description:
          "مونتاج فيديوهات عقارية للمطوّرين والوسطاء ومقدّمي المحتوى واستوديوهات التصميم الداخلي: حلقات سوق، وإطلاق مشاريع، وجرافيك أسعار، وخرائط، وريلز قبل وبعد.",
        lead: "أمنتج محتوى عقاريًا يساعد المشاهد على اتخاذ قرار: حلقات عن السوق، وإطلاق مشاريع، وجولات، وريلز ديكور لجمهور السعودية والإمارات ومصر.",
        intro: [
          "مشاهد العقار يسأل الأسئلة نفسها: أين المشروع؟ بكم؟ متى التسليم؟ وهل أثق في المتحدث؟ لقطة أبراج من السماء لا تجيب عن أي منها. لذلك أبني الفيديو حول الإجابات، وتظهر الأسعار وخطط الدفع والمواقع على الشاشة لحظة ذكرها.",
          "أعمل على جانبين في هذا المجال: حلقات طويلة مع مقدّم في الموقع، وريلز قصيرة لاستوديوهات التصميم والتشطيب، حيث القصة كلها هي المسافة بين الرسم والغرفة بعد التنفيذ.",
        ],
        forWho: [
          "المطوّرون العقاريون عند إطلاق مشروع",
          "الوسطاء والمكاتب التي تنشر الوحدات وأخبار السوق",
          "مقدّمو المحتوى العقاري والمحللون على يوتيوب",
          "استوديوهات التصميم الداخلي والتشطيب",
        ],
        deliverables: [
          "حلقات وأفلام إطلاق وجولات وريلز، بنسخ أفقية ورأسية",
          "أسعار ومساحات وخطط دفع وجداول زمنية متحركة من بيانات المشروع",
          "خرائط الموقع والمسافات",
          "انتقالات من الرندر للواقع وقبل وبعد",
        ],
        process: [
          { title: "ورقة البيانات أولًا", text: "ترسل الأسعار والمساحات والتواريخ المعتمدة. لا يظهر على الشاشة غيرها، وتراجعها مرة أخرى قبل التسليم." },
          { title: "اختيار الزاوية", text: "استثمار أو سكن أو تصميم. الفيديو الذي يحاول بيع الثلاثة معًا لا يبيع أيًا منها." },
          { title: "قطع الدليل", text: "المقدّم والدرون والموقع والجرافيك، كل لقطة تخدم الجملة التي تُقال." },
          { title: "النسخ", text: "نسخة كاملة ليوتيوب أو الموقع، ونسخ أقصر لمنصات التواصل." },
        ],
        factors: [
          "مدة الحلقة أو عدد الوحدات",
          "كمية البيانات المطلوب تحريكها",
          "توفر لقطات الدرون والموقع",
          "نسخة عربية فقط أم عربية وإنجليزية",
        ],
        tools: "Premiere Pro، وAfter Effects للخرائط وجرافيك البيانات، وأدوات فيديو بالذكاء الاصطناعي للمشاهد التي لا يمكن تصويرها بعد.",
        faq: [
          { q: "هل يمكن عمل فيديو قبل تنفيذ المبنى؟", a: "نعم. نجمع الرندرات والمخططات ولقطات الدرون مع موشن جرافيك أو مشاهد مولّدة بالذكاء الاصطناعي. وكل ما ليس تصويرًا حقيقيًا يجب توضيح أنه تصوّر." },
          { q: "هل تصوّر في الموقع؟", a: "لا، أعمل عن بُعد في المونتاج وما بعد الإنتاج. يمكنني إرسال قائمة لقطات لمصوّرك حتى تناسب المونتاج." },
          { q: "هل يمكن تحديث الأسعار لاحقًا؟", a: "نعم. جرافيك الأسعار وخطط الدفع عناصر منفصلة، فتغيير السعر لا يعني إعادة المونتاج." },
        ],
        whatsapp: "أهلًا مؤمن، أحتاج مونتاج فيديو عقاري. المشروع: ",
      },
    },
  },
  {
    slug: "documentary-video-production",
    work: ["hekayat-khufu-boat", "football-doc-united-youth", "football-doc-vinicius", "poyais"],
    cases: ["ronaldo-football-documentary"],
    episodes: ["train-ferry", "gold-pound", "khufu-boat", "ramses-statue"],
    related: ["ai-video-production", "youtube-video-editing", "motion-graphics"],
    copy: {
      en: {
        h1: "Documentary production: research, script, AI scenes and edit",
        title: "Documentary Video Production, Arabic & English | Moamen Kazamel",
        description:
          "Documentary video production in Arabic and English: sourced scripts, archive, AI-generated scenes, maps and editing, from 60-second stories to full YouTube films.",
        lead: "I make documentaries two ways: editing a film from your recording and archive, or producing it from the idea, with research, script, AI-generated scenes, graphics and sound.",
        intro: [
          "The second way is how I run Hekayat Masr Zaman («حكايات مصر زمان»), MK Studio's own series about Egyptian history. Each episode starts from one surprising fact, and every date and number in the script has a written source before a single shot is made.",
          "AI scenes make it possible to show what no camera recorded, such as an 1850s train standing on a river ferry. They don't replace evidence. Real archive images stay real, and generated shots are used as reconstruction.",
        ],
        forWho: [
          "YouTube channels that tell history, sport, business or true stories",
          "Museums, cultural projects and publishers with an archive",
          "Authors who want to turn a book into a film",
          "Companies with a founding story worth telling properly",
        ],
        deliverables: [
          "Script with a source list, in Arabic or English",
          "Voice-over direction, or an AI voice if you prefer one",
          "Archive treatment, maps, timelines and quote cards",
          "AI-generated reconstruction scenes with a consistent look",
          "Long version and vertical shorts",
        ],
        process: [
          { title: "Find the question", text: "A subject isn't a story. We look for the one question the viewer will wait to have answered." },
          { title: "Source the facts", text: "Dates, names and numbers are checked. When sources disagree, the script says less instead of guessing." },
          { title: "Design the world", text: "Each film gets its own visual language from its subject. The train episode was drawn like a blueprint." },
          { title: "Edit and sound", text: "Voice, picture, music and silence are cut together." },
        ],
        factors: [
          "Length and number of episodes",
          "Script ready, or research needed",
          "Number of AI-generated scenes",
          "Archive licensing, which the client pays directly",
        ],
        tools: "Premiere Pro, After Effects, and AI video tools such as Kling, Google Flow and Seedance.",
        faq: [
          { q: "Can you turn a book into a documentary?", a: "Yes, if you own the rights or have permission. The first step is choosing one thread from the book, because a film that tries to cover every chapter becomes a summary." },
          { q: "Is it honest to use AI images in a documentary?", a: "It is when they're clearly reconstruction. Real photos and documents should never be altered, and viewers should be able to tell the two apart." },
          { q: "Can I see an example made from scratch?", a: "Yes. The Hekayat Masr Zaman episodes linked on this page each have a page with their sources and production notes." },
        ],
        whatsapp: "Hi Moamen, I'd like to produce a documentary about: ",
      },
      ar: {
        h1: "إنتاج أفلام وثائقية: بحث وسكريبت ومشاهد AI ومونتاج",
        title: "إنتاج أفلام وثائقية بالذكاء الاصطناعي والأرشيف | مؤمن قزامل",
        description:
          "إنتاج أفلام وثائقية بالعربية والإنجليزية: سكريبت بمصادر، وأرشيف، ومشاهد مولّدة بالذكاء الاصطناعي، وخرائط، ومونتاج، من قصة في دقيقة إلى فيلم يوتيوب كامل.",
        lead: "أعمل على الوثائقيات بطريقتين: مونتاج فيلم من تسجيلاتك وأرشيفك، أو إنتاجه من الفكرة، بالبحث والسكريبت ومشاهد الذكاء الاصطناعي والجرافيك والصوت.",
        intro: [
          "الطريقة الثانية هي التي أنتج بها «حكايات مصر زمان»، سلسلة MK Studio عن تاريخ مصر. كل حلقة تبدأ من معلومة مفاجئة واحدة، وكل تاريخ ورقم في السكريبت له مصدر مكتوب قبل صناعة أي لقطة.",
          "مشاهد الذكاء الاصطناعي تتيح عرض ما لم تصوّره كاميرا، مثل قطار من خمسينيات القرن التاسع عشر واقف على عوّامة في النيل. لكنها لا تحل محل الدليل: صور الأرشيف الحقيقية تبقى كما هي، والمشاهد المولّدة إعادة تخيّل.",
        ],
        forWho: [
          "قنوات يوتيوب التي تحكي التاريخ أو الرياضة أو الأعمال أو القصص الحقيقية",
          "المتاحف والمشاريع الثقافية ودور النشر التي تملك أرشيفًا",
          "المؤلفون الذين يريدون تحويل كتاب إلى فيلم",
          "الشركات التي لها قصة تأسيس تستحق أن تُروى جيدًا",
        ],
        deliverables: [
          "سكريبت بالعربية أو الإنجليزية مع قائمة مصادر",
          "توجيه التعليق الصوتي، أو صوت بالذكاء الاصطناعي إذا فضّلت",
          "معالجة الأرشيف وخرائط وخطوط زمنية وكروت اقتباس",
          "مشاهد إعادة تخيّل بالذكاء الاصطناعي بشكل موحّد",
          "نسخة طويلة ومقاطع رأسية قصيرة",
        ],
        process: [
          { title: "البحث عن السؤال", text: "الموضوع ليس قصة. نبحث عن السؤال الواحد الذي ينتظر المشاهد إجابته." },
          { title: "توثيق الحقائق", text: "نراجع التواريخ والأسماء والأرقام. وإذا اختلفت المصادر، نقول الأقل بدل التخمين." },
          { title: "تصميم العالم البصري", text: "لكل فيلم لغة بصرية من موضوعه. حلقة القطار مرسومة كأنها مخطط هندسي أزرق." },
          { title: "المونتاج والصوت", text: "الصوت والصورة والموسيقى والصمت تُبنى معًا." },
        ],
        factors: [
          "المدة وعدد الحلقات",
          "السكريبت جاهز أم يحتاج بحثًا",
          "عدد المشاهد المولّدة بالذكاء الاصطناعي",
          "تراخيص الأرشيف، ويدفعها العميل مباشرة",
        ],
        tools: "Premiere Pro وAfter Effects، وأدوات فيديو بالذكاء الاصطناعي مثل Kling وGoogle Flow وSeedance.",
        faq: [
          { q: "هل يمكن تحويل كتاب إلى فيلم وثائقي؟", a: "نعم، إذا كنت تملك الحقوق أو لديك إذن. الخطوة الأولى اختيار خيط واحد من الكتاب، لأن الفيلم الذي يحاول تغطية كل الفصول يتحول إلى ملخص." },
          { q: "هل استخدام صور الذكاء الاصطناعي في الوثائقي أمين؟", a: "نعم إذا كان واضحًا أنها إعادة تخيّل. الصور والوثائق الحقيقية لا تُعدّل، ويجب أن يفرّق المشاهد بين النوعين." },
          { q: "هل أرى مثالًا منتجًا من الصفر؟", a: "نعم. لكل حلقة من «حكايات مصر زمان» المعروضة هنا صفحة بمصادرها وطريقة إنتاجها." },
        ],
        whatsapp: "أهلًا مؤمن، أريد إنتاج فيلم وثائقي عن: ",
      },
    },
  },
  {
    slug: "ai-video-production",
    work: ["first-sip", "poyais", "frozen-siege", "built-to-last"],
    cases: ["before-the-first-sip-ai-commercial"],
    episodes: ["train-ferry"],
    related: ["commercial-video-production", "documentary-video-production", "motion-graphics"],
    copy: {
      en: {
        h1: "AI video production and filmmaking",
        title: "AI Video Creator & AI Filmmaker in Egypt | Moamen Kazamel",
        description:
          "AI video production from an editor's point of view: AI commercials, short films and generated B-roll, directed shot by shot and finished by hand.",
        lead: "I direct AI-generated video the way you'd direct a shoot: story first, then a shot list, then consistent characters, light and lenses, then a real edit with sound.",
        intro: [
          "Generating one beautiful clip is easy now. Making twenty clips feel like one film is the actual job. Faces drift, light changes direction, and products lose their shape. I plan shots around what the tools do well and fix the rest in the edit.",
          "From September 2025 to July 2026 I was the AI media creator at AiBrush Studio, a Swedish startup, where I produced around 150 AI videos. One of them, an AI coffee commercial, passed 7 million organic views.",
        ],
        forWho: [
          "Brands that need a commercial idea that would be too expensive to film",
          "Agencies that want a visual pitch before a real shoot",
          "Channels that need historical or fictional scenes",
          "Filmmakers who need generated inserts to match real footage",
        ],
        deliverables: [
          "Concept, script and storyboard",
          "AI-generated shots with consistent characters, products and places",
          "Edited film with sound design, music and titles",
          "Versions for TV-style 16:9 and vertical social formats",
          "Logos and text added by hand, never generated",
        ],
        process: [
          { title: "Test the risky shot", text: "The hardest shot is tried first. If the tools can't hold it, the idea changes before you've paid for the rest." },
          { title: "Look frames", text: "You approve still frames of the world, characters and colours before any motion." },
          { title: "Generate and select", text: "Many attempts, few survivors. Anything with broken hands, text or physics is thrown out." },
          { title: "Edit by hand", text: "Pacing, sound, graphics and brand elements are traditional post-production." },
        ],
        factors: [
          "Number of shots and how long each one holds",
          "Whether a real product or person must stay exact",
          "Generation credits used by the project",
          "Voice, music and number of versions",
        ],
        tools: "Kling, Google Flow (Veo), Seedance and Runway for video; Midjourney, FLUX and GPT Image for frames; Premiere Pro and After Effects for the finish.",
        faq: [
          { q: "Is AI video cheaper than filming?", a: "Often, for scenes that would need sets, travel or effects. For a person talking about a real product, a simple shoot is usually better and cheaper." },
          { q: "Can AI keep my product looking exactly right?", a: "Not always. Small text and fine details are the weak points. I usually combine real product photos or footage with generated surroundings." },
          { q: "Do you label AI content?", a: "Yes. Major platforms ask for a label on realistic AI content, and I recommend it in every case." },
        ],
        whatsapp: "Hi Moamen, I have an idea for an AI video: ",
      },
      ar: {
        h1: "إنتاج فيديو وأفلام بالذكاء الاصطناعي",
        title: "إنتاج فيديوهات وأفلام بالذكاء الاصطناعي في مصر | مؤمن قزامل",
        description:
          "إنتاج فيديوهات بالذكاء الاصطناعي بعين مونتير: إعلانات وأفلام قصيرة ولقطات B-roll مولّدة، بإخراج لقطة بلقطة وتشطيب يدوي.",
        lead: "أخرج فيديو الذكاء الاصطناعي كما يُخرج أي تصوير: القصة أولًا، ثم قائمة اللقطات، ثم ثبات الشخصيات والإضاءة والعدسات، ثم مونتاج حقيقي بالصوت.",
        intro: [
          "توليد لقطة جميلة واحدة صار سهلًا. العمل الحقيقي أن تبدو عشرون لقطة كأنها فيلم واحد. الوجوه تتغير، والضوء يبدّل اتجاهه، والمنتج يفقد شكله. لذلك أخطط اللقطات حول ما تجيده الأدوات، وأعالج الباقي في المونتاج.",
          "من سبتمبر 2025 إلى يوليو 2026 عملت صانع محتوى بالذكاء الاصطناعي في AiBrush Studio، وهي شركة ناشئة سويدية، وأنتجت فيها نحو 150 فيديو. أحدها إعلان قهوة تخطى 7 ملايين مشاهدة من غير إعلان ممول.",
        ],
        forWho: [
          "البراندات التي لديها فكرة إعلان تصويرها مكلف جدًا",
          "الوكالات التي تريد عرضًا بصريًا للفكرة قبل التصوير",
          "القنوات التي تحتاج مشاهد تاريخية أو خيالية",
          "صنّاع الأفلام الذين يحتاجون لقطات مولّدة تطابق تصويرهم",
        ],
        deliverables: [
          "فكرة وسكريبت وستوري بورد",
          "لقطات مولّدة بثبات في الشخصيات والمنتجات والأماكن",
          "فيلم ممنتج بتصميم صوت وموسيقى وعناوين",
          "نسخ أفقية 16:9 ونسخ رأسية لمنصات التواصل",
          "اللوجو والنصوص تُضاف يدويًا ولا تُولّد أبدًا",
        ],
        process: [
          { title: "اختبار أصعب لقطة", text: "نبدأ باللقطة الأخطر. إذا لم تتحملها الأدوات، نعدّل الفكرة قبل أن تدفع في الباقي." },
          { title: "فريمات الشكل", text: "تعتمد صورًا ثابتة للعالم والشخصيات والألوان قبل أي حركة." },
          { title: "التوليد والاختيار", text: "محاولات كثيرة وناجون قليلون. أي لقطة فيها أيدٍ أو نصوص أو حركة غير منطقية تُستبعد." },
          { title: "مونتاج يدوي", text: "الإيقاع والصوت والجرافيك وعناصر البراند عمل ما بعد إنتاج تقليدي." },
        ],
        factors: [
          "عدد اللقطات ومدة كل لقطة",
          "هل يجب أن يبقى منتج أو شخص حقيقي مطابقًا تمامًا",
          "رصيد التوليد الذي يستهلكه المشروع",
          "الصوت والموسيقى وعدد النسخ",
        ],
        tools: "Kling وGoogle Flow (Veo) وSeedance وRunway للفيديو، وMidjourney وFLUX وGPT Image للصور، وPremiere Pro وAfter Effects للتشطيب.",
        faq: [
          { q: "هل فيديو الذكاء الاصطناعي أرخص من التصوير؟", a: "غالبًا في المشاهد التي تحتاج ديكورات أو سفرًا أو مؤثرات. أما شخص يتحدث عن منتج حقيقي فالتصوير البسيط أفضل وأرخص في العادة." },
          { q: "هل يحافظ الذكاء الاصطناعي على شكل منتجي بدقة؟", a: "ليس دائمًا. النصوص الصغيرة والتفاصيل الدقيقة نقطة ضعف، لذلك أدمج عادة صورًا أو لقطات حقيقية للمنتج مع بيئة مولّدة." },
          { q: "هل توضّح أن المحتوى مولّد؟", a: "نعم. المنصات الكبرى تطلب توضيح المحتوى الواقعي المولّد، وأنصح بذلك في كل الحالات." },
        ],
        whatsapp: "أهلًا مؤمن، عندي فكرة فيديو بالذكاء الاصطناعي: ",
      },
    },
  },
  {
    slug: "commercial-video-production",
    work: ["biolab-genetic-fitness", "first-sip", "concept-ad-slipper", "german-board"],
    cases: ["medical-lab-offer-reel", "before-the-first-sip-ai-commercial"],
    related: ["ai-video-production", "short-form-video-editing", "motion-graphics"],
    copy: {
      en: {
        h1: "Commercial and advertising videos",
        title: "Commercial Video Production for Brands in MENA | Moamen Kazamel",
        description:
          "Ads and promo videos for brands in Egypt and the Gulf: concept, script, editing, brand-accurate graphics and versions for Reels, TikTok and YouTube ads.",
        lead: "I produce short ads and promos for brands: from your footage, from a specialist talking to camera, or from an AI-generated concept.",
        intro: [
          "An ad has one job, and the brief should say which: explain an offer, introduce a service, or make the brand memorable. I ask for that before opening the editing software, because it decides the first shot, the length and the last frame.",
          "Brand guidelines are followed to the letter. For a Saudi medical lab, that meant its own typefaces, its colour values, its rules for the logo, and captions redesigned because white text disappeared against a white coat.",
        ],
        forWho: [
          "Clinics, labs and professional services with an offer to explain",
          "Product and lifestyle brands running social ads",
          "Consultancies and education companies",
          "Agencies that need a white-label editor",
        ],
        deliverables: [
          "Ad in the lengths and sizes your platform needs",
          "Script and hook options",
          "Animated offer, price and call to action within your brand guidelines",
          "Different openings for the same ad, so you can test them",
        ],
        process: [
          { title: "One goal, one action", text: "What should the viewer do at the end: message, book, visit or remember?" },
          { title: "Script and hook", text: "You approve the words before production." },
          { title: "Produce", text: "Editing, graphics, sound and colour under your brand rules." },
          { title: "Versions", text: "Alternate openings and lengths for testing." },
        ],
        factors: [
          "Footage ready, or production from scratch",
          "Number of versions and lengths",
          "Level of motion graphics",
          "Voice-over and music licences",
        ],
        tools: "Premiere Pro, After Effects and Photoshop, with AI video tools when the concept calls for them.",
        faq: [
          { q: "Do you run the ad campaigns?", a: "No. I make the videos and the versions, and your media buyer or agency runs the campaign." },
          { q: "Can you work from our brand guidelines?", a: "Yes, please send them with the brief: logo files, fonts, colours and any rules about what not to do." },
          { q: "Can you work under our agency's name?", a: "Yes, white-label work is possible when it's agreed at the start." },
        ],
        whatsapp: "Hi Moamen, I need an ad for my brand. Goal: ",
      },
      ar: {
        h1: "إنتاج فيديوهات إعلانية للبراندات والشركات",
        title: "مونتاج وإنتاج فيديوهات إعلانية للشركات | مؤمن قزامل",
        description:
          "إعلانات وبرومو للبراندات في مصر والخليج: فكرة وسكريبت ومونتاج وجرافيك مطابق للهوية، بنسخ جاهزة للريلز وتيك توك وإعلانات يوتيوب.",
        lead: "أنتج إعلانات قصيرة للبراندات والشركات: من تصويرك، أو من متخصص يتحدث للكاميرا، أو من فكرة مولّدة بالذكاء الاصطناعي.",
        intro: [
          "للإعلان وظيفة واحدة يجب أن يحددها البريف: شرح عرض، أو تقديم خدمة، أو تثبيت البراند في الذاكرة. أسأل عنها قبل فتح برنامج المونتاج، لأنها تحدد أول لقطة والمدة وآخر فريم.",
          "وألتزم بدليل الهوية حرفيًا. في عمل لمختبر طبي سعودي كان ذلك يعني خطوطه ودرجات ألوانه وقواعد اللوجو، وكابشن أعدت تصميمه لأن النص الأبيض كان يختفي فوق المعطف الأبيض.",
        ],
        forWho: [
          "العيادات والمختبرات والخدمات المهنية التي لديها عرض تشرحه",
          "براندات المنتجات التي تعلن على منصات التواصل",
          "شركات الاستشارات والتعليم",
          "الوكالات التي تحتاج مونتيرًا يعمل باسمها",
        ],
        deliverables: [
          "إعلان بالمدد والمقاسات التي تحتاجها المنصة",
          "سكريبت واختيارات للهوك",
          "عرض وسعر ودعوة لاتخاذ إجراء بحركة مطابقة للهوية",
          "افتتاحيات مختلفة للإعلان نفسه لاختبارها",
        ],
        process: [
          { title: "هدف واحد وإجراء واحد", text: "ماذا يفعل المشاهد في النهاية: يراسل أم يحجز أم يزور أم يتذكر؟" },
          { title: "السكريبت والهوك", text: "تعتمد الكلام قبل الإنتاج." },
          { title: "الإنتاج", text: "مونتاج وجرافيك وصوت وألوان وفق قواعد البراند." },
          { title: "النسخ", text: "افتتاحيات ومدد بديلة للاختبار." },
        ],
        factors: [
          "تصوير جاهز أم إنتاج من الصفر",
          "عدد النسخ والمدد",
          "مستوى الموشن جرافيك",
          "تراخيص التعليق الصوتي والموسيقى",
        ],
        tools: "Premiere Pro وAfter Effects وPhotoshop، وأدوات فيديو بالذكاء الاصطناعي حين تحتاجها الفكرة.",
        faq: [
          { q: "هل تدير الحملات الإعلانية؟", a: "لا. أنتج الفيديوهات والنسخ، ويدير الحملة مسؤول الإعلانات عندك أو وكالتك." },
          { q: "هل تعمل على دليل الهوية الخاص بنا؟", a: "نعم، أرسله مع البريف: ملفات اللوجو والخطوط والألوان وأي ممنوعات." },
          { q: "هل يمكن العمل باسم وكالتنا؟", a: "نعم، ممكن إذا اتفقنا على ذلك من البداية." },
        ],
        whatsapp: "أهلًا مؤمن، أحتاج إعلانًا للبراند. الهدف: ",
      },
    },
  },
  {
    slug: "motion-graphics",
    work: ["hekayat-ring-road", "football-doc-vinicius", "documentary-ep097", "zad-kitchen-triangle"],
    cases: ["ronaldo-football-documentary", "abu-dhabi-real-estate-investigation"],
    related: ["youtube-video-editing", "commercial-video-production", "real-estate-video-editing"],
    copy: {
      en: {
        h1: "Motion graphics in Arabic and English",
        title: "Motion Graphics Artist in Egypt, Arabic & English | Moamen Kazamel",
        description:
          "Motion graphics for videos that need to explain: animated data, maps, titles, player cut-outs and channel graphic systems, with proper Arabic typography.",
        lead: "I design and animate the graphics inside a video: titles, numbers, maps, timelines, cut-outs and full graphic systems for a channel or series.",
        intro: [
          "Good motion graphics explain something faster than the voice can. Before animating, I ask what the viewer should understand when the graphic leaves the screen. If the answer is nothing, the video is better without it.",
          "For series, I build a system rather than one-off shots. The Vinícius football documentary on this page runs on reusable evidence boards, data bars and cut-out players, so the next episode starts from its own visual language.",
        ],
        forWho: [
          "YouTube channels that need a recognisable graphic identity",
          "Editors and agencies with a finished cut that needs graphics",
          "Companies explaining numbers, processes or places",
          "Arabic brands tired of titles with broken letters",
        ],
        deliverables: [
          "Animated titles, lower thirds and end cards",
          "Data graphics, maps and timelines",
          "Photo cut-outs and layered scenes",
          "Transparent exports for your own editor, or After Effects files when agreed",
        ],
        process: [
          { title: "List the graphics", text: "We mark every place in the cut where a graphic helps, and drop the rest." },
          { title: "Style frames", text: "Still designs come first. Colours and type are approved before movement." },
          { title: "Animate to the voice", text: "Each element arrives on the word it explains." },
          { title: "Package", text: "Delivered inside the video or as separate transparent clips." },
        ],
        factors: [
          "Seconds of animation and level of detail",
          "New design, or an existing brand system",
          "Arabic, English or both",
          "Whether editable files are included",
        ],
        tools: "After Effects and Photoshop, plus code-based animation for graphics driven by data.",
        faq: [
          { q: "Can you add graphics to a video someone else edited?", a: "Yes. Send the final cut and the script, and I deliver either the finished video or transparent clips for your editor." },
          { q: "Can I reuse the graphics myself later?", a: "Yes, if we agree on it at the start. I then build them with editable text and colours." },
          { q: "Do you do 3D?", a: "Simple 3D when it serves the video. For heavy character animation or product simulation, a 3D specialist is the better choice." },
        ],
        whatsapp: "Hi Moamen, I need motion graphics for: ",
      },
      ar: {
        h1: "تصميم موشن جرافيك بالعربية والإنجليزية",
        title: "تصميم فيديوهات موشن جرافيك عربي وإنجليزي | مؤمن قزامل",
        description:
          "موشن جرافيك للفيديوهات التي تشرح: بيانات متحركة، وخرائط، وعناوين، وعناصر مقصوصة، ونظام جرافيك كامل للقناة، بخط عربي سليم.",
        lead: "أصمم وأحرّك الجرافيك داخل الفيديو: العناوين والأرقام والخرائط والخطوط الزمنية والعناصر المقصوصة، ونظام جرافيك كامل للقناة أو السلسلة.",
        intro: [
          "الموشن الجيد يشرح أسرع من الكلام. قبل التحريك أسأل: ماذا يجب أن يفهم المشاهد عندما يختفي الجرافيك؟ إذا كانت الإجابة «لا شيء»، فالفيديو أفضل من دونه.",
          "وفي السلاسل أبني نظامًا لا لقطات منفصلة. وثائقي فينيسيوس المعروض هنا قائم على لوحات أدلة وأعمدة بيانات ولاعبين مقصوصين يمكن إعادة استخدامها، فتبدأ الحلقة التالية من لغتها البصرية.",
        ],
        forWho: [
          "قنوات يوتيوب التي تحتاج هوية جرافيك تُعرف بها",
          "المونتيرون والوكالات الذين لديهم فيديو جاهز ينقصه الجرافيك",
          "الشركات التي تشرح أرقامًا أو خطوات أو أماكن",
          "البراندات العربية التي تعاني من حروف مقطّعة في العناوين",
        ],
        deliverables: [
          "عناوين متحركة وأسماء المتحدثين وكروت ختام",
          "جرافيك بيانات وخرائط وخطوط زمنية",
          "قص صور وبناء مشاهد بطبقات",
          "ملفات بخلفية شفافة للمونتير عندك، أو ملفات After Effects عند الاتفاق",
        ],
        process: [
          { title: "حصر الجرافيك", text: "نحدد كل موضع يفيد فيه الجرافيك ونحذف الباقي." },
          { title: "فريمات الستايل", text: "تصميم ثابت أولًا. نعتمد الألوان والخط قبل الحركة." },
          { title: "التحريك على الصوت", text: "كل عنصر يصل مع الكلمة التي يشرحها." },
          { title: "التسليم", text: "داخل الفيديو أو كمقاطع منفصلة بخلفية شفافة." },
        ],
        factors: [
          "عدد ثواني التحريك ومستوى التفاصيل",
          "تصميم جديد أم نظام براند موجود",
          "عربي أم إنجليزي أم الاثنان",
          "هل تشمل الملفات القابلة للتعديل",
        ],
        tools: "After Effects وPhotoshop، وتحريك بالكود للجرافيك المبني على بيانات.",
        faq: [
          { q: "هل تضيف جرافيك لفيديو من مونتاج شخص آخر؟", a: "نعم. أرسل النسخة النهائية والسكريبت، وأسلّمك الفيديو كاملًا أو مقاطع شفافة للمونتير عندك." },
          { q: "هل أستطيع استخدام الجرافيك بنفسي لاحقًا؟", a: "نعم إذا اتفقنا من البداية، فأبنيه بنصوص وألوان قابلة للتعديل." },
          { q: "هل تعمل ثلاثي الأبعاد؟", a: "3D بسيط حين يخدم الفيديو. أما تحريك الشخصيات المعقد أو محاكاة المنتجات فالأفضل له متخصص 3D." },
        ],
        whatsapp: "أهلًا مؤمن، أحتاج موشن جرافيك لـ: ",
      },
    },
  },
];

export const servicesFor = (locale: Locale) => services.filter((s) => s.copy[locale]);
export const getService = (slug: string) => services.find((s) => s.slug === slug);
