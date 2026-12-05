"use strict";

const venueModels = [
  {
    id: "stadium",
    name: "综合体育场",
    guide: "track",
    guideLabel: "田径跑道百科",
    width: 1448,
    height: 1086,
    summary: "把田径跑道、中央球场和观赛配套放在同一个场地布局中查看。",
    parts: [
      { name: "环形跑道", x: 65, y: 33, description: "红色环形跑道围绕中央场地布置。规划时可一并沟通训练项目、跑道面层和内场使用需求。" },
      { name: "中央球场", x: 50, y: 48, description: "看台环绕的绿色区域是中央足球场。球场面层、球门、边线和维护出入口可以与跑道同步规划。" },
      { name: "看台与照明", x: 79, y: 27, description: "模型展示了分区看台和高位照明。看台容量、人员流线与夜间使用需求可在项目前期一起沟通。" }
    ]
  },
  {
    id: "football",
    name: "人造草足球场",
    guide: "turf",
    guideLabel: "人造草足球场百科",
    width: 1627,
    height: 967,
    summary: "从草坪面层、球门与周边基层三个部位了解足球场的构成。",
    parts: [
      { name: "人造草面层", x: 51, y: 43, description: "绿色区域可用来说明人造草铺装范围。选材沟通时，可说明场地用途、使用频率和日常维护方式。" },
      { name: "球门", x: 75, y: 25, description: "白色球门位于场地两端。询价可说明比赛制式、球门数量以及现场安装条件。" },
      { name: "基层与收边", x: 52, y: 75, description: "模型边缘展示了面层下方的构造位置。实际基层、排水和收边方式需结合现场条件确定。" }
    ]
  },
  {
    id: "pickleball",
    name: "匹克球场",
    guide: "racket",
    guideLabel: "匹克球与网球百科",
    width: 1627,
    height: 967,
    summary: "通过双色面层区分发球区与非截击区，查看球网及场地布置。",
    parts: [
      { name: "非截击区", x: 56, y: 53, description: "网前的深蓝色区域示意非截击区，可以与橙色发球区分色，方便识别边界。" },
      { name: "发球区", x: 68, y: 35, description: "橙色区域用白线标出发球区。规划时可一起沟通面层颜色、标线与周边留空。" },
      { name: "球网与网柱", x: 41, y: 34, description: "球网横跨中线。设施询价时可注明固定或移动使用需求，以及面层与网柱配套方式。" }
    ]
  },
  {
    id: "tennis",
    name: "网球场",
    guide: "racket",
    guideLabel: "匹克球与网球百科",
    width: 1619,
    height: 971,
    summary: "橙色面层突出发球格与单、双打边线，灰色外围展示场地留空。",
    parts: [
      { name: "发球格", x: 61, y: 40, description: "网前用白线分出发球格。模型可用于沟通场内标线和面层配色。" },
      { name: "球网与网柱", x: 44, y: 38, description: "球网由中部两侧的网柱支撑。采购球网或网柱时，可提供场地布局和现有安装条件。" },
      { name: "单、双打边线", x: 44, y: 69, description: "两侧平行边线形成不同的单、双打边界。翻新时可说明是否需要重新划线。" }
    ]
  },
  {
    id: "basketball-indoor",
    name: "室内篮球场",
    guide: "basketball",
    guideLabel: "篮球场技术百科",
    width: 1448,
    height: 1086,
    summary: "木质观感地面、篮球架、场馆照明与观赛区一目了然。",
    parts: [
      { name: "室内运动地面", x: 56, y: 62, description: "模型展示木质观感地面与场内标线。沟通方案时可从训练或比赛用途、地面现状和维护需求入手。" },
      { name: "篮球架", x: 28, y: 62, description: "场地两端可见篮球架。选配时可说明设施数量、使用人群与现场净空。" },
      { name: "场馆照明", x: 62, y: 23, description: "灯具沿场馆墙体上方布置。照明需求可结合场馆空间、使用时段与观赛安排一起沟通。" }
    ]
  },
  {
    id: "basketball-outdoor",
    name: "室外篮球场",
    guide: "basketball",
    guideLabel: "篮球场技术百科",
    width: 1448,
    height: 1086,
    summary: "用蓝橙配色示意场内分区，并查看白色标线与两端篮架。",
    parts: [
      { name: "彩色运动面层", x: 39, y: 48, description: "橙色比赛区与蓝色区域形成对比。新建或翻新询价可注明现有面层、预期颜色和使用场景。" },
      { name: "球场标线", x: 60, y: 62, description: "白线标出中线及场内边界等位置。模型适合用来沟通场地划线与配色需求。" },
      { name: "室外篮球架", x: 75, y: 25, description: "两端篮架与面层、标线共同构成球场。配套询价可说明需要更换还是新增篮架。" }
    ]
  },
  {
    id: "padel",
    name: "板式网球场（Padel）",
    guide: null,
    width: 1448,
    height: 1086,
    summary: "围合式场地模型展示球网、玻璃与金属围护，以及灯杆的位置。",
    parts: [
      { name: "玻璃与围网", x: 30, y: 59, description: "场边结合了透明玻璃和网状围护。咨询时可提供场地位置、计划用途以及是否需要配套围护。" },
      { name: "球网与面层", x: 51, y: 45, description: "蓝色比赛区由中网分隔。询价可注明是否需要面层、球网与围护一同配置。" },
      { name: "灯杆与灯具", x: 56, y: 16, description: "模型中的灯杆布置在围护周边。若有夜间使用计划，可一并提出照明配套需求。" }
    ]
  }
];

