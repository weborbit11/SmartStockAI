const sidebar=document.getElementById('sidebar');document.getElementById('menu').onclick=()=>sidebar.classList.toggle('open');document.getElementById('nav').addEventListener('click',e=>{const b=e.target.closest('button[data-page]');if(!b)return;document.querySelectorAll('#nav button').forEach(x=>x.classList.remove('active'));b.classList.add('active');document.getElementById('title').textContent=b.dataset.page;document.getElementById('subtitle').textContent='यह मॉड्यूल SmartStock AI के चरणबद्ध विकास में शामिल है।';sidebar.classList.remove('open')});document.getElementById('chat').onsubmit=e=>{e.preventDefault();if(document.getElementById('question').value.trim()){alert('AI API अभी कनेक्ट नहीं है। यह शुरुआती UI डेमो है।');document.getElementById('question').value=''}};document.getElementById('search').onkeydown=e=>{if(e.key==='Enter'){const b=[...document.querySelectorAll('#nav button')].find(x=>x.dataset.page.toLowerCase().includes(e.target.value.toLowerCase()));if(b)b.click();else alert('मॉड्यूल नहीं मिला।')}};

const csvInput = document.getElementById("csvFile");

if (csvInput) {
  csvInput.addEventListener("change", function (event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (e) {
      const rows = e.target.result
        .replace(/^\uFEFF/, "")
        .trim()
        .split(/\r?\n/);

      if (rows.length < 2) {
        document.getElementById("csvStatus").textContent =
          "CSV फ़ाइल में पर्याप्त डेटा नहीं है।";
        return;
      }

      const parseRow = (line) => {
        const result = [];
        let value = "";
        let insideQuotes = false;

        for (let i = 0; i < line.length; i++) {
          const char = line[i];

          if (char === '"' && line[i + 1] === '"' && insideQuotes) {
            value += '"';
            i++;
          } else if (char === '"') {
            insideQuotes = !insideQuotes;
          } else if (char === "," && !insideQuotes) {
            result.push(value.trim());
            value = "";
          } else {
            value += char;
          }
        }

        result.push(value.trim());
        return result;
      };

      const headers = parseRow(rows[0]);
      const data = rows.slice(1, 101).map(parseRow);

      const table = document.getElementById("csvTable");
      const thead = table.querySelector("thead");
      const tbody = table.querySelector("tbody");

      thead.replaceChildren();
      tbody.replaceChildren();

      const headerRow = document.createElement("tr");

      headers.forEach((header) => {
        const th = document.createElement("th");
        th.textContent = header;
        headerRow.appendChild(th);
      });

      thead.appendChild(headerRow);

      data.forEach((row) => {
        const tr = document.createElement("tr");

        headers.forEach((_, index) => {
          const td = document.createElement("td");
          td.textContent = row[index] || "";
          tr.appendChild(td);
        });

        tbody.appendChild(tr);
      });

      document.getElementById("csvStatus").textContent =
        `फ़ाइल पढ़ ली गई। ${data.length} रिकॉर्ड दिखाए गए।`;
    };

    reader.onerror = function () {
      document.getElementById("csvStatus").textContent =
        "फ़ाइल पढ़ने में समस्या आई।";
    };

    reader.readAsText(file);
  });
}
// SmartStock AI Backend Connection
async function checkBackendConnection() {
  const statusElement = document.getElementById("backendStatus");

  if (!statusElement) return;

  statusElement.textContent = "Connecting...";

  try {
    const response = await fetch(
      "https://smartstockai.sunilseervi212121.workers.dev"
    );

    if (!response.ok) {
      throw new Error("Backend response error");
    }
    const data = await response.json();

    statusElement.textContent =
      data.status === "success" ? "Connected" : "Disconnected";
  } catch (error) {
    statusElement.textContent = "Disconnected";
  }
}
window.addEventListener("load", checkBackendConnection);
// SmartStock AI Chart Analysis
document.getElementById("analyzeChartBtn")?.addEventListener("click", function () {
  const symbol = document.getElementById("stockSymbol").value.trim();
  const timeframe = document.getElementById("chartTimeframe").value;
  const result = document.getElementById("chartResult");

  if (!symbol) {
    result.textContent = "कृपया पहले Stock Symbol लिखें।";
    return;
  }

  result.textContent =
    `${symbol.toUpperCase()} चुना गया है। Timeframe: ${timeframe}. वास्तविक मार्केट डेटा स्रोत जुड़ने के बाद विश्लेषण उपलब्ध होगा।`;
});
