function createSnowflakes() {
    const container = document.getElementById('snowflakes');
    const snowflakeCount = 40;

    for (let i = 0; i < snowflakeCount; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        snowflake.innerHTML = '❄';

        const size = Math.random() * 1.2 + 0.8;
        const leftPosition = Math.random() * 100;
        const animationDuration = Math.random() * 12 + 8;
        const animationDelay = Math.random() * 15;
        const opacity = Math.random() * 0.5 + 0.4;

        snowflake.style.fontSize = `${size}rem`;
        snowflake.style.left = `${leftPosition}%`;
        snowflake.style.animationDuration = `${animationDuration}s`;
        snowflake.style.animationDelay = `${animationDelay}s`;
        snowflake.style.opacity = opacity;

        container.appendChild(snowflake);
    }
}

function updateCountdown() {
    const now = new Date();
    const currentYear = now.getFullYear();

    let newYearDate = new Date(currentYear + 1, 0, 1);

    if (now > newYearDate) {
        newYearDate = new Date(currentYear + 2, 0, 1);
    }

    const timeDifference = newYearDate - now;

    const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeDifference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeDifference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeDifference % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = days.toString().padStart(2, '0');
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
}

function createFloatingOrnament() {
    const colors = ['#dc3545', '#ffc107', '#17a2b8', '#6f42c1', '#28a745'];
    const ornament = document.createElement('div');
    ornament.style.position = 'fixed';
    ornament.style.width = '20px';
    ornament.style.height = '20px';
    ornament.style.borderRadius = '50%';
    ornament.style.background = `radial-gradient(circle at 30% 30%, ${colors[Math.floor(Math.random() * colors.length)]}, #333)`;
    ornament.style.left = Math.random() * 100 + 'vw';
    ornament.style.top = '-30px';
    ornament.style.zIndex = '1';
    ornament.style.pointerEvents = 'none';
    ornament.style.boxShadow = '0 0 10px currentColor';

    document.body.appendChild(ornament);

    const animationDuration = Math.random() * 4 + 3;

    ornament.animate([
        { transform: 'translateY(0) rotate(0deg)', opacity: 0.8 },
        { transform: `translateY(110vh) rotate(${Math.random() * 720}deg)`, opacity: 0 }
    ], {
        duration: animationDuration * 1000,
        easing: 'cubic-bezier(0.215, 0.61, 0.355, 1)'
    });

    setTimeout(() => {
        ornament.remove();
    }, animationDuration * 1000);
}

function init() {
    createSnowflakes();
    updateCountdown();
    setInterval(updateCountdown, 1000);
    setInterval(createFloatingOrnament, 1500);

    const timeUnits = document.querySelectorAll('.time-unit');
    timeUnits.forEach(unit => {
        unit.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-8px)';
            this.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.4)';
        });

        unit.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = 'none';
        });
    });

    const lights = document.querySelectorAll('.light');
    lights.forEach(light => {
        light.addEventListener('click', function () {
            const originalColor = this.style.backgroundColor;
            this.style.backgroundColor = '#ffffff';
            this.style.boxShadow = '0 0 25px #ffffff';

            setTimeout(() => {
                this.style.backgroundColor = originalColor;
                this.style.boxShadow = '0 0 15px currentColor';
            }, 300);
        });
    });
}

document.addEventListener('DOMContentLoaded', init);
