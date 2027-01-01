const INVITATION = {
  pageTitle: 'Momen & Ahd Engagement Invitation',
  mapUrl: 'https://maps.app.goo.gl/s2xmMCsxPBhDQcj49',
  timeZone: 'Africa/Cairo',
  eventDate: new Date('2027-01-29T19:00:00+02:00'),
  calendarTitle: 'Momen & Ahd Engagement',
  calendarLocation: 'LACILA, Dar Al-Markabat Hotel, Nasr City, Cairo'
};

class CountdownTimer {
  constructor(eventDate, elements) {
    this.eventDate = eventDate;
    this.elements = elements;
  }

  start() {
    this.update();
    window.setInterval(() => this.update(), 1000);
  }

  update() {
    const remaining = Math.max(0, this.eventDate.getTime() - Date.now());
    const format = value => value.toLocaleString('en-US', {
      minimumIntegerDigits: 2,
      useGrouping: false
    });

    this.elements.days.textContent = format(Math.floor(remaining / 864e5));
    this.elements.hours.textContent = format(Math.floor(remaining / 36e5) % 24);
    this.elements.minutes.textContent = format(Math.floor(remaining / 6e4) % 60);
    this.elements.seconds.textContent = format(Math.floor(remaining / 1e3) % 60);
    this.elements.today.hidden = remaining > 0;
  }
}

class InvitationApp {
  constructor() {
    this.isOpened = false;
    this.elements = {
      musicButton: document.getElementById('mu'),
      audio: document.getElementById('bgm'),
      cover: document.getElementById('cover'),
      date: document.getElementById('date'),
      mapLink: document.getElementById('map'),
      calendarLink: document.getElementById('cal'),
      countdown: {
        days: document.getElementById('d'),
        hours: document.getElementById('h'),
        minutes: document.getElementById('m'),
        seconds: document.getElementById('s'),
        today: document.getElementById('today')
      }
    };
    this.countdown = new CountdownTimer(
      INVITATION.eventDate,
      this.elements.countdown
    );
  }

  start() {
    document.title = INVITATION.pageTitle;
    const selectedSong = new URLSearchParams(window.location.search).get('song');
    if (selectedSong === '1' || selectedSong === '2') {
      this.elements.audio.src = `music${selectedSong}.mp3`;
    }

    this.elements.date.textContent = new Intl.DateTimeFormat('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: INVITATION.timeZone
    }).format(INVITATION.eventDate);

    this.updateLinks();
    this.bindEvents();
    this.countdown.start();
  }

  bindEvents() {
    this.elements.cover.addEventListener('click', () => this.openInvitation());
    this.elements.musicButton.addEventListener('click', () => this.toggleMusic());
  }

  updateLinks() {
    this.elements.mapLink.href = INVITATION.mapUrl;
    this.elements.calendarLink.href =
      'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' +
      encodeURIComponent(INVITATION.calendarTitle) +
      '&dates=20270129T190000/20270129T230000&ctz=' +
      INVITATION.timeZone +
      '&location=' +
      encodeURIComponent(INVITATION.calendarLocation);
  }

  openInvitation() {
    if (this.isOpened) return;
    this.isOpened = true;

    const { cover, audio, musicButton } = this.elements;
    cover.classList.add('open');

    audio.play()
      .then(() => {
        musicButton.hidden = false;
        musicButton.setAttribute('aria-pressed', 'true');
      })
      .catch(() => {});

    const animationDelay = window.matchMedia('(prefers-reduced-motion:reduce)').matches
      ? 0
      : 2200;

    window.setTimeout(() => {
      cover.classList.add('gone');
      document.body.classList.remove('locked');
      document.body.classList.add('shown');
      this.showCelebration();
      window.scrollTo(0, 0);
    }, animationDelay);
  }

  showCelebration() {
    if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;

    const colors = ['#c4975a', '#e7d0a2', '#e1a1ad', '#8c4a60', '#f2c77a'];
    const celebration = document.createElement('div');
    celebration.className = 'celebration';
    celebration.setAttribute('aria-hidden', 'true');

    for (let index = 0; index < 48; index += 1) {
      const piece = document.createElement('span');
      piece.className = 'celebration-piece';
      piece.style.setProperty('--left', `${6 + Math.random() * 88}%`);
      piece.style.setProperty('--drift', `${Math.round(Math.random() * 180 - 90)}px`);
      piece.style.setProperty('--rotation', `${Math.round(Math.random() * 540 - 270)}deg`);
      piece.style.setProperty('--delay', `${(Math.random() * 0.45).toFixed(2)}s`);
      piece.style.setProperty('--duration', `${(3 + Math.random() * 0.7).toFixed(2)}s`);
      piece.style.setProperty('--color', colors[index % colors.length]);
      if (index % 6 === 0) {
        piece.classList.add('celebration-sparkle');
        piece.textContent = '\u2726';
      }
      celebration.appendChild(piece);
    }

    document.body.appendChild(celebration);
    window.setTimeout(() => celebration.remove(), 4500);
  }

  toggleMusic() {
    const { audio, musicButton } = this.elements;
    const shouldPlay = audio.paused;

    if (shouldPlay) {
      audio.play()
        .then(() => musicButton.setAttribute('aria-pressed', 'true'))
        .catch(() => musicButton.setAttribute('aria-pressed', 'false'));
      return;
    }

    audio.pause();
    musicButton.setAttribute('aria-pressed', 'false');
  }
}

new InvitationApp().start();
