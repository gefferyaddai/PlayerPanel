const state = {
    step: 1,
    age: null,
    country: '',
    device: null,
    apps: [],
    calBooked: false,
    name: '',
    phone: ''
};

function toggleFaq(btn){
    const item = btn.parentElement;
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));
    if(!wasOpen) item.classList.add('open');
}

function updateReferBtn(){
    const username = document.getElementById('referUsername').value.trim();
    const email = document.getElementById('referEmail').value.trim();
    const password = document.getElementById('referPassword').value;
    const confirmPassword = document.getElementById('referConfirmPassword').value;
    const errorEl = document.getElementById('referError');

    const usernameOk = username.length >= 3;
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const passwordOk = password.length >= 6;
    const passwordsMatch = password === confirmPassword;

    let message = '';
    if(confirmPassword.length > 0 && !passwordsMatch) message = "Passwords don't match.";
    errorEl.textContent = message;

    const valid = usernameOk && emailOk && passwordOk && passwordsMatch;
    document.getElementById('referBtn').disabled = !valid;
}

function generateReferralLink(){
    const username = document.getElementById('referUsername').value.trim();
    const code = btoa(username).replace(/[^a-zA-Z0-9]/g, '').slice(0, 8).toUpperCase() || 'PLAYPR00F';
    const link = `https://playproof.com/join?ref=${code}`;
    document.getElementById('referLinkText').textContent = link;
    document.getElementById('referResult').classList.add('show');
}

function copyReferralLink(){
    const text = document.getElementById('referLinkText').textContent;
    navigator.clipboard.writeText(text).then(() => {
        const btn = document.getElementById('referCopyBtn');
        const original = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => { btn.textContent = original; }, 1800);
    });
}

function startFlow(){ state.step = 1; render(); }


function setProgress(){
    const bar = document.getElementById('progressBar');
    bar.innerHTML = '';
    for(let i=1;i<=4;i++){
        const dot = document.createElement('div');
        dot.className = 'progress-dot' + (i===state.step ? ' active' : i<state.step ? ' done' : '');
        dot.textContent = i;
        bar.appendChild(dot);
        if(i<4){
            const line = document.createElement('div');
            line.className = 'progress-line' + (i<state.step ? ' done' : '');
            bar.appendChild(line);
        }
    }
}

function iconCheck(){
    return '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3"><path d="M5 13l4 4L19 7"/></svg>';
}

