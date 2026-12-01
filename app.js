import { PART1_META, PART1_SECTIONS } from './data-part1.js';
import { PART2_META, PART2_SECTIONS } from './data-part2.js';

const STORAGE_CHECKLIST_KEY = 'lengua_1eso_checklist_v1';

// Application state
const state = {
  activePart: 'part1', // 'part1' | 'part2'
  viewMode: 'all', // 'all' | 'single'
  activeSectionId: 'p1-temario',
  showAllHy: false,
  searchQuery: '',
  mobileMenuOpen: false,
  // Interactive quiz state
  quizAnswers: {}, // { [qNum]: 'A'|'B'|'C'|'D' }
  quizGraded: false,
  // Interactive connectors state
  connectorAnswers: {}, // { [num]: string }
  connectorChecked: false,
  // Checklist state (persisted)
  checklist: loadChecklist(),
  // 50 min exam timer state
  timerSeconds: 50 * 60,
  timerRunning: false,
  timerInterval: null
};

function loadChecklist() {
  try {
    const raw = localStorage.getItem(STORAGE_CHECKLIST_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveChecklist() {
  try {
    localStorage.setItem(STORAGE_CHECKLIST_KEY, JSON.stringify(state.checklist));
  } catch {
    // Ignore storage quota errors
  }
}

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Click-to-translate bilingual element helper
function tr(item, { tag = 'div', className = '', inline = false } = {}) {
  if (!item) return '';
  if (typeof item === 'string') return esc(item);
  const esText = esc(item.es);
  const hyText = item.hy ? esc(item.hy) : '';
  if (!hyText) {
    return `<${tag} class="${className}">${esText}</${tag}>`;
  }
  const modeClass = inline ? 'tr-inline inline-block' : 'block';
  return `<${tag} class="tr-btn ${modeClass} ${className}" role="button" tabindex="0" aria-expanded="false" data-tr="1"><span class="tr-es">${esText}</span><span class="tr-hy">${hyText}</span></${tag}>`;
}

function getAllSections() {
  return [
    ...PART1_SECTIONS.map((s) => ({ ...s, part: 'part1' })),
    ...PART2_SECTIONS.map((s) => ({ ...s, part: 'part2' }))
  ];
}

function getCurrentSections() {
  return state.activePart === 'part1' ? PART1_SECTIONS : PART2_SECTIONS;
}

function getCurrentMeta() {
  return state.activePart === 'part1' ? PART1_META : PART2_META;
}

function getChecklistCount() {
  return Object.values(state.checklist).filter(Boolean).length;
}

function formatTimer(totalSec) {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

// Collect searchable plain text from a section
function sectionSearchText(section) {
  const parts = [section.title.es, section.title.hy];
  const walk = (obj) => {
    if (!obj) return;
    if (typeof obj === 'string') {
      parts.push(obj);
    } else if (Array.isArray(obj)) {
      obj.forEach(walk);
    } else if (typeof obj === 'object') {
      Object.values(obj).forEach(walk);
    }
  };
  walk(section.blocks);
  return parts.join(' ').toLowerCase();
}

const SEARCH_INDEX = getAllSections().map((sec) => ({
  id: sec.id,
  part: sec.part,
  num: sec.num,
  title: sec.title,
  text: sectionSearchText(sec)
}));

// Renderers for each structured content block
function renderBlock(block, blockKey) {
  switch (block.type) {
    case 'p':
      return `<div class="mb-4 text-[17.5px] leading-[1.75] text-slate-900">${tr(block, { className: 'py-0.5 px-1.5 -mx-1.5' })}</div>`;

    case 'h3':
      return `<div class="mt-8 mb-3">${tr(block, { tag: 'h3', className: 'font-display text-[1.35rem] font-bold text-slate-950 py-0.5 px-1.5 -mx-1.5' })}</div>`;

    case 'h4':
      return `<div class="mt-6 mb-2.5">${tr(block, { tag: 'h4', className: 'font-display text-[1.125rem] font-bold text-slate-900 py-0.5 px-1.5 -mx-1.5' })}</div>`;

    case 'note':
      return `
        <div class="my-5 rounded-xl border border-orange-300 bg-orange-50/90 p-5">
          ${block.label ? `<div class="mb-1.5 text-sm font-bold text-orange-950">${tr(block.label, { inline: true, className: 'px-1 -mx-1' })}</div>` : ''}
          <div class="text-[17px] leading-[1.72] text-slate-900">${tr(block, { className: 'py-0.5 px-1.5 -mx-1.5' })}</div>
        </div>
      `;

    case 'list':
      return `
        <div class="my-4">
          ${block.label ? `<div class="mb-2 text-[15.5px] font-bold text-slate-900">${tr(block.label, { inline: true, className: 'px-1 -mx-1' })}</div>` : ''}
          <ul class="space-y-2 pl-6 list-disc marker:text-orange-600">
            ${block.items
              .map(
                (item) =>
                  `<li class="text-[17px] leading-[1.72] text-slate-900">${tr(item, { className: 'py-0.5 px-1.5 -mx-1.5' })}</li>`
              )
              .join('')}
          </ul>
        </div>
      `;

    case 'ordered-list':
      return `
        <ol class="my-4 space-y-2.5 pl-7 list-decimal marker:font-mono marker:font-semibold marker:text-orange-700 marker:text-base">
          ${block.items
            .map(
              (item) =>
                `<li class="text-[17px] leading-[1.72] text-slate-900 pl-1">${tr(item, { className: 'py-0.5 px-1.5 -mx-1.5' })}</li>`
            )
            .join('')}
        </ol>
      `;

    case 'table':
      return `
        <div class="my-5 overflow-x-auto rounded-xl border border-orange-200 bg-white">
          <table class="study-table">
            <thead>
              <tr>
                ${block.headers
                  .map((h) => `<th>${tr(h, { inline: true, className: 'px-1 -mx-1' })}</th>`)
                  .join('')}
              </tr>
            </thead>
            <tbody>
              ${block.rows
                .map(
                  (row) => `
                  <tr>
                    ${row
                      .map(
                        (cell, idx) =>
                          `<td class="${idx === 0 ? 'font-semibold text-slate-950' : 'text-slate-900'}">${tr(cell, { className: 'py-0.5 px-1.5 -mx-1.5' })}</td>`
                      )
                      .join('')}
                  </tr>
                `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      `;

    case 'grid': {
      const colClass =
        block.cols === 4
          ? 'grid-cols-2 sm:grid-cols-4'
          : block.cols === 3
            ? 'grid-cols-1 md:grid-cols-3'
            : 'grid-cols-1 sm:grid-cols-2';
      return `
        <div class="my-5 grid ${colClass} gap-3.5">
          ${block.items
            .map(
              (card) => `
              <div class="rounded-xl border border-orange-200 bg-orange-50/40 ${block.compact ? 'p-3.5' : 'p-4.5'}">
                ${card.title ? `<div class="${block.compact ? 'text-[16.5px] font-semibold text-slate-950' : 'text-[17.5px] font-bold text-slate-950 mb-2'}">${tr(card.title, { className: 'py-0.5 px-1 -mx-1' })}</div>` : ''}
                ${card.body ? `<div class="text-[16px] leading-[1.68] text-slate-900">${tr(card.body, { className: 'py-0.5 px-1 -mx-1' })}</div>` : ''}
                ${
                  card.list
                    ? `<ul class="mt-2.5 space-y-1.5 pl-5 list-disc marker:text-orange-600">
                        ${card.list
                          .map(
                            (li) =>
                              `<li class="text-[16px] leading-[1.65] text-slate-900">${tr(li, { className: 'py-0.5 px-1 -mx-1' })}</li>`
                          )
                          .join('')}
                      </ul>`
                    : ''
                }
              </div>
            `
            )
            .join('')}
        </div>
      `;
    }

    case 'morph-box':
      return `
        <div class="my-4 rounded-xl border border-orange-200 bg-orange-50/60 p-4.5">
          ${block.title ? `<div class="mb-3 text-[16px] font-bold text-slate-900">${tr(block.title, { inline: true, className: 'px-1 -mx-1' })}</div>` : ''}
          <div class="flex flex-wrap items-center gap-2.5">
            ${block.parts
              .map(
                (p, i) => `
                ${i > 0 ? '<span class="font-mono-num text-orange-700 font-bold text-lg px-1" aria-hidden="true">+</span>' : ''}
                <div class="rounded-lg border border-orange-200 bg-white px-4 py-2.5">
                  <div class="font-mono-num text-lg font-semibold text-orange-800">${esc(p.text)}</div>
                  <div class="mt-0.5 text-sm text-slate-800">${tr(p.role, { inline: true, className: 'px-0.5 -mx-0.5' })}</div>
                </div>
              `
              )
              .join('')}
          </div>
          ${block.result ? `<div class="mt-3.5 pt-3 border-t border-orange-200 text-[16.5px] font-semibold text-slate-900">${tr(block.result, { className: 'py-0.5 px-1.5 -mx-1.5' })}</div>` : ''}
        </div>
      `;

    case 'diagram-signo':
      return `
        <div class="my-5 rounded-xl border border-orange-200 bg-orange-50/60 p-4.5">
          <div class="mb-3 text-[16px] font-bold text-slate-950">${tr(block.title, { inline: true, className: 'px-1 -mx-1' })}</div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div class="rounded-lg border border-orange-200 bg-white p-4">
              <div class="text-sm font-bold text-orange-800 mb-1">${tr(block.left.label, { inline: true })}</div>
              <div class="font-mono-num text-xl font-semibold text-slate-950 mb-1.5">${esc(block.left.example)}</div>
              <div class="text-[15.5px] text-slate-800">${tr(block.left.desc, { className: 'py-0.5 px-1 -mx-1' })}</div>
            </div>
            <div class="rounded-lg border border-orange-200 bg-white p-4">
              <div class="text-sm font-bold text-orange-800 mb-1">${tr(block.right.label, { inline: true })}</div>
              <div class="text-[17px] font-semibold text-slate-950 mb-1.5">${tr(block.right.example, { className: 'py-0.5 px-1 -mx-1' })}</div>
              <div class="text-[15.5px] text-slate-800">${tr(block.right.desc, { className: 'py-0.5 px-1 -mx-1' })}</div>
            </div>
          </div>
        </div>
      `;

    case 'chain':
      return `
        <div class="my-5 rounded-xl border border-orange-200 bg-orange-50/60 p-4.5">
          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            ${block.steps
              .map(
                (st, idx) => `
                <div class="rounded-lg border border-orange-200 bg-white p-3.5">
                  <div class="flex items-baseline gap-2 mb-1">
                    <span class="font-mono-num text-xs font-semibold text-orange-700">0${idx + 1}.</span>
                    <div class="text-[16px] font-bold text-slate-950">${tr(st.term, { inline: true })}</div>
                  </div>
                  <div class="text-[15px] text-slate-800 pl-6">${tr(st.example, { className: 'py-0.5 px-1 -mx-1' })}</div>
                </div>
              `
              )
              .join('')}
          </div>
        </div>
      `;

    case 'hyperonym-box':
      return `
        <div class="my-5 rounded-xl border border-orange-200 bg-orange-50/60 p-4.5">
          <div class="rounded-lg border border-orange-300 bg-orange-100/80 px-4 py-3 text-center text-[17px] font-bold text-orange-950">
            ${tr(block.parent, { inline: true })}
          </div>
          <div class="my-2.5 text-center text-sm font-medium text-slate-700">
            ↓ ${tr(block.childrenLabel, { inline: true })}
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            ${block.children
              .map(
                (ch) => `
                <div class="rounded-lg border border-orange-200 bg-white px-3 py-2.5 text-center text-[16px] font-semibold text-slate-900">
                  ${tr(ch, { inline: true })}
                </div>
              `
              )
              .join('')}
          </div>
        </div>
      `;

    case 'syllables':
      return `
        <div class="my-5 rounded-xl border border-orange-200 bg-orange-50/60 p-4.5">
          <div class="mb-3 text-[16.5px] font-bold text-slate-950">${tr(block.title, { inline: true, className: 'px-1 -mx-1' })}</div>
          <div class="space-y-3.5">
            ${block.groups
              .map(
                (g) => `
                <div>
                  <div class="flex flex-wrap gap-2 mb-2">
                    ${g.chips
                      .map(
                        (ch, idx) => `
                        <span class="font-mono-num inline-flex items-center justify-center min-w-[2.5rem] px-3 py-1.5 text-base font-semibold rounded-md border ${
                          g.highlightIndex === idx
                            ? 'border-orange-500 bg-orange-100 text-orange-950'
                            : 'border-orange-200 bg-white text-slate-900'
                        }">${esc(ch)}</span>
                      `
                      )
                      .join('')}
                  </div>
                  <div class="text-sm font-semibold text-slate-800">${tr(g.label, { inline: true, className: 'px-1 -mx-1' })}</div>
                </div>
              `
              )
              .join('')}
          </div>
          ${block.note ? `<div class="mt-3.5 pt-3 border-t border-orange-200 text-[16px] text-slate-900">${tr(block.note, { className: 'py-0.5 px-1.5 -mx-1.5' })}</div>` : ''}
        </div>
      `;

    case 'poem':
      return `
        <div class="my-5 rounded-xl border border-orange-200 bg-orange-50/40 p-5">
          ${block.title ? `<div class="mb-3 text-[16px] font-bold text-slate-900">${tr(block.title, { inline: true, className: 'px-1 -mx-1' })}</div>` : ''}
          <div class="space-y-2.5 max-w-xl">
            ${block.lines
              .map(
                (line) => `
                <div class="flex items-start justify-between gap-4 border-b border-orange-200/60 pb-2 last:border-none last:pb-0">
                  <div class="text-[18px] font-medium text-slate-950 flex-1">${tr(line, { className: 'py-0.5 px-1.5 -mx-1.5' })}</div>
                  ${line.metric ? `<span class="font-mono-num text-base font-semibold text-orange-800 shrink-0 pt-0.5">${esc(line.metric)}</span>` : ''}
                </div>
              `
              )
              .join('')}
          </div>
          ${block.note ? `<div class="mt-3.5 pt-3 border-t border-orange-200 text-[16px] text-slate-800">${tr(block.note, { className: 'py-0.5 px-1.5 -mx-1.5' })}</div>` : ''}
        </div>
      `;

    case 'theater':
      return `
        <div class="my-5 rounded-xl border border-orange-200 bg-orange-50/40 p-5 space-y-3">
          ${block.title ? `<div class="mb-2 text-[16px] font-bold text-slate-900">${tr(block.title, { inline: true, className: 'px-1 -mx-1' })}</div>` : ''}
          ${block.lines
            .map((line) =>
              line.isStage
                ? `<div class="italic text-[16px] text-slate-700 pl-2">${tr(line, { className: 'py-0.5 px-1.5 -mx-1.5' })}</div>`
                : `<div class="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2.5 text-[17px] text-slate-950">
                    <span class="font-mono-num text-sm font-bold tracking-wide text-orange-900 shrink-0">${esc(line.speaker)}:</span>
                    <div class="flex-1">${tr(line, { className: 'py-0.5 px-1.5 -mx-1.5' })}</div>
                  </div>`
            )
            .join('')}
        </div>
      `;

    case 'reading-text':
      return `
        <div class="my-6 rounded-xl border border-orange-300 bg-orange-50/45 p-6">
          <div class="mb-3.5 pb-3 border-b border-orange-200">${tr(block.title, { tag: 'h4', className: 'font-display text-xl font-bold text-slate-950 py-0.5 px-1.5 -mx-1.5' })}</div>
          <div class="space-y-3.5 text-[17.5px] leading-[1.78] text-slate-950">
            ${block.paragraphs.map((p) => `<div>${tr(p, { className: 'py-0.5 px-1.5 -mx-1.5' })}</div>`).join('')}
          </div>
        </div>
      `;

    case 'qa': {
      const qaGroupId = `qa-${blockKey}`;
      const showAllBtn =
        block.collapsible && block.items.length > 1
          ? `
            <div class="mb-3.5 flex items-center justify-end">
              <button
                type="button"
                class="px-4 py-2 text-sm font-semibold text-orange-950 bg-orange-100 hover:bg-orange-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                data-qa-toggle-all="${qaGroupId}"
                data-open="0"
              >
                ${block.showAllLabel ? esc(block.showAllLabel.es) : 'Mostrar todas las respuestas'}
              </button>
            </div>
          `
          : '';

      return `
        <div class="my-5" id="${qaGroupId}">
          ${showAllBtn}
          <div class="space-y-3.5">
            ${block.items
              .map((item, idx) => {
                const ansId = `${qaGroupId}-ans-${idx}`;
                const isCollapsible = Boolean(block.collapsible);
                return `
                  <div class="rounded-xl border border-orange-200 bg-white p-4.5">
                    <div class="text-[17px] font-semibold text-slate-950 leading-relaxed">${tr(item.q, { className: 'py-0.5 px-1.5 -mx-1.5' })}</div>
                    ${
                      isCollapsible
                        ? `<div class="mt-3">
                            <button
                              type="button"
                              class="px-3.5 py-2 text-sm font-semibold text-orange-900 bg-orange-50 hover:bg-orange-100 border border-orange-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                              data-qa-toggle="${ansId}"
                              aria-expanded="false"
                            >Ver respuesta</button>
                          </div>`
                        : ''
                    }
                    <div id="${ansId}" class="${isCollapsible ? 'hidden' : ''} answer-panel mt-3.5 pt-3.5 border-t border-orange-100">
                      ${
                        item.a
                          ? `<div class="text-[17px] leading-[1.72] text-slate-900">${tr(item.a, { className: 'py-0.5 px-1.5 -mx-1.5' })}</div>`
                          : ''
                      }
                      ${
                        item.aList
                          ? `<ul class="mt-2.5 space-y-2 pl-6 list-disc marker:text-orange-600">
                              ${item.aList
                                .map(
                                  (li) =>
                                    `<li class="text-[16.5px] leading-[1.7] text-slate-900">${tr(li, { className: 'py-0.5 px-1.5 -mx-1.5' })}</li>`
                                )
                                .join('')}
                            </ul>`
                          : ''
                      }
                      ${item.aTable ? renderBlock({ type: 'table', ...item.aTable }, `${ansId}-tbl`) : ''}
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>
      `;
    }

    case 'exam-timer':
      return `
        <div class="my-5 rounded-xl border border-orange-300 bg-orange-50/70 p-4.5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div class="text-[16px] font-bold text-slate-950">${tr(block.title, { inline: true, className: 'px-1 -mx-1' })}</div>
            <div class="text-sm text-slate-700 mt-0.5">Cronómetro opcional de examen (50 minutos)</div>
          </div>
          <div class="flex items-center gap-3">
            <span id="exam-timer-display" class="font-mono-num text-2xl font-bold text-slate-950 min-w-[5rem] text-center">${formatTimer(state.timerSeconds)}</span>
            <button type="button" data-timer-action="toggle" class="px-4 py-2 text-sm font-semibold text-white bg-orange-700 hover:bg-orange-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer">
              ${state.timerRunning ? 'Pausar' : 'Iniciar'}
            </button>
            <button type="button" data-timer-action="reset" class="px-3.5 py-2 text-sm font-semibold text-slate-800 bg-white border border-orange-300 hover:bg-orange-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer">
              Reiniciar
            </button>
          </div>
        </div>
      `;

    case 'quiz':
      return renderQuizBlock(block);

    case 'connectors-exercise':
      return renderConnectorsBlock(block);

    case 'checklist':
      return renderChecklistBlock(block);

    default:
      return '';
  }
}

function renderQuizBlock(block) {
  const answeredCount = Object.keys(state.quizAnswers).length;
  const total = block.questions.length;
  let correctCount = 0;
  if (state.quizGraded) {
    block.questions.forEach((q) => {
      if (state.quizAnswers[q.num] === q.correct) correctCount += 1;
    });
  }
  const scoreOutOf10 = ((correctCount / total) * 10).toFixed(1).replace('.0', '');

  return `
    <div class="my-6 rounded-xl border border-orange-200 bg-orange-50/35 p-5 sm:p-6" id="interactive-quiz-root">
      <div class="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-orange-200">
        <div>
          <div class="font-display text-2xl font-bold text-slate-950">${tr(block.title, { inline: true })}</div>
          <div class="text-sm text-slate-700 mt-1">${tr(block.subtitle, { inline: true })}</div>
        </div>
        <div class="flex items-center gap-3 text-base">
          <span class="font-mono-num font-bold text-slate-900">${answeredCount}/${total} respondidas</span>
          ${
            state.quizGraded
              ? `<span class="text-orange-400" aria-hidden="true">·</span>
                 <span class="font-mono-num font-bold text-orange-800">Nota: ${scoreOutOf10}/10 (${correctCount}/${total})</span>`
              : ''
          }
        </div>
      </div>

      <div class="mt-5 space-y-5">
        ${block.questions
          .map((q) => {
            const chosen = state.quizAnswers[q.num];
            const isCorrect = state.quizGraded && chosen === q.correct;
            const isWrong = state.quizGraded && chosen && chosen !== q.correct;
            const isUnanswered = state.quizGraded && !chosen;

            return `
              <div class="rounded-xl border ${
                isCorrect
                  ? 'border-emerald-400 bg-emerald-50/50'
                  : isWrong || isUnanswered
                    ? 'border-rose-400 bg-rose-50/50'
                    : 'border-orange-200 bg-white'
              } p-4.5">
                <div class="flex items-start gap-2.5 mb-3.5">
                  <span class="font-mono-num text-base font-bold text-orange-800 shrink-0 pt-0.5">${String(q.num).padStart(2, '0')}.</span>
                  <div class="text-[17px] font-semibold text-slate-950 flex-1 leading-relaxed">${tr(q.q, { className: 'py-0.5 px-1.5 -mx-1.5' })}</div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pl-0 sm:pl-8">
                  ${q.options
                    .map((opt) => {
                      const selected = chosen === opt.letter;
                      const showRight = state.quizGraded && opt.letter === q.correct;
                      const showWrong = state.quizGraded && selected && opt.letter !== q.correct;

                      let btnStyle = 'border-orange-200 bg-orange-50/25 hover:border-orange-400';
                      if (showRight) btnStyle = 'border-emerald-500 bg-emerald-50';
                      else if (showWrong) btnStyle = 'border-rose-500 bg-rose-50';
                      else if (selected) btnStyle = 'border-orange-600 bg-orange-50';

                      return `
                        <div class="rounded-lg border ${btnStyle} p-3 flex items-start gap-3 transition-colors">
                          <button
                            type="button"
                            data-quiz-pick="${q.num}"
                            data-quiz-letter="${opt.letter}"
                            class="font-mono-num w-8 h-8 rounded-md text-sm font-bold shrink-0 flex items-center justify-center transition-colors cursor-pointer ${
                              selected
                                ? 'bg-orange-700 text-white'
                                : 'bg-orange-100 text-orange-950 hover:bg-orange-200'
                            }"
                            aria-label="Seleccionar opción ${opt.letter} de la pregunta ${q.num}"
                          >${opt.letter}</button>
                          <div class="flex-1 text-[16px] text-slate-900 pt-0.5 leading-snug">
                            ${tr(opt, { className: 'py-0.5 px-1 -mx-1' })}
                          </div>
                        </div>
                      `;
                    })
                    .join('')}
                </div>

                ${
                  state.quizGraded
                    ? `
                      <div class="mt-3.5 pt-3 border-t border-slate-200 pl-0 sm:pl-8 text-[16px]">
                        <div class="font-bold mb-1 ${isCorrect ? 'text-emerald-800' : 'text-rose-800'}">
                          ${
                            isCorrect
                              ? 'Correcto'
                              : isUnanswered
                                ? `Sin responder · Respuesta correcta: ${q.correct}`
                                : `Incorrecto · Respuesta correcta: ${q.correct}`
                          }
                        </div>
                        <div class="text-slate-900">${tr(q.explanation, { className: 'py-0.5 px-1.5 -mx-1.5' })}</div>
                      </div>
                    `
                    : ''
                }
              </div>
            `;
          })
          .join('')}
      </div>

      <div class="mt-6 pt-4 border-t border-orange-200 flex flex-wrap items-center justify-between gap-3">
        <div class="text-sm font-medium text-slate-800">
          ${
            state.quizGraded
              ? `Resultado final: ${correctCount} de ${total} aciertos (${scoreOutOf10} / 10 puntos).`
              : answeredCount < total
                ? `Responde a las ${total} preguntas para ver las soluciones (faltan ${total - answeredCount}).`
                : 'Has respondido a las 20 preguntas. Ya puedes corregir el examen.'
          }
        </div>
        <div class="flex items-center gap-2.5">
          <button
            type="button"
            data-quiz-action="reset"
            class="px-4 py-2.5 text-sm font-semibold text-slate-800 bg-white border border-orange-300 hover:bg-orange-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >Reiniciar</button>
          <button
            type="button"
            data-quiz-action="grade"
            class="px-5 py-2.5 text-sm font-semibold text-white bg-orange-700 hover:bg-orange-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >Corregir examen</button>
        </div>
      </div>
    </div>
  `;
}

function renderConnectorsBlock(block) {
  let correctCount = 0;
  if (state.connectorChecked) {
    block.items.forEach((it) => {
      if ((state.connectorAnswers[it.num] || '').toLowerCase() === it.answer.toLowerCase()) {
        correctCount += 1;
      }
    });
  }

  return `
    <div class="my-5 rounded-xl border border-orange-200 bg-orange-50/40 p-5" id="connectors-exercise-root">
      <div class="mb-4 text-[16px] text-slate-900">
        <span class="font-bold text-orange-950">Banco de conectores:</span>
        <span class="ml-1.5 font-medium">${block.bank.map((w) => esc(w)).join(' · ')}</span>
      </div>

      <div class="space-y-3.5">
        ${block.items
          .map((item) => {
            const val = state.connectorAnswers[item.num] || '';
            const ok = state.connectorChecked && val.toLowerCase() === item.answer.toLowerCase();
            const bad = state.connectorChecked && !ok;
            return `
              <div class="rounded-lg border ${
                ok ? 'border-emerald-400 bg-emerald-50/60' : bad ? 'border-rose-400 bg-rose-50/60' : 'border-orange-200 bg-white'
              } p-4">
                <div class="flex flex-wrap items-center gap-2 text-[17px] text-slate-950">
                  <span class="font-mono-num text-sm font-bold text-orange-800 mr-1">${item.num}.</span>
                  ${item.before ? `<span>${esc(item.before)}</span>` : ''}
                  <select
                    data-conn-select="${item.num}"
                    class="px-3 py-1.5 text-[15.5px] font-semibold rounded-md border border-orange-300 bg-orange-50/50 text-slate-950 focus:outline-none focus:ring-2 focus:ring-orange-600"
                    aria-label="Conector para la oración ${item.num}"
                  >
                    <option value="">Elegir conector...</option>
                    ${block.bank
                      .map(
                        (opt) =>
                          `<option value="${esc(opt)}" ${val === opt ? 'selected' : ''}>${esc(opt)}</option>`
                      )
                      .join('')}
                  </select>
                  <span>${esc(item.after)}</span>
                </div>
                <div class="mt-2.5 text-sm text-slate-800">
                  ${
                    state.connectorChecked
                      ? `<span class="font-bold ${ok ? 'text-emerald-800' : 'text-rose-800'} mr-2">${
                          ok ? 'Correcto' : `Solución: ${esc(item.answer)}`
                        }</span>`
                      : ''
                  }
                  ${tr({ es: 'Ver oración completa y traducción', hy: `${item.fullEs} — ${item.hy}` }, { inline: true, className: 'text-orange-900 font-medium px-1 -mx-1' })}
                </div>
              </div>
            `;
          })
          .join('')}
      </div>

      <div class="mt-4 pt-4 border-t border-orange-200 flex flex-wrap items-center justify-between gap-3">
        <div class="text-sm font-medium text-slate-800">
          ${state.connectorChecked ? `Aciertos: ${correctCount}/${block.items.length}` : 'Selecciona el conector adecuado para cada oración.'}
        </div>
        <div class="flex items-center gap-2">
          <button type="button" data-conn-action="reset" class="px-4 py-2 text-sm font-semibold text-slate-800 bg-white border border-orange-300 hover:bg-orange-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer">Reiniciar</button>
          <button type="button" data-conn-action="fill" class="px-4 py-2 text-sm font-semibold text-orange-950 bg-orange-100 hover:bg-orange-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer">Ver soluciones</button>
          <button type="button" data-conn-action="check" class="px-4 py-2 text-sm font-semibold text-white bg-orange-700 hover:bg-orange-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer">Comprobar</button>
        </div>
      </div>
    </div>
  `;
}

function renderChecklistBlock(block) {
  const checkedCount = block.items.reduce((acc, _, idx) => acc + (state.checklist[idx] ? 1 : 0), 0);
  const total = block.items.length;
  const pct = Math.round((checkedCount / total) * 100);

  return `
    <div class="my-5 rounded-xl border border-orange-200 bg-orange-50/35 p-5" id="checklist-root">
      <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-orange-200">
        <div class="font-display text-xl font-bold text-slate-950">${tr(block.title, { inline: true })}</div>
        <div class="flex items-center gap-3">
          <span class="font-mono-num text-base font-bold text-orange-800">${checkedCount}/${total} (${pct}%)</span>
          <button type="button" data-check-action="clear" class="text-sm font-medium text-slate-700 hover:text-slate-950 underline underline-offset-2 cursor-pointer whitespace-nowrap shrink-0">Reiniciar</button>
        </div>
      </div>

      <div class="w-full h-2 bg-orange-100 rounded-full overflow-hidden my-3.5">
        <div class="h-full bg-orange-600 transition-all duration-200" style="width: ${pct}%"></div>
      </div>

      <div class="divide-y divide-orange-100">
        ${block.items
          .map((item, idx) => {
            const isDone = Boolean(state.checklist[idx]);
            return `
              <div class="py-3 flex items-start gap-3.5">
                <input
                  type="checkbox"
                  data-check-idx="${idx}"
                  ${isDone ? 'checked' : ''}
                  class="mt-1.5 w-4.5 h-4.5 rounded border-orange-400 text-orange-700 focus:ring-orange-600 cursor-pointer shrink-0"
                  aria-label="Marcar punto ${idx + 1}"
                />
                <div class="flex-1 text-[17px] leading-relaxed ${isDone ? 'text-slate-400 line-through' : 'text-slate-950'}">
                  ${tr(item, { className: 'py-0.5 px-1.5 -mx-1.5' })}
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    </div>
  `;
}

function renderSection(section) {
  return `
    <section id="${esc(section.id)}" class="scroll-mt-20 pb-11 mb-11 border-b border-orange-200 last:border-b-0 last:mb-0 last:pb-0">
      <div class="flex items-baseline gap-3.5 mb-5">
        <span class="font-mono-num text-sm font-bold text-orange-700 shrink-0">${esc(section.num)}</span>
        <div class="flex-1">
          ${tr(section.title, { tag: 'h2', className: 'font-display text-[1.65rem] sm:text-[1.9rem] font-bold text-slate-950 leading-snug py-0.5 px-1.5 -mx-1.5' })}
        </div>
      </div>
      <div>
        ${section.blocks.map((blk, i) => renderBlock(blk, `${section.id}-b${i}`)).join('')}
      </div>
    </section>
  `;
}

function renderSidebarContent() {
  const query = state.searchQuery.trim().toLowerCase();
  const matches = query
    ? SEARCH_INDEX.filter((item) => item.text.includes(query))
    : [];
  const checkDone = getChecklistCount();

  return `
    <div class="space-y-5">
      <div>
        <label for="study-search" class="sr-only">Buscar tema o palabra</label>
        <input
          id="study-search"
          type="search"
          value="${esc(state.searchQuery)}"
          placeholder="Buscar tema o término..."
          class="w-full px-3.5 py-2.5 text-[15px] rounded-lg border border-orange-300 bg-orange-50/40 text-slate-950 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-600 focus:bg-white"
        />
      </div>

      ${
        query
          ? `
            <div class="space-y-1.5">
              <div class="text-xs font-semibold text-slate-600 px-1">
                ${matches.length} resultado${matches.length === 1 ? '' : 's'}
              </div>
              ${
                matches.length === 0
                  ? `<div class="text-sm text-slate-700 px-1 py-2">No se encontraron temas con «${esc(state.searchQuery)}».</div>`
                  : `<div class="space-y-1 max-h-[55vh] overflow-y-auto toc-scroll pr-1">
                      ${matches
                        .map(
                          (m) => `
                          <button
                            type="button"
                            data-jump-part="${m.part}"
                            data-jump-sec="${m.id}"
                            class="w-full text-left px-3 py-2.5 rounded-lg text-sm hover:bg-orange-50 text-slate-800 hover:text-orange-950 transition-colors cursor-pointer"
                          >
                            <div class="text-xs text-orange-700 font-medium">${m.part === 'part1' ? 'Parte I' : 'Parte II'} · ${esc(m.num)}</div>
                            <div class="font-semibold truncate">${esc(m.title.es)}</div>
                          </button>
                        `
                        )
                        .join('')}
                    </div>`
              }
            </div>
          `
          : `
            <div class="flex items-center gap-1 p-1 bg-orange-100/80 rounded-lg">
              <button
                type="button"
                data-switch-part="part1"
                class="flex-1 px-2.5 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  state.activePart === 'part1' ? 'bg-white text-orange-950 shadow-sm' : 'text-orange-900/80 hover:text-orange-950'
                }"
              >Parte I</button>
              <button
                type="button"
                data-switch-part="part2"
                class="flex-1 px-2.5 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  state.activePart === 'part2' ? 'bg-white text-orange-950 shadow-sm' : 'text-orange-900/80 hover:text-orange-950'
                }"
              >Parte II</button>
            </div>

            <nav aria-label="Índice de temas" class="space-y-1 max-h-[58vh] overflow-y-auto toc-scroll pr-1">
              ${getCurrentSections()
                .map((sec) => {
                  const isActive = state.activeSectionId === sec.id;
                  return `
                    <button
                      type="button"
                      data-jump-part="${state.activePart}"
                      data-jump-sec="${sec.id}"
                      class="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left text-[15px] transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-orange-100 text-orange-950 font-bold'
                          : 'text-slate-800 hover:bg-orange-50 hover:text-slate-950 font-medium'
                      }"
                    >
                      <span class="font-mono-num text-xs font-semibold text-orange-700 shrink-0">${esc(sec.num)}</span>
                      <span class="truncate">${esc(sec.title.es.replace(/^\d+\.\s*/, ''))}</span>
                    </button>
                  `;
                })
                .join('')}
            </nav>

            <div class="pt-3.5 border-t border-orange-200 text-sm font-medium text-slate-700 flex items-center justify-between px-1">
              <span>Repaso final</span>
              <span class="font-mono-num font-bold text-orange-800">${checkDone}/20</span>
            </div>
          `
      }
    </div>
  `;
}

function renderApp() {
  const root = document.getElementById('app');
  if (!root) return;

  const meta = getCurrentMeta();
  const sections = getCurrentSections();
  const visibleSections =
    state.viewMode === 'single'
      ? sections.filter((s) => s.id === state.activeSectionId)
      : sections;
  const activeIndex = sections.findIndex((s) => s.id === state.activeSectionId);
  const prevSec = activeIndex > 0 ? sections[activeIndex - 1] : null;
  const nextSec = activeIndex >= 0 && activeIndex < sections.length - 1 ? sections[activeIndex + 1] : null;

  root.className = state.showAllHy ? 'show-all-hy min-h-screen flex flex-col' : 'min-h-screen flex flex-col';

  root.innerHTML = `
    <!-- Top Bar: strict 3-zone contract -->
    <header id="top" class="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-orange-300 shadow-xs">
      <div class="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <!-- Zone 1: Single-line Brand wordmark -->
        <a href="#top" data-nav-home="1" class="font-display text-xl font-extrabold tracking-tight text-orange-950 whitespace-nowrap shrink-0">
          Lengua 1.º ESO
        </a>

        <!-- Zone 2: 4 concise single-line nav links -->
        <nav class="hidden md:flex items-center gap-7 text-[15px] font-semibold text-slate-700" aria-label="Navegación principal">
          <a href="#p1-temario" data-nav-target="part1:p1-temario" class="whitespace-nowrap shrink-0 hover:text-orange-800 transition-colors ${state.activePart === 'part1' && state.activeSectionId !== 'p1-s12' && state.activeSectionId !== 'p1-s14' ? 'text-orange-800 underline underline-offset-4' : ''}">Guía completa</a>
          <a href="#p2-s1" data-nav-target="part2:p2-s1" class="whitespace-nowrap shrink-0 hover:text-orange-800 transition-colors ${state.activePart === 'part2' ? 'text-orange-800 underline underline-offset-4' : ''}">Práctica intensiva</a>
          <a href="#p1-s12" data-nav-target="part1:p1-s12" class="whitespace-nowrap shrink-0 hover:text-orange-800 transition-colors ${state.activeSectionId === 'p1-s12' ? 'text-orange-800 underline underline-offset-4' : ''}">Simulacro 20</a>
          <a href="#p1-s14" data-nav-target="part1:p1-s14" class="whitespace-nowrap shrink-0 hover:text-orange-800 transition-colors ${state.activeSectionId === 'p1-s14' ? 'text-orange-800 underline underline-offset-4' : ''}">Repaso final</a>
        </nav>

        <!-- Zone 3: 1 primary action -->
        <div class="flex items-center gap-2 shrink-0">
          <button
            type="button"
            data-toggle-all-hy="1"
            class="px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              state.showAllHy
                ? 'bg-sky-100 text-sky-950 hover:bg-sky-200 border border-sky-300'
                : 'bg-orange-700 text-white hover:bg-orange-800'
            }"
          >
            ${state.showAllHy ? 'Ocultar armenio' : 'Mostrar armenio'}
          </button>
        </div>
      </div>
    </header>

    <!-- Mobile section bar -->
    <div class="lg:hidden border-b border-orange-300 bg-white px-4 py-3 flex items-center justify-between gap-3">
      <button
        type="button"
        data-mobile-menu="toggle"
        class="px-3.5 py-2 text-sm font-semibold text-orange-950 bg-orange-100 hover:bg-orange-200 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
      >
        ${state.mobileMenuOpen ? 'Cerrar índice' : 'Índice de temas'}
      </button>
      <div class="flex items-center gap-1 p-0.5 bg-orange-100 rounded-lg">
        <button type="button" data-switch-part="part1" class="px-3 py-1.5 text-sm font-semibold rounded-md whitespace-nowrap cursor-pointer ${state.activePart === 'part1' ? 'bg-white text-orange-950 shadow-sm' : 'text-orange-900'}">Parte I</button>
        <button type="button" data-switch-part="part2" class="px-3 py-1.5 text-sm font-semibold rounded-md whitespace-nowrap cursor-pointer ${state.activePart === 'part2' ? 'bg-white text-orange-950 shadow-sm' : 'text-orange-900'}">Parte II</button>
      </div>
    </div>

    ${
      state.mobileMenuOpen
        ? `<div class="lg:hidden border-b border-orange-300 bg-white px-4 py-4">
            ${renderSidebarContent()}
          </div>`
        : ''
    }

    <!-- Main Two-Zone Workspace over Orange Canvas -->
    <div class="flex-1 max-w-[1340px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="grid grid-cols-1 lg:grid-cols-[296px_minmax(0,1fr)] gap-8 items-start">
        <!-- Left Sticky TOC Sidebar -->
        <aside class="hidden lg:block sticky top-20 rounded-2xl border border-orange-300 bg-white p-5 shadow-sm">
          ${renderSidebarContent()}
        </aside>

        <!-- Main Reading & Practice Stage (Crisp White Study Sheet on Orange Canvas) -->
        <main class="min-w-0 max-w-4xl rounded-2xl border border-orange-300 bg-white p-6 sm:p-9 shadow-sm">
          <!-- Click-to-translate subtle guide strip -->
          <div class="mb-7 rounded-xl border border-sky-200 bg-sky-50/80 px-4.5 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <div class="text-[15.5px] font-medium text-sky-950">
              ${tr(
                {
                  es: 'Haz clic en cualquier frase o palabra en español para abrir su traducción al armenio.',
                  hy: 'Սեղմի՛ր իսպաներեն ցանկացած նախադասության կամ բառի վրա՝ հայերեն թարգմանությունը բացելու համար։'
                },
                { inline: true, className: 'px-1 -mx-1' }
              )}
            </div>
            <div class="flex items-center gap-1 p-1 bg-white border border-sky-200 rounded-lg shrink-0">
              <button
                type="button"
                data-view-mode="all"
                class="px-3 py-1.5 text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  state.viewMode === 'all' ? 'bg-orange-700 text-white' : 'text-slate-700 hover:text-slate-950'
                }"
              >Todo seguido</button>
              <button
                type="button"
                data-view-mode="single"
                class="px-3 py-1.5 text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  state.viewMode === 'single' ? 'bg-orange-700 text-white' : 'text-slate-700 hover:text-slate-950'
                }"
              >Por tema</button>
            </div>
          </div>

          <!-- Editorial Part Hero -->
          <div class="mb-10 pb-8 border-b border-orange-200">
            <div class="flex items-center gap-2 text-sm font-medium text-orange-800 mb-2.5">
              <span>${esc(meta.shortTitle.es)}</span>
              <span aria-hidden="true">·</span>
              <span>1.º de ESO</span>
              <span aria-hidden="true">·</span>
              <span>${sections.length} bloques</span>
            </div>
            ${tr(meta.title, {
              tag: 'h1',
              className: 'font-display text-3xl sm:text-[2.4rem] font-extrabold text-slate-950 leading-tight mb-4 py-0.5 px-1.5 -mx-1.5'
            })}
            <div class="space-y-3 text-[17.5px] leading-[1.75] text-slate-800">
              ${meta.intro.map((p) => `<div>${tr(p, { className: 'py-0.5 px-1.5 -mx-1.5' })}</div>`).join('')}
            </div>
          </div>

          <!-- Active Sections -->
          <div>
            ${visibleSections.map((sec) => renderSection(sec)).join('')}
          </div>

          <!-- Single-chapter prev/next footer controls -->
          ${
            state.viewMode === 'single'
              ? `
                <div class="mt-9 pt-6 border-t border-orange-200 flex items-center justify-between gap-4">
                  ${
                    prevSec
                      ? `<button type="button" data-jump-part="${state.activePart}" data-jump-sec="${prevSec.id}" class="px-4 py-2.5 text-[15px] font-semibold text-slate-800 bg-orange-50 border border-orange-200 hover:bg-orange-100 rounded-lg transition-colors cursor-pointer truncate max-w-[46%]">← ${esc(prevSec.title.es)}</button>`
                      : '<span></span>'
                  }
                  ${
                    nextSec
                      ? `<button type="button" data-jump-part="${state.activePart}" data-jump-sec="${nextSec.id}" class="px-4 py-2.5 text-[15px] font-semibold text-white bg-orange-700 hover:bg-orange-800 rounded-lg transition-colors cursor-pointer truncate max-w-[46%]">${esc(nextSec.title.es)} →</button>`
                      : ''
                  }
                </div>
              `
              : `
                <div class="mt-10 pt-6 border-t border-orange-200 flex flex-wrap items-center justify-between gap-4">
                  <div class="text-[15.5px] font-medium text-slate-800">
                    ${
                      state.activePart === 'part1'
                        ? '¿Has terminado la guía completa? Continúa con los ejercicios de práctica intensiva.'
                        : '¿Quieres repasar la teoría base o el simulacro tipo test?'
                    }
                  </div>
                  <button
                    type="button"
                    data-switch-part="${state.activePart === 'part1' ? 'part2' : 'part1'}"
                    class="px-5 py-2.5 text-[15px] font-semibold text-white bg-orange-700 hover:bg-orange-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    ${state.activePart === 'part1' ? 'Ir a Parte II · Práctica intensiva →' : '← Volver a Parte I · Guía completa'}
                  </button>
                </div>
              `
          }
        </main>
      </div>
    </div>

    <footer class="border-t border-orange-300 bg-white/95 mt-10">
      <div class="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-wrap items-center justify-between gap-4 text-sm font-medium text-slate-700">
        <span>Lengua Castellana y Literatura · 1.º de ESO</span>
        <span>Haz clic en cualquier texto en español para consultar el armenio</span>
      </div>
    </footer>
  `;
}

// Scroll helper after re-rendering
function scrollToSection(sectionId) {
  requestAnimationFrame(() => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
}

// Timer controller
function startOrPauseTimer() {
  if (state.timerRunning) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
    state.timerRunning = false;
  } else {
    state.timerRunning = true;
    state.timerInterval = setInterval(() => {
      if (state.timerSeconds > 0) {
        state.timerSeconds -= 1;
        const el = document.getElementById('exam-timer-display');
        if (el) el.textContent = formatTimer(state.timerSeconds);
      } else {
        clearInterval(state.timerInterval);
        state.timerInterval = null;
        state.timerRunning = false;
        renderApp();
      }
    }, 1000);
  }
  renderApp();
}

function resetTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
  state.timerRunning = false;
  state.timerSeconds = 50 * 60;
  renderApp();
}

// Global event delegation
document.addEventListener('click', (e) => {
  const target = e.target;
  if (!(target instanceof Element)) return;

  // 1. Toggle global Armenian visibility
  const toggleAllHyBtn = target.closest('[data-toggle-all-hy]');
  if (toggleAllHyBtn) {
    state.showAllHy = !state.showAllHy;
    renderApp();
    return;
  }

  // 2. Mobile drawer toggle
  const mobileBtn = target.closest('[data-mobile-menu]');
  if (mobileBtn) {
    state.mobileMenuOpen = !state.mobileMenuOpen;
    renderApp();
    return;
  }

  // 3. Brand home link
  const homeLink = target.closest('[data-nav-home]');
  if (homeLink) {
    e.preventDefault();
    state.activePart = 'part1';
    state.activeSectionId = 'p1-temario';
    state.mobileMenuOpen = false;
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  // 4. Top navigation links
  const navLink = target.closest('[data-nav-target]');
  if (navLink) {
    e.preventDefault();
    const [part, secId] = navLink.getAttribute('data-nav-target').split(':');
    state.activePart = part;
    state.activeSectionId = secId;
    state.mobileMenuOpen = false;
    renderApp();
    scrollToSection(secId);
    return;
  }

  // 5. Switch Part I / Part II
  const switchPartBtn = target.closest('[data-switch-part]');
  if (switchPartBtn) {
    const nextPart = switchPartBtn.getAttribute('data-switch-part');
    if (nextPart && nextPart !== state.activePart) {
      state.activePart = nextPart;
      state.activeSectionId = nextPart === 'part1' ? 'p1-temario' : 'p2-s1';
      state.mobileMenuOpen = false;
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    return;
  }

  // 6. Jump to specific section from TOC / search / prev-next
  const jumpBtn = target.closest('[data-jump-sec]');
  if (jumpBtn) {
    const part = jumpBtn.getAttribute('data-jump-part');
    const secId = jumpBtn.getAttribute('data-jump-sec');
    if (part) state.activePart = part;
    if (secId) state.activeSectionId = secId;
    state.mobileMenuOpen = false;
    renderApp();
    if (state.viewMode === 'single') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      scrollToSection(secId);
    }
    return;
  }

  // 7. View mode toggle (all vs single)
  const viewModeBtn = target.closest('[data-view-mode]');
  if (viewModeBtn) {
    state.viewMode = viewModeBtn.getAttribute('data-view-mode');
    renderApp();
    return;
  }

  // 8. Individual QA answer reveal
  const qaToggle = target.closest('[data-qa-toggle]');
  if (qaToggle) {
    const ansId = qaToggle.getAttribute('data-qa-toggle');
    const panel = document.getElementById(ansId);
    if (panel) {
      const isHidden = panel.classList.toggle('hidden');
      qaToggle.setAttribute('aria-expanded', String(!isHidden));
      qaToggle.textContent = isHidden ? 'Ver respuesta' : 'Ocultar respuesta';
    }
    return;
  }

  // 9. QA group "Show all / Hide all"
  const qaAllBtn = target.closest('[data-qa-toggle-all]');
  if (qaAllBtn) {
    const groupId = qaAllBtn.getAttribute('data-qa-toggle-all');
    const container = document.getElementById(groupId);
    if (container) {
      const currentlyOpen = qaAllBtn.getAttribute('data-open') === '1';
      const nextOpen = !currentlyOpen;
      qaAllBtn.setAttribute('data-open', nextOpen ? '1' : '0');
      qaAllBtn.textContent = nextOpen ? 'Ocultar respuestas' : 'Mostrar todas las respuestas';
      container.querySelectorAll('[data-qa-toggle]').forEach((btn) => {
        const panel = document.getElementById(btn.getAttribute('data-qa-toggle'));
        if (panel) {
          panel.classList.toggle('hidden', !nextOpen);
          btn.setAttribute('aria-expanded', String(nextOpen));
          btn.textContent = nextOpen ? 'Ocultar respuesta' : 'Ver respuesta';
        }
      });
    }
    return;
  }

  // 10. Quiz answer pick
  const quizPick = target.closest('[data-quiz-pick]');
  if (quizPick) {
    const num = Number(quizPick.getAttribute('data-quiz-pick'));
    const letter = quizPick.getAttribute('data-quiz-letter');
    state.quizAnswers[num] = letter;
    renderApp();
    return;
  }

  // 11. Quiz grade / reset
  const quizAction = target.closest('[data-quiz-action]');
  if (quizAction) {
    const act = quizAction.getAttribute('data-quiz-action');
    if (act === 'grade') {
      state.quizGraded = true;
      renderApp();
      scrollToSection('interactive-quiz-root');
    } else if (act === 'reset') {
      state.quizAnswers = {};
      state.quizGraded = false;
      renderApp();
    }
    return;
  }

  // 12. Connectors check / fill / reset
  const connAction = target.closest('[data-conn-action]');
  if (connAction) {
    const act = connAction.getAttribute('data-conn-action');
    const sec7 = PART2_SECTIONS.find((s) => s.id === 'p2-s7');
    const connBlock = sec7?.blocks.find((b) => b.type === 'connectors-exercise');
    if (act === 'check') {
      state.connectorChecked = true;
      renderApp();
    } else if (act === 'fill' && connBlock) {
      connBlock.items.forEach((it) => {
        state.connectorAnswers[it.num] = it.answer;
      });
      state.connectorChecked = true;
      renderApp();
    } else if (act === 'reset') {
      state.connectorAnswers = {};
      state.connectorChecked = false;
      renderApp();
    }
    return;
  }

  // 13. Checklist reset
  const checkAction = target.closest('[data-check-action]');
  if (checkAction) {
    if (checkAction.getAttribute('data-check-action') === 'clear') {
      state.checklist = {};
      saveChecklist();
      renderApp();
    }
    return;
  }

  // 14. Exam timer controls
  const timerBtn = target.closest('[data-timer-action]');
  if (timerBtn) {
    const act = timerBtn.getAttribute('data-timer-action');
    if (act === 'toggle') startOrPauseTimer();
    else if (act === 'reset') resetTimer();
    return;
  }

  // 15. Click-to-translate any Spanish element -> reveal Armenian
  const trEl = target.closest('[data-tr="1"]');
  if (trEl) {
    const isOpen = trEl.classList.toggle('is-open');
    trEl.setAttribute('aria-expanded', String(isOpen));
  }
});

// Keyboard accessibility for click-to-translate elements
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const target = e.target;
  if (!(target instanceof Element)) return;
  const trEl = target.closest('[data-tr="1"]');
  if (trEl) {
    e.preventDefault();
    const isOpen = trEl.classList.toggle('is-open');
    trEl.setAttribute('aria-expanded', String(isOpen));
  }
});

// Input & change listeners (search, checklist checkboxes, connector selects)
document.addEventListener('input', (e) => {
  const target = e.target;
  if (target instanceof HTMLInputElement && target.id === 'study-search') {
    state.searchQuery = target.value;
    const cursorPos = target.selectionStart;
    renderApp();
    const nextInput = document.getElementById('study-search');
    if (nextInput instanceof HTMLInputElement) {
      nextInput.focus();
      if (cursorPos !== null) nextInput.setSelectionRange(cursorPos, cursorPos);
    }
  }
});

document.addEventListener('change', (e) => {
  const target = e.target;
  if (target instanceof HTMLInputElement && target.hasAttribute('data-check-idx')) {
    const idx = Number(target.getAttribute('data-check-idx'));
    state.checklist[idx] = target.checked;
    saveChecklist();
    renderApp();
    return;
  }
  if (target instanceof HTMLSelectElement && target.hasAttribute('data-conn-select')) {
    const num = Number(target.getAttribute('data-conn-select'));
    state.connectorAnswers[num] = target.value;
    if (state.connectorChecked) {
      renderApp();
    }
  }
});

// Initial render
renderApp();
