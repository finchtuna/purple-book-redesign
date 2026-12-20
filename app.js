(function () {
  "use strict";

  const DATA = window.PURPLE_BOOK || { meta: {}, products: [] };
  const PRODUCTS = DATA.products;
  const BY_BLA = new Map(PRODUCTS.map((p) => [p.bla, p]));

  const TYPE_META = {
    interchangeable: { label: "Interchangeable · 351(k)", badge: "badge-green", dot: "green" },
    biosimilar: { label: "Biosimilar · 351(k)", badge: "badge-purple", dot: "purple" },
    reference: { label: "Reference · 351(a)", badge: "badge-slate", dot: "slate" },
  };

  const state = {
    query: "",
    status: "Active",
    typeFilter: "all", // all | has_bio | interchangeable | biosimilar | reference
    expanded: new Set(),
    compare: [],
  };

  const $ = (id) => document.getElementById(id);
  const elSearch = $("searchInput");
  const elStatus = $("statusSelect");
  const elPills = $("typePills");
  const elCompare = $("compareSlot");
  const elList = $("listRoot");

  const esc = (v) =>
    String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function byStatus() {
    return state.status === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.status === "Active");
  }

  function renderPills() {
    const base = byStatus();
    const pills = [
      { id: "all", label: "All", count: base.length, cls: "", dot: "" },
      { id: "has_bio", label: "Reference w/ Biosimilars", count: base.filter((p) => p.bioCount > 0).length, cls: "", dot: "" },
      { id: "interchangeable", label: "Interchangeable", count: base.filter((p) => p.type === "interchangeable").length, cls: "green", dot: "green" },
      { id: "biosimilar", label: "All Biosimilars", count: base.filter((p) => p.type !== "reference").length, cls: "purple", dot: "purple" },
      { id: "reference", label: "Reference Only", count: base.filter((p) => p.type === "reference").length, cls: "", dot: "slate" },
    ];
    elPills.innerHTML = pills
      .map(
        (p) =>
          `<button type="button" class="pill ${p.cls} ${state.typeFilter === p.id ? "active" : ""}" data-tf="${p.id}">` +
          `${p.dot ? `<span class="dot ${p.dot}"></span>` : ""}${esc(p.label)} <span class="cnt">${p.count}</span></button>`
      )
      .join("");
    elPills.querySelectorAll(".pill").forEach((b) =>
      b.addEventListener("click", () => {
        state.typeFilter = b.dataset.tf;
        render();
      })
    );
  }

  function renderCompare() {
    if (!state.compare.length) {
      elCompare.innerHTML = "";
      return;
    }
    const items = state.compare.map((bla) => BY_BLA.get(bla)).filter(Boolean);
    const cols = items.map((p) => `<td><strong>${esc(p.brand)}</strong><div class="sub">${esc(p.proper)}</div></td>`).join("");
    const row = (label, fn) => `<tr><th>${label}</th>${items.map((p) => `<td>${fn(p)}</td>`).join("")}</tr>`;
    elCompare.innerHTML = `
      <div class="compare-box">
        <div class="compare-head">
          <span>Side-by-Side Comparison (${items.length}/3 selected)</span>
          <button type="button" class="btn" id="clearCompare">Clear</button>
        </div>
        <table class="compare-table">
          <tbody>
            <tr><th>Product</th>${cols}</tr>
            ${row("Designation", (p) => `<span class="badge ${TYPE_META[p.type].badge}">${esc(TYPE_META[p.type].label)}</span>`)}
            ${row("BLA Number", (p) => `<code>${esc(p.bla)}</code>`)}
            ${row("Reference BLA", (p) => (p.refBla ? `<code>${esc(p.refBla)}</code> (${esc(BY_BLA.get(p.refBla)?.brand || "")})` : "Reference product"))}
            ${row("Manufacturer", (p) => esc(p.applicant || "—"))}
            ${row("Route", (p) => esc(p.route || "—"))}
            ${row("Approval Date", (p) => esc(p.approval || "—"))}
            ${row("Exclusivity Exp.", (p) => esc(p.excl || "None listed"))}
            ${row("Strengths", (p) => esc([...new Set(p.pres.map((x) => x.s).filter(Boolean))].slice(0, 5).join(", ") || "—"))}
          </tbody>
        </table>
      </div>`;
    $("clearCompare").addEventListener("click", () => {
      state.compare = [];
      render();
    });
  }

  function getFamily(p) {
    const refBla = p.type === "reference" ? p.bla : p.refBla;
    if (!refBla) return [];
    return PRODUCTS.filter((x) => x.bla === refBla || x.refBla === refBla).sort((a, b) => {
      const rank = { reference: 0, interchangeable: 1, biosimilar: 2 };
      return rank[a.type] - rank[b.type] || a.brand.localeCompare(b.brand);
    });
  }

  function renderDetail(p) {
    const fam = getFamily(p);
    const famHtml =
      fam.length > 1
        ? `<div>
            <div class="sec-label">FDA Biosimilar &amp; Interchangeable Family (${fam.length} BLAs sharing Reference BLA ${esc(p.type === "reference" ? p.bla : p.refBla)})</div>
            <div class="fam-chips">
              ${fam
                .map((x) => {
                  const tm = TYPE_META[x.type];
                  const mark = x.bla === p.bla ? " (selected)" : "";
                  return `<button type="button" class="fam-chip" data-jump="${esc(x.bla)}"><span class="dot ${tm.dot}"></span><strong>${esc(x.brand)}</strong><span>${esc(x.proper)}${mark}</span></button>`;
                })
                .join("")}
            </div>
          </div>`
        : "";

    const presRows = p.pres
      .map(
        (x) =>
          `<tr><td>${esc(x.s || "—")}</td><td>${esc(x.f || "—")}</td><td>${esc(x.p || "—")}</td><td>${esc(x.st)}</td><td>${x.int ? "<strong>Yes</strong>" : "No"}</td></tr>`
      )
      .join("");

    return `
      <div class="detail">
        <div class="detail-meta">
          <span><strong>BLA:</strong> ${esc(p.bla)} (${esc(p.lic)})</span>
          <span><strong>Core Molecule:</strong> ${esc(p.core || p.proper)}</span>
          <span><strong>Route:</strong> ${esc(p.route || "—")}</span>
          <span><strong>Approved:</strong> ${esc(p.approval || "—")}</span>
          <span><strong>Exclusivity:</strong> ${esc(p.excl || "None listed")}</span>
        </div>
        ${famHtml}
        <div>
          <div class="sec-label">Approved Strengths &amp; Presentations (${p.pres.length})</div>
          <table class="pres-table">
            <thead><tr><th>Strength</th><th>Dosage Form</th><th>Presentation</th><th>Status</th><th>Interchangeable</th></tr></thead>
            <tbody>${presRows}</tbody>
          </table>
        </div>
      </div>`;
  }

  function renderList() {
    const q = state.query.toLowerCase();
    const filtered = byStatus().filter((p) => {
      if (state.typeFilter === "has_bio" && p.bioCount === 0) return false;
      if (state.typeFilter === "interchangeable" && p.type !== "interchangeable") return false;
      if (state.typeFilter === "biosimilar" && p.type === "reference") return false;
      if (state.typeFilter === "reference" && p.type !== "reference") return false;
      if (!q) return true;
      return `${p.brand} ${p.proper} ${p.core} ${p.bla} ${p.refBla} ${p.applicant} ${p.route}`.toLowerCase().includes(q);
    });

    const shown = filtered.slice(0, 80);
    const bar = `<div class="count-bar">Showing ${shown.length} of ${filtered.length.toLocaleString()} biologic BLAs.${filtered.length > 80 ? " Type above to narrow results." : ""}</div>`;
    if (!shown.length) {
      elList.innerHTML = bar + `<div class="empty">No FDA biologic products match your filter.</div>`;
      return;
    }

    const rows = shown
      .map((p) => {
        const tm = TYPE_META[p.type];
        const open = state.expanded.has(p.bla);
        const inCmp = state.compare.includes(p.bla);
        const famTag =
          p.bioCount > 0
            ? `<div class="fam-tag">${p.bioCount} biosimilar${p.bioCount > 1 ? "s" : ""}${p.intCount ? ` · ${p.intCount} interchangeable` : ""}</div>`
            : p.refBla && BY_BLA.get(p.refBla)
            ? `<div class="sub">Ref: ${esc(BY_BLA.get(p.refBla).brand)} (${esc(p.refBla)})</div>`
            : "";
        return `
          <div class="row-wrap ${open ? "open" : ""}">
            <div class="row" data-bla="${esc(p.bla)}" role="button" tabindex="0" aria-expanded="${open}">
              <div>
                <div class="brand">${esc(p.brand)}</div>
                <div class="sub">${esc(p.proper)}${p.applicant ? ` · ${esc(p.applicant)}` : ""}</div>
              </div>
              <div>
                <span class="badge ${tm.badge}"><span class="dot ${tm.dot}"></span>${esc(tm.label)}</span>
                ${famTag}
              </div>
              <div class="info">BLA ${esc(p.bla)} · ${esc(p.route || "—")} · ${p.pres.length} presentation${p.pres.length > 1 ? "s" : ""}</div>
              <div><button type="button" class="btn ${inCmp ? "active" : ""}" data-cmp="${esc(p.bla)}">${inCmp ? "✓ Added" : "+ Compare"}</button></div>
              <div class="chevron">&#9656;</div>
            </div>
            ${open ? renderDetail(p) : ""}
          </div>`;
      })
      .join("");

    elList.innerHTML = bar + `<div class="list">${rows}</div>`;

    elList.querySelectorAll(".row[data-bla]").forEach((row) => {
      const toggle = () => {
        const bla = row.dataset.bla;
        state.expanded.has(bla) ? state.expanded.delete(bla) : state.expanded.add(bla);
        renderList();
      };
      row.addEventListener("click", toggle);
      row.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
    });

    elList.querySelectorAll("[data-cmp]").forEach((btn) =>
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const bla = btn.dataset.cmp;
        if (state.compare.includes(bla)) state.compare = state.compare.filter((x) => x !== bla);
        else if (state.compare.length < 3) state.compare.push(bla);
        render();
      })
    );

    elList.querySelectorAll("[data-jump]").forEach((btn) =>
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const target = BY_BLA.get(btn.dataset.jump);
        if (!target) return;
        state.query = target.brand;
        state.typeFilter = "all";
        elSearch.value = target.brand;
        state.expanded.clear();
        state.expanded.add(target.bla);
        render();
      })
    );
  }

  function render() {
    renderPills();
    renderCompare();
    renderList();
  }

  // Boot
  const m = DATA.meta;
  $("dataMeta").textContent = `${m.totalBlas} Biologic BLAs · ${m.biosimilarBlas} Biosimilars · ${m.interchangeableBlas} Interchangeable`;
  $("footerCount").textContent = `${m.totalRawRecords?.toLocaleString()} product records across ${m.totalBlas} BLAs`;
  elSearch.addEventListener("input", () => { state.query = elSearch.value.trim(); renderList(); });
  elStatus.addEventListener("change", () => { state.status = elStatus.value; render(); });
  $("printBtn").addEventListener("click", () => window.print());
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== elSearch) { e.preventDefault(); elSearch.focus(); }
    else if (e.key === "Escape" && document.activeElement === elSearch) { elSearch.value = ""; state.query = ""; elSearch.blur(); renderList(); }
  });

  render();
})();
