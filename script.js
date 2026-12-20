// ===== ДАНІ ДЛЯ ЗАДАЧІ 1 =====
const task1Ops = [
  {
    date: "11.04",
    text: "Передплата від замовника ТОВ «Майстер» (рах. № 1 від 10.04)",
    gross: 54000,
    net: 45000,
    vat: 9000,
    type: "ПЗ (1-ша подія)",
    cls: "tag-pz",
  },
  {
    date: "14.04",
    text: "Отримано товар від ТОВ «Максимум» (рах. № 078)",
    gross: 36000,
    net: 30000,
    vat: 6000,
    type: "ПК (1-ша подія)",
    cls: "tag-pk",
  },
  {
    date: "15.04",
    text: "Відвантажено передплачений товар ТОВ «Майстер»",
    gross: 54000,
    net: 0,
    vat: 0,
    type: "2-га подія (не врах.)",
    cls: "tag-skip",
  },
  {
    date: "—",
    text: "Оплата ТОВ «Максимум» за отриманий товар (рах. № 078)",
    gross: 36000,
    net: 0,
    vat: 0,
    type: "2-га подія (не врах.)",
    cls: "tag-skip",
  },
  {
    date: "16.04",
    text: "Аванс постачальнику за товар (рах. № 079)",
    gross: 42000,
    net: 35000,
    vat: 7000,
    type: "ПК (1-ша подія)",
    cls: "tag-pk",
  },
];

// ===== ДАНІ ДЛЯ ЗАДАЧІ 2 (ПОВНИЙ БЛАНК ПН) =====
const supplier = {
  name: "Фізична особа — підприємець Кривенко Олександр Петрович",
  ipn: "221698745634",
  taxId: "2216987456",
  taxCode: "2",
  signerName: "Олександр КРИВЕНКО",
};

const buyer = {
  name: "ТОВАРИСТВО З ОБМЕЖЕНОЮ ВІДПОВІДАЛЬНІСТЮ «Перемога»",
  ipn: "387030056899",
  taxId: "38703001",
  taxCode: "1",
};

const invoices = [
  {
    id: "pn1",
    label: "ПН № 1 (21.03 — 70%)",
    num: "1",
    date: "21.03.2026",
    dateCompact: "21032026",
    qty: "0,7",
    qtyNum: 0.7,
    price: 141110.0,
    net: 98777.0,
    vat: 19755.4,
    gross: 118532.4,
  },
  {
    id: "pn2",
    label: "ПН № 2 (28.03 — 30%)",
    num: "2",
    date: "28.03.2026",
    dateCompact: "28032026",
    qty: "0,3",
    qtyNum: 0.3,
    price: 141110.0,
    net: 42333.0,
    vat: 8466.6,
    gross: 50799.6,
  },
];

