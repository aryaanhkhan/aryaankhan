  document.addEventListener('DOMContentLoaded', () => {
            const stars = document.querySelectorAll('.rating-star');
            const ratingValue = document.getElementById('ratingValue');
            const ratingInput = document.getElementById('ratingInput');

            stars.forEach(star => {
                star.addEventListener('click', (e) => {
                    const value = parseInt(e.target.dataset.value);
                    ratingInput.value = value;
                    ratingValue.textContent = value;
                    
                    stars.forEach((s, index) => {
                        s.classList.toggle('bi-star-fill', index < value);
                        s.classList.toggle('bi-star', index >= value);
                    });
                });

                star.addEventListener('mouseover', (e) => {
                    const hoverValue = parseInt(e.target.dataset.value);
                    stars.forEach((s, index) => {
                        s.classList.toggle('bi-star-fill', index < hoverValue);
                        s.classList.toggle('bi-star', index >= hoverValue);
                    });
                });

                star.addEventListener('mouseleave', () => {
                    const currentValue = parseInt(ratingInput.value);
                    stars.forEach((s, index) => {
                        s.classList.toggle('bi-star-fill', index < currentValue);
                        s.classList.toggle('bi-star', index >= currentValue);
                    });
                });
            });
        });