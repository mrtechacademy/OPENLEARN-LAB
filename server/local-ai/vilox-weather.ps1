# Use live forecast data rather than model guesses for weather questions.
$ViloxWeatherCityQuestion = 'Which city should I check? You can add the country if needed.'
$ViloxWeatherCityQuestionBn = 'কোন শহরের আবহাওয়া জানতে চান? প্রয়োজনে দেশের নামও বলুন।'
$ViloxWeatherCityMissing = 'I could not find that city. Please give the city and country.'
$ViloxWeatherCityMissingBn = 'শহরটি খুঁজে পাইনি। শহর ও দেশের নাম আবার বলুন।'

function Get-ViloxWeatherIntent($turns) {
    $question = $turns[-1].content.Trim()
    $weatherWords = '\b(weather|forecast|rain(?:ing)?|snow(?:ing)?|temperature|sunny|windy|cloudy)\b|আবহা[ওয়য়া]+|তাপমাত্রা|বৃষ্টি|তুষারপাত'
    $timeWords = '\b(today|tomorrow|now|right now|currently|tonight|this (morning|afternoon|evening|week|weekend))\b|আজ|আগামীকাল|কালকে|এখন'
    $cityOnly = '^[\p{L}\p{M}][\p{L}\p{M}\s.,\x27\u2019-]{0,78}$'
    $city = ''
    $request = $question

    if ($turns.Count -ge 3 -and $turns[-2].role -eq 'assistant' -and
        $turns[-2].content -in @($ViloxWeatherCityQuestion, $ViloxWeatherCityQuestionBn, $ViloxWeatherCityMissing, $ViloxWeatherCityMissingBn) -and
        $turns[-3].role -eq 'user' -and $turns[-3].content -match $weatherWords) {
        $candidate = ($question -replace '^(?:in|for)\s+', '').Trim(' ', '?', '।', '!')
        if ($candidate -match $cityOnly -and ($candidate -split '\s+').Count -le 8) {
            $request = $turns[-3].content
            $city = $candidate
        }
    }
    if (-not $city) {
        if ($question -notmatch $weatherWords) {
            if ($turns.Count -ge 3 -and
                $question -match '^(?:(?:and |what about )?(?:today|tomorrow|now)|আজ|আগামীকাল|কালকে|এখন)[?।!\s]*$' -and
                $turns[-2].role -eq 'assistant') {
                $previous = Get-ViloxWeatherIntent ($turns[0..($turns.Count - 3)])
                if ($previous.city) { $city = $previous.city }
            }
            if (-not $city) { return }
        }
        if ($question -match '^(?:what (?:is|causes)|why|how)\s+(?:does\s+)?(?:rain|snow|temperature|weather)\b' -and
            $question -notmatch "$timeWords|\b(?:in|for|at)\b|\bthe weather\b") { return }
        if ($question -match '(?i)\b(?:in|for|at)\s+(.+)$') {
            $city = ($Matches[1] -replace "(?i)\s+(?:$timeWords).*$", '').Trim(' ', '?', '!', '।')
        } elseif ($question -match '(?i)^(.+?)\s+(?:weather|forecast)(?:\b|$)') {
            $candidate = ($Matches[1] -replace "(?i)^(?:$timeWords)\s+", '').Trim()
            if ($candidate -notmatch '^(what|how|why|tell|show|give|will|the|is|a|check|can|today|tomorrow)\b') { $city = $candidate }
        } elseif ($question -match '^(?:আজ(?:কে|কের)?|আগামীকাল|এখন)?\s*([\p{L}\p{M} .,-]+?)(?:ের|য়ের|তে|ে|র)\s+(?:(?:আজ(?:কে|কের)?|আগামীকাল|এখন)\s+)?(?:আবহা[ওয়য়া]+|তাপমাত্রা|বৃষ্টি)') {
            $city = $Matches[1].Trim()
        }
        if ($city -notmatch $cityOnly -or $city -match '^(?:here|me|my (?:city|area|location)|near me)$' -or
            $city -match '\b(what|how|why|should|address|apartment)\b' -or $city -match '^(?:আজ|আগামীকাল|এখন)$' -or
            ($city -split '\s+').Count -gt 8) { $city = '' }
    }
    $day = if ($request -match '\btomorrow\b|আগামীকাল|কালকে') { 'tomorrow' }
        elseif ($request -match '\b(?:right now|now|currently|current)\b|এখন') { 'now' }
        else { 'today' }
    if ($request -match '\b(yesterday|weekend|next\s+(?:week|month|year|\p{L}+day)|this week|tonight|this (morning|afternoon|evening))\b|গতকাল|আগামী সপ্তাহ|আজ রাত') { $day = 'unsupported' }
    return @{ city = $city; day = $day }
}

