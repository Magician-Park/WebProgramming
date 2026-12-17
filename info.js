// 견적 신청 옆 창(#apply): 첫 화면은 index.html에 직접 있고(여는 일은 home.js), 나머지 페이지는
// 머리글 '견적 문의'를 누르면 견적문의 페이지 양식으로 같은 창을 만들어 띄운다.
// 견적문의 페이지는 자기 양식을 복제하고, 다른 페이지는 contact.html을 받아 양식을 가져온다(실패하면 원래대로 이동).
(() => {
  const quote = document.querySelector('.actions .quote');
  if (!quote || document.querySelector('#apply')) return;
  const pageForm = location.pathname.endsWith('/contact.html') && document.querySelector('#form form'); // 협약 문의 페이지 양식은 쓰지 않는다
  const ready = (pageForm ? Promise.resolve(pageForm) :
    fetch('contact.html').then(res => res.ok ? res.text() : Promise.reject())
      .then(html => new DOMParser().parseFromString(html, 'text/html').querySelector('#form form') || Promise.reject())
  ).then(source => {
    const dialog = document.createElement('dialog');
    dialog.id = 'apply';
    dialog.className = 'info';
    dialog.setAttribute('aria-labelledby', 'apply-dialog-title');
    dialog.innerHTML = `<div class="apply-panel"><div class="apply-head">
<div><span>APPLY</span><h2 id="apply-dialog-title">시공 견적 신청</h2><p>별표(*)는 필수 항목입니다.</p></div>
<button type="button" class="apply-close" data-close aria-label="신청 창 닫기">×</button></div></div>`;
    dialog.firstChild.append(document.importNode(source, true));
    document.body.append(dialog);
    setupClose(dialog);
    bindForm(dialog.querySelector('form'));
    return dialog;
  });
  quote.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    ready.then(dialog => {
      dialog.showModal();
      dialog.scrollTop = 0;
    }, () => { location.href = quote.href; });
  });
})();
function setupClose(dialog) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function closeApply() {
    if (dialog.classList.contains('closing')) return;
    dialog.classList.add('closing');
    setTimeout(() => {
      dialog.close();
      dialog.classList.remove('closing');
      dialog.querySelector('form').reset();
    }, still ? 0 : 280);
  }
  dialog.addEventListener('cancel', event => { event.preventDefault(); closeApply(); });
  dialog.addEventListener('click', event => {
    if (event.target === dialog || event.target.closest('[data-close]')) closeApply();
  });
}
if (document.querySelector('#apply')) setupClose(document.querySelector('#apply')); // index.html의 창

document.querySelectorAll('.info form').forEach(bindForm);
function bindForm(form) {
  const params = new URLSearchParams(location.search);
  for (const select of form.querySelectorAll('select')) {
    const choice = params.get(select.name);
    if ([...select.options].some(option => option.value === choice)) select.value = choice;
  }
  const submit = form.querySelector('button');
  const status = form.querySelector('[role=status]');
  const { type, part, message } = form.elements;
  const title = form.closest('dialog, section').querySelector('h2');
  const options = {
    quote: ['시공 견적 신청', message.placeholder],
    partner: ['협약 문의', '활동 지역과 관심 있는 공법을 알려주세요.'],
    project50: ['에어레카 프로젝트 50 신청', '단지명, 소재지와 2027년 외벽 보수·재도장 예정 시기를 알려주세요.'],
    vr: ['VR 관람 문의', '관람을 원하는 공간(본사·공장)과 희망 일정을 알려주세요.']
  };
  let previousPart = part.value;
  function updateType() {
    const project = type.value === 'project50';
    if (project && !part.disabled) previousPart = part.value;
    if (project) part.value = 'air';
    else if (part.disabled) part.value = previousPart;
    part.disabled = project;
    const [heading, prompt] = options[type.value];
    title.textContent = heading;
    message.placeholder = prompt;
    status.textContent = '';
  }
  updateType();
  type.addEventListener('change', updateType);
  part.addEventListener('change', () => {
    if (type.value === 'project50') part.value = 'air';
  });
  const messages = {
    person: '담당자명을 입력하세요.',
    company: '업체명을 입력하세요.',
    email: '이메일을 입력하세요.',
    phone: '연락처를 입력하세요.',
    message: '문의 내용을 입력하세요.',
    agree: '개인정보 이용에 동의해 주세요.'
  };
  function validate(field) {
    const value = field.value.trim();
    if (field.required && (!value || field.validity.valueMissing)) return messages[field.name];
    if (field.name === 'phone' && !/^\d{2,4}-?\d{3,4}-?\d{4}$|^\d{4}-?\d{4}$/.test(value)) {
      return '연락처는 숫자와 하이픈으로 입력하세요. 예) 010-0000-0000';
    }
    if (field.validity.typeMismatch) return '이메일 주소를 확인하세요.';
    if (field.type === 'file' && field.files[0]) {
      const upload = field.files[0];
      if (!/\.(pdf|jpe?g|png|hwpx?|docx?|xlsx?|zip)$/i.test(upload.name)) return 'PDF, JPG, PNG, HWP, DOC, XLS, ZIP 파일만 올릴 수 있습니다.';
      if (upload.size > 10 * 1024 * 1024) return '파일은 10MB 이하로 올려 주세요.';
    }
    return '';
  }
  function check(field) {
    const message = validate(field);
    const error = field.closest('label').querySelector('small');
    error.id = field.name + '-error' + (form.closest('dialog') ? '-apply' : '');
    error.textContent = message;
    field.setAttribute('aria-describedby', error.id);
    field.setAttribute('aria-invalid', String(Boolean(message)));
    return Boolean(message);
  }
  form.addEventListener('input', event => {
    status.textContent = '';
    if (event.target.getAttribute('aria-invalid') === 'true') check(event.target);
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const errors = [...form.querySelectorAll('[required],input[type=email],input[type=file]')].filter(check);
    if (errors.length) return errors[0].focus();
    status.textContent = '입력 내용을 확인했습니다. 본사 고객센터에서 확인 후 연락드리겠습니다.';
  });
  const upload = form.elements.file;
  const fileName = form.querySelector('.file-name');
  upload.addEventListener('change', () => {
    fileName.textContent = upload.files[0]?.name || '파일을 선택해 주세요.';
    fileName.classList.toggle('on', Boolean(upload.files[0]));
    check(upload);
  });
  form.addEventListener('reset', () => {
    part.disabled = false;
    setTimeout(updateType); // 값이 되돌아간 뒤 제목·안내 문구도 맞춘다
    fileName.textContent = '파일을 선택해 주세요.';
    fileName.classList.remove('on');
    status.textContent = '';
    for (const field of form.querySelectorAll('[aria-invalid]')) {
      field.removeAttribute('aria-invalid');
      field.removeAttribute('aria-describedby');
      field.closest('label').querySelector('small').textContent = '';
    }
  });
  submit.disabled = false;
}

(() => {
  const filters = document.querySelectorAll('.questions button');
  const rows = document.querySelectorAll('.questions details');
  for (const row of rows) {
    row.addEventListener('toggle', () => row.querySelector('summary').setAttribute('aria-expanded', String(row.open)));
  }
  for (const button of filters) {
    button.addEventListener('click', () => {
      for (const item of filters) item.setAttribute('aria-pressed', String(item === button));
      // FAQ 필터만은 페이드 대신 예전처럼 화면 안의 질문이 아래에서 차례로 떠오른다(화면 밖 질문은 스크롤할 때 떠오름).
      for (const row of rows) row.hidden = button !== filters[0] && row.dataset.group !== button.dataset.group; // 영어 화면에서도 맞도록 글자 대신 data-group으로 비교
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      [...rows].filter(row => !row.hidden && row.getBoundingClientRect().top < innerHeight).forEach((row, k) => {
        row.classList.remove('rise', 'risen');
        row.animate([{opacity: 0, transform: 'translateY(40px)'}, {opacity: 1, transform: 'none'}],
          {duration: 650, delay: Math.min(k, 5) * 90, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards'});
      });
    });
  }
})();
