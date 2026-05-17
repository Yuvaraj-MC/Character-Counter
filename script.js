    const textarea     = document.getElementById('msg');
    const pill         = document.getElementById('char-counter');
    const floatingCount = document.getElementById('floating-count');
    const warnText     = document.getElementById('warn-text');
    const approachText = document.getElementById('approaching-text');
    const emptyText    = document.getElementById('empty-text');
    const prog         = document.getElementById('prog');
    const sendBtn      = document.getElementById('send-btn');
    const successMsg   = document.getElementById('success-msg');
    const MAX          = 200;

    function show(el) { el.classList.remove('hidden'); el.classList.add('flex'); }
    function hide(el) { el.classList.add('hidden'); el.classList.remove('flex'); }

    textarea.addEventListener('input', function () {
      const len = textarea.value.length;
      const pct = (len / MAX) * 100;

      // Floating count
      floatingCount.textContent = len;

      // Counter pill text
      pill.textContent = len + ' / 200';

      // Progress bar width
      prog.style.width = Math.min(pct, 100) + '%';

      // Hide success if typing again
      successMsg.classList.add('hidden');

      // State: empty
      if (len === 0) {
        show(emptyText);
        hide(warnText);
        hide(approachText);

        pill.className = 'font-mono text-[13px] font-medium px-3 py-1 rounded-full bg-gray-100 text-gray-400 transition-all duration-200';
        floatingCount.className = 'absolute top-3 right-3.5 font-mono text-xs text-gray-300 pointer-events-none select-none transition-colors duration-200';
        prog.style.backgroundColor = '#3d6b4f';
        textarea.style.borderColor = '';
        sendBtn.disabled = true;

      // State: at limit
      } else if (len >= MAX) {
        hide(emptyText);
        hide(approachText);
        show(warnText);

        pill.className = 'font-mono text-[13px] font-medium px-3 py-1 rounded-full bg-rose-light text-rose transition-all duration-200';
        floatingCount.className = 'absolute top-3 right-3.5 font-mono text-xs text-rose pointer-events-none select-none transition-colors duration-200';
        prog.style.backgroundColor = '#be123c';
        textarea.style.borderColor = '#be123c';
        textarea.classList.add('shake');
        setTimeout(() => textarea.classList.remove('shake'), 400);
        sendBtn.disabled = false;

      // State: approaching (>= 80%)
      } else if (pct >= 80) {
        hide(emptyText);
        hide(warnText);
        show(approachText);

        pill.className = 'font-mono text-[13px] font-medium px-3 py-1 rounded-full bg-amber-light text-amber transition-all duration-200';
        floatingCount.className = 'absolute top-3 right-3.5 font-mono text-xs text-amber pointer-events-none select-none transition-colors duration-200';
        prog.style.backgroundColor = '#b45309';
        textarea.style.borderColor = '';
        sendBtn.disabled = false;

      // State: typing normally
      } else {
        hide(emptyText);
        hide(warnText);
        hide(approachText);

        pill.className = 'font-mono text-[13px] font-medium px-3 py-1 rounded-full bg-sage-light text-sage transition-all duration-200';
        floatingCount.className = 'absolute top-3 right-3.5 font-mono text-xs text-sage pointer-events-none select-none transition-colors duration-200';
        prog.style.backgroundColor = '#3d6b4f';
        textarea.style.borderColor = '';
        sendBtn.disabled = false;
      }
    });

    function handleSend() {
      if (!textarea.value.trim()) return;
      successMsg.classList.remove('hidden');
      textarea.value = '';
      textarea.dispatchEvent(new Event('input'));
      successMsg.classList.remove('hidden');
    }