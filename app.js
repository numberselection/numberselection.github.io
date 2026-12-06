(() => {
  const $ = id => document.getElementById(id);
  const grid = $("number-grid"), search = $("search"), category = $("category"), network = $("network"), sort = $("sort");
  const money = n => new Intl.NumberFormat("en-IN", {style:"currency",currency:"INR",maximumFractionDigits:0}).format(n);
  const wa = "917867033033";
  const numbers = (window.FANCY_NUMBERS || []).filter(x => x.available !== false);
  [...new Set(numbers.map(x => x.category))].sort().forEach(c => category.add(new Option(c,c)));
  function card(item) {
    const msg = encodeURIComponent(`Hi, I'm interested in mobile number ${item.number}. Please confirm current availability and details.`);
    return `<article class="number-card-item">
      <div class="item-top"><span class="tag">${escapeHtml(item.category)}</span><span class="network">${escapeHtml(item.network)}</span></div>
      <div class="digits">${escapeHtml(item.number)}</div>
      <div class="item-bottom"><div><small>ASKING PRICE</small><strong>${money(Number(item.price)||0)}</strong></div>
      <a class="enquire" href="https://wa.me/${wa}?text=${msg}" target="_blank" rel="noopener">Enquire ↗</a></div>
    </article>`;
  }
  function escapeHtml(s) { return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
  function render() {
    const q = search.value.trim().toLowerCase();
    let list = numbers.filter(x => (!q || x.number.includes(q) || x.category.toLowerCase().includes(q) || x.network.toLowerCase().includes(q)) && (!category.value || x.category === category.value) && (!network.value || x.network === network.value));
    if (sort.value === "low") list.sort((a,b)=>a.price-b.price);
    if (sort.value === "high") list.sort((a,b)=>b.price-a.price);
    if (sort.value === "featured") list.sort((a,b)=>(b.featured===true)-(a.featured===true));
    grid.innerHTML = list.map(card).join("");
    $("result-count").textContent = `${list.length} ${list.length===1?"number":"numbers"}`;
    $("empty").hidden = list.length !== 0;
  }
  [search,category,network,sort].forEach(el => el.addEventListener("input",render));
  $("clear").addEventListener("click",()=>{search.value="";category.value="";network.value="";sort.value="featured";render();});
  $("year").textContent = new Date().getFullYear();
  render();
})();