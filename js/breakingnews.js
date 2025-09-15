 async function fetchRSS() {
            try {
                // Using a public CORS proxy to avoid cross-origin issues
                const proxy = 'https://api.allorigins.win/get?url=';
                const feedUrl = encodeURIComponent('https://risingbd.com/rss/rss.xml');
                const response = await fetch(proxy + feedUrl);
                const data = await response.json();
                const parser = new DOMParser();
                const xml = parser.parseFromString(data.contents, 'application/xml');
                const items = xml.querySelectorAll('item');
                const headlines = Array.from(items).map(item => item.querySelector('title').textContent);
                return headlines.join('  |  ');
            } catch (error) {
                console.error('Error fetching RSS feed:', error);
                return 'Unable to load breaking news at the moment.';
            }
        }

        async function updateMarquee() {
            const headlines = await fetchRSS();
            document.getElementById('news-marquee').textContent = headlines;
        }

        // Initial load
        updateMarquee();

        // Update every 60 seconds
        setInterval(updateMarquee, 60000);