/* 새해 마우스 장식 (2026-12-31~): 복주머니와 "새해 복 많이 받으세요"가 마우스를 살짝 늦게 따라다니고, 움직일 때 금빛 福·반짝이가 흩날림.
   dashboard.html 과 html/ 페이지마다 이 파일을 불러옴 (iframe 안팎이 따로 마우스를 받으므로). END 이후엔 저절로 꺼짐.
   터치 기기·움직임 줄이기 설정에서는 띄우지 않음 */
(function () {
    const END = '2027-02-10';   // 설 연휴(2027-02-06~09) 다음 날부터 안 보임
    const today = new Date();
    const ymd = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    if (ymd >= END) return;
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const css = `
.ny-cursor { position: fixed; left: 0; top: 0; z-index: 2147483000; pointer-events: none; display: flex; align-items: center; gap: 4px; opacity: 0; transition: opacity .25s; will-change: transform }
.ny-cursor.on { opacity: 1 }
.ny-cursor svg { width: 26px; height: 30px; filter: drop-shadow(0 2px 3px rgba(0,0,0,.25)); animation: ny-swing 1.6s ease-in-out infinite; transform-origin: 50% 10% }
.ny-cursor span { font: 800 11px/1 "Pretendard", sans-serif; color: #b8322b; background: #fff8e6; border: 1.5px solid #e0a526; border-radius: 999px; padding: 4px 8px; white-space: nowrap; box-shadow: 0 2px 6px rgba(0,0,0,.12) }
@keyframes ny-swing { 0%, 100% { transform: rotate(-8deg) } 50% { transform: rotate(8deg) } }
.ny-bit { position: fixed; left: 0; top: 0; z-index: 2147482999; pointer-events: none; font: 900 12px/1 "Pretendard", serif; color: #e0a526; text-shadow: 0 0 4px rgba(255,209,102,.9); animation: ny-fall .9s ease-out forwards }
@keyframes ny-fall { 0% { opacity: 1; transform: translate(var(--x), var(--y)) scale(1) rotate(0) } 100% { opacity: 0; transform: translate(calc(var(--x) + var(--dx)), calc(var(--y) + 28px)) scale(.6) rotate(var(--r)) } }`;
    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    const el = document.createElement('div');
    el.className = 'ny-cursor';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<svg viewBox="0 0 26 30"><path d="M8 9q-9 6-7 14q2 6 12 6t12-6q2-8-7-14z" fill="#d93b36" stroke="#9f2420" stroke-width="1.2"/><path d="M8 9q5 3 10 0" stroke="#f5c242" stroke-width="2.4" fill="none"/><path d="M9 3q4 4 8 0" stroke="#f5c242" stroke-width="2" fill="none"/><text x="13" y="23" font-size="9" font-weight="800" text-anchor="middle" fill="#f5c242">福</text></svg><span>새해 복 많이 받으세요</span>';

    let mx = -100, my = -100, x = -100, y = -100, last = 0, raf = 0;
    const tick = () => {
        x += (mx - x) * .18;
        y += (my - y) * .18;
        const left = x > innerWidth - el.offsetWidth - 24;   // 오른쪽 끝에선 마우스 왼쪽으로
        el.style.transform = `translate(${left ? x - el.offsetWidth - 8 : x + 14}px, ${y + 12}px)`;
        raf = Math.abs(mx - x) + Math.abs(my - y) > .3 ? requestAnimationFrame(tick) : 0;
    };
    const bit = () => {
        const b = document.createElement('i');
        b.className = 'ny-bit';
        b.textContent = Math.random() < .35 ? '福' : '✦';
        b.style.setProperty('--x', `${mx - 6}px`);
        b.style.setProperty('--y', `${my - 6}px`);
        b.style.setProperty('--dx', `${(Math.random() - .5) * 30}px`);
        b.style.setProperty('--r', `${(Math.random() - .5) * 120}deg`);
        document.body.appendChild(b);
        setTimeout(() => b.remove(), 950);
    };
    addEventListener('mousemove', e => {
        mx = e.clientX; my = e.clientY;
        if (!el.isConnected) document.body.appendChild(el);
        el.classList.add('on');
        if (!raf) raf = requestAnimationFrame(tick);
        const now = performance.now();
        if (now - last > 90) { last = now; bit(); }
    }, { passive: true });
    const hide = () => el.classList.remove('on');
    document.documentElement.addEventListener('mouseleave', hide);
    // dashboard.html: 마우스가 iframe 안으로 들어가면 바깥 것은 숨기고 iframe 페이지 것이 이어받음
    addEventListener('mouseover', e => { if (e.target.tagName === 'IFRAME') hide(); });
    addEventListener('blur', hide);
})();
