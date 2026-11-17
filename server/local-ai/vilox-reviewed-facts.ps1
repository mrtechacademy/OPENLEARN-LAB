# Short bilingual answers for clearly matched questions, reviewed against the linked sources.
function FindViloxFact([string]$question, [string]$language, [string]$previousQuestion) {
    $normalized = (($question.Trim().ToLowerInvariant() -replace '[?!।.]+$', '') -replace '\s+', ' ').Trim()
    $bangla = $language -eq 'bn-BD'
    if ($normalized -match '^(why (do plants|does a plant) need water|গাছের পানি দরকার কেন|গাছের জল দরকার কেন|গাছের পানি লাগে কেন|গাছের পানির প্রয়োজন কেন)$') {
        return @{
            reply = $(if ($bangla) {'গাছ শিকড় দিয়ে পানি শোষণ করে। পানি গাছকে নিজের খাবার তৈরি করতে, পুষ্টি এক জায়গা থেকে অন্য জায়গায় নিতে এবং সোজা হয়ে দাঁড়িয়ে থাকতে সাহায্য করে।'} else {'Plants take up water through their roots. It helps them make food, move nutrients around and stay firm.'})
            source = 'https://open.lib.umn.edu/horticulture/chapter/11-1-plants-and-water/'
        }
    }
    if ($normalized -match '^(why is the sky blue|why does the sky look blue|আকাশ ন[ীি]ল ?কেন|আকাশ কেন নীল|আকাশ নীল দেখায় কেন)$') {
        return @{
            reply = $(if ($bangla) {'সূর্যের আলোতে অনেক রং থাকে। বাতাসের ছোট ছোট অণু লাল আলোর চেয়ে নীল আলো বেশি ছড়িয়ে দেয়, তাই আকাশ নীল দেখায়।'} else {'Sunlight has many colors. Tiny molecules in the air scatter blue light more than red light, so the sky looks blue.'})
            source = 'https://www.nesdis.noaa.gov/about/k-12-education/atmosphere/why-the-sky-blue'
        }
    }
    if ($normalized -match '^(why (is|does) the sky (look )?red( at sunset)?|(?:সূর্য ডোবার সময়,? )?আকাশ কেন লাল(?: দেখায়)?|আকাশ লাল দেখায় কেন)$' -or
        ($normalized -match '^why does it look red at sunset$' -and $previousQuestion -match '\bsky\b')) {
        return @{
            reply = $(if ($bangla) {'সূর্য ডোবার সময় তার আলো বায়ুমণ্ডলের ভেতর দিয়ে বেশি দূর যায়। নীল আলো বেশি ছড়িয়ে যায় বলে আমাদের চোখে লাল আর কমলা আলো বেশি পৌঁছায়।'} else {'At sunset, sunlight travels farther through the atmosphere. More blue light scatters out of its path, so more red and orange light reaches your eyes.'})
            source = 'https://www.nesdis.noaa.gov/about/k-12-education/atmosphere/why-the-sky-blue'
        }
    }
    if ($normalized -match '^why (can.t|can not|cannot|don.t|do not) we feel (the earth.s rotation|the earth (spin|spinning|rotate|rotating))$' -or
        ($normalized -match 'পৃথিবী' -and $normalized -match 'ঘুর(ছে|তে|লেও)|ঘূর্ণন' -and
            $normalized -match 'টের পা(ই না|ওয়া যায় না)|অনুভব (করি না|করা যায় না)|বুঝতে পারি না|বোঝা যা[য়য়] না')) {
        return @{
            reply = $(if ($bangla) {'আমরা আর আমাদের চারপাশের সবকিছু পৃথিবীর সঙ্গে ঘুরি। এই ঘোরার প্রভাব মাধ্যাকর্ষণের তুলনায় খুব ছোট, তাই আমরা তা টের পাই না।'} else {'We turn along with Earth and everything around us. The effect of that rotation is small compared with gravity, so we hardly notice it.'})
            source = 'https://spdf.gsfc.nasa.gov/pub/documents/archived_websites/pwg.gsfc.nasa.gov/stargaze/StarFAQ21.htm'
        }
    }
    if ($normalized -match '^(what is the (largest|biggest) planet in (our|the) solar system|which (planet is the (largest|biggest)|(is the )?(largest|biggest) planet) in (our|the) solar system|সৌরজগতের (সবচেয়ে|সবচেয়ে) বড় গ্রহ কোনটি|সৌরজগতের বৃহত্তম গ্রহ কোনটি)$') {
        return @{
            reply = $(if ($bangla) {'বৃহস্পতি আমাদের সৌরজগতের সবচেয়ে বড় গ্রহ।'} else {'Jupiter is the largest planet in our solar system.'})
            source = 'https://science.nasa.gov/jupiter/'
        }
    }
    if ($normalized -match '^(what is the capital( city)? of bangladesh|বাংলাদেশের রাজধানী (কী|কি|কোনটি|কোথায়))$') {
        return @{
            reply = $(if ($bangla) {'বাংলাদেশের রাজধানী ঢাকা।'} else {'Dhaka is the capital of Bangladesh.'})
            source = 'https://central.mofa.gov.bd/pages/static-pages/about-bangladesh-6c0459-695266b135ce18e1c05aad07'
        }
    }
    return $null
}