const fmt = (n) =>
  n.toLocaleString("uk-UA", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

// ===== РЕНДЕР СТОРІНКИ =====
document.getElementById("app").innerHTML = `
  <!-- ЗАДАЧА 1 -->
  <section class="task-card open" id="card-1">
    <button class="task-header" onclick="toggleCard('card-1')">
      <span>Задача 1. Розрахунок ПЗ та ПК за квітень</span>
      <span class="task-arrow">▼</span>
    </button>
    <div class="task-body">
      <div class="kpi-grid">
        <div class="kpi-box">
          <div class="kpi-label">Податкове зобов’язання (ПЗ)</div>
          <div class="kpi-value">9 000,00 грн</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-label">Податковий кредит (ПК)</div>
          <div class="kpi-value green">13 000,00 грн</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-label">Результат (ПЗ − ПК)</div>
          <div class="kpi-value red">−4 000,00 грн</div>
        </div>
      </div>

      <div class="note-box">
        <strong>Висновок:</strong> виникає від’ємне значення <strong>4 000,00 грн</strong> (рядок 19 декларації → переноситься у рядок 21 на наступний період). До сплати в бюджет: <strong>0,00 грн</strong>.
      </div>

      <h3 class="section-title">Операції за правилом «першої події»</h3>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Дата</th><th>Операція</th><th class="num">Сума з ПДВ</th><th class="num">База без ПДВ</th><th class="num">ПДВ (20%)</th><th>Облік</th>
            </tr>
          </thead>
          <tbody>
            ${task1Ops
              .map(
                (o) => `
              <tr>
                <td>${o.date}</td>
                <td>${o.text}</td>
                <td class="num">${fmt(o.gross)}</td>
                <td class="num">${o.net ? fmt(o.net) : "—"}</td>
                <td class="num">${o.vat ? fmt(o.vat) : "—"}</td>
                <td><span class="tag ${o.cls}">${o.type}</span></td>
              </tr>
            `,
              )
              .join("")}
          </tbody>
        </table>
      </div>

      <h3 class="section-title">Що перевірити в Електронному кабінеті</h3>
      <ul class="checklist">
        <li>☑️ <strong>СЕА ПДВ:</strong> достатній реєстраційний ліміт (для ПН на ТОВ «Майстер» потрібно мінімум <strong>9 000,00 грн</strong>).</li>
        <li>☑️ <strong>ЄРПН:</strong> чи зареєстрували постачальники вхідні ПН на наш ПК.</li>
        <li>☑️ <strong>Моніторинг ПН/РК:</strong> статус ризиковості платника та показники D і P.</li>
      </ul>

      <h3 class="section-title">Попередній перегляд документів до Декларації</h3>
      <div class="tabs">
        <button class="tab-btn active" onclick="showT1Tab('decl', this)">Декларація з ПДВ</button>
        <button class="tab-btn" onclick="showT1Tab('d1', this)">Додаток 1 (Д1)</button>
        <button class="tab-btn" onclick="showT1Tab('d2', this)">Додаток 2 (Д2)</button>
      </div>
      <div class="preview-box" id="t1-preview"></div>

      <div class="actions">
        <button class="btn-excel" onclick="exportTask1Excel()">📥 Завантажити розрахунок і додатки (.xlsx)</button>
      </div>
    </div>
  </section>

  <!-- ЗАДАЧА 2 -->
  <section class="task-card" id="card-2">
    <button class="task-header" onclick="toggleCard('card-2')">
      <span>Задача 2. Податкові накладні для ТОВ «Перемога»</span>
      <span class="task-arrow">▼</span>
    </button>
    <div class="task-body">
      <div class="note-box">
        <strong>Договір:</strong> монтаж системи опалення (ДКПП <strong>43.22</strong>) на суму <strong>169 332,00 грн з ПДВ</strong> (без ПДВ: 141 110,00 грн, ПДВ: 28 222,00 грн).<br>
        Акт від 31.03 закриває уже оплачені аванси, тому <strong>ПН на акт не складається</strong> — виписуємо 2 накладні на часткові передоплати (70% та 30%).
      </div>

      <div class="tabs">
        <button class="tab-btn active" onclick="showT2Tab('pn1', this)">ПН № 1 (21.03 — 70%)</button>
        <button class="tab-btn" onclick="showT2Tab('pn2', this)">ПН № 2 (28.03 — 30%)</button>
      </div>
      <div class="preview-box" id="t2-preview"></div>

      <div class="actions">
  <button class="btn-excel" onclick="fillAndDownloadPN('pn1')">📥 Завантажити ПН № 1 (офіційний бланк .xlsx)</button>
  <button class="btn-excel" onclick="fillAndDownloadPN('pn2')">📥 Завантажити ПН № 2 (офіційний бланк .xlsx)</button>
</div>
    </div>
  </section>
`;

// ===== ПЕРЕМИКАЧІ =====
function toggleCard(id) {
  document.getElementById(id).classList.toggle("open");
}

function showT1Tab(tab, btn) {
  btn.parentElement
    .querySelectorAll(".tab-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  const box = document.getElementById("t1-preview");

  if (tab === "decl") {
    box.innerHTML = `
      <strong>Фрагмент Податкової декларації з ПДВ (квітень)</strong>
      <div class="table-wrap"><table>
        <thead><tr><th>Рядок</th><th>Показник</th><th class="num">Кол. А (без ПДВ)</th><th class="num">Кол. Б (ПДВ)</th></tr></thead>
        <tbody>
          <tr><td>1.1</td><td>Операції за основною ставкою (20%)</td><td class="num">45 000,00</td><td class="num">9 000,00</td></tr>
          <tr><td>9</td><td>Усього податкових зобов’язань</td><td class="num">—</td><td class="num"><strong>9 000,00</strong></td></tr>
          <tr><td>10.1</td><td>Придбання на митній території України (20%)</td><td class="num">65 000,00</td><td class="num">13 000,00</td></tr>
          <tr><td>17</td><td>Усього податкового кредиту</td><td class="num">—</td><td class="num"><strong>13 000,00</strong></td></tr>
          <tr><td>19 / 21</td><td>Від’ємне значення (переноситься на наступний період)</td><td class="num">—</td><td class="num"><strong>4 000,00</strong></td></tr>
        </tbody>
      </table></div>`;
  } else if (tab === "d1") {
    box.innerHTML = `
      <strong>Додаток 1 (Д1) — Розділ ІІ. Податковий кредит (табл. 2.1)</strong>
      <div class="table-wrap"><table>
        <thead><tr><th>№</th><th>Постачальник</th><th>Період</th><th class="num">Обсяг без ПДВ</th><th class="num">ПДВ (20%)</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>ТОВ «Максимум» (рах. № 078)</td><td>04/2026</td><td class="num">30 000,00</td><td class="num">6 000,00</td></tr>
          <tr><td>2</td><td>Постачальник (рах. № 079)</td><td>04/2026</td><td class="num">35 000,00</td><td class="num">7 000,00</td></tr>
          <tr><td colspan="3"><strong>Усього</strong></td><td class="num"><strong>65 000,00</strong></td><td class="num"><strong>13 000,00</strong></td></tr>
        </tbody>
      </table></div>`;
  } else {
    box.innerHTML = `
      <strong>Додаток 2 (Д2) — Довідка про суму від’ємного значення (рядок 21)</strong>
      <div class="table-wrap"><table>
        <thead><tr><th>№</th><th>Місяць</th><th>Рік</th><th class="num">Сума від’ємного значення, грн</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>04</td><td>2026</td><td class="num"><strong>4 000,00</strong></td></tr>
        </tbody>
      </table></div>`;
  }
}

function showT2Tab(id, btn) {
  btn.parentElement
    .querySelectorAll(".tab-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  const inv = invoices.find((i) => i.id === id);

  document.getElementById("t2-preview").innerHTML = `
    <div style="background:#fff;border:1px solid #94a3b8;padding:16px;font-family:'Times New Roman',Georgia,serif;font-size:13px;color:#0f172a;">
      <!-- Верхня шапка бланка -->
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;margin-bottom:12px;font-size:12px;">
        <div style="flex:1;min-width:220px;">
          <div style="font-weight:bold;margin-bottom:4px;">Зведена податкова накладна: <span style="border:1px solid #334155;padding:0 5px;">&nbsp;</span></div>
          <div style="margin-bottom:4px;">Складена на операції, звільнені від оподаткування: <span style="border:1px solid #334155;padding:0 5px;">&nbsp;</span></div>
          <div>Не підлягає наданню отримувачу (покупцю) з причини: <span style="border:1px solid #334155;padding:0 5px;">&nbsp;</span> &nbsp; Тип причини: <span style="border:1px solid #334155;padding:0 12px;">&nbsp;</span></div>
        </div>
        <div style="text-align:right;font-size:11px;color:#334155;">
          <strong>ЗАТВЕРДЖЕНО</strong><br>
          Наказ Міністерства фінансів України<br>
          31 грудня 2015 року № 1307<br>
          (у редакції від 09.08.2024 № 400)
        </div>
      </div>

      <!-- Назва, дата, номер -->
      <div style="text-align:center;margin:10px 0 12px;">
        <div style="font-size:16px;font-weight:bold;letter-spacing:0.5px;">ПОДАТКОВА НАКЛАДНА</div>
        <div style="display:flex;justify-content:center;gap:24px;margin-top:6px;flex-wrap:wrap;">
          <div>Дата складання: <strong style="border:1px solid #334155;padding:2px 8px;letter-spacing:2px;">${inv.dateCompact}</strong></div>
          <div>Порядковий номер: <strong style="border:1px solid #334155;padding:2px 12px;">${inv.num}</strong></div>
        </div>
      </div>

      <!-- Постачальник та Отримувач -->
      <div class="table-wrap" style="margin:8px 0;">
        <table style="font-size:12px;">
          <thead>
            <tr>
              <th style="width:50%;text-align:center;">Постачальник (продавець)</th>
              <th style="width:50%;text-align:center;">Отримувач (покупець)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <div style="font-size:10px;color:#475569;">(найменування; ПІБ для фізичної особи — підприємця)</div>
                <div style="font-weight:bold;margin:2px 0 6px;">${supplier.name}</div>
                <div>ІПН: <strong>${supplier.ipn}</strong></div>
                <div>Податковий номер (РНОКПП): <strong>${supplier.taxId}</strong> &nbsp;|&nbsp; Код ознаки: <strong>${supplier.taxCode}</strong></div>
              </td>
              <td>
                <div style="font-size:10px;color:#475569;">(найменування; ПІБ для фізичної особи — підприємця)</div>
                <div style="font-weight:bold;margin:2px 0 6px;">${buyer.name}</div>
                <div>ІПН: <strong>${buyer.ipn}</strong></div>
                <div>Податковий номер (ЄДРПОУ): <strong>${buyer.taxId}</strong> &nbsp;|&nbsp; Код ознаки: <strong>${buyer.taxCode}</strong></div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Розділ А -->
      <div style="font-weight:bold;margin:10px 0 4px;">Розділ А</div>
      <div class="table-wrap" style="margin:0 0 10px;">
        <table style="font-size:12px;">
          <tbody>
            <tr><td style="width:40px;text-align:center;"><strong>I</strong></td><td>Загальна сума коштів, що підлягають сплаті з урахуванням ПДВ</td><td class="num" style="width:140px;"><strong>${fmt(inv.gross)}</strong></td></tr>
            <tr><td style="text-align:center;"><strong>II</strong></td><td>Загальна сума податку на додану вартість, у тому числі:</td><td class="num"><strong>${fmt(inv.vat)}</strong></td></tr>
            <tr><td style="text-align:center;">III</td><td>загальна сума податку на додану вартість за основною ставкою</td><td class="num">${fmt(inv.vat)}</td></tr>
            <tr><td style="text-align:center;">IV</td><td>загальна сума податку на додану вартість за ставкою 7%</td><td class="num"></td></tr>
            <tr><td style="text-align:center;">V</td><td>загальна сума податку на додану вартість за ставкою 14%</td><td class="num"></td></tr>
            <tr><td style="text-align:center;"><strong>VI</strong></td><td>Усього обсяги постачання за основною ставкою (код ставки 20)</td><td class="num"><strong>${fmt(inv.net)}</strong></td></tr>
            <tr><td style="text-align:center;">VII</td><td>Усього обсяги постачання за ставкою 7% (код ставки 7)</td><td class="num"></td></tr>
            <tr><td style="text-align:center;">VIII</td><td>Усього обсяги постачання за ставкою 14% (код ставки 14)</td><td class="num"></td></tr>
            <tr><td style="text-align:center;">IX</td><td>Усього обсяги постачання при експорті товарів за ставкою 0% (код ставки 901)</td><td class="num"></td></tr>
            <tr><td style="text-align:center;">X</td><td>Усього обсяги постачання на митній території України за ставкою 0% (код ставки 902)</td><td class="num"></td></tr>
            <tr><td style="text-align:center;">XI</td><td>Усього обсяги операцій, звільнених від оподаткування (код ставки 903)</td><td class="num"></td></tr>
            <tr><td style="text-align:center;">XII</td><td>Дані щодо зворотної (заставної) тари</td><td class="num"></td></tr>
          </tbody>
        </table>
      </div>

      <!-- Розділ Б -->
      <div style="font-weight:bold;margin:10px 0 4px;">Розділ Б</div>
      <div class="table-wrap" style="margin:0 0 10px;">
        <table style="font-size:11px;">
          <thead>
            <tr>
              <th>№ з/п</th>
              <th>Опис (номенклатура) товарів/послуг продавця</th>
              <th>Код УКТ ЗЕД</th>
              <th>Ознака імпорт.</th>
              <th>Код ДКПП</th>
              <th>Од. виміру (укр.)</th>
              <th>Код од.</th>
              <th class="num">Кількість (обсяг)</th>
              <th class="num">Ціна без ПДВ</th>
              <th>Код ставки</th>
              <th>Код пільги</th>
              <th class="num">Обсяг постачання (база без ПДВ)</th>
              <th class="num">Сума ПДВ</th>
              <th>Код с/г</th>
            </tr>
            <tr style="text-align:center;color:#475569;">
              <th>1</th><th>2</th><th>3.1</th><th>3.2</th><th>3.3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="text-align:center;">1</td>
              <td>Роботи з монтажу системи опалення</td>
              <td></td>
              <td></td>
              <td style="text-align:center;">43.22</td>
              <td style="text-align:center;">грн</td>
              <td style="text-align:center;">2454</td>
              <td class="num">${inv.qty}</td>
              <td class="num">${fmt(inv.price)}</td>
              <td style="text-align:center;">20</td>
              <td></td>
              <td class="num">${fmt(inv.net)}</td>
              <td class="num">${fmt(inv.vat)}</td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Підвал -->
      <div style="font-size:11px;margin-top:8px;border-top:1px solid #cbd5e1;padding-top:8px;">
        <div style="margin-bottom:6px;">Суми податку на додану вартість, нараховані (сплачені) у зв'язку з постачанням товарів/послуг, зазначених у цій накладній, визначені правильно, відповідають сумі податкових зобов'язань продавця.</div>
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;">
          <div>Посадова (уповноважена) особа / фізична особа: <strong>${supplier.signerName}</strong></div>
          <div>РНОКПП: <strong>${supplier.taxId}</strong></div>
        </div>
      </div>
    </div>

    <p style="font-size:13px;color:#64748b;margin-top:8px;">Звірка по договору: 0,7 + 0,3 = 1,0 | 98 777,00 + 42 333,00 = 141 110,00 грн | 19 755,40 + 8 466,60 = 28 222,00 грн | Разом з ПДВ: 169 332,00 грн.</p>
  `;
}

// ===== ЕКСПОРТ У EXCEL (.XLSX) =====
async function exportTask1Excel() {
  const wb = new ExcelJS.Workbook();

  const headerStyle = (row) => {
    row.font = { bold: true, color: { argb: "FFFFFFFF" }, size: 11 };
    row.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF1E3A8A" },
    };
    row.alignment = {
      vertical: "middle",
      horizontal: "center",
      wrapText: true,
    };
    row.height = 24;
  };

  const applyBorders = (sheet) => {
    sheet.eachRow((row) => {
      row.eachCell((cell) => {
        cell.border = {
          top: { style: "thin" },
          left: { style: "thin" },
          bottom: { style: "thin" },
          right: { style: "thin" },
        };
      });
    });
  };

  // ===== ЛИСТ 1: Операції =====
  const ws1 = wb.addWorksheet("Операції квітень");
  ws1.columns = [
    { header: "Дата", key: "date", width: 10 },
    { header: "Операція", key: "text", width: 52 },
    { header: "Сума з ПДВ, грн", key: "gross", width: 17 },
    { header: "База без ПДВ, грн", key: "net", width: 18 },
    { header: "ПДВ (20%), грн", key: "vat", width: 16 },
    { header: "Облік", key: "type", width: 22 },
  ];
  headerStyle(ws1.getRow(1));

  task1Ops.forEach((o) => {
    const r = ws1.addRow({
      date: o.date,
      text: o.text,
      gross: o.gross,
      net: o.net || "",
      vat: o.vat || "",
      type: o.type,
    });
    r.getCell("text").alignment = { wrapText: true };
    ["gross", "net", "vat"].forEach((k) => {
      const c = r.getCell(k);
      if (typeof c.value === "number") c.numFmt = "#,##0.00";
    });
  });

  const tot = ws1.addRow({
    date: "",
    text: "РАЗОМ ПО ПЕРШИХ ПОДІЯХ (ПК)",
    gross: "",
    net: 65000,
    vat: 13000,
    type: "ПЗ = 9 000,00 грн",
  });
  tot.font = { bold: true };
  tot.getCell("net").numFmt = "#,##0.00";
  tot.getCell("vat").numFmt = "#,##0.00";
  applyBorders(ws1);

  // ===== ЛИСТ 2: Декларація =====
  const ws2 = wb.addWorksheet("Декларація з ПДВ");
  ws2.columns = [
    { header: "Рядок", width: 10 },
    { header: "Показник", width: 54 },
    { header: "Кол. А (без ПДВ)", width: 18 },
    { header: "Кол. Б (ПДВ)", width: 16 },
  ];
  headerStyle(ws2.getRow(1));

  [
    ["1.1", "Операції за основною ставкою (20%)", 45000, 9000],
    ["9", "Усього податкових зобов'язань (ПЗ)", "", 9000],
    ["10.1", "Придбання на митній території України (20%)", 65000, 13000],
    ["17", "Усього податкового кредиту (ПК)", "", 13000],
    ["19 / 21", "Від'ємне значення (на наступний період)", "", 4000],
  ].forEach((vals, i) => {
    const r = ws2.addRow(vals);
    if (i === 1 || i === 3 || i === 4) r.font = { bold: true };
    if (typeof r.getCell(3).value === "number")
      r.getCell(3).numFmt = "#,##0.00";
    r.getCell(4).numFmt = "#,##0.00";
  });
  applyBorders(ws2);

  // ===== ЛИСТ 3: Додатки Д1 і Д2 =====
  const ws3 = wb.addWorksheet("Додатки Д1 і Д2");
  ws3.columns = [
    { header: "№", width: 6 },
    { header: "Постачальник / період", width: 38 },
    { header: "Період", width: 12 },
    { header: "Обсяг без ПДВ", width: 18 },
    { header: "Сума ПДВ / Д2", width: 16 },
  ];
  headerStyle(ws3.getRow(1));

  [
    [1, "ТОВ «Максимум» (рах. № 078)", "04/2026", 30000, 6000],
    [2, "Постачальник (рах. № 079)", "04/2026", 35000, 7000],
    ["", "Усього Д1 (податковий кредит)", "", 65000, 13000],
    ["", "Д2: Від'ємне значення (рядок 21)", "04/2026", "", 4000],
  ].forEach((vals, i) => {
    const r = ws3.addRow(vals);
    if (i >= 2) r.font = { bold: true };
    if (typeof r.getCell(4).value === "number")
      r.getCell(4).numFmt = "#,##0.00";
    r.getCell(5).numFmt = "#,##0.00";
  });
  applyBorders(ws3);

  const out = await wb.xlsx.writeBuffer();
  saveAs(
    new Blob([out]),
    "2026-04-30_Податки_Розрахунок-ПДВ_ФОП-Кривенко_1.xlsx",
  );
}

function buildInvoiceSheet(inv) {
  return XLSX.utils.aoa_to_sheet([
    [
      "ПОДАТКОВА НАКЛАДНА",
      "",
      "Дата складання:",
      inv.dateCompact,
      "Порядковий номер:",
      inv.num,
    ],
    [],
    [
      "Постачальник (продавець)",
      supplier.name,
      "",
      "Отримувач (покупець)",
      buyer.name,
    ],
    ["ІПН", supplier.ipn, "", "ІПН", buyer.ipn],
    [
      "Податковий номер (РНОКПП)",
      supplier.taxId,
      `Код ознаки: ${supplier.taxCode}`,
      "Податковий номер (ЄДРПОУ)",
      buyer.taxId,
      `Код ознаки: ${buyer.taxCode}`,
    ],
    [],
    ["Розділ А"],
    [
      "I",
      "Загальна сума коштів, що підлягають сплаті з урахуванням ПДВ",
      inv.gross,
    ],
    ["II", "Загальна сума податку на додану вартість, у тому числі:", inv.vat],
    [
      "III",
      "загальна сума податку на додану вартість за основною ставкою",
      inv.vat,
    ],
    [
      "VI",
      "Усього обсяги постачання за основною ставкою (код ставки 20)",
      inv.net,
    ],
    [],
    ["Розділ Б"],
    [
      "№ з/п",
      "Опис (номенклатура)",
      "Код УКТ ЗЕД",
      "Ознака імпорт.",
      "Код ДКПП",
      "Од. виміру",
      "Код од.",
      "Кількість",
      "Ціна без ПДВ",
      "Код ставки",
      "Код пільги",
      "Обсяг без ПДВ",
      "Сума ПДВ",
      "Код с/г",
    ],
    [
      1,
      "Роботи з монтажу системи опалення",
      "",
      "",
      "43.22",
      "грн",
      "2454",
      inv.qtyNum,
      inv.price,
      20,
      "",
      inv.net,
      inv.vat,
      "",
    ],
    [],
    ["Підписант:", supplier.signerName, "РНОКПП:", supplier.taxId],
  ]);
}

function exportInvoiceExcel(id) {
  const inv = invoices.find((i) => i.id === id);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, buildInvoiceSheet(inv), `ПН №${inv.num}`);
  XLSX.writeFile(wb, `PN_${inv.num}_${inv.date}.xlsx`);
}

function exportAllInvoicesExcel() {
  const wb = XLSX.utils.book_new();
  invoices.forEach((inv) =>
    XLSX.utils.book_append_sheet(wb, buildInvoiceSheet(inv), `ПН №${inv.num}`),
  );
  XLSX.writeFile(wb, "PN_ТОВ_Перемога_1_та_2.xlsx");
}

// ===== АВТОЗАПОВНЕННЯ ОФІЦІЙНОГО БЛАНКА ПН (.XLSX) =====
async function fillAndDownloadPN(id) {
  const inv = invoices.find((i) => i.id === id);
  const res = await fetch("docs/pn-blank-01102024.xlsx");
  const buffer = await res.arrayBuffer();

  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.load(buffer);
  const ws = workbook.getWorksheet("01.10.2024") || workbook.worksheets[0];

  const writeDigits = (cells, str) => {
    cells.forEach((cell, i) => {
      ws.getCell(cell).value = str[i] || "";
    });
  };

  // Дата складання (ДДММРРРР) та порядковий номер
  writeDigits(
    ["BK11", "BM11", "BO11", "BQ11", "BS11", "BU11", "BW11", "BY11"],
    inv.dateCompact,
  );
  ws.getCell("CP11").value = Number(inv.num);

  // Постачальник (ФОП Кривенко)
  ws.getCell("B15").value = supplier.name;
  writeDigits(
    [
      "B19",
      "D19",
      "F19",
      "H19",
      "J19",
      "L19",
      "N19",
      "P19",
      "R19",
      "T19",
      "V19",
      "X19",
    ],
    supplier.ipn,
  );
  writeDigits(
    [
      "AK19",
      "AM19",
      "AO19",
      "AQ19",
      "AS19",
      "AU19",
      "AW19",
      "AY19",
      "BA19",
      "BC19",
    ],
    supplier.taxId,
  );
  ws.getCell("BF19").value = supplier.taxCode;

  // Отримувач (ТОВ «Перемога»)
  ws.getCell("BL15").value = buyer.name;
  writeDigits(
    [
      "BL19",
      "BN19",
      "BP19",
      "BR19",
      "BT19",
      "BV19",
      "BX19",
      "BZ19",
      "CB19",
      "CD19",
      "CF19",
      "CH19",
    ],
    buyer.ipn,
  );
  writeDigits(
    ["CU19", "CW19", "CY19", "DA19", "DC19", "DE19", "DG19", "DI19"],
    buyer.taxId,
  );
  ws.getCell("DP19").value = buyer.taxCode;

  // Розділ А
  ws.getCell("DA23").value = inv.gross;
  ws.getCell("DA24").value = inv.vat;
  ws.getCell("DA25").value = inv.vat;
  ws.getCell("DA28").value = inv.net;

  // Розділ Б (рядок 40)
  ws.getCell("E40").value = "Роботи з монтажу системи опалення";
  ws.getCell("AY40").value = "43.22";
  ws.getCell("BG40").value = "грн";
  ws.getCell("BO40").value = "2454";
  ws.getCell("BS40").value = inv.qtyNum;
  ws.getCell("BZ40").value = inv.price;
  ws.getCell("CM40").value = 20;
  ws.getCell("CX40").value = inv.net;
  ws.getCell("DJ40").value = inv.vat;

  // Підписант
  ws.getCell("AQ47").value = supplier.signerName;
  writeDigits(
    [
      "CA47",
      "CD47",
      "CG47",
      "CJ47",
      "CM47",
      "CP47",
      "CS47",
      "CV47",
      "CY47",
      "DB47",
    ],
    supplier.taxId,
  );

  const out = await workbook.xlsx.writeBuffer();
  saveAs(
    new Blob([out]),
    `${inv.date.split(".").reverse().join("-")}_Продажі_ПН_ТОВ-Перемога_${inv.num}.xlsx`,
  );
}
// ===== СТАРТ =====
showT1Tab("decl", document.querySelector("#card-1 .tab-btn"));
showT2Tab("pn1", document.querySelector("#card-2 .tab-btn"));