function step1(){
    return `
    <h3>Let's see if you qualify</h3>
    <div class="field-grid">
      <div class="field">
        <div class="field-label"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg></span>Are you 18 or older?</div>
        <div class="opt ${state.age==='yes'?'selected':''}" onclick="setAge('yes')">
          ${state.age==='yes' ? '<div class="check">'+iconCheck()+'</div>' : '<div class="radio-dot"></div>'} Yes, I am 18 or older
        </div>
        <div class="opt ${state.age==='no'?'selected':''}" onclick="setAge('no')">
          <div class="radio-dot"></div> No, I am under 18
        </div>
      </div>
      <div class="field">
        <div class="field-label"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M12 2C8 6 6 9.5 6 13a6 6 0 0 0 12 0c0-3.5-2-7-6-11z"/></svg></span>Where do you live?</div>
        <select class="country" onchange="state.country=this.value; render();">
          <option value="" ${state.country===''?'selected':''}>Select your country</option>
          <option value="US" ${state.country==='US'?'selected':''}>United States</option>
          <option value="CA" ${state.country==='CA'?'selected':''}>Canada</option>
          <option value="UK" ${state.country==='UK'?'selected':''}>United Kingdom</option>
          <option value="AU" ${state.country==='AU'?'selected':''}>Australia</option>
          <option value="Other" ${state.country==='Other'?'selected':''}>Other</option>
        </select>
      </div>
      <div class="field" style="grid-column: 1 / -1;">
        <div class="field-label"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg></span>What type of smartphone do you use?</div>
        <div class="device-row">
          <div class="device-opt ${state.device==='iphone'?'selected':''}" onclick="setDevice('iphone')">
            <svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M16.5 3c.5 1-.2 2-1.1 2.4C14.6 3.9 15.3 3 16.5 3zM19 8c-1-1.2-2.4-1.9-4-1.9-1.6 0-2.4.9-3.5.9S9.6 6.1 8.3 6.1C5.8 6.1 3 8.3 3 12.9 3 17 6.3 21 8 21c1 0 1.7-.7 3-.7s1.9.7 3 .7c1.6 0 4.6-3.4 5-6.7-2.7-1-3-4.4 0-6.3z"/></svg>
            <span>iPhone</span>
          </div>
          <div class="device-opt ${state.device==='android'?'selected':''}" onclick="setDevice('android')">
            <svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><rect x="6" y="7" width="12" height="14" rx="2"/><path d="M9 3l1.5 2M15 3l-1.5 2M8 11v4M16 11v4"/></svg>
            <span>Android</span>
          </div>
          <div class="device-opt ${state.device==='other'?'selected':''}" onclick="setDevice('other')">
            <svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M9 15s1.5-2 3-2 3 2 3 2M9 9h.01M15 9h.01"/></svg>
            <span>Other</span>
          </div>
        </div>
      </div>
      <div class="field" style="grid-column: 1 / -1;">
        <div class="field-label"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M11 18h2"/></svg></span>Which of these apps do you have downloaded or made an account with?</div>
        <div class="app-tile-row">
          <div class="app-tile ${state.apps.includes('DraftKings')?'selected':''}" onclick="toggleApp('DraftKings')"><span>DraftKings</span></div>
          <div class="app-tile ${state.apps.includes('BetRivers')?'selected':''}" onclick="toggleApp('BetRivers')"><span>BetRivers</span></div>
          <div class="app-tile ${state.apps.includes('BetMGM')?'selected':''}" onclick="toggleApp('BetMGM')"><span>BetMGM</span></div>
          <div class="app-tile ${state.apps.includes('Neither')?'selected':''}" onclick="toggleApp('Neither')"><span>Neither</span></div>
        </div>
      </div>
    </div>
    <button class="continue-btn" ${canContinue1() ? '' : 'disabled'} onclick="continueFromStep1()">
      Continue
      <svg viewBox="0 0 24 24" fill="none" stroke="#0d1226" stroke-width="2.5"><path d="M9 6l6 6-6 6"/></svg>
    </button>
  `;
}

function canContinue1(){
    return state.age==='yes' && state.country!=='' && state.device;
}
function setAge(v){ state.age=v; render(); }
function setDevice(v){ state.device=v; render(); }
function toggleApp(name){
    if(name === 'Neither'){
        state.apps = state.apps.includes('Neither') ? [] : ['Neither'];
    } else {
        state.apps = state.apps.filter(a => a !== 'Neither');
        const i = state.apps.indexOf(name);
        if(i===-1) state.apps.push(name); else state.apps.splice(i,1);
    }
    render();
}

function continueFromStep1(){
    const hasAllThree = ['DraftKings','BetRivers','BetMGM'].every(a => state.apps.includes(a));
    if(state.age==='yes' && state.country==='CA' && !hasAllThree){
        goStep(2);
    } else {
        state.step = 'notqualified';
        render();
    }
}

function step2(){
    return `
    <h3>Book a session</h3>
    <p style="color:var(--muted); font-size:13.5px; margin-bottom:16px;">Pick a time that works for you below. Once you've booked, click "I've booked my time" to continue.</p>
    <div style="border:1.5px solid var(--line); border-radius:14px; overflow:hidden;">
      <iframe
        src="https://calendly.com/connect-fanpres/30-product-testing-w-fanpres?embed_domain=playproof.com&embed_type=Inline"
        width="100%"
        height="580"
        frameborder="0"
        style="display:block;">
      </iframe>
    </div>
    <div class="back-row">
      <button class="back-btn" onclick="goStep(1)">Back</button>
      <button class="continue-btn" onclick="goStep(3)">I've booked my time
        <svg viewBox="0 0 24 24" fill="none" stroke="#0d1226" stroke-width="2.5"><path d="M9 6l6 6-6 6"/></svg>
      </button>
    </div>
  `;
}