const venueModelById = new Map(venueModels.map(model => [model.id, model]));

function renderVenueModels(modelId = "stadium") {
  const current = venueModelById.get(modelId) || venueModels[0];
  return `
    <section class="section venue-models" id="models" aria-labelledby="venue-models-heading">
      <header class="venue-models-heading">
        <h2 id="venue-models-heading">场地模型</h2>
        <p>选择场地，点击模型上的标记了解各部位。</p>
      </header>
      <div class="venue-model-tabs" role="tablist" aria-label="场地模型类型">
        ${venueModels.map(model => `
          <button type="button" role="tab" id="venue-model-tab-${model.id}" aria-controls="venue-model-panel"
            aria-selected="${model === current}" tabindex="${model === current ? 0 : -1}" data-venue-model="${model.id}">${model.name}</button>`).join("")}
      </div>
      <div class="venue-model-panel" id="venue-model-panel" role="tabpanel" aria-labelledby="venue-model-tab-${current.id}" data-current-model="${current.id}">
        ${venueModelPanel(current)}
      </div>
    </section>`;
}

function venueModelPanel(model) {
  const selected = model.parts[0];
  return `
    <div class="venue-model-stage">
      <figure class="venue-model-figure" style="--model-ratio:${model.width / model.height}">
        <img src="assets/models/${model.id}.webp" width="${model.width}" height="${model.height}" loading="lazy" decoding="async" alt="${model.name}微缩模型">
        ${model.parts.map((part, index) => `
          <button type="button" class="venue-model-marker" style="--x:${part.x}%;--y:${part.y}%"
            aria-label="${part.name}" aria-pressed="${index === 0}" aria-controls="venue-model-part-detail" data-model-part="${index}">
            <span aria-hidden="true">+</span>
          </button>`).join("")}
      </figure>
      <span class="venue-model-caption">场地构成示意</span>
    </div>
    <div class="venue-model-info">
      <div>
        <h3>${model.name}</h3>
        <p class="venue-model-summary">${model.summary}</p>
      </div>
      <div class="venue-model-parts" role="group" aria-label="查看部位">
        ${model.parts.map((part, index) => `
          <button type="button" aria-pressed="${index === 0}" aria-controls="venue-model-part-detail" data-model-part="${index}">${part.name}</button>`).join("")}
      </div>
      <div class="venue-model-note" id="venue-model-part-detail" aria-live="polite" aria-atomic="true">
        <h4>${selected.name}</h4>
        <p>${selected.description}</p>
      </div>
      <div class="venue-model-actions">
        <a class="pill" href="#contact/quote/model/${model.id}">咨询这个场地</a>
        ${model.guide ? `<a class="venue-model-guide" href="#guide/${model.guide}">${model.guideLabel}</a>` : ""}
      </div>
    </div>`;
}

function openVenueModel(modelId) {
  const model = venueModelById.get(modelId);
  const panel = document.getElementById("venue-model-panel");
  if (!model || !panel) return false;
  if (panel.dataset.currentModel === modelId) return true;

  document.querySelectorAll("#models [data-venue-model]").forEach(tab => {
    const selected = tab.dataset.venueModel === model.id;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  panel.dataset.currentModel = model.id;
  panel.setAttribute("aria-labelledby", "venue-model-tab-" + model.id);
  panel.innerHTML = venueModelPanel(model);
  return true;
}

function activateVenueModelTab(tab) {
  const id = tab.dataset.venueModel;
  if (openVenueModel(id)) {
    history.replaceState(history.state, "", "#models/" + id);
  }
}

function selectVenueModelPart(panel, index) {
  const part = venueModelById.get(panel.dataset.currentModel)?.parts[index];
  if (!part) return;

  panel.querySelectorAll("[data-model-part]").forEach(button => {
    button.setAttribute("aria-pressed", String(Number(button.dataset.modelPart) === index));
  });
  const note = panel.querySelector(".venue-model-note");
  note.querySelector("h4").textContent = part.name;
  note.querySelector("p").textContent = part.description;
}

document.addEventListener("click", event => {
  const tab = event.target.closest("#models [data-venue-model]");
  if (tab) {
    activateVenueModelTab(tab);
    return;
  }
  const partButton = event.target.closest("#venue-model-panel [data-model-part]");
  if (partButton) selectVenueModelPart(partButton.closest(".venue-model-panel"), Number(partButton.dataset.modelPart));
});

document.addEventListener("keydown", event => {
  const tab = event.target.closest("#models [data-venue-model]");
  if (!tab) return;
  const tabs = Array.from(tab.parentElement.querySelectorAll("[data-venue-model]"));
  const index = tabs.indexOf(tab);
  const targets = {
    ArrowLeft: (index - 1 + tabs.length) % tabs.length,
    ArrowRight: (index + 1) % tabs.length,
    Home: 0,
    End: tabs.length - 1
  };
  if (!Object.hasOwn(targets, event.key)) return;
  event.preventDefault();
  const next = tabs[targets[event.key]];
  activateVenueModelTab(next);
  next.focus();
});