function Get-ViloxWeatherCondition([int]$code, [bool]$bangla) {
    $conditions = switch ($code) {
        0 { 'Clear'; 'আকাশ পরিষ্কার' }
        { $_ -in 1,2 } { 'Partly cloudy'; 'আংশিক মেঘলা' }
        3 { 'Overcast'; 'মেঘাচ্ছন্ন' }
        { $_ -in 45,48 } { 'Fog'; 'কুয়াশা' }
        { $_ -ge 51 -and $_ -le 57 } { 'Drizzle'; 'গুঁড়ি গুঁড়ি বৃষ্টি' }
        { ($_ -ge 61 -and $_ -le 67) -or ($_ -ge 80 -and $_ -le 82) } { 'Rain'; 'বৃষ্টি' }
        { ($_ -ge 71 -and $_ -le 77) -or ($_ -in 85,86) } { 'Snow'; 'তুষারপাত' }
        { $_ -ge 95 } { 'Thunderstorms'; 'বজ্রসহ বৃষ্টি' }
        default { 'Conditions unavailable'; 'আবহাওয়ার বিবরণ পাওয়া যায়নি' }
    }
    return $conditions[[int]$bangla]
}

function Get-ViloxWeatherReply($intent, [string]$language) {
    $bangla = $language -eq 'bn-BD'
    if ($intent.day -eq 'unsupported') {
        return @{ reply = $(if ($bangla) {'এখনকার, আজকের বা আগামীকালের আবহাওয়া জানতে শহরের নাম বলুন।'} else {'I can check current weather or the forecast for today or tomorrow. Which city and day should I check?'}) }
    }
    if (-not $intent.city) {
        return @{ reply = $(if ($bangla) {$ViloxWeatherCityQuestionBn} else {$ViloxWeatherCityQuestion}) }
    }
    try {
        # Only send the supplied city, then the forecast coordinates, to fixed Open-Meteo hosts.
        $city = $intent.city
        if ($city -in @('ঢাকায়','ঢাকায়','ঢাকাতে','ঢাকা')) { $city = 'Dhaka, Bangladesh' }
        elseif ($city -eq 'লন্ডন') { $city = 'London' }
        $providerLang = if ($bangla) {'bn'} else {'en'}
        $query = [Uri]::EscapeDataString($city)
        $places = Invoke-RestMethod "https://geocoding-api.open-meteo.com/v1/search?name=$query&count=8&language=$providerLang&format=json" -TimeoutSec 5
        $place = $places.results | Where-Object { $_.feature_code -like 'PPL*' } | Select-Object -First 1
        if (-not $place) {
            return @{ reply = $(if ($bangla) {$ViloxWeatherCityMissingBn} else {$ViloxWeatherCityMissing}) }
        }
        $culture = [Globalization.CultureInfo]::InvariantCulture
        $lat = ([double]$place.latitude).ToString($culture)
        $lon = ([double]$place.longitude).ToString($culture)
        $forecast = Invoke-RestMethod "https://api.open-meteo.com/v1/forecast?latitude=$lat&longitude=$lon&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code&timezone=auto&forecast_days=2" -TimeoutSec 5
        $name = $place.name
        if ($place.country) { $name += ', ' + $place.country }
        if ($intent.day -eq 'now') {
            if ($null -eq $forecast.current.temperature_2m -or $null -eq $forecast.current.weather_code) { throw 'Current weather missing' }
            $condition = Get-ViloxWeatherCondition $forecast.current.weather_code $bangla
            $temperature = $forecast.current.temperature_2m
            $time = ([string]$forecast.current.time -split 'T')[-1]
            $reply = if ($bangla) {"${name}: স্থানীয় সময় $time-এ $condition, $temperature ডিগ্রি সেলসিয়াস।"} else {"${name} at $time local time: $condition, $temperature °C."}
        } else {
            $i = [int]($intent.day -eq 'tomorrow')
            $day = $forecast.daily
            if (-not $day -or $day.time.Count -le $i -or $null -eq $day.weather_code[$i] -or
                $null -eq $day.temperature_2m_max[$i] -or $null -eq $day.temperature_2m_min[$i] -or
                $null -eq $day.precipitation_probability_max[$i]) { throw 'Daily weather missing' }
            $condition = Get-ViloxWeatherCondition $day.weather_code[$i] $bangla
            $low = $day.temperature_2m_min[$i]
            $high = $day.temperature_2m_max[$i]
            $rain = $day.precipitation_probability_max[$i]
            $date = $day.time[$i]
            $reply = if ($bangla) {"$name ($date): $condition। তাপমাত্রা $low থেকে $high ডিগ্রি সেলসিয়াস, বৃষ্টিপাতের সম্ভাবনা $rain শতাংশ।"}
                else {"$name ($date): $condition, $low to $high °C. Chance of precipitation: $rain%."}
        }
        return @{ reply = $reply; source = 'https://open-meteo.com/'; sourceLabel = 'Open-Meteo weather data' }
    } catch {
        return @{ reply = $(if ($bangla) {'এখন আবহাওয়ার তথ্য পাওয়া যাচ্ছে না। একটু পরে আবার চেষ্টা করুন।'} else {'Live weather is unavailable right now. Please try again shortly.'}) }
    }
}
