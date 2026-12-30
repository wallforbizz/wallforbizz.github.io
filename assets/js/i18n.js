/* WallForBizz Tamil (தமிழ்) layer for the landing page, sign-up and dashboard.
   The pages are written in English; when Tamil is on, this swaps known text for Tamil
   and keeps doing so as screens re-render. Language is stored in localStorage "wfb-v4".lang. */
(function () {
  var K = 'wfb-v4';
  function getLang() { try { return (JSON.parse(localStorage.getItem(K) || '{}').lang) === 'ta' ? 'ta' : 'en' } catch (e) { return 'en' } }
  function setLang(l) { try { var s = JSON.parse(localStorage.getItem(K) || '{}'); s.lang = l; localStorage.setItem(K, JSON.stringify(s)) } catch (e) {} }

  var D = {
    /* landing */
    'Skip to content': 'உள்ளடக்கத்துக்குச் செல்ல', 'Our client': 'எங்கள் வாடிக்கையாளர்', 'What you get': 'உங்களுக்கு என்ன கிடைக்கும்', 'How it works': 'எப்படி வேலை செய்கிறது',
    'Pricing': 'விலை', 'Contact': 'தொடர்பு', 'Log in': 'உள்நுழைய', 'Start free': 'தொடங்கு', 'Demo': 'டெமோ',
    'Digital business cards · Tamil Nadu': 'டிஜிட்டல் பிசினஸ் கார்டுகள் · தமிழ்நாடு', 'Start free for 7 days': '7 நாள் இலவசமாகத் தொடங்கு', 'View demo': 'டெமோ பார்க்க',
    'One-tap call & WhatsApp': 'ஒரே தட்டில் அழைப்பு & வாட்ஸ்அப்', 'Save contact': 'தொடர்பைச் சேமி', 'Maps & reviews': 'மேப் & ரிவ்யூக்கள்', 'QR code': 'QR கோடு',
    'Live · The Cupid': 'நேரலை · The Cupid', 'Try the card ↗︎': 'கார்டை முயற்சிக்க ↗︎', 'Call us': 'எங்களை அழைக்க', 'WhatsApp': 'வாட்ஸ்அப்', 'Add to your phone': 'உங்கள் போனில் சேர்க்க',
    'Share card': 'கார்டைப் பகிர', 'Link or QR code': 'லிங்க் அல்லது QR கோடு', 'Cafés': 'கஃபேக்கள்', 'Makers': 'கைவினைஞர்கள்', 'Salons': 'சலூன்கள்', 'Dessert carts': 'டெசர்ட் வண்டிகள்',
    'Clinics': 'கிளினிக்குகள்', 'Bakers': 'பேக்கரிகள்', 'Boutiques': 'பூட்டிக்குகள்', 'Tutors': 'ஆசிரியர்கள்', 'Coaches': 'பயிற்சியாளர்கள்', 'Studios': 'ஸ்டுடியோக்கள்', 'Freelancers': 'ஃப்ரீலான்சர்கள்',
    'Our first client': 'எங்கள் முதல் வாடிக்கையாளர்',
    'The card that started it all. A dessert cart in Saravanampatti, Coimbatore, now with every way to find, order and pay in one link.': 'இங்கிருந்துதான் எல்லாம் தொடங்கியது. கோவை சரவணம்பட்டியில் உள்ள ஒரு டெசர்ட் வண்டி. இப்போது கண்டுபிடிக்க, ஆர்டர் செய்ய, பணம் செலுத்த எல்லாம் ஒரே லிங்கில்.',
    'First': 'முதல்', 'client': 'வாடிக்கையாளர்', 'Live now': 'இப்போது நேரலையில்', 'Dessert cart': 'டெசர்ட் வண்டி', 'Saravanampatti, Coimbatore': 'சரவணம்பட்டி, கோவை', '· Love at first bite': '· முதல் கடியிலேயே காதல்',
    'Tiramisu, brownies and tres leches from their dessert cart. Their card opens with an intro drawn in their logo style, then puts directions, Google reviews, WhatsApp ordering, Instagram, Zomato and UPI one tap away.': 'அவர்களின் டெசர்ட் வண்டியிலிருந்து டிராமிசு, பிரவுனி, ட்ரெஸ் லெச்சஸ். அவர்களின் கார்டு லோகோ ஸ்டைலில் வரைந்த இன்ட்ரோவுடன் திறக்கும்; பிறகு வழிகாட்டல், கூகுள் ரிவ்யூ, வாட்ஸ்அப் ஆர்டர், இன்ஸ்டாகிராம், Zomato, UPI எல்லாம் ஒரே தட்டில்.',
    'Intro animation drawn in their logo style': 'அவர்கள் லோகோ ஸ்டைலில் வரைந்த இன்ட்ரோ', 'Colours taken from their logo': 'லோகோவிலிருந்து எடுத்த நிறங்கள்',
    'Their dessert photos playing in the background': 'பின்னணியில் ஓடும் அவர்களின் டெசர்ட் படங்கள்', 'Works on phone and laptop, with a QR to scan': 'போன், லேப்டாப் இரண்டிலும் வேலை செய்யும்; ஸ்கேன் செய்ய QR உடன்',
    'View live demo': 'நேரலை டெமோ பார்க்க', 'Get a card like this': 'இதுபோல் ஒரு கார்டு வேண்டும்',
    'Look professional online, without the cost of a full website.': 'முழு இணையதளச் செலவு இல்லாமல், ஆன்லைனில் ப்ரொஃபஷனலாகத் தெரியுங்கள்.',
    'Start my card': 'என் கார்டைத் தொடங்கு', 'Your photos or video': 'உங்கள் படங்கள் அல்லது வீடியோ', 'Your best work playing behind your page.': 'உங்கள் சிறந்த வேலை பக்கத்தின் பின்னணியில்.',
    'One-tap contact': 'ஒரே தட்டில் தொடர்பு', 'Call, WhatsApp and save your number instantly.': 'அழைப்பு, வாட்ஸ்அப், உங்கள் எண்ணைச் சேமித்தல், உடனே.',
    'All your links': 'உங்கள் எல்லா லிங்குகளும்', 'Maps, reviews, social media, payments and price lists.': 'மேப், ரிவ்யூ, சோஷியல் மீடியா, பேமெண்ட், விலைப்பட்டியல்.',
    'Your style': 'உங்கள் ஸ்டைல்', 'Fonts and colours designed around your logo.': 'உங்கள் லோகோவுக்கு ஏற்ற எழுத்துரு மற்றும் நிறங்கள்.',
    'Send your details': 'உங்கள் விவரங்களை அனுப்புங்கள்', 'Share your logo, photos, services and the links customers should use.': 'லோகோ, படங்கள், சேவைகள், வாடிக்கையாளர்கள் பயன்படுத்த வேண்டிய லிங்குகளைப் பகிருங்கள்.',
    'Review your card': 'கார்டைச் சரிபாருங்கள்', 'Open the preview on your phone and check every word and button before launch.': 'வெளியிடும் முன் போனில் முன்னோட்டம் பார்த்து ஒவ்வொரு வார்த்தையையும் பட்டனையும் சரிபாருங்கள்.',
    'Share your link': 'லிங்கைப் பகிருங்கள்', 'Put it in your Instagram bio and WhatsApp profile, or print it as a QR code.': 'இன்ஸ்டாகிராம் பயோ, வாட்ஸ்அப் ப்ரொஃபைலில் வையுங்கள் அல்லது QR ஆக அச்சிடுங்கள்.',
    'Your number, location, Instagram, price list and UPI ID. Send one link instead. Ask us for a quote based on the design and features you need.': 'உங்கள் எண், இருப்பிடம், இன்ஸ்டாகிராம், விலைப்பட்டியல், UPI ஐடி. இவற்றுக்குப் பதில் ஒரே லிங்க் அனுப்புங்கள். உங்களுக்குத் தேவையான டிசைன், வசதிகளுக்கு ஏற்ப விலை கேளுங்கள்.',
    'Get a quote': 'விலை கேட்க', 'or call +91 63692 52024': 'அல்லது அழைக்க +91 63692 52024', "Let's talk": 'பேசலாம்',
    'Fill in a few details and WhatsApp or email opens with your message ready to send.': 'சில விவரங்களை நிரப்புங்கள்; உங்கள் செய்தி தயாராக வாட்ஸ்அப் அல்லது மின்னஞ்சல் திறக்கும்.',
    'Phone': 'போன்', 'Email': 'மின்னஞ்சல்', 'Your name': 'உங்கள் பெயர்', 'Business name': 'தொழில் பெயர்', 'What do you need?': 'உங்களுக்கு என்ன வேண்டும்?',
    'Digital business card': 'டிஜிட்டல் பிசினஸ் கார்டு', 'Pricing and quote': 'விலை மற்றும் மதிப்பீடு', 'General question': 'பொதுவான கேள்வி', 'What would you like on your card?': 'உங்கள் கார்டில் என்ன இருக்க வேண்டும்?',
    '(optional)': '(விருப்பம்)', 'Send on WhatsApp': 'வாட்ஸ்அப்பில் அனுப்பு', 'Send by email': 'மின்னஞ்சலில் அனுப்பு', 'Back to top ↑': 'மேலே செல்ல ↑', 'Full screen ↗︎': 'முழுத் திரை ↗︎',
    'Tap around. This is the real card our client shares with customers.': 'தட்டிப் பாருங்கள். இது எங்கள் வாடிக்கையாளர் பகிரும் உண்மையான கார்டு.',
    'Share WallForBizz': 'WallForBizz-ஐப் பகிர', 'Website link': 'இணையதள லிங்க்', 'Copy link': 'லிங்கை காப்பி செய்', 'Share via app': 'ஆப் மூலம் பகிர',
    /* sign-up */
    'Create your page': 'உங்கள் பக்கத்தை உருவாக்குங்கள்', '7 days free. No card needed.': '7 நாள் இலவசம். கார்டு தேவையில்லை.', 'Continue with Google': 'Google மூலம் தொடர',
    'or use email': 'அல்லது மின்னஞ்சல்', 'Continue': 'தொடர', 'Already have a page?': 'ஏற்கனவே பக்கம் உள்ளதா?', 'Ready in 3 minutes': '3 நிமிடத்தில் தயார்', 'Cancel anytime': 'எப்போது வேண்டுமானாலும் நிறுத்தலாம்',
    'Tamil and English help': 'தமிழ், ஆங்கில உதவி', 'By continuing you agree to our': 'தொடர்வதன் மூலம் இவற்றை ஒப்புக்கொள்கிறீர்கள்:', 'Terms': 'விதிமுறைகள்', 'and': 'மற்றும்', 'Privacy Policy': 'தனியுரிமைக் கொள்கை',
    'Last step: save your card': 'கடைசிப் படி: உங்கள் கார்டைச் சேமியுங்கள்', 'Your card is ready. Sign in so you can edit it anytime. 7 days free, no card needed.': 'உங்கள் கார்டு தயார். எப்போதும் திருத்த உள்நுழையுங்கள். 7 நாள் இலவசம், கார்டு தேவையில்லை.',
    'Back': 'பின்செல்', 'Check your email': 'உங்கள் மின்னஞ்சலைப் பாருங்கள்', 'We sent a 6-digit code to': '6 இலக்கக் குறியீட்டை இதற்கு அனுப்பியுள்ளோம்:', 'Verify and continue': 'சரிபார்த்துத் தொடர',
    'Resend code': 'குறியீட்டை மீண்டும் அனுப்பு', 'Code sent': 'குறியீடு அனுப்பப்பட்டது', 'Welcome back': 'மீண்டும் வருக', 'New here?': 'புதியவரா?', 'Create one': 'புதிதாக உருவாக்கு',
    /* published */
    'Go to dashboard': 'டாஷ்போர்டுக்குச் செல்ல', 'Published': 'வெளியிடப்பட்டது', 'Your page is live.': 'உங்கள் பக்கம் நேரலையில் உள்ளது.',
    'Share it everywhere your customers are. Your 7-day free trial has started.': 'உங்கள் வாடிக்கையாளர்கள் இருக்கும் எல்லா இடங்களிலும் பகிருங்கள். 7 நாள் இலவச டிரையல் தொடங்கியது.',
    'Copy': 'காப்பி', 'Open page': 'பக்கத்தைத் திற', 'Next: add it to your Instagram bio': 'அடுத்து: இன்ஸ்டாகிராம் பயோவில் சேர்க்கவும்', 'Takes 30 seconds.': '30 வினாடிகள் போதும்.', 'Show me': 'காட்டு',
    /* dashboard */
    'Home': 'முகப்பு', 'My card': 'என் கார்டு', 'Stats': 'புள்ளிவிவரம்', 'Share': 'பகிர', 'Add-ons': 'கூடுதல் சேவைகள்', 'Plan': 'திட்டம்', 'Account': 'கணக்கு',
    'Restart tour': 'டூரை மீண்டும் தொடங்கு', 'More': 'மேலும்', 'Upgrade': 'அப்கிரேட்', 'Open live page': 'நேரலைப் பக்கத்தைத் திற', 'Preview': 'முன்னோட்டம்', 'QR': 'QR',
    'Demo: your link changes when you edit the page. Copy it again after changes.': 'டெமோ: பக்கத்தைத் திருத்தினால் லிங்க் மாறும். மாற்றிய பின் மீண்டும் காப்பி செய்யுங்கள்.',
    'No visits yet': 'இன்னும் வருகைகள் இல்லை', 'Share your link and your numbers will show up here.': 'லிங்கைப் பகிருங்கள்; எண்ணிக்கை இங்கே தெரியும்.',
    'You’re trying Premium': 'நீங்கள் ப்ரீமியம் முயற்சிக்கிறீர்கள்', 'Video or photo background, cinematic intro, offer banner and a shiny button.': 'வீடியோ/படப் பின்னணி, சினிமா இன்ட்ரோ, ஆஃபர் பேனர், மின்னும் பட்டன்.',
    'Customise': 'தனிப்பயனாக்கு', 'Add-ons for your page': 'உங்கள் பக்கத்துக்கான கூடுதல் சேவைகள்', 'Custom domain, QR standee, Google profile, logo, NFC card and more.': 'சொந்த டொமைன், QR ஸ்டாண்டி, கூகுள் ப்ரொஃபைல், லோகோ, NFC கார்டு மற்றும் பல.',
    'See add-ons': 'கூடுதல் சேவைகளைப் பார்க்க', 'Get started': 'தொடங்குங்கள்', 'Add your logo': 'லோகோ சேர்க்க', 'Add 3 or more links': '3 அல்லது அதற்கு மேல் லிங்குகள் சேர்க்க',
    'Add your location': 'இருப்பிடம் சேர்க்க', 'Put your link in your Instagram bio': 'இன்ஸ்டாகிராம் பயோவில் லிங்கை வையுங்கள்', 'Get your first review': 'முதல் ரிவ்யூவைப் பெறுங்கள்',
    'Check your stats': 'புள்ளிவிவரத்தைப் பாருங்கள்', 'Finish all 7 and get 3 extra trial days.': '7-ஐயும் முடித்தால் 3 கூடுதல் டிரையல் நாட்கள்.',
    'Welcome to your dashboard': 'உங்கள் டாஷ்போர்டுக்கு வருக', 'Want a quick tour? 6 tips, about 30 seconds.': 'சிறு டூர் வேண்டுமா? 6 குறிப்புகள், சுமார் 30 வினாடிகள்.', 'Skip': 'தவிர்', 'Next': 'அடுத்து', 'Done': 'முடிந்தது',
    'Take the tour': 'டூர் பார்க்க', 'Your home base': 'உங்கள் முகப்பு', 'Your link, QR and next steps live here.': 'உங்கள் லிங்க், QR, அடுத்த படிகள் இங்கே.',
    'Change your details, links, colours and intro here.': 'விவரங்கள், லிங்குகள், நிறங்கள், இன்ட்ரோவை இங்கே மாற்றுங்கள்.',
    'Edit your details, then pick colours, look and intro. Design changes show in the preview. Tap Save to make them live.': 'விவரங்களைத் திருத்துங்கள், பிறகு நிறம், தோற்றம், இன்ட்ரோவைத் தேர்வு செய்யுங்கள். டிசைன் மாற்றங்கள் முன்னோட்டத்தில் தெரியும். நேரலையாக்க சேமி என்பதைத் தட்டுங்கள்.',
    'Add your logo in Your details to get matching colours.': 'பொருத்தமான நிறங்களுக்கு உங்கள் விவரங்களில் லோகோ சேர்க்கவும்.',
    'Your details': 'உங்கள் விவரங்கள்', 'Name, about and location': 'பெயர், விவரம், இருப்பிடம்', 'Logo': 'லோகோ', 'Logo uploaded': 'லோகோ பதிவேற்றப்பட்டது', 'Using initials': 'முதலெழுத்துகள்',
    'Links and hours': 'லிங்குகள் மற்றும் நேரம்', 'Button layout': 'பட்டன் அமைப்பு', 'Main colour': 'முதன்மை நிறம்', 'Choose your look': 'உங்கள் தோற்றத்தைத் தேர்வு செய்யுங்கள்',
    'You can change this anytime.': 'இதை எப்போது வேண்டுமானாலும் மாற்றலாம்.', 'Theme': 'தீம்', 'Cover photo': 'கவர் படம்', 'Upload a cover photo': 'கவர் படம் பதிவேற்ற',
    'Shows at the top of your page': 'பக்கத்தின் மேலே தெரியும்', 'Or a pattern': 'அல்லது ஒரு பேட்டர்ன்', 'Font': 'எழுத்துரு', 'Premium features': 'ப்ரீமியம் வசதிகள்', 'Free in your trial': 'டிரையலில் இலவசம்',
    'Page background': 'பக்கப் பின்னணி', 'None': 'இல்லை', 'Photo': 'படம்', 'Video': 'வீடியோ', 'Cinematic intro': 'சினிமா இன்ட்ரோ', 'Intro drawing': 'இன்ட்ரோ ஓவியம்', 'Your domain': 'உங்கள் டொமைன்',
    'Transition into your page': 'பக்கத்துக்குள் மாற்றம்', 'Play intro in preview': 'முன்னோட்டத்தில் இன்ட்ரோ இயக்கு', 'Offer banner': 'ஆஃபர் பேனர்', 'Shiny main button': 'மின்னும் முதன்மை பட்டன்',
    'Unsaved design changes': 'சேமிக்காத டிசைன் மாற்றங்கள்', 'Discard': 'கைவிடு', 'Save changes': 'மாற்றங்களைச் சேமி', 'Full preview': 'முழு முன்னோட்டம்', 'Desktop': 'டெஸ்க்டாப்', 'Play intro': 'இன்ட்ரோ இயக்கு',
    'Save your design changes?': 'டிசைன் மாற்றங்களைச் சேமிக்கவா?', 'Discard design changes': 'டிசைன் மாற்றங்களைக் கைவிடு', 'Save design': 'டிசைனைச் சேமி',
    'Add to Instagram': 'இன்ஸ்டாகிராமில் சேர்க்க', 'Share your link and you’ll see visits and taps here, day by day.': 'லிங்கைப் பகிருங்கள்; வருகைகளும் தட்டல்களும் நாள்தோறும் இங்கே தெரியும்.',
    'Tip: open your page in another tab to log a visit': 'குறிப்பு: வருகையைப் பதிவு செய்ய உங்கள் பக்கத்தை வேறு டேபில் திறங்கள்',
    'Review wall': 'ரிவ்யூ சுவர்', 'What customers say': 'வாடிக்கையாளர்கள் சொல்வது', 'Write a review': 'ரிவ்யூ எழுதுங்கள்', 'Customer reviews on your card': 'உங்கள் கார்டில் வாடிக்கையாளர் ரிவ்யூக்கள்', 'Reviews': 'ரிவ்யூக்கள்', 'Your review link': 'உங்கள் ரிவ்யூ லிங்க்', 'Send it to happy customers or print it on your table QR. They don’t need to sign up.': 'மகிழ்ச்சியான வாடிக்கையாளர்களுக்கு அனுப்புங்கள் அல்லது டேபிள் QR-ல் அச்சிடுங்கள். அவர்கள் பதிவு செய்ய வேண்டாம்.',
    'See what customers see': 'வாடிக்கையாளர்கள் பார்ப்பதைப் பாருங்கள்', 'Your wall is empty': 'உங்கள் சுவர் காலியாக உள்ளது', 'Try the review form': 'ரிவ்யூ படிவத்தை முயற்சிக்க',
    'Send your review link to 3 happy customers. You choose which reviews show on your page.': 'உங்கள் ரிவ்யூ லிங்கை 3 மகிழ்ச்சியான வாடிக்கையாளர்களுக்கு அனுப்புங்கள். எந்த ரிவ்யூ தெரிய வேண்டும் என்பதை நீங்களே முடிவு செய்யலாம்.',
    'Show on wall': 'சுவரில் காட்டு', 'Hide': 'மறை', 'Delete': 'நீக்கு', 'Unhide': 'மீண்டும் காட்டு', 'Waiting': 'காத்திருக்கிறது', 'On your wall': 'உங்கள் சுவரில்', 'Only you can see these.': 'இவற்றை நீங்கள் மட்டுமே பார்க்க முடியும்.',
    'Share your page': 'உங்கள் பக்கத்தைப் பகிருங்கள்', 'A5 poster (PDF)': 'A5 போஸ்டர் (PDF)', 'Print poster': 'போஸ்டர் அச்சிடு', 'Print the A5 poster for your counter or table.': 'கவுண்டர் அல்லது டேபிளுக்கு A5 போஸ்டரை அச்சிடுங்கள்.',
    'Your link': 'உங்கள் லிங்க்', 'Share on WhatsApp': 'வாட்ஸ்அப்பில் பகிர', 'Send to contacts or post on your status': 'தொடர்புகளுக்கு அனுப்புங்கள் அல்லது ஸ்டேட்டஸில் போடுங்கள்',
    'Add to Instagram bio': 'இன்ஸ்டாகிராம் பயோவில் சேர்க்க', 'Step-by-step guide': 'படிப்படியான வழிகாட்டி', 'View your page': 'உங்கள் பக்கத்தைப் பாருங்கள்', 'See it the way customers do': 'வாடிக்கையாளர்கள் பார்ப்பது போல் பாருங்கள்',
    'Scan to see our menu and order': 'மெனு பார்த்து ஆர்டர் செய்ய ஸ்கேன் செய்யுங்கள்', 'Scan to contact us': 'எங்களைத் தொடர்பு கொள்ள ஸ்கேன் செய்யுங்கள்',
    'Pick what you need and send it to us on WhatsApp. We’ll reply with a price.': 'உங்களுக்குத் தேவையானதைத் தேர்வு செய்து வாட்ஸ்அப்பில் அனுப்புங்கள். விலையுடன் பதில் தருவோம்.',
    'Price on WhatsApp': 'விலை வாட்ஸ்அப்பில்', 'Add': 'சேர்', 'Custom domain': 'சொந்த டொமைன்', 'QR standee and stickers': 'QR ஸ்டாண்டி மற்றும் ஸ்டிக்கர்கள்', 'Google Business Profile': 'கூகுள் பிசினஸ் ப்ரொஃபைல்',
    'Custom intro animation': 'தனிப்பயன் இன்ட்ரோ அனிமேஷன்', 'Logo design': 'லோகோ டிசைன்', 'Menu or catalogue design': 'மெனு அல்லது கேட்டலாக் டிசைன்', 'Photo and reel shoot': 'புகைப்படம் மற்றும் ரீல் ஷூட்',
    'NFC tap card': 'NFC டேப் கார்டு', 'Updates done for you': 'உங்களுக்காக மாற்றங்கள் செய்கிறோம்',
    'Your plan': 'உங்கள் திட்டம்', 'Free trial · all Premium features': 'இலவச டிரையல் · எல்லா ப்ரீமியம் வசதிகளும்', 'Choose a plan': 'திட்டத்தைத் தேர்வு செய்', 'Premium': 'ப்ரீமியம்',
    'Make your page stand out.': 'உங்கள் பக்கத்தைத் தனித்துக் காட்டுங்கள்.', 'Photo or video page background': 'படம் அல்லது வீடியோ பின்னணி', 'Cinematic full-screen intro': 'முழுத்திரை சினிமா இன்ட்ரோ',
    'Shiny animated button': 'மின்னும் அனிமேஷன் பட்டன்', 'Priority WhatsApp support': 'முன்னுரிமை வாட்ஸ்அப் உதவி', 'Choose Premium': 'ப்ரீமியம் தேர்வு செய்',
    'Profile': 'ப்ரொஃபைல்', 'WhatsApp number': 'வாட்ஸ்அப் எண்', 'for alerts': 'அறிவிப்புகளுக்கு', 'Email me about trial, payments and reviews': 'டிரையல், பேமெண்ட், ரிவ்யூ பற்றி மின்னஞ்சல் அனுப்பு',
    'Send important alerts on WhatsApp': 'முக்கிய அறிவிப்புகளை வாட்ஸ்அப்பில் அனுப்பு', 'Your data': 'உங்கள் தரவு',
    'Download everything we store about you, or delete your account and page for good.': 'உங்களைப் பற்றி நாங்கள் சேமிப்பதைப் பதிவிறக்குங்கள், அல்லது கணக்கையும் பக்கத்தையும் நிரந்தரமாக நீக்குங்கள்.',
    'Download my data': 'என் தரவைப் பதிவிறக்கு', 'Delete account': 'கணக்கை நீக்கு', 'Plan and payments': 'திட்டம் மற்றும் பேமெண்ட்', 'No payments yet.': 'இன்னும் பேமெண்ட் இல்லை.',
    'Session': 'அமர்வு', 'Signed in as': 'உள்நுழைந்தவர்', 'Log out': 'வெளியேறு', 'Save': 'சேமி',
    'Trial, plans and payments': 'டிரையல், திட்டங்கள், பேமெண்ட்', 'Domain, QR standee, logo and more': 'டொமைன், QR ஸ்டாண்டி, லோகோ மற்றும் பல', 'Profile, alerts and your data': 'ப்ரொஃபைல், அறிவிப்புகள், உங்கள் தரவு',
    'See the tips again': 'குறிப்புகளை மீண்டும் பார்க்க', 'Notifications': 'அறிவிப்புகள்', 'Keep it': 'வைத்திரு', 'Delete this review?': 'இந்த ரிவ்யூவை நீக்கவா?'
  };
  var R = [
    [/^Trial · (\d+) days? left$/, 'டிரையல் · $1 நாள் மீதம்'], [/^Free trial · (\d+) days? left$/, 'இலவச டிரையல் · $1 நாள் மீதம்'],
    [/^Good (morning|afternoon|evening)(?:, (.+))?$/, function (m, a, n) { return 'வணக்கம்' + (n ? ', ' + n : '') }],
    [/^(\d+) of (\d+) done$/, '$2-ல் $1 முடிந்தது'], [/^(\d+) of 7 days left$/, '7-ல் $1 நாள் மீதம்'],
    [/^(\d+) links?( · hours on)?$/, function (m, n, h) { return n + ' லிங்குகள்' + (h ? ' · நேரம் ஆன்' : '') }],
    [/^(\d+) big · (\d+) icons$/, '$1 பெரியது · $2 ஐகான்'], [/^Waiting for you \((\d+)\)$/, 'உங்களுக்காகக் காத்திருக்கிறது ($1)'],
    [/^On your wall \((\d+)\)$/, 'உங்கள் சுவரில் ($1)'], [/^Hidden \((\d+)\)$/, 'மறைக்கப்பட்டவை ($1)'], [/^(\d+)d$/, '$1நா']
  ];
  /* whole elements whose text is split by markup (landing headings) */
  var H = {
    '#headline': 'உங்கள் <em>தொழிலுக்கு</em><br>ஒரு டிஜிட்டல் வீடு.',
    '.hero .lead': 'உங்கள் படங்கள், சேவைகள், விலைகள், உங்களைத் தொடர்பு கொள்ளும் எல்லா வழிகளும், ஒரே அழகான பக்கத்தில். <strong>ஒரே லிங்காக</strong> பகிரலாம்.',
    '#work-title': '<em>The Cupid</em>-ஐச் சந்தியுங்கள்.', '#features-title': 'உங்களைப் பற்றிய எல்லாம், <em>ஒரே</em> லிங்கில்.',
    '#how-title': '<em>மூன்று</em> எளிய படிகளில் தயார்.', '#pricing-title': 'இன்னும் விவரங்களை <em>ஒவ்வொன்றாக அனுப்புகிறீர்களா?</em>',
    '#enquiry-title': '<em>உங்களுடையதை</em> உருவாக்குவோம்.'
  };
  var SKIP = 'script,style,svg,textarea,.pg,.pgw,.phone,.bframe,.qkgrid,[data-no-ta],#qkBody';
  function tr(t) {
    var k = t.replace(/\s+/g, ' ').trim(); if (!k || !/[A-Za-z]/.test(k)) return null;
    if (Object.prototype.hasOwnProperty.call(D, k)) return D[k];
    for (var i = 0; i < R.length; i++) if (R[i][0].test(k)) return k.replace(R[i][0], R[i][1]);
    return null;
  }
  function walk(root) {
    if (!root || root.nodeType !== 1 || (root.closest && root.closest(SKIP))) return;
    for (var sel in H) { var el = document.querySelector(sel); if (el && !el.dataset.taDone) { el.dataset.taDone = '1'; el.innerHTML = H[sel]; if (el.hasAttribute('aria-label')) el.setAttribute('aria-label', el.textContent) } }
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { var p = n.parentElement; return p && !p.closest(SKIP) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT } }), n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (n) { var t = tr(n.nodeValue); if (t !== null) { var v = n.nodeValue, lead = v.match(/^\s*/)[0], tail = v.match(/\s*$/)[0]; n.nodeValue = lead + t + tail } });
    root.querySelectorAll('[placeholder],[aria-label],[title]').forEach(function (e) {
      if (e.closest(SKIP)) return;['placeholder', 'aria-label', 'title'].forEach(function (a) { var v = e.getAttribute(a); if (v) { var t = tr(v); if (t !== null) e.setAttribute(a, t) } });
    });
  }
  var mo = null, queued = false;
  function on() {
    document.documentElement.lang = 'ta'; document.documentElement.classList.add('lang-ta');
    walk(document.body);
    if (mo) return;
    mo = new MutationObserver(function () { if (queued) return; queued = true; requestAnimationFrame(function () { queued = false; walk(document.body) }) });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  function syncButtons() { var l = getLang(); var b = document.getElementById('langBtn'); if (b) { b.textContent = l === 'ta' ? 'EN' : 'தமிழ்'; b.setAttribute('aria-label', l === 'ta' ? 'View in English' : 'தமிழில் பார்க்க') } }
  window.WFBI18N = {
    lang: getLang,
    set: function (l, reload) { setLang(l); if (l === 'ta') { on(); syncButtons() } else if (reload !== false) location.reload() },
    apply: function () { if (getLang() === 'ta') on(); syncButtons() }
  };
  function init() {
    var b = document.getElementById('langBtn');
    if (b) b.addEventListener('click', function () { window.WFBI18N.set(getLang() === 'ta' ? 'en' : 'ta') });
    window.WFBI18N.apply();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
