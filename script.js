 const textarea = document.getElementById('msg');
        const pill = document.getElementById('char-counter');
        const warnText = document.getElementById('warn-text');
        const prog = document.getElementById('prog');
        const sendBtn = document.getElementById('send-btn');
        const successMsg = document.getElementById('success-msg');
        const MAX = 200;

        sendBtn.addEventListener('click', function () {
            successMsg.classList.remove('hidden');
            textarea.value = '';//textarea clear avuthundhi btn click aiyaka
            pill.textContent = "0 / 200 characters";
            prog.style.width = "0%";
            prog.style.backgroundColor = "#10b981"; //green
            pill.style.color = "#6b7280";
            warnText.classList.add('hidden');
            sendBtn.disabled = true;
        });

        textarea.addEventListener('input', function () {
            successMsg.classList.add('hidden');
            const len = textarea.value.length;
            const pct = (len / MAX) * 100;//pct means percentage

            //counter text update
            pill.textContent = len + " / 200 characters";

            // progress bar update
            prog.style.width = pct + "%";

            if (len >= MAX) {
                prog.style.backgroundColor = "#ef4444"; //red
                pill.style.color = "#ef4444"; //red-500
            } else if (pct >= 80) {
                prog.style.backgroundColor = "#f59e0b"; //yellow
                pill.style.color = "#f59e0b";
            } else {
                prog.style.backgroundColor = "#10b981"; //green
                pill.style.color = "#10b981";
            }

            if (len >= MAX) {
                warnText.classList.remove('hidden');
            } else {
                warnText.classList.add('hidden');
            }

            if (len > 0) {
                sendBtn.disabled = false;
            } else {
                sendBtn.disabled = true;

            }


        });

