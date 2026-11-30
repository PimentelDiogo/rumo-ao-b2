"use strict";
const WEEKS = [[["Present simple", "g", "1"], ["Pronouns", "g", "2"], ["Articles", "g", "3"], ["Numbers (cardinal, ordinal)", "v", "22"], ["Money", "v", "23"], ["Countries and nationalities", "v", "24"], ["Greeting and introducing", "t", "42"], ["Buying and asking prices", "t", "43"], ["Asking about personal information", "t", "44"], ["Describing people and objects", "t", "45"]], [["Prepositions of place", "g", "4"], ["Prepositions of time", "g", "5"], ["Conjunctions, linkers", "g", "6"], ["Languages", "v", "25"], ["How to say the time", "v", "26"], ["Days, dates, months, years and seasons", "v", "27"], ["Talking about routines", "t", "46"], ["Talking about frequency and time duration", "t", "47"], ["Talking about likes and dislikes", "t", "48"], ["Giving opinions", "t", "49"]], [["Irregular plurals", "g", "7"], ["Possessive", "g", "8"], ["Adjectives", "g", "9"], ["Shops and places", "v", "28"], ["Interests, sports and activities", "v", "29"], ["Jobs", "v", "30"], ["Rooms and furniture", "v", "31"], ["Talking about past experiences", "t", "50"], ["Inviting, refusing, accepting, thanking", "t", "51"], ["Requesting, offering", "t", "52"]], [["Too, very", "g", "10"], ["Can (ability, possibility)", "g", "11"], ["Short form answers", "g", "12"], ["Going to (future plans)", "g", "13"], ["Colours", "v", "32"], ["Size and weight", "v", "33"], ["Body parts and appearance", "v", "34"], ["Food, meals, cooking", "v", "35"], ["Asking permission", "t", "53"], ["Expressing opinions", "t", "86"]], [["Will (offers)", "g", "14"], ["Adverbs of frequency", "g", "15"], ["Imperatives", "g", "16"], ["Past simple", "g", "17"], ["Weather", "v", "36"], ["Transport", "v", "37"], ["Health", "v", "38"], ["Feelings and emotions", "v", "39"], ["Justifying opinions", "t", "87"], ["Talking about routines and habits", "t", "88"]], [["Present continuous", "g", "18"], ["Comparatives", "g", "19"], ["Superlatives", "g", "20"], ["Street directions", "v", "40"], ["Clothes", "v", "41"], ["Families", "v", "70"], ["Food and meals", "v", "71"], ["Clothing and shopping", "v", "72"], ["Talking about intentions (part 1)", "t", "89"], ["Talking about intentions (part 2)", "t", "90"]], [["Irregular adverbs", "g", "21"], ["Countable, uncountable nouns", "g", "55"], ["Adverbs of frequency and manner", "g", "56"], ["Too, not enough", "g", "57"], ["Prices", "v", "73"], ["Daily routines", "v", "74"], ["Personality", "v", "75"], ["How to talk about life experiences", "t", "91"], ["Talking about experience", "t", "92"], ["Talking about feelings", "t", "93"]], [["Can, could for requests", "g", "58"], ["Adjectives", "g", "59"], ["Adverbs and adjectives as modifiers", "g", "60"], ["Present continuous for temporary situations", "g", "61"], ["Appearance", "v", "76"], ["Present and childhood abilities", "v", "77"], ["Basic suffixes", "v", "78"], ["Making comparisons", "t", "94"], ["Inviting", "t", "95"], ["Making decisions", "t", "96"]], [["Present continuous for the future", "g", "62"], ["Comparative and superlative", "g", "63"], ["Present perfect", "g", "64"], ["Work and jobs", "v", "79"], ["Transport", "v", "80"], ["Travel", "v", "81"], ["Describing things", "t", "97"], ["Buying things", "t", "98"], ["Talking about possibility", "t", "99"], ["Expressing hopes", "t", "100"]], [["Should for advice", "g", "65"], ["Have to, need to, must", "g", "66"], ["Be like for descriptions", "g", "67"], ["Present simple for future facts", "g", "68"], ["Machines and inventions", "v", "82"], ["Festivals and celebrations", "v", "83"], ["Hotel situations", "v", "84"], ["Talking about rules and obligations", "t", "101"], ["Giving instructions", "t", "102"], ["Making offers", "t", "103"]], [["Future simple for future facts", "g", "69"], ["Past continuous", "g", "109"], ["Present perfect", "g", "110"], ["Weather and climate", "v", "85"], ["Describing people", "v", "124"], ["Speak about health and illness", "v", "125"], ["Types of music and concerts", "v", "126"], ["Advising", "t", "104"], ["Suggesting", "t", "105"], ["Apologizing", "t", "106"]], [["Going to and will for predictions", "g", "111"], ["Reflexive pronouns", "g", "112"], ["So, such", "g", "113"], ["Household equipment", "v", "127"], ["Biographical information", "v", "128"], ["Buildings and monuments", "v", "129"], ["Congratulating", "t", "107"], ["Talking about future arrangements", "t", "108"], ["Asking personal questions", "t", "140"], ["Talking about personal experiences", "t", "141"]], [["Passive", "g", "114"], ["When, while", "g", "115"], ["Must, might for deductions", "g", "116"], ["Clothes and accessories", "v", "130"], ["Large numbers", "v", "131"], ["Travel and tourism", "v", "132"], ["Work and careers", "v", "133"], ["Asking directions", "t", "142"], ["Describing personality", "t", "143"], ["Making travel arrangements", "t", "144"]], [["As soon as", "g", "117"], ["Be able to", "g", "118"], ["Be good at", "g", "119"], ["Hobbies, sports and interests", "v", "134"], ["Education", "v", "135"], ["Life changes and events", "v", "136"], ["Political systems and change", "v", "137"], ["Ordering in a restaurant", "t", "145"], ["Talking about preferences", "t", "146"], ["Expressing preferences", "t", "147"]], [["First conditional", "g", "120"], ["Used to + verb", "g", "121"], ["Relative clauses", "g", "122"], ["Animals", "v", "138"], ["Restaurants and leisure venues", "v", "139"], ["Appearances", "v", "171"], ["Making deductions", "t", "148"], ["Making predictions", "t", "149"], ["Making suggestions", "t", "150"], ["Making offers", "t", "151"]], [["Although, however", "g", "123"], ["Used to + infinitive", "g", "154"], ["Past simple and present perfect", "g", "155"], ["Neither, so do I", "g", "156"], ["Character", "v", "172"], ["Make and do", "v", "173"], ["Housework", "v", "174"], ["Holidays and travel brochures", "v", "175"], ["Talking about obligation", "t", "152"], ["Requesting", "t", "153"]], [["Modal verbs", "g", "157"], ["Reported speech", "g", "158"], ["First, second conditional", "g", "159"], ["Illness", "v", "176"], ["Cooking", "v", "177"], ["Furniture and appliances", "v", "178"], ["Describing location, people and things", "t", "187"], ["Stating preferences and opinions", "t", "188"], ["Reporting requests and orders", "t", "189"], ["Guessing", "t", "190"]], [["Adverbs of manner and modifiers", "g", "160"], ["Adjectives and their connotations", "g", "161"], ["Present perfect continuous", "g", "162"], ["Types of books, films, and TV programs", "v", "179"], ["Crime and punishment", "v", "180"], ["Political systems", "v", "181"], ["Possibility, probability and certainty", "t", "191"], ["Describing faulty goods", "t", "192"], ["Refusing", "t", "193"], ["Summarizing", "t", "225"]], [["Look + adjective, look like + noun", "g", "163"], ["Be able to, can, manage to", "g", "164"], ["Past perfect simple", "g", "165"], ["Have and have got", "g", "166"], ["Family relationships", "v", "182"], ["Pets and animals", "v", "183"], ["Consumer services", "v", "184"], ["Expressing regret", "t", "226"], ["Drawing conclusions", "t", "227"], ["Describing cause and effect", "t", "228"]], [["Be allowed to and be supposed to", "g", "167"], ["A few, a little, few, little", "g", "168"], ["Although, in spite of, despite", "g", "169"], ["Hotel facilities", "v", "185"], ["Affixes", "v", "186"], ["Collocations", "v", "211"], ["Work, working conditions", "v", "212"], ["Stating purpose", "t", "229"], ["Emphasizing", "t", "230"], ["Stating contrast", "t", "231"]], [["Question tags", "g", "170"], ["Future perfect continuous", "g", "277"], ["Past perfect continuous", "g", "278"], ["Approximations with -ish", "v", "213"], ["Transportation", "v", "214"], ["Relationships", "v", "215"], ["Connotation", "v", "216"], ["Contradicting", "t", "264"], ["Instructing", "t", "265"], ["Expressing opinions formally and informally", "t", "266"]], [["Habit in the present and in the past", "g", "194"], ["Present perfect simple and continuous", "g", "195"], ["Past simple, past continuous, past perfect", "g", "196"], ["Will, going to", "g", "197"], ["Future perfect", "g", "198"], ["Homonyms", "v", "217"], ["Idiomatic expressions", "v", "218"], ["Sport and leisure", "v", "219"], ["Checking and clarifying information", "t", "267"], ["Paraphrasing", "t", "268"]], [["Phrasal verbs", "g", "199"], ["Zero, first, second and third conditionals", "g", "200"], ["Wish and If only", "g", "201"], ["Compounds of some, any, no, every", "g", "202"], ["Euphemisms", "v", "220"], ["Geography and climate", "v", "221"], ["At the bank", "v", "222"], ["Colloquial expressions and slang", "v", "223"], ["Expanding and exemplifying", "t", "269"], ["Persuading and convincing", "t", "270"]], [["Though, although, despite, in spite of", "g", "203"], ["Unless", "g", "204"], ["Otherwise", "g", "205"], ["Modals: present and perfect", "g", "206"], ["Participle adjectives", "v", "224"], ["Astrology and religions", "v", "246"], ["Nostalgia", "v", "247"], ["Coincidences and experiences", "v", "248"], ["Speculating", "t", "271"], ["Expressing annoyance", "t", "272"]], [["Always for frequency + present continuous", "g", "207"], ["Habit in the present and the past participle", "g", "208"], ["Present perfect simple and continuous", "g", "209"], ["Participles", "g", "210"], ["Uses of continuous tenses", "g", "237"], ["Learning and educational systems", "v", "249"], ["Eccentricity and individuality", "v", "250"], ["Creativity", "v", "251"], ["Comparing and contrasting", "t", "273"], ["Describing people", "t", "274"]], [["Uses of would", "g", "238"], ["Past perfect", "g", "239"], ["Order of adverbs", "g", "240"], ["Order of adjectives", "g", "241"], ["Ellipsis and elision", "g", "242"], ["Age and cultural differences", "v", "252"], ["Gender", "v", "253"], ["Politics", "v", "254"], ["Describing things", "t", "275"], ["Describing situations", "t", "276"]]];
const LISTEN = [["gOMypAhVaXE", "Travel"], ["xL3jQzi7q_M", "Sports"], ["DTvgAxi5mVA", "Reading and Books"], ["GH7x5w7mtjE", "Seasons"], ["audbOVSuCds", "Clothes and Fashion"], ["2Yk1M6URsCU", "Zoo Animals"], ["MX5DVYoggxY", "Nature"], ["M25ieTfZ1eI", "Fears"], ["uvkY-UGeCmk", "Cars and Driving"], ["r1ZZn-vgwVc", "Elementary School"], ["wUKvSlx95xc", "Road Trips"], ["vkOhudt_Ye8", "Museums"], ["LJRJ7IoAvls", "4th of July"], ["irGnL5nzR0Y", "Dentist"], ["AR1fMdWGUPk", "Weddings"], ["F1S8TBRNIU0", "Childhood"], ["zQNWyXKkdv0", "High School"], ["BiZ72VMogIk", "Stress"], ["xoqX3VYD8No", "Manners"], ["BXCQpEqu7L0", "'Listening Time' Podcast - Practice Your English Listening"], ["qu66xCXhxy4", "Job Interviews"], ["LZUM9y0qF3I", "Neighborhoods"], ["8ns2nEZA0YQ", "Middle School"], ["lVhk7UP3taY", "Motivation"], ["AlJ5w1oP1Gc", "Complaining"], ["6kDaIzmEMpE", "Communication"], ["hILfe20PsXk", "Happiness"], ["H8DyKBj5v3M", "Advanced English Listening Podcast"], ["Z-GfkjPXCwc", "Learning"], ["NzQlkiP0AAM", "Quiz - Test Your Skills"], ["QQlen7x2aFs", "Emotions"], ["XUQ9o86ETdg", "Quiz - But, Bought, Boat?"], ["M-kgH22l7lM", "Quiz - Chip, Cheap, Ship, Sheep"], ["0RMHvgtXIBc", "My Listening Tips (Speaking 4 Languages)"], ["Hi8Z1aQT3Lw", "Coffee"], ["_Y4NVXuPAfc", "Names"], ["FD-rEVsPfjg", "Practice - Patience"], ["Ap0sBWo4vw8", "Podcast - Thanksgiving"], ["3DkLcOwpqgg", "Practice - Childhood Activities"], ["d0nA3n5BLBk", "Practice - Inflation"], ["G015RgppUPI", "Practice - Old Age"], ["qWm1SinE5ok", "English Podcast - Pronunciation"], ["eFkAqeY0zaM", "Practice - Introverts and Extroverts"], ["W8oi7HRI6u0", "Podcast - Christmas"], ["AHgDVFP6r28", "Podcast - New Year, New Mindset"], ["C-PdyajGy3s", "Learning to Drive"], ["ROAXxUCnX8o", "Podcast - Why is it Hard to Become Advanced?"], ["56wTC4fQj5k", "Morning and Night People"], ["Y9wGDo_TfTE", "Using Subtitles"], ["FtqbKDuS_ew", "Good English Learners"], ["jqj5FdNIwsQ", "Soft Skills"], ["duqhbEmSmFg", "Relearning a Language"], ["ucngq2IBUew", "Flashcards for Learning English"], ["5uaqP-aSMTo", "Speaking Style"], ["QGZPUt7MP1k", "Learn English With Music"], ["VS2yAvQCaVg", "Unique Things in the US"]];
const TOPIC_VIDEOS = { "22": ["VYeBYn970a8", "How to read ALL NUMBERS in English - BIG NUMBERS, Decimals, Dates, Fractions, Phones, Ordinals", "English with Lucy"], "23": ["h6sAX1y35Zg", "A1 English Listening Practice - Money", "Listening Time"], "26": ["81MmK177K_c", "Learn to talk about the time! Easy English Conversations 💬 Episode 11", "BBC Learning English"], "27": ["DRl6tpsxchw", "DATES & YEARS in British & American English", "English with Lucy"], "28": ["zILBxN25nJs", "Shops: 10 Easy English Words 🏬🛒💳", "BBC Learning English"], "29": ["xL3jQzi7q_M", "A2 English Listening Practice - Sports", "Listening Time"], "30": ["GBiRbb9w3SE", "Learn English Job Vocabulary and Job Phrases", "Learn English with Bob the Canadian"], "31": ["WHYMGNbPv2U", "Let's Learn English Around the House and Home | English Video with Subtitles", "Learn English with Bob the Canadian"], "32": ["48MDYwdwMvY", "Colours: 10 Easy English Words 🌈🎨🏳️‍🌈🖼️", "BBC Learning English"], "33": ["qjwqKPU9uGQ", "Describing Dimensions of an Object in English (length, width, height, etc)", "Learn English with EnglishClass101.com"], "34": ["gNAo43v7QYs", "100 Body Part Words in English with Pictures: Advanced Vocabulary Lesson", "English with Lucy"], "35": ["QL2tNKHB6ew", "How to Cook in English: Cooking Vocabulary", "English Speaking Success"], "36": ["sMg4vj6ugSs", "Describing the weather where you are: Easy English Conversations 💬 Episode 8", "BBC Learning English"], "37": ["Wlehc1l50bk", "A1 English Listening Practice - Transportation", "Listening Time"], "38": ["oO4y4d-3Eus", "How to Talk about Injuries, Health Care, and Medicine in English! 🏥👩‍⚕️🚑", "Learn English with Bob the Canadian"], "39": ["yyClpj_GJDc", "How to talk about your feelings! Easy English Conversations 💬 Episode 14", "BBC Learning English"], "40": ["SHXPpsIJTb0", "Asking for and giving directions: Easy English Conversations 💬 Episode 5", "BBC Learning English"], "41": ["v9aRRuovJFQ", "The Vocabulary Show: Clothes shopping 🩳👚👒👕👖👗 Learn 26 English words and phrases in 10 minutes! 🏪", "BBC Learning English"], "42": ["sp3xU5WvRjA", "English Greetings and Introductions - Spoken English", "Oxford Online English"], "43": ["ug-xjtExqKA", "How to talk about prices in English - Basic Vocabulary", "English with Ronnie · EnglishLessons4U with engVid"], "44": ["I_tRSrPru94", "How to introduce yourself: Easy English Conversations 💬 Episode 1", "BBC Learning English"], "45": ["9OzIMC6XCiE", "How to describe people in English! Easy English Conversations Episode 17", "BBC Learning English"], "46": ["bq6GBbh3uhU", "How to talk about your daily routine: Easy English Conversations 💬 Episode 4", "BBC Learning English"], "47": ["gCs4knrlnD4", "Talk about your habits with Easy English Conversations 💬 Episode 12", "BBC Learning English"], "48": ["RQAWAS-c7xw", "Talking about Likes and Dislikes in English - A Real English Conversation with Bob and Jen", "Learn English with Bob the Canadian"], "49": ["LmDOQbwwlhw", "How to Express Your Opinion in English", "Learn English with Bob the Canadian"], "50": ["kTf0V4HyFtM", "Talk about what you did last weekend: Easy English Conversations 💬 Episode 13", "BBC Learning English"], "52": ["NzYxS_Xy0oM", "How to offer help - 06 - English at Work is here to help", "BBC Learning English"], "53": ["0M5QZmxzL7c", "How to Ask For Permission in English: CAN, COULD, MAY, DO YOU MIND?", "English with Alex · engVid"], "70": ["v9EU41cuhHY", "How to describe your family: Easy English Conversations 💬 Episode 15", "BBC Learning English"], "71": ["4C4wlOAscvY", "Talking about food 🍔🥒🍫 Real Easy English", "BBC Learning English"], "72": ["2mnL9jPVzsk", "Talking about clothes shopping: Easy English Conversations Episode 19", "BBC Learning English"], "73": ["FKwmUNffu7M", "Why are prices going up? 6 Minute English", "BBC Learning English"], "74": ["ecF1y2bI2T4", "Learn How To Talk About Your Daily Routine in English by Watching Me Act Out Mine", "Learn English with Bob the Canadian"], "75": ["osDr7To4Ml4", "How to talk about personality in English! Easy English Conversations 💬 Episode 16", "BBC Learning English"], "76": ["Jq9juAScEdg", "Describing People's Appearance in English - Visual Vocabulary Lesson", "Oxford Online English"], "77": ["1vUTq-Pd4Vs", "Talking about ability: Easy English Conversations 💬 Episode 9", "BBC Learning English"], "78": ["l6XCOoO0Mpk", "ALL Prefixes and Suffixes! - English Lesson", "Learn English with Papa Teach Me"], "79": ["qHWtJtRSYjc", "Talking about jobs 📈  👩‍🔬 💷 Real Easy English", "BBC Learning English"], "80": ["0bHRuF98CDc", "Transport: 10 Easy English Words 🚓🚲🚌✈️🛴", "BBC Learning English"], "81": ["--j2vUyXYEU", "🌎Top MOST Important Travel Phrases in English✈", "Speak English With Vanessa"], "82": ["96SnY-0Ofw0", "A1 English Listening Practice - Technology", "Listening Time"], "84": ["MYX7RVOf3Yc", "Let's Learn English at a Hotel! | An English Travel Lesson with Subtitles", "Learn English with Bob the Canadian"], "85": ["pEO9-iPZQWA", "Climate and extreme weather ⏲️ 6 Minute English", "BBC Learning English"], "86": ["I5l7e6oW-GM", "Phrases for expressing an opinion", "British Council | LearnEnglish Teens"], "87": ["CVCGEJvTays", "Improve Your English Conversations: How to talk about opinions", "English with Emma · engVid"], "88": ["_u5TuMpSQog", "20 Useful Phrases to Talk about Daily Routines: Essential Vocabulary", "English Speaking Success"], "91": ["5ni9VsxnVbE", "Pre-intermediate English #2: How to Talk About Experiences | Easy English at Home", "Easy English at Home"], "92": ["qdxgZPyzM6I", "Vox Pop 15: talking about experiences", "Cambridge English Spain"], "93": ["udWXxCOGgs8", "How to Talk About Emotions in English - Spoken English Lesson", "Oxford Online English"], "94": ["5VGtCbFclgk", "How to compare things in English - Easy English Conversations 💬 Episode 18", "BBC Learning English"], "95": ["JT0FKgE-qPI", "How to INVITE in English: Daily life English lesson", "Speak English With Vanessa"], "97": ["ceOhxZjDt-g", "Learn how to describe things: Easy English Conversations 💬 Episode 10", "BBC Learning English"], "98": ["GlNbzAGZC2M", "Shopping at the Grocery Store - English Conversation", "Easy English"], "99": ["FMGxeChtYLc", "English Modal Verbs - May, Might, Could, Can - Talking About Possibilities", "Oxford Online English"], "100": ["yAsKE9FcJa4", "WISH & HOPE: What's the difference?", "English with Ronnie · EnglishLessons4U with engVid"], "101": ["sFt4kkiJN6Q", "How To Talk About Obligations In English", "Learn English with Bob the Canadian"], "102": ["4MhzYRcj6Nw", "Easy English Conversation: How to Ask for and Give Instructions", "Adam’s English Lessons · engVid"], "103": ["WrCXAnwllHM", "Polite English: 10 Ways to Make Offers (formal → neutral → casual)", "English with Alex · engVid"], "104": ["UsvNXyblKz8", "CONVERSATIONS with Retired People: Life Advice | Easy English 226", "Easy English"], "105": ["7wT7BzAoyj0", "Making Suggestions in English - Spoken English Lesson", "Oxford Online English"], "106": ["T-IV_B3JGgk", "How to apologise in English", "British Council | English"], "107": ["543IqLUq1W4", "5 Ways to Say, \"Thank You!\" and \"Congratulations!\" in English", "Learn English with Bob the Canadian"], "108": ["t76LcMezNN4", "Five ways to talk about the future in English - a Mini English Lesson", "British Council | English"], "124": ["rdldHdDMXDA", "How to describe APPEARANCE in English - Essential Advanced Adjective Vocabulary Lesson", "English with Lucy"], "125": ["RaB5Bydz8rE", "How to Talk About Illness and Medicine in English", "Oxford Online English"], "126": ["S0cCk0-wisU", "Music vocabulary in English - going to a concert", "British Council | English"], "127": ["m27Cck_LGHc", "House vocabulary, Parts of the House, Rooms in the House, House Objects and Furniture", "Easy English"], "129": ["KHimUkNBDiQ", "What are your favourite famous sites? 🎡 | Improve your listening with Real Easy English", "BBC Learning English"], "130": ["audbOVSuCds", "A2 English Listening Practice - Clothes and Fashion", "Listening Time"], "131": ["ioldoJQYKyQ", "How to Say BIG NUMBERS in English", "Speak English With Vanessa"], "132": ["QnxESeRB2j4", "An English Lesson About Travel and Tourism 🧳🚌✈️", "Learn English with Bob the Canadian"], "133": ["GBiRbb9w3SE", "Learn English Job Vocabulary and Job Phrases", "Learn English with Bob the Canadian"], "134": ["hoyhPZDp3dE", "How to Talk About Your Free Time and Hobbies in English - Spoken English Lesson", "Oxford Online English"], "136": ["s_nwSnW4q6I", "Real English Conversation: Big Life Changes", "Speak English With Vanessa"], "137": ["VulvsnX3u0Y", "Learn English Political Vocabulary with TV Series", "Learn English With TV Series"], "138": ["Mmuiq4E7od4", "Animals: 10 Easy English Words 🐱🐶🐍🦁🐄", "BBC Learning English"], "139": ["_mw9-uk_QFk", "Basic English vocabulary for restaurants", "ENGLISH with James · engVid"], "140": ["p4mBf_RgvVQ", "Do Not Ask These Questions in an English Conversation", "Learn English with Bob the Canadian"], "141": ["C8USApQKRg4", "New Experiences and Life Events - English Conversation", "Easy English"], "142": ["DPYJQSA-x50", "Asking for and Giving Directions", "Easy English"], "143": ["dgqFsUAuP24", "Describing People's Appearance and Personality Conversation", "Easy English"], "144": ["JgB6-RWnV9M", "Talking about travel: 🚴🚗🚆 Real Easy English", "BBC Learning English"], "145": ["uUMPULuwdLI", "How to Order Food at a Restaurant in English", "Learn English with Bob the Canadian"], "146": ["wUF33157hYI", "How to talk about likes and dislikes: Easy English Conversations 💬 Episode 7", "BBC Learning English"], "147": ["XlBfQXcGg9w", "'prefer', 'would prefer', or 'would rather'? Ask BBC Learning English", "BBC Learning English"], "148": ["FCIIIDYkqTo", "How to use modals of deduction - a Mini English Lesson", "British Council | English"], "149": ["sv9DItmJvlI", "How do climate scientists make predictions? ⏲️ 6 Minute English", "BBC Learning English"], "150": ["dH7LF_bbHu0", "How to make suggestions in English", "British Council | English"], "151": ["QWBwCoecvkM", "Make polite requests - 05 - English at Work would like you to watch", "BBC Learning English"], "152": ["km3xMfQSmAU", "Must, Have to, and Should for Obligation and Advice in English", "Learn English with EnglishClass101.com"], "153": ["rZkpJBZt_0U", "Conversation Lesson | How To Be Polite & Show Respect in English", "mmmEnglish"], "171": ["Jq9juAScEdg", "Describing People's Appearance in English - Visual Vocabulary Lesson", "Oxford Online English"], "172": ["APUx2YN7sH4", "How to describe personality and character in English (with pronunciation)", "English with Lucy"], "173": ["ybJ-_bVpMsU", "Make vs. Do | Learn English Vocabulary", "Learn English with EnglishClass101.com"], "174": ["q4JyFF46528", "Do you like cleaning? 🚽🧹🧽 | Improve your listening skills with Real Easy English", "BBC Learning English"], "175": ["N2StxicQois", "Talking about holidays 🌊☀️⛱️ Real Easy English", "BBC Learning English"], "176": ["mOo909c50Ko", "English Listening Practice - Being Sick", "Learn English with Bob the Canadian"], "177": ["iUDfTbBg1bc", "Learn English While Baking Cookies with Me in the Kitchen!", "Learn English with Bob the Canadian"], "178": ["NUJsFcYpo5U", "English Vocabulary In Use | Furniture and Rooms Around The House", "English Like A Native"], "179": ["BSABmr8hX7s", "Talking about films 🎬🍿  Real Easy English", "BBC Learning English"], "180": ["AVuC13JIumQ", "Crime and Law English Vocabulary! - IELTS Essential Vocabulary!", "Learn English with Papa Teach Me"], "181": ["dGnju-_KyYE", "Political Vocabulary in English: 21 Common Terms", "Adam’s English Lessons · engVid"], "182": ["SuDCMjuhDxc", "Talking About Your Family in English. Podcast #8 | A1-A2", "Easy English Podcast Show"], "183": ["0UIcwcYrPek", "Talking about pets 🐶🐱🐹 Real Easy English", "BBC Learning English"], "185": ["MYX7RVOf3Yc", "Let's Learn English at a Hotel! | An English Travel Lesson with Subtitles", "Learn English with Bob the Canadian"], "186": ["l6XCOoO0Mpk", "ALL Prefixes and Suffixes! - English Lesson", "Learn English with Papa Teach Me"], "187": ["IEF6rtgcZxQ", "Describing People, Places and Things", "Easy English"], "188": ["jLFz5rzzEJE", "Speaking skills practice: Different opinions (Intermediate B1)", "British Council | LearnEnglish Teens"], "189": ["nec6ozGJli0", "Can you use REPORTED SPEECH? Grammar Lesson + Examples", "mmmEnglish"], "191": ["skqj4jOSQU4", "How to use English Modal Verbs  |  Possibility & Probability", "mmmEnglish"], "192": ["ceOhxZjDt-g", "Learn how to describe things: Easy English Conversations 💬 Episode 10", "BBC Learning English"], "193": ["WFDvDcozhYM", "Politely refusing something – 16 – English at Work helps you make polite refusals", "BBC Learning English"], "211": ["CqRloBkyqQs", "Collocations in English - Learn English Vocabulary", "Oxford Online English"], "212": ["O6h8qq5rBi0", "Talking about the office 💻👨‍💼🖇 Real Easy English", "BBC Learning English"], "214": ["Fxi4uYmCrPo", "Talking about public transport 🚌🚈🚋 Real Easy English", "BBC Learning English"], "215": ["ILYlJIvFZQ4", "Words and Expressions for Dating and Relationships", "Easy English"], "216": ["WuIdsR6lUSk", "Everyday Grammar TV: Connotations", "VOA Learning English"], "217": ["N1VYBbsKgmE", "SAME WORDS: DIFFERENT MEANINGS! (pronunciation AND definition changes!)", "English with Lucy"], "218": ["HclqADvf35Y", "Learn 15 Common English Idioms (With Examples)", "linguamarina"], "219": ["QHOmj2TO4mM", "Talk About Sports in English - Improve Spoken English Conversation", "Oxford Online English"], "221": ["qoNRZKgLDhg", "Climate change: Are there too many people? - 6 Minute English", "BBC Learning English"], "222": ["7Lh1tMsRw3U", "Learn How to Speak English at the Bank | English Video with Subtitles", "Learn English with Bob the Canadian"], "223": ["_bC0J-zFTLE", "BRITISH SLANG | 5 Colloquial British English Words", "English with Lucy"], "225": ["Z2OGUQ5A44Q", "How to Summarise a Text in English - Improve English Comprehension", "Oxford Online English"], "226": ["PxR14JwJZt0", "Easy English Conversation: REGRETS", "English with Emma · engVid"], "227": ["IekcKrnm6ME", "CONCLUSIONS – How to finish speaking in English", "English with Emma · engVid"], "228": ["TkYO-uprqQQ", "How to talk about cause and effect - 6 Minute English", "BBC Learning English"], "229": ["4oCoWq-iuRU", "Elementary English #21: Expressing Purpose | Easy English at Home", "Easy English at Home"], "230": ["P7dcdEoNA_E", "Grammar: Giving emphasis in English - BBC English Masterclass", "BBC Learning English"], "231": ["V8lKfgtCzME", "How to Compare and Contrast: Phrases, Connectors and Idioms", "English Speaking Success"], "246": ["us2JILvMvi8", "Culture & Vocabulary: Major religions of the world", "English with Ronnie · EnglishLessons4U with engVid"], "247": ["pXeYSMVfWpw", "Why Do We Feel Nostalgic? | Learn English Through Real Conversations", "Easy English With Ken And Everlyn"], "248": ["h36Mt9r_gk8", "English Conversation Practice |  Coincidences | Learn English Through Real Conversations", "Easy English Conversations"], "249": ["SXR3KPLyyt0", "A1 English Listening Practice - Education", "Listening Time"], "251": ["s8YxQkCCwAc", "Talking about creativity 🧑‍🎨🪡📷 Real Easy English", "BBC Learning English"], "252": ["G015RgppUPI", "English Listening Practice - Old Age", "Listening Time"], "253": ["xrzl4Bmf1fs", "Gender-inclusive Language - How to avoid sexism", "English with Emma · engVid"], "254": ["h2jBsmGKwLs", "Vocabulary: Talking about POLITICS in English", "Adam’s English Lessons · engVid"], "264": ["fQcga26aoL8", "How to agree or disagree in English", "British Council | English"], "265": ["hgdM-8XQjVs", "The Teachers' Room: Top tips for giving instructions", "BBC Learning English"], "266": ["I5l7e6oW-GM", "Phrases for expressing an opinion", "British Council | LearnEnglish Teens"], "267": ["tAR4AJgJIrs", "Checking information - 09 - English at Work checks that things are correct", "BBC Learning English"], "268": ["sgMJ16WUEPg", "English Writing - Paraphrasing", "Learn English with Rebecca · engVid"], "269": ["TR0JZiapxXM", "50+ Advanced Phrases For English Conversations", "mmmEnglish"], "270": ["kXxY15IVpJ8", "How to persuade someone in English", "British Council | English"], "271": ["LK4Ia7CDYZE", "Mini English Lessons: Speculation", "British Council France"], "272": ["eDNpSddtn6E", "How to... show annoyance", "BBC Learning English"], "273": ["EOsxooAh9_4", "5 Ways to Compare and Contrast in English", "Oxford Online English"], "274": ["7bdRcIpN1jU", "How to Describe a Person in English - Spoken English Lesson", "Oxford Online English"], "275": ["q0iN67jtJxI", "How to Describe Things You've Done in English", "Learn English with Bob the Canadian"], "276": ["yVWrxm6IU3w", "How to Respond to Different Situations in English", "Learn English with Bob the Canadian"] };
const RONNIE = { "1": ["MF4mDLHagSU", "“Do” Questions & Negatives – DO, DOES, DON’T, DOESN’T"], "2": ["eR16ju68eRk", "“She” or “her”? “He” or “his”? Subjective & Objective Pronouns"], "3": ["3zJQoQLCeNo", "A, AN, THE - Articles in English"], "6": ["iYlYJDPh_g8", "English for Beginners & Children: AND, OR, BUT"], "7": ["M7jf50kkP6Y", "I HATE English! Surprising plurals and singulars 😕"], "9": ["c1AFRu2HszU", "Is that word an ADJECTIVE? Use my grammar trick!"], "12": ["HHt52kFa2ow", "English Grammar: AUXILIARY VERBS – be, do, have"], "13": ["SmSKJ-t8lJ8", "Future Tense - WILL & GOING TO"], "17": ["1UFbbr84-VE", "Simple Past Negative (English Tenses for Beginners)"], "18": ["23sIBk6gL4w", "Learn CONTINUOUS TENSES in English the EASY way!"], "20": ["yFWVbV3fd3I", "English Grammar - Superlative Adjectives - biggest, best, most beautiful, etc."], "22": ["Xw1EdCN8Fy4", "English Pronunciation: How to pronounce numbers"], "23": ["u2dX7hhM-Zs", "Vocabulary & Tips to SAVE MONEY"], "28": ["-LmpC72cRcs", "Learn Real English - SHOPPING"], "29": ["xPEChp4DCO8", "English Vocabulary - How to use PLAY, GO, DO for sports"], "30": ["iqeghm8Uut8", "Job Interview Skills: Questions & Answers"], "31": ["ChwuD-_jOSM", "Learn English vocabulary in the BATHROOM :)"], "32": ["Y2VAOHGUh00", "Basic English Vocabulary: COLORS"], "34": ["mxP9FTry6AE", "English Vocabulary: The face & hair"], "35": ["hnz0_t2yz7I", "Learn English - 5 common mistakes when talking about food"], "37": ["qhQ1_Y5l2Qk", "Transportation Vocabulary & Phrasal Verbs - GET ON, GET OUT OF, RIDE, GO"], "38": ["cbH9avLPanU", "Speaking English - Going to the dentist"], "40": ["CH0CakSr_b4", "English Vocabulary - LOST"], "41": ["Nwwhr7RWFs0", "English Vocabulary - Getting Dressed"], "42": ["3PE3e0rXSPw", "How to introduce yourself in a group"], "43": ["ug-xjtExqKA", "How to talk about prices in English - Basic Vocabulary"], "46": ["MDpvtnwqYJM", "PHRASAL VERBS to talk about what you do every morning"], "49": ["SRvL9J4k490", "Conversation Skills - Giving your opinion"], "51": ["zQY7CIO2FSQ", "7 Casual English Expressions for Saying “No” Naturally & Politely"], "55": ["gFc6STGTU4w", "Basic English Grammar - TOO MUCH, TOO MANY, A LOT OF"], "59": ["JSXHFAAM_xU", "Turn NOUNS & VERBS into ADJECTIVES!"], "60": ["0HPKwhngB-U", "English Grammar - Adjectives & Adverbs"], "62": ["W0e3dbx0r7M", "Tenses in English - Future or Present Continuous?"], "63": ["uMhE2dp1rko", "Learn English Grammar: Superlative Adjectives"], "66": ["viOLkYk1QAc", "English Grammar: MUST & HAVE TO"], "70": ["3r7h-jk4b1A", "Speaking English - Talking about Family"], "71": ["gCYnPkdDIQs", "British & American English: Food Vocabulary"], "72": ["LSQ5xi0Biyk", "“TAKE IT OFF!” Learn English Phrasal Verbs for Clothes & Shopping"], "73": ["ug-xjtExqKA", "How to talk about prices in English - Basic Vocabulary"], "74": ["MDpvtnwqYJM", "PHRASAL VERBS to talk about what you do every morning"], "75": ["_f3EOwIfghs", "Learn 20+ words to talk about personality & character in English"], "78": ["RuXv2vyPPZY", "How to change a verb into a noun!"], "79": ["iqeghm8Uut8", "Job Interview Skills: Questions & Answers"], "80": ["qhQ1_Y5l2Qk", "Transportation Vocabulary & Phrasal Verbs - GET ON, GET OUT OF, RIDE, GO"], "84": ["waN0cJ2S2Xk", "English Vocabulary - Appointments & Reservations"], "86": ["SRvL9J4k490", "Conversation Skills - Giving your opinion"], "88": ["oe_KVPPbfPM", "Speaking English - Bad Habits"], "98": ["9QuHTaTLUqw", "English Vocabulary & Expressions for SHOPPING in North America"], "104": ["S1CNJqOCZwE", "STOP giving advice in English!"], "106": ["1MoBQhu9M88", "SORRY! Why Canadians say “sorry” so much"], "110": ["_8ObuO5neR0", "Present Perfect or Past Perfect?"], "114": ["QTQb42w7oig", "English Grammar - Easy Introduction to Passive"], "120": ["ttUbJjKBncQ", "Conditionals: zero & first conditionals (English Grammar)"], "121": ["tN35Lqcpsuk", "“I used to…” & “I would…”: Talking about the past in English"], "125": ["sM3nxSoO3kU", "English Vocabulary - Bad Eyesight: glasses, contacts, optometrist, eye doctor..."], "127": ["x9TM-WhyT7c", "Vocabulary - Tools & hardware: screw, hammer, wrench, level..."], "130": ["Nwwhr7RWFs0", "English Vocabulary - Getting Dressed"], "131": ["Xw1EdCN8Fy4", "English Pronunciation: How to pronounce numbers"], "133": ["R5CEiuJPI3Q", "Update your resume and get a job!"], "134": ["xPEChp4DCO8", "English Vocabulary - How to use PLAY, GO, DO for sports"], "136": ["u7OcCscC7Mo", "English Vocabulary - Birth & Growing Up"], "138": ["GnYFd9-5EQI", "Animals and the sounds they make!"], "139": ["fWafoyMV9ug", "Speaking English - How to order in a restaurant"], "143": ["uNpTKVsRZmY", "Test Your Personality, Improve Your English!"], "144": ["waN0cJ2S2Xk", "English Vocabulary - Appointments & Reservations"], "145": ["fWafoyMV9ug", "Speaking English - How to order in a restaurant"], "158": ["lcnVMh0tR9w", "Grammar: Learn to use REPORTED SPEECH in English"], "160": ["Z4j5MZ3PblA", "Learn English Adverbs FAST! (-ly, -ward, -wise, and more)"], "165": ["7Mni3yDpIWo", "Past Simple and Past Perfect - Tenses in English"], "166": ["7kwRSIIMRXk", "Basic English Grammar: HAVE, HAS, DON’T HAVE, DOESN’T HAVE"], "170": ["jY46m3rhxwk", "English Grammar - Tag Questions"], "172": ["_f3EOwIfghs", "Learn 20+ words to talk about personality & character in English"], "173": ["9wTgV1g8NJQ", "DO & MAKE - How to talk about housework in English"], "174": ["9wTgV1g8NJQ", "DO & MAKE - How to talk about housework in English"], "176": ["-C3ptVkzf5o", "Are You Feeling Bad? These 10 ENGLISH WORDS Say That Better."], "177": ["OvrQJoIS6Hw", "Learn English: Basic Kitchen Vocabulary"], "178": ["OvrQJoIS6Hw", "Learn English: Basic Kitchen Vocabulary"], "182": ["URoJ6l5MVlY", "Learn English: What we call the people we love ❤❤❤"], "183": ["CgGicK1q1eg", "Real English: Taking care of your pet DOG!"], "186": ["c9ZxKIDiF-E", "Noun → Verb: How to Use -ize, -en, -ify, -ate"], "193": ["zQY7CIO2FSQ", "7 Casual English Expressions for Saying “No” Naturally & Politely"], "196": ["7Mni3yDpIWo", "Past Simple and Past Perfect - Tenses in English"], "197": ["SmSKJ-t8lJ8", "Future Tense - WILL & GOING TO"], "199": ["5LuIRvQiJ_E", "VERBS to PHRASAL VERBS: Their meaning changes!"], "201": ["yAsKE9FcJa4", "WISH & HOPE: What's the difference?"], "211": ["TOXFZigrPzE", "How to use “GET” like a native English speaker"], "212": ["4AO6umBH6gQ", "How to Succeed in Work Meetings (Even if English isn’t your first language!)"], "214": ["WCfV7OkNCDo", "British & American English: Cars & Driving Vocabulary"], "217": ["vR-QqujzKMQ", "Learn 17 homophone pairs in English: be/bee, know/no, hear/here…"], "218": ["5RCk5MFSbS0", "EASY ENGLISH: 7 Common Expressions"], "219": ["xPEChp4DCO8", "English Vocabulary - How to use PLAY, GO, DO for sports"], "222": ["-hZjv-E1y7c", "Learn Real English: How to pay with DEBIT and CREDIT CARDS"], "223": ["k8kd-_4TenY", "How slang is \"made\" in English - bad-ass, wicked, deadly, sick"], "226": ["vYzGnlJ263Q", "English Speaking - Mistakes & Regrets (\"I should have studied\" etc.)"], "237": ["23sIBk6gL4w", "Learn CONTINUOUS TENSES in English the EASY way!"], "238": ["tN35Lqcpsuk", "“I used to…” & “I would…”: Talking about the past in English"], "239": ["_8ObuO5neR0", "Present Perfect or Past Perfect?"], "252": ["0gGAiNukfIQ", "Speaking English - Talking about your age"], "267": ["t1RPmY3Xkdc", "How to understand native speakers' questions in English"], "269": ["gw5bkBk0gz4", "Conversation Skills - How to keep a conversation going"], "272": ["TcrfYuIUhT8", "How to fake a conversation (when people are boring or annoying)"], "276": ["tw2ZlBO5w60", "How to handle uncomfortable situations"] };
const CAT = { g: "gramática", v: "vocabulário", t: "tópico" };
const VIDEO = (id) => "https://www.nacaofluente.com/blog/como-aprender-ingles-no-youtube/?video=" + id;
const PLAYLIST_ID = "PLhNRdHEdUQexUblCTMd1ATwOd5J4SxtNM";
const YT = (id) => `https://www.youtube.com/watch?v=${id}&list=${PLAYLIST_ID}`;
const DAYN = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];
const CHECKPOINTS = { 8: "Faça o EF SET de 90 min para ver seu nível de partida.", 16: "EF SET de novo: a meta é B1 firme.", 20: "EF SET: se der B2 com folga, marque o B2 First.", 26: "Último EF SET antes da prova." };
const TIPS = { 5: "Past simple está aqui: é um dos seus pontos fracos, não pule.", 16: "Past simple vs Present perfect: foco total, cai muito na prova.", 17: "Second conditional: é o \"I would…\" que você trocava por \"I will\".", 11: "Past continuous e Present perfect juntos: faça frases sobre o seu último emprego.", 22: "Revise todos os passados: Past simple, continuous e perfect." };
const REVIEW = ["Reler anotações da semana", "Anki com o vocabulário da semana", "Escrever 5 frases com a gramática nova e mandar ao Claude", "Conversa de 10 min com o Claude sobre os temas"];
const PHASES = [[1, 8, "Revisão A1–A2"], [9, 16, "A2–B1"], [17, 20, "B2"], [21, 26, "C1 + prova"]];
const PACE_LABEL = { 3: "3 meses", 6: "6 meses", 12: "12 meses" };
const LEVEL = (w) => w <= 8 ? "Revisão A1–A2" : w <= 16 ? "A2–B1" : w <= 20 ? "B2" : "C1 · reforço para a prova";
const DEFAULT_START = "2026-11-02";
const LSKEY = "rumo-b2-v1";
const LISTEN_RULES = [
    [/travel|tourism|holiday|hotel/i, "gOMypAhVaXE"], [/sport|hobbies|leisure|interests/i, "xL3jQzi7q_M"],
    [/book|reading/i, "DTvgAxi5mVA"], [/season|weather|climate/i, "GH7x5w7mtjE"],
    [/cloth|fashion|appearance|accessor/i, "audbOVSuCds"], [/animal|pets/i, "2Yk1M6URsCU"],
    [/geography/i, "MX5DVYoggxY"], [/feel|emotion|hopes/i, "QQlen7x2aFs"],
    [/\bcars?\b|transport|driv/i, "uvkY-UGeCmk"], [/education|school/i, "r1ZZn-vgwVc"],
    [/learning/i, "Z-GfkjPXCwc"], [/festival|celebration/i, "LJRJ7IoAvls"],
    [/wedding|relationship/i, "AR1fMdWGUPk"], [/health|illness/i, "irGnL5nzR0Y"],
    [/\bjobs?\b|work|career|interview/i, "qu66xCXhxy4"], [/food|meal|cooking|restaurant/i, "Hi8Z1aQT3Lw"],
    [/buildings|shops|places|directions/i, "LZUM9y0qF3I"], [/personality|character/i, "eFkAqeY0zaM"],
    [/experience|life changes|biographical/i, "F1S8TBRNIU0"], [/routine|daily/i, "56wTC4fQj5k"],
    [/complain|faulty/i, "AlJ5w1oP1Gc"], [/apolog|manners|refus|thank/i, "xoqX3VYD8No"],
    [/greeting|introducing|countries|personal information/i, "_Y4NVXuPAfc"]
];
function listenFor(items, seen) {
    const out = [];
    items.forEach(it => {
        const tv = TOPIC_VIDEOS[it[2]];
        if (tv && !seen.has(tv[0])) {
            seen.add(tv[0]);
            out.push({ url: "https://www.youtube.com/watch?v=" + tv[0], title: tv[1], ch: tv[2] });
            return;
        }
        const r = LISTEN_RULES.find(x => x[0].test(it[0])), pl = r && LISTEN.find(x => x[0] === r[1]);
        if (pl && !seen.has(pl[0])) {
            seen.add(pl[0]);
            out.push({ url: YT(pl[0]), title: pl[1], ch: "Listening Time" });
        }
    });
    return out.slice(0, 3);
}
const esc = (s) => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const short = (s) => s.length > 70 ? s.slice(0, 67).trimEnd() + "…" : s;
const $ = (id) => document.getElementById(id);
function blank() { return { start: DEFAULT_START, pace: 6, done: {}, when: {}, sent: {}, note: "", extra: {}, efset: [], journal: {} }; }
function normalize(d) {
    const b = blank();
    if (!d)
        return b;
    return { start: d.start || b.start, pace: ([3, 6, 12].includes(d.pace) ? d.pace : 6), done: d.done || {}, when: d.when || {}, sent: d.sent || {}, note: d.note || "", extra: d.extra || {}, efset: Array.isArray(d.efset) ? d.efset : [], journal: d.journal || {} };
}
const sig = (s) => JSON.stringify([s.start, s.pace, s.done, s.when, s.sent, s.extra, s.efset, s.journal]);
let state = blank();
try {
    state = normalize(JSON.parse(localStorage.getItem(LSKEY) || "null"));
}
catch (e) { }
const DAYS = [];
const LESSON = new Map();
WEEKS.forEach((_, i) => plan(i + 1).forEach(items => {
    const idx = DAYS.length;
    DAYS.push({ w: i + 1, items });
    items.forEach(it => LESSON.set(it[2], { title: it[0], cat: it[1], idx }));
}));
const TOTAL = DAYS.length;
function plan(w) {
    const items = WEEKS[w - 1], by = { g: [], v: [], t: [] };
    items.forEach(it => by[it[1]].push(it));
    const order = [];
    let i = 0;
    while (order.length < items.length) {
        for (const c of ["g", "v", "t"])
            if (by[c][i])
                order.push(by[c][i]);
        i++;
    }
    return [0, 1, 2, 3, 4].map(d => order.slice(d * 2, d * 2 + 2));
}
function scheduled(n) {
    const r = state.pace === 3 ? [2 * n, 2 * n + 1] : state.pace === 6 ? [n] : n % 2 === 0 ? [n / 2] : [];
    return r.filter(i => i >= 0 && i < TOTAL);
}
function weekdayOf(idx) { return state.pace === 3 ? Math.floor(idx / 2) : state.pace === 6 ? idx : idx * 2; }
function startDow() { return (parseDate(state.start).getDay() + 6) % 7; }
const startOffset = () => startDow() < 5 ? startDow() : 0;
function firstMonday() { const x = parseDate(state.start), dow = startDow(); x.setDate(x.getDate() + (dow < 5 ? -dow : 7 - dow)); return x; }
const weekdayN = (wk, d) => (wk - 1) * 5 + d - startOffset();
const calWeekOf = (idx) => Math.floor((weekdayOf(idx) + startOffset()) / 5) + 1;
const numWeeks = () => calWeekOf(TOTAL - 1);
function weekIdx(wk) { return [0, 1, 2, 3, 4].flatMap(d => scheduled(weekdayN(wk, d))); }
function weekDone(wk) {
    const vids = weekIdx(wk).flatMap(i => DAYS[i].items);
    return [vids.filter(it => state.done["v" + it[2]]).length, vids.length];
}
function levelOfWeek(wk) { const i = weekIdx(wk)[0]; return LEVEL(i === undefined ? 26 : DAYS[i].w); }
function parseDate(s) { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); }
function iso(dt) { return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`; }
function dayDate(wk, d) { const x = firstMonday(); x.setDate(x.getDate() + (wk - 1) * 7 + d); return x; }
function plannedDate(idx) { const n = weekdayOf(idx) + startOffset(); return dayDate(Math.floor(n / 5) + 1, n % 5); }
const fmt = new Intl.DateTimeFormat("pt-PT", { day: "numeric", month: "short" });
function currentWeek() {
    const diff = Math.round((new Date().setHours(0, 0, 0, 0) - firstMonday().getTime()) / 86400000);
    return Math.min(numWeeks(), Math.max(1, Math.floor(diff / 7) + 1));
}
let docRef = null, saveTimer, syncEl = null;
function save() {
    try {
        localStorage.setItem(LSKEY, JSON.stringify(state));
    }
    catch (e) { }
    if (!docRef)
        return;
    clearTimeout(saveTimer);
    saveTimer = window.setTimeout(async () => {
        try {
            await docRef.set(state);
            if (syncEl)
                syncEl.textContent = "Progresso salvo na sua conta";
        }
        catch (e) {
            if (syncEl)
                syncEl.textContent = "Salvo só neste navegador";
        }
    }, 600);
}
function merge(local, r) {
    const ef = {};
    local.efset.concat(r.efset).forEach(x => { ef[x.date] = x; });
    return { start: r.start, pace: r.pace, done: Object.assign({}, local.done, r.done), when: Object.assign({}, local.when, r.when), sent: Object.assign({}, local.sent, r.sent), note: r.note || local.note, extra: Object.assign({}, local.extra, r.extra), efset: Object.values(ef).sort((a, b) => a.date < b.date ? -1 : 1), journal: Object.assign({}, local.journal, r.journal) };
}
function startSync(rerender, statusId) {
    syncEl = document.getElementById(statusId);
    window.addEventListener("storage", e => {
        if (e.key !== LSKEY || !e.newValue)
            return;
        try {
            const r = normalize(JSON.parse(e.newValue));
            if (sig(r) !== sig(state)) {
                state = r;
                rerender();
            }
        }
        catch (err) { }
    });
    (async () => {
        if (syncEl)
            syncEl.textContent = "Salvo neste navegador";
        try {
            const cl = window.claude;
            if (!cl || !cl.use)
                return;
            const [db, user] = await Promise.all([cl.use("db"), cl.use("user")]);
            if (!db || !user)
                return;
            const id = await user.id();
            if (!id)
                return;
            docRef = db.collection("data/users/" + id).doc("progresso");
            const snap = await docRef.get();
            if (snap.exists)
                state = merge(state, normalize(snap.data()));
            if (syncEl)
                syncEl.textContent = "Progresso salvo na sua conta";
            save();
            rerender();
            docRef.onSnapshot((s) => {
                if (!s.exists)
                    return;
                const r = normalize(s.data());
                if (sig(r) !== sig(state)) {
                    state = r;
                    try {
                        localStorage.setItem(LSKEY, JSON.stringify(state));
                    }
                    catch (e) { }
                    rerender();
                }
            });
        }
        catch (e) {
            if (syncEl)
                syncEl.textContent = "Salvo só neste navegador";
        }
    })();
}
const FADE_AT = 15;
const WMIN = 50, WMAX = 150;
let cur = iso(new Date());
const words = (s) => (s.trim().match(/[A-Za-zÀ-ÿ'’-]+/g) || []).length;
const entries = () => Object.keys(state.journal).filter(d => state.journal[d].text.trim()).sort();
function lessonsOn(day) {
    const done = [];
    Object.keys(state.when).forEach(k => {
        if (!/^v\d+$/.test(k) || state.when[k] !== day || !state.done[k])
            return;
        const l = LESSON.get(k.slice(1));
        if (l)
            done.push([l.title, l.cat, k.slice(1)]);
    });
    if (done.length)
        return done;
    const diff = Math.round((parseDate(day).getTime() - firstMonday().getTime()) / 86400000), dow = ((diff % 7) + 7) % 7;
    const out = [];
    if (diff >= 0 && dow < 5)
        scheduled(Math.floor(diff / 7) * 5 + dow - startOffset()).forEach(i => out.push(...DAYS[i].items));
    (state.extra[day] || []).forEach(e => { if (e.kind === "adv" && DAYS[e.ref])
        out.push(...DAYS[e.ref].items); });
    return out;
}
function prompts(ls) {
    const of = (c) => ls.filter(l => l[1] === c).map(l => `<b>${esc(l[0])}</b>`).join(", ");
    const g = of("g"), v = of("v"), t = of("t");
    const p = [];
    p.push(ls.length
        ? "Sem olhar as anotações, explique em inglês o que você estudou hoje: a regra, um exemplo e quando usar."
        : "Conte em inglês como foi o seu dia: o que fez, com quem e o que achou.");
    if (g)
        p.push(`Escreva 3 frases suas, sobre a sua vida, usando ${g}.`);
    if (v)
        p.push(`Use pelo menos 3 palavras novas de ${v}.`);
    if (t)
        p.push(`Escreva como se estivesse numa conversa: ${t}.`);
    if (!g)
        p.push("Use pelo menos um verbo no passado e um no futuro.");
    p.push(`<span class="pt-pt">No fim, em 1 ou 2 frases (pode ser em português): o que foi difícil hoje e o que você vai revisar amanhã?</span>`);
    return p;
}
function streak() {
    const set = new Set(entries()), d = new Date();
    if (!set.has(iso(d)))
        d.setDate(d.getDate() - 1);
    let n = 0;
    while (set.has(iso(d))) {
        n++;
        d.setDate(d.getDate() - 1);
    }
    return n;
}
function stats() {
    const es = entries(), last7 = es.slice(-7).map(d => words(state.journal[d].text));
    const avg = last7.length ? Math.round(last7.reduce((a, b) => a + b, 0) / last7.length) : 0;
    const total = es.reduce((a, d) => a + words(state.journal[d].text), 0);
    $("stats").innerHTML =
        `<div class="stat"><b>${es.length}</b><span>entradas</span></div>
     <div class="stat"><b>${streak()}</b><span>dias seguidos</span></div>
     <div class="stat"><b>${avg}</b><span>palavras/entrada (últimas 7)</span></div>
     <div class="stat"><b>${total}</b><span>palavras escritas</span></div>`;
}
function wordbar() {
    const n = words($("jtext").value);
    $("wcount").textContent = `${n} ${n === 1 ? "palavra" : "palavras"} · meta ${WMIN}–${WMAX}`;
    $("wbar").firstElementChild.style.width = Math.min(100, n / WMIN * 100) + "%";
}
function head() {
    const dt = parseDate(cur), isToday = cur === iso(new Date());
    $("jdate").textContent = `${DAYN[(dt.getDay() + 6) % 7]}, ${fmt.format(dt)}` + (isToday ? " · hoje" : "");
    $("jpick").value = cur;
    const ls = lessonsOn(cur);
    $("jlessons").innerHTML = ls.length ? ls.map(l => `<span class="tag ${l[1]}">${esc(l[0])}</span>`).join("") : `<span class="note">Nenhuma aula neste dia.</span>`;
    const before = entries().filter(d => d < cur).length;
    const list = `<ol class="prompts">${prompts(ls).map(p => `<li>${p}</li>`).join("")}</ol>`;
    $("jprompts").innerHTML = before >= FADE_AT
        ? `<details><summary>Roteiro (opcional)</summary>${list}</details><p class="note">Você já tem ${before} entradas: escreva livremente e abra o roteiro só se travar.</p>`
        : list + `<p class="note">O roteiro fica recolhido depois da ${FADE_AT}ª entrada (faltam ${FADE_AT - before}).</p>`;
    const errs = entries().filter(d => d < cur && state.journal[d].fix.trim()).slice(-3).reverse();
    $("jerrs").innerHTML = errs.length
        ? `<ul class="errs">${errs.map(d => `<li><span class="hd">${fmt.format(parseDate(d))}:</span> ${esc(short(state.journal[d].fix.trim().replace(/\s+/g, " ")))}</li>`).join("")}</ul>`
        : `<p class="note">Quando o Claude corrigir um texto, cole a correção na caixa de correções. Os erros aparecem aqui nos dias seguintes.</p>`;
    const e = state.journal[cur];
    $("jsent").textContent = e && e.sent ? "Já enviado para correção." : "";
}
function histList() {
    const es = entries().reverse().slice(0, 60);
    $("jhist").innerHTML = es.length ? es.map(d => {
        const t = state.journal[d].text.trim().replace(/\s+/g, " ");
        return `<li><button type="button" data-day="${d}" class="${d === cur ? "sel" : ""}"><span class="hd">${fmt.format(parseDate(d))} · ${words(t)} palavras${state.journal[d].fix.trim() ? " · corrigido" : ""}</span><span class="hx">${esc(t)}</span></button></li>`;
    }).join("") : `<li class="note">Suas entradas aparecem aqui.</li>`;
}
function load() {
    const e = state.journal[cur];
    $("jtext").value = e ? e.text : "";
    $("jfix").value = e ? e.fix : "";
}
function render() { stats(); head(); histList(); wordbar(); }
function store() {
    const text = $("jtext").value, fix = $("jfix").value;
    if (!text.trim() && !fix.trim())
        delete state.journal[cur];
    else
        state.journal[cur] = { text, fix, sent: state.journal[cur] ? state.journal[cur].sent : false };
    save();
}
function go(day) { cur = day; load(); render(); }
function shift(n) { const d = parseDate(cur); d.setDate(d.getDate() + n); go(iso(d)); }
$("jtext").addEventListener("input", () => { store(); stats(); histList(); wordbar(); });
$("jfix").addEventListener("input", () => { store(); histList(); });
$("jprev").onclick = () => shift(-1);
$("jnext").onclick = () => shift(1);
$("jtoday").onclick = () => go(iso(new Date()));
$("jpick").addEventListener("change", e => { const v = e.target.value; if (v)
    go(v); });
$("jhist").addEventListener("click", e => { const b = e.target.closest("[data-day]"); if (b)
    go(b.dataset.day); });
$("jcopy").onclick = async () => {
    const text = $("jtext").value.trim(), st = $("jstatus");
    if (!text) {
        st.textContent = "Escreva algo antes de copiar.";
        return;
    }
    const ls = lessonsOn(cur), lvl = ls.length ? LEVEL(DAYS[LESSON.get(ls[0][2]).idx].w) : "A2–B1";
    const msg = `Please correct my English journal entry. I'm studying for B2 (current plan level: ${lvl}).` +
        (ls.length ? ` Today I studied: ${ls.map(l => l[0]).join(", ")}.` : "") +
        `\n\nHow to correct:\n1. Point out only the 2 or 3 most important error patterns, with a short explanation in Portuguese for each.\n2. Then show the corrected version, keeping my ideas and my style.\n3. Give me one tip for tomorrow.\n\nMy text:\n"""\n${text}\n"""`;
    try {
        await navigator.clipboard.writeText(msg);
        st.textContent = "Copiado! Cole no Claude e depois anote a correção abaixo.";
    }
    catch (err) {
        window.prompt("Copie o texto:", msg);
    }
    store();
    state.journal[cur].sent = true;
    save();
    head();
};
load();
render();
startSync(() => { if (document.activeElement !== $("jtext") && document.activeElement !== $("jfix"))
    load(); render(); }, "sync");
