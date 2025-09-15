const bnNumbers = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
    const bnMonths = ['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','অগাস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'];
    const bnDays = ['রবিবার','সোমবার','মঙ্গলবার','বুধবার','বৃহস্পতিবার','শুক্রবার','শনিবার'];

    function toBanglaNumber(number) {
        return number.toString().split('').map(digit => bnNumbers[digit] || digit).join('');
    }

    function updateClock() {
        const now = new Date();

        // 12-hour format
        let hours = now.getHours();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12; // 0 -> 12

        const minutes = now.getMinutes();
        const seconds = now.getSeconds();

        const timeString = `${toBanglaNumber(hours.toString().padStart(2,'0'))}:${toBanglaNumber(minutes.toString().padStart(2,'0'))}:${toBanglaNumber(seconds.toString().padStart(2,'0'))} ${ampm}`;

        document.getElementById('clock').textContent = timeString;

        // Bangla Date
        const dayName = bnDays[now.getDay()];
        const date = toBanglaNumber(now.getDate());
        const monthName = bnMonths[now.getMonth()];
        const year = toBanglaNumber(now.getFullYear());

        const dateString = `${dayName}, ${date} ${monthName}, ${year}`;
        document.getElementById('date').textContent = dateString;
    }

    updateClock();
    setInterval(updateClock, 1000);


    // International News Code 
    const RSS_URL = "https://api.rss2json.com/v1/api.json?rss_url=http://feeds.bbci.co.uk/news/world/rss.xml";

    async function translateToBangla(text) {
      try {
        const res = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=bn&dt=t&q=${encodeURIComponent(text)}`);
        const data = await res.json();
        return data[0].map(item => item[0]).join("");
      } catch {
        return text;
      }
    }

    async function fetchNews() {
      try {
        const response = await fetch(RSS_URL);
        const data = await response.json();
        const items = data.items || [];
        const headlines = items.slice(0, 5).map(item => item.title);

        // Translate to Bangla
        const translated = await Promise.all(headlines.map(h => translateToBangla(h)));

        if (translated.length > 0) {
          document.getElementById("ticker").textContent = "🌍 " + translated.join(" | ");
        } else {
          document.getElementById("ticker").textContent = "কোন আন্তর্জাতিক খবর পাওয়া যায়নি।";
        }
      } catch (err) {
        console.error(err);
        document.getElementById("ticker").textContent = "সংযোগে সমস্যা হয়েছে।";
      }
    }

    fetchNews();
    setInterval(fetchNews, 10 * 60 * 1000);