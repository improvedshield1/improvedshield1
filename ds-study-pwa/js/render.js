// 텍스트 포맷팅 (인라인 코드/볼드/줄바꿈) + KaTeX 렌더링 + docs/*.md 간이 파서

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * 간단한 인라인 마크다운 (`code`, **bold**, \n)을 HTML로 변환 (수식 $...$ 보존)
 */
export function formatRichText(text) {
  if (!text) return '';
  // 코드 블록(```...```), 수식($...$, $$...$$), 인라인 코드(`...`)를 토큰으로 보호
  const tokens = [];
  let s = String(text);

  // 펜스 코드 블록 ```c ... ```
  s = s.replace(/```[a-zA-Z]*\n([\s\S]*?)```/g, (_, code) => {
    const idx = tokens.length;
    const escaped = escapeHtml(code.replace(/\n$/, ''))
      .replace(/\[\s*빈칸\s*\]/g, '<span class="code-blank">빈칸</span>');
    tokens.push(`<pre class="code-block"><code>${escaped}</code></pre>`);
    return `\u0000T${idx}\u0000`;
  });

  // 디스플레이 수식 $$...$$
  s = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, math) => {
    const idx = tokens.length;
    tokens.push(`<span class="math-block">$$${math}$$</span>`);
    return `\u0000T${idx}\u0000`;
  });

  // 인라인 수식 $...$
  s = s.replace(/\$([^$\n]+?)\$/g, (_, math) => {
    const idx = tokens.length;
    tokens.push(`$${math}$`);
    return `\u0000T${idx}\u0000`;
  });

  // 인라인 코드 `...`
  s = s.replace(/`([^`]+)`/g, (_, code) => {
    const idx = tokens.length;
    tokens.push(`<code>${escapeHtml(code)}</code>`);
    return `\u0000T${idx}\u0000`;
  });

  // 일반 텍스트 이스케이프 후 **bold** 및 줄바꿈 처리
  s = escapeHtml(s);
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\n/g, '<br>');

  // 토큰 복원
  s = s.replace(/\u0000T(\d+)\u0000/g, (_, idx) => tokens[Number(idx)]);
  return s;
}

/**
 * KaTeX auto-render 호출 (오프라인 미로드 시에도 에러 없이 우아하게 폴백)
 */
export function renderMathIn(el) {
  if (!el || typeof window.renderMathInElement !== 'function') return;
  try {
    window.renderMathInElement(el, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ],
      throwOnError: false
    });
  } catch (err) {
    console.warn('KaTeX 렌더 경고:', err);
  }
}

/**
 * docs/*.md 파일을 HTML로 변환 (헤더, 표, 리스트, 구분선, 문단)
 */
export function markdownToHtml(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const html = [];
  let inList = false;
  let listType = 'ul';
  let inTable = false;

  const closeList = () => {
    if (inList) {
      html.push(`</${listType}>`);
      inList = false;
    }
  };
  const closeTable = () => {
    if (inTable) {
      html.push('</tbody></table></div>');
      inTable = false;
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    if (!line) {
      closeList();
      closeTable();
      continue;
    }

    if (line === '---') {
      closeList();
      closeTable();
      html.push('<hr class="doc-hr">');
      continue;
    }

    // 표 (Markdown table)
    if (line.startsWith('|') && line.endsWith('|')) {
      closeList();
      const cells = line.slice(1, -1).split('|').map(c => c.trim());
      // 구분선 행(| :--- | :---: |) 스킵
      if (cells.every(c => /^:?-{2,}:?$/.test(c))) continue;

      if (!inTable) {
        inTable = true;
        html.push('<div class="doc-table-wrap"><table class="doc-table"><thead><tr>');
        for (const c of cells) html.push(`<th>${formatRichText(c)}</th>`);
        html.push('</tr></thead><tbody>');
      } else {
        html.push('<tr>');
        for (const c of cells) html.push(`<td>${formatRichText(c)}</td>`);
        html.push('</tr>');
      }
      continue;
    } else {
      closeTable();
    }

    // 제목
    if (line.startsWith('# ')) {
      closeList();
      html.push(`<h2 class="doc-h1">${formatRichText(line.slice(2))}</h2>`);
      continue;
    }
    if (line.startsWith('## ')) {
      closeList();
      const rawTitle = line.slice(3);
      const idMatch = rawTitle.match(/^\[([a-z_]+)\]\s*(.*)$/);
      if (idMatch) {
        html.push(`<h3 class="doc-h2" data-subtype="${idMatch[1]}">${formatRichText(idMatch[2])}</h3>`);
      } else {
        html.push(`<h3 class="doc-h2">${formatRichText(rawTitle)}</h3>`);
      }
      continue;
    }
    if (line.startsWith('### ')) {
      closeList();
      html.push(`<h4 class="doc-h3">${formatRichText(line.slice(4))}</h4>`);
      continue;
    }

    // 순서 없는 리스트
    if (/^[-*]\s+/.test(line)) {
      if (!inList || listType !== 'ul') {
        closeList();
        inList = true;
        listType = 'ul';
        html.push('<ul class="doc-list">');
      }
      html.push(`<li>${formatRichText(line.replace(/^[-*]\s+/, ''))}</li>`);
      continue;
    }

    // 순서 있는 리스트
    if (/^\d+\.\s+/.test(line)) {
      if (!inList || listType !== 'ol') {
        closeList();
        inList = true;
        listType = 'ol';
        html.push('<ol class="doc-list">');
      }
      html.push(`<li>${formatRichText(line.replace(/^\d+\.\s+/, ''))}</li>`);
      continue;
    }

    closeList();
    html.push(`<p class="doc-p">${formatRichText(line)}</p>`);
  }

  closeList();
  closeTable();
  return html.join('\n');
}
