    window.addEventListener('DOMContentLoaded', () => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const revealItems = document.querySelectorAll('.rk-reveal');

      if ('IntersectionObserver' in window && !prefersReducedMotion) {
        const revealObserver = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        }, { threshold: 0.18 });

        revealItems.forEach((item) => revealObserver.observe(item));
      } else {
        revealItems.forEach((item) => item.classList.add('is-visible'));
      }

      if (!window.gsap || prefersReducedMotion) {
        document.querySelector('.rk-hero-photo').style.opacity = '1';
        document.querySelector('.rk-blueprint-layer').style.opacity = '0';
        return;
      }

      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.rk-header', {
          y: -22,
          opacity: 0,
          duration: 0.65
        })
        .from('.rk-hero-title-animate', {
          y: 34,
          opacity: 0,
          filter: 'blur(12px)',
          duration: 0.85
        }, '-=0.18')
        .from('.rk-hero-reveal', {
          y: 22,
          opacity: 0,
          filter: 'blur(8px)',
          duration: 0.62,
          stagger: 0.12
        }, '-=0.45')
        .to('.rk-plan-line', {
          strokeDashoffset: 0,
          duration: 1.1,
          stagger: 0.045
        }, '-=0.2')
        .to('.rk-hero-photo', {
          opacity: 1,
          scale: 1,
          duration: 1.15,
          ease: 'expo.out'
        }, '-=0.1')
        .to('.rk-hero-glass', {
          opacity: 1,
          duration: 0.8
        }, '-=0.95')
        .to('.rk-blueprint-layer', {
          opacity: 0,
          filter: 'blur(2px)',
          duration: 0.8
        }, '-=0.75')
        .from('.rk-estimator-card', {
          x: 52,
          y: 16,
          opacity: 0,
          rotate: 1.5,
          duration: 0.72
        }, '-=0.25');

      gsap.to('.rk-hero-photo', {
        scale: 1.035,
        x: 8,
        y: -6,
        duration: 9,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true
      });

      const stage = document.querySelector('.rk-blueprint-stage');
      stage.addEventListener('mousemove', (event) => {
        const rect = stage.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        gsap.to('.rk-hero-photo', {
          x: x * 18,
          y: y * 14,
          duration: 0.9,
          ease: 'power3.out'
        });
      });

      stage.addEventListener('mouseleave', () => {
        gsap.to('.rk-hero-photo', {
          x: 0,
          y: 0,
          duration: 1.1,
          ease: 'power3.out'
        });
      });

      const compare = document.getElementById('teamCompare');
      const compareBefore = document.getElementById('teamCompareBefore');
      const compareLine = document.getElementById('teamCompareLine');
      const compareHandle = document.getElementById('teamCompareHandle');
      let isCompareDragging = false;

      function setTeamCompare(percent) {
        const value = Math.max(0, Math.min(100, percent));
        compareBefore.style.clipPath = `inset(0 ${100 - value}% 0 0)`;
        compareLine.style.left = `${value}%`;
        compareHandle.style.left = `${value}%`;
      }

      function moveTeamCompare(event) {
        const rect = compare.getBoundingClientRect();
        const clientX = event.touches ? event.touches[0].clientX : event.clientX;
        setTeamCompare(((clientX - rect.left) / rect.width) * 100);
      }

      compare.addEventListener('pointerdown', (event) => {
        isCompareDragging = true;
        moveTeamCompare(event);
        gsap.to(compareHandle, { scale: 1.08, duration: 0.18, ease: 'power2.out' });
      });

      window.addEventListener('pointermove', (event) => {
        if (isCompareDragging) moveTeamCompare(event);
      });

      window.addEventListener('pointerup', () => {
        if (!isCompareDragging) return;
        isCompareDragging = false;
        gsap.to(compareHandle, { scale: 1, duration: 0.35, ease: 'elastic.out(1, .65)' });
      });

      const workCompare = document.getElementById('workCompare');
      const workCompareBefore = document.getElementById('workCompareBefore');
      const workCompareLine = document.getElementById('workCompareLine');
      const workCompareHandle = document.getElementById('workCompareHandle');
      let isWorkCompareDragging = false;

      function setWorkCompare(percent) {
        const value = Math.max(0, Math.min(100, percent));
        workCompareBefore.style.clipPath = `inset(0 ${100 - value}% 0 0)`;
        workCompareLine.style.left = `${value}%`;
        workCompareHandle.style.left = `${value}%`;
      }

      function moveWorkCompare(event) {
        const rect = workCompare.getBoundingClientRect();
        const clientX = event.touches ? event.touches[0].clientX : event.clientX;
        setWorkCompare(((clientX - rect.left) / rect.width) * 100);
      }

      workCompare.addEventListener('pointerdown', (event) => {
        isWorkCompareDragging = true;
        moveWorkCompare(event);
        gsap.to(workCompareHandle, { scale: 1.08, duration: 0.18, ease: 'power2.out' });
      });

      window.addEventListener('pointermove', (event) => {
        if (isWorkCompareDragging) moveWorkCompare(event);
      });

      window.addEventListener('pointerup', () => {
        if (!isWorkCompareDragging) return;
        isWorkCompareDragging = false;
        gsap.to(workCompareHandle, { scale: 1, duration: 0.35, ease: 'elastic.out(1, .65)' });
      });

      document.querySelectorAll('.rk-work-card').forEach((card) => {
        const photo = card.querySelector('.rk-work-card-photo');
        const before = getComputedStyle(card).getPropertyValue('--before');
        const after = getComputedStyle(card).getPropertyValue('--after');

        card.querySelectorAll('.rk-work-switch button').forEach((button) => {
          button.addEventListener('click', () => {
            card.querySelectorAll('.rk-work-switch button').forEach((item) => item.classList.remove('is-active'));
            button.classList.add('is-active');
            photo.style.backgroundImage = button.textContent.trim() === 'До' ? before : after;
          });
        });
      });

      document.querySelectorAll('.rk-faq-question').forEach((button) => {
        button.addEventListener('click', () => {
          const item = button.closest('.rk-faq-item');
          const answer = item.querySelector('.rk-faq-answer');
          const isOpen = item.classList.contains('is-open');

          document.querySelectorAll('.rk-faq-item.is-open').forEach((openItem) => {
            openItem.classList.remove('is-open');
            openItem.querySelector('.rk-faq-answer').style.maxHeight = null;
          });

          if (!isOpen) {
            item.classList.add('is-open');
            answer.style.maxHeight = `${answer.scrollHeight}px`;
          }
        });
      });

      document.querySelectorAll('form').forEach((form) => {
        form.addEventListener('submit', (event) => {
          event.preventDefault();
        });
      });
    });