function step3(){
    return `
    <h3>Confirm your details</h3>
    <p style="color:var(--muted); font-size:13.5px; margin-bottom:18px;">Enter the name you used on Calendly along with your phone number so we can reach you about your session.</p>
    <div class="field">
      <div class="field-label"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg></span>Name used on Calendly</div>
      <input type="text" id="nameInput" value="${state.name}" placeholder="e.g. Jordan Smith"
        oninput="state.name=this.value; updateStep3Btn();"
        style="width:100%; padding:12px; border:1.5px solid var(--line); border-radius:10px; font-size:13.5px; font-family: var(--font-body);">
    </div>
    <div class="field" style="margin-top:14px;">
      <div class="field-label"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M4 5c0 8 7 15 15 15l2-4-6-2-1.5 2C11 14.5 9.5 13 8 11.5L10 10 8 4z"/></svg></span>Phone number</div>
      <input type="tel" id="phoneInput" value="${state.phone}" placeholder="e.g. (403) 555-0192"
        oninput="state.phone=this.value; updateStep3Btn();"
        style="width:100%; padding:12px; border:1.5px solid var(--line); border-radius:10px; font-size:13.5px; font-family: var(--font-body);">
    </div>
    <div class="back-row">
      <button class="back-btn" onclick="goStep(2)">Back</button>
      <button class="continue-btn" id="step3ContinueBtn" ${canContinue3() ? '' : 'disabled'} onclick="goStep(4)">Submit
        <svg viewBox="0 0 24 24" fill="none" stroke="#0d1226" stroke-width="2.5"><path d="M9 6l6 6-6 6"/></svg>
      </button>
    </div>
  `;
}

function canContinue3(){
    return state.name.trim() !== '' && state.phone.trim() !== '';
}

function updateStep3Btn(){
    const btn = document.getElementById('step3ContinueBtn');
    if(btn){ btn.disabled = !canContinue3(); }
}

function step4(){
    return `
    <div class="confirm-wrap">
      <div class="confirm-tick"><svg viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7"/></svg></div>
      <h3>You're all done!</h3>
      <p>Thanks, ${state.name.split(' ')[0] || 'there'} — we've got your details and your session on Calendly.</p>
      <div class="whats-next">
        <h4>What's next?</h4>
        <div class="wn-item">
          <div class="wn-icon"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 6l9 7 9-7"/></svg></div>
          <div><strong>Check your email</strong><span>We sent the Calendly confirmation and instructions.</span></div>
        </div>
        <div class="wn-item">
          <div class="wn-icon"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M4 5c0 8 7 15 15 15l2-4-6-2-1.5 2C11 14.5 9.5 13 8 11.5L10 10 8 4z"/></svg></div>
          <div><strong>Keep your phone handy</strong><span>We may call or text ${state.phone || 'you'} to confirm.</span></div>
        </div>
        <div class="wn-item">
          <div class="wn-icon"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.8"><path d="M21 11.5a8.4 8.4 0 0 1-1 4 8.5 8.5 0 0 1-7.5 4.5 8.4 8.4 0 0 1-4-1L3 20l1-5.5a8.4 8.4 0 0 1-1-4 8.5 8.5 0 0 1 4.5-7.5 8.4 8.4 0 0 1 4-1h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg></div>
          <div><strong>Be ready to share</strong><span>Your feedback helps build better apps.</span></div>
        </div>
      </div>
      <button class="got-it-btn" onclick="resetFlow()">Got it</button>
    </div>
  `;
}

function notQualifiedStep(){
    return `
    <div class="confirm-wrap">
      <h3>Thanks for your interest</h3>
      <p>Based on your answers, we don't have a study that's the right fit for you right now. Thanks for taking the time!</p>
      <button class="got-it-btn" onclick="resetFlow()">Back to start</button>
    </div>
  `;
}

function resetFlow(){
    state.step=1; state.age=null; state.country=''; state.device=null;
    state.apps=[]; state.name=''; state.phone='';
    render();
    document.getElementById('flow').scrollIntoView({behavior:'smooth'});
}

function goStep(n){ state.step = n; render(); document.querySelector('.app-card').scrollIntoView({behavior:'smooth', block:'center'}); }

function render(){
    setProgress();
    const body = document.getElementById('cardBody');
    if(state.step==='notqualified') body.innerHTML = notQualifiedStep();
    else if(state.step===1) body.innerHTML = step1();
    else if(state.step===2) body.innerHTML = step2();
    else if(state.step===3) body.innerHTML = step3();
    else body.innerHTML = step4();
}

render();