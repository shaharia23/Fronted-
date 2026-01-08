document.addEventListener('DOMContentLoaded', function () {
    const searchInput = document.getElementById('search_text') || document.getElementById('dashboard_search');
    const searchResult = document.getElementById('search_result') || document.createElement('div'); // Fallback or handle null

    if (searchInput) {
        searchInput.addEventListener('input', function () {
            const query = this.value;

            if (query.length > 1) {
                const formData = new FormData();
                formData.append('query', query);

                console.log('Searching for:', query);
                fetch('search_ajax.php', {
                    method: 'POST',
                    body: formData
                })
                    .then(response => {
                        console.log('Response status:', response.status);
                        return response.text();
                    })
                    .then(data => {
                        console.log('Data received');
                        searchResult.innerHTML = data;
                        searchResult.style.display = 'block';
                    })
                    .catch(error => {
                        console.error('Fetch error:', error);
                    });
            } else {
                searchResult.style.display = 'none';
                searchResult.innerHTML = '';
            }
        });

        // Handle Enter key to open first result
        const searchIcon = document.getElementById('search_icon');

        // Reusable function to open first result
        function openFirstResult() {
            const firstLink = searchResult.querySelector('a');
            if (firstLink) {
                console.log('Opening:', firstLink.href);
                firstLink.click();
            } else {
                console.log('No result link found to open');
            }
        }

        // Handle Enter key to open first result
        searchInput.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                openFirstResult();
            }
        });

        // Handle Search Icon Click
        if (searchIcon) {
            searchIcon.addEventListener('click', function () {
                openFirstResult();
            });
        }

        // Close dropdown when clicking outside
        document.addEventListener('click', function (e) {
            if (!searchInput.contains(e.target) && !searchResult.contains(e.target) && (!searchIcon || !searchIcon.contains(e.target))) {
                searchResult.style.display = 'none';
            }
        });
    }

    // Hero Slider Animation (Right-to-Left + Glassmorphism)
    const heroSlider = document.getElementById('hero_slider');
    if (heroSlider) {
        const heroMovies = JSON.parse(heroSlider.dataset.heroMovies);
        const heroTitle = document.getElementById('hero_title');
        const heroMeta = document.getElementById('hero_meta');
        const heroLink = document.getElementById('hero_link');
        const heroTrailerBtn = document.getElementById('hero_trailer_btn');
        const heroContent = heroSlider.querySelector('.hero-content');
        const bgTrack = document.getElementById('hero_bg_track');

        let currentIndex = 0;

        function updateHero() {
            const nextIndex = (currentIndex + 1) % heroMovies.length;
            const nextMovie = heroMovies[nextIndex];

            // 1. Prepare the 'next' slide
            const activeSlide = bgTrack.querySelector('.hero-bg-slide.active');
            const nextSlide = bgTrack.querySelector('.hero-bg-slide.next');

            nextSlide.style.backgroundImage = `url('${nextMovie.cover}')`;

            // 2. Fade out content
            heroContent.style.opacity = 0;

            setTimeout(() => {
                // 3. Trigger sliding animation
                activeSlide.classList.add('slide-out');
                nextSlide.classList.add('active');
                nextSlide.classList.remove('next');

                // 4. Update text while hidden
                heroTitle.textContent = nextMovie.title;
                heroMeta.textContent = `${nextMovie.genre} • ${nextMovie.year}`;
                heroLink.href = `movie.php?id=${nextMovie.id}`;

                if (heroTrailerBtn) {
                    if (nextMovie.trailer) {
                        heroTrailerBtn.style.display = 'inline-block';
                        heroTrailerBtn.setAttribute('data-trailer-url', nextMovie.trailer);
                    } else {
                        heroTrailerBtn.style.display = 'none';
                    }
                }

                setTimeout(() => {
                    // 5. Cleanup and reset for next loop
                    activeSlide.classList.remove('active', 'slide-out');
                    activeSlide.classList.add('next');
                    activeSlide.style.backgroundImage = ''; // Clean up

                    // 6. Fade content back in
                    heroContent.style.opacity = 1;
                    currentIndex = nextIndex;
                }, 1000); // Match CSS transition duration
            }, 500);
        }

        if (heroMovies.length > 1) {
            setInterval(updateHero, 6000);
        }
    }
});

