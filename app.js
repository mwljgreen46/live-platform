/* ============================================================
   AI直播运营平台 · 联通特色  —  app.js
   ============================================================ */

// ===================== 模拟数据 =====================
const DATA = {
  dashboard: {
    todayGMV: '128.6万',
    todayOrders: 3842,
    onlineViewers: '4.2万',
    newFans: 1263,
    gmvChange: '+23.4%',
    ordersChange: '+18.2%',
    viewersChange: '+5.7%',
    fansChange: '+31.1%',
    gmvTrend: [42, 55, 48, 70, 65, 88, 95, 110, 128],
    liveList: [
      { id:1, title:'618预热·美妆专场', anchor:'张小红', platform:'douyin', status:'live', viewers:12450, gmv:'38.2万', orders:1024, duration:'1h23m', emoji:'💄' },
      { id:2, title:'家居好物直播间', anchor:'王强', platform:'shipin', status:'ready', viewers:0, gmv:'0', orders:0, duration:'--', emoji:'🏠' },
      { id:3, title:'零食snack专场', anchor:'李明', platform:'kuaishou', status:'live', viewers:8320, gmv:'22.4万', orders:689, duration:'45m', emoji:'🍿' },
      { id:4, title:'运动健康周', anchor:'陈美', platform:'douyin', status:'done', viewers:31200, gmv:'56.8万', orders:1538, duration:'3h12m', emoji:'🏃' },
    ]
  },
  goods: [
    { id:1, name:'气垫BB霜 遮瑕保湿一体', price:89, origPrice:199, stock:2400, sold:1823, emoji:'💄', platform:'douyin', status:'on' },
    { id:2, name:'无线蓝牙耳机 降噪版', price:199, origPrice:399, stock:856, sold:734, emoji:'🎧', platform:'kuaishou', status:'on' },
    { id:3, name:'北欧风台灯 护眼LED', price:129, origPrice:259, stock:540, sold:412, emoji:'💡', platform:'shipin', status:'on' },
    { id:4, name:'乳清蛋白粉 香草味', price:158, origPrice:298, stock:1200, sold:987, emoji:'💪', platform:'douyin', status:'on' },
    { id:5, name:'韩版休闲卫衣', price:79, origPrice:159, stock:3200, sold:2156, emoji:'👕', platform:'kuaishou', status:'on' },
    { id:6, name:'智能保温杯 500ml', price:99, origPrice:189, stock:680, sold:503, emoji:'☕', platform:'shipin', status:'off' },
  ],
  orders: [
    { id:'20260507-0001', goods:'气垫BB霜', buyer:'刘**', amount:89, status:'paid', time:'09:12', platform:'douyin', refund:false },
    { id:'20260507-0892', goods:'无线蓝牙耳机', buyer:'王**', amount:199, status:'refund', time:'08:45', platform:'kuaishou', refund:true },
    { id:'20260507-0756', goods:'北欧风台灯', buyer:'张**', amount:129, status:'shipped', time:'08:30', platform:'shipin', refund:false },
    { id:'20260507-0644', goods:'乳清蛋白粉', buyer:'陈**', amount:316, status:'paid', time:'07:58', platform:'douyin', refund:false },
    { id:'20260507-0512', goods:'韩版休闲卫衣', buyer:'赵**', amount:79, status:'received', time:'07:20', platform:'kuaishou', refund:false },
    { id:'20260507-0401', goods:'智能保温杯', buyer:'孙**', amount:99, status:'refund', time:'06:45', platform:'shipin', refund:true },
  ],
  kols: [
    { name:'美妆王者小红', avatar:'💄', fans:'326万', platform:'抖音', category:'美妆', price:'2.5万/场', rate:'4.8', tags:['高转化','美妆垂类','粉丝粘性强'] },
    { name:'生活家阿强', avatar:'🏠', fans:'188万', platform:'视频号', category:'家居', price:'1.2万/场', rate:'4.6', tags:['家居达人','中部主播','口播能力强'] },
    { name:'零食探店达人', avatar:'🍔', fans:'412万', platform:'快手', category:'食品', price:'3.8万/场', rate:'4.9', tags:['头部主播','高互动','下沉市场'] },
    { name:'运动博主陈美', avatar:'🏋️', fans:'95万', platform:'抖音', category:'运动', price:'0.8万/场', rate:'4.5', tags:['垂类精准','高客单','品牌调性好'] },
    { name:'科技测评官小张', avatar:'📱', fans:'256万', platform:'快手', category:'3C数码', price:'2.0万/场', rate:'4.7', tags:['3C垂类','高知用户','评测专业'] },
    { name:'美食达人老王', avatar:'🍳', fans:'672万', platform:'视频号', category:'美食', price:'5.0万/场', rate:'5.0', tags:['TOP主播','全品类','超高转化'] },
  ],
  reviews: [
    { date:'2026-05-06', title:'618预热第一场复盘', anchor:'张小红', platform:'douyin', score:85, gmv:'56.8万', viewers:31200, duration:'3h12m', highlights:['销售爆款：气垫BB霜 ROI 12.3', '互动高峰在前60分钟', '新品试用环节转化率最高'], improvements:['下播前30分钟流量流失严重','备货不足导致断货2次','部分商品讲解时间过短'] },
    { date:'2026-05-05', title:'日常好物种草直播', anchor:'王强', platform:'shipin', score:72, gmv:'22.1万', viewers:14300, duration:'2h05m', highlights:['稳定观看人数表现良好','高客单产品成交占比提升'], improvements:['GMV未达目标','互动率偏低，需增加互动环节'] },
  ]
};

// ===================== 初始化 =====================
let currentPage = 'dashboard';
let selectedTemplate = 0;
let aiMessages = [
  { role:'ai', text:'你好！我是AI助播小联，可以帮你生成直播话术、分析数据、策划活动。现在有什么需要帮忙的吗？' }
];

document.addEventListener('DOMContentLoaded', () => {
  updateClock();
  setInterval(updateClock, 1000);
  renderPage('dashboard');

  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', e => {
      e.preventDefault();
      const page = item.dataset.page;
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      item.classList.add('active');
      document.getElementById('breadcrumb').textContent = item.querySelector('span:last-of-type').textContent.trim();
      renderPage(page);
    });
  });
});

function updateClock() {
  const now = new Date();
  const str = `${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  const el = document.getElementById('topbar-time');
  if (el) el.textContent = str;
}
function pad(n) { return String(n).padStart(2,'0'); }

// ===================== 页面路由 =====================
function renderPage(page) {
  currentPage = page;
  const container = document.getElementById('page-container');
  container.innerHTML = '';
  container.classList.remove('fade-in');
  void container.offsetWidth;
  container.classList.add('fade-in');

  switch(page) {
    case 'dashboard': renderDashboard(); break;
    case 'live': renderLive(); break;
    case 'goods': renderGoods(); break;
    case 'orders': renderOrders(); break;
    case 'review': renderReview(); break;
    case 'sms': renderSMS(); break;
    case 'portrait': renderPortrait(); break;
    case 'kol': renderKOL(); break;
    case 'ai': renderAI(); break;
    case 'accounts': renderAccounts(); break;
    case 'customers': renderCustomers(); break;
    default: renderDashboard();
  }
}

// ===================== Dashboard =====================
function renderDashboard() {
  const c = document.getElementById('page-container');
  c.innerHTML = `
    <div class="page-header">
      <div>
        <div class="page-title">数据总览</div>
        <div class="page-subtitle">2026年5月7日 · 今日实时数据</div>
      </div>
      <div style="display:flex;gap:10px">
        <button class="btn btn-outline" onclick="renderPage('live')">🔴 进入直播间</button>
        <button class="btn btn-primary" onclick="renderPage('review')">📊 查看复盘</button>
      </div>
    </div>

    <!-- 核心指标 -->
    <div class="grid grid-4" style="margin-bottom:20px">
      <div class="stat-card purple">
        <span class="stat-icon">💰</span>
        <div class="stat-value">${DATA.dashboard.todayGMV}</div>
        <div class="stat-label">今日GMV</div>
        <div class="stat-change up">↑ ${DATA.dashboard.gmvChange} 较昨日</div>
      </div>
      <div class="stat-card red">
        <span class="stat-icon">📦</span>
        <div class="stat-value">${DATA.dashboard.todayOrders.toLocaleString()}</div>
        <div class="stat-label">今日订单</div>
        <div class="stat-change up">↑ ${DATA.dashboard.ordersChange} 较昨日</div>
      </div>
      <div class="stat-card green">
        <span class="stat-icon">👁️</span>
        <div class="stat-value">${DATA.dashboard.onlineViewers}</div>
        <div class="stat-label">当前观看人数</div>
        <div class="stat-change up">↑ ${DATA.dashboard.viewersChange}</div>
      </div>
      <div class="stat-card orange">
        <span class="stat-icon">❤️</span>
        <div class="stat-value">${DATA.dashboard.newFans.toLocaleString()}</div>
        <div class="stat-label">今日新增粉丝</div>
        <div class="stat-change up">↑ ${DATA.dashboard.fansChange}</div>
      </div>
    </div>

    <!-- 图表 + 直播列表 -->
    <div class="grid grid-2" style="margin-bottom:20px">
      <div class="card">
        <div class="card-title">📈 今日GMV趋势（万元）</div>
        <div class="chart-wrap"><canvas id="gmvChart"></canvas></div>
      </div>
      <div class="card">
        <div class="card-title">🍩 各平台GMV占比</div>
        <div class="chart-wrap"><canvas id="platformChart"></canvas></div>
      </div>
    </div>

    <!-- 正在直播 -->
    <div class="card" style="margin-bottom:20px">
      <div class="card-title" style="margin-bottom:16px">🔴 直播动态</div>
      <div class="grid grid-4">
        ${DATA.dashboard.liveList.map(l => `
          <div class="live-card" onclick="openLiveDetail(${l.id})">
            <div class="live-card-cover">
              <span>${l.emoji}</span>
              <span class="live-badge ${l.status==='live'?'on':l.status==='ready'?'soon':'off'}">${l.status==='live'?'🔴 直播中':l.status==='ready'?'⏰ 即将开播':'✅ 已结束'}</span>
              ${l.status==='live'?`<span class="live-viewers">👁 ${(l.viewers/10000).toFixed(1)}万</span>`:''}
            </div>
            <div class="live-card-body">
              <div class="live-card-title">${l.title}</div>
              <div class="live-card-meta">
                <span class="tag tag-${l.platform}">${l.platform==='douyin'?'抖音':l.platform==='shipin'?'视频号':'快手'}</span>
                <span>${l.anchor}</span>
              </div>
              <div class="live-card-stats">
                <div class="live-stat"><div class="live-stat-val">${l.gmv}</div><div class="live-stat-label">GMV</div></div>
                <div class="live-stat"><div class="live-stat-val">${l.orders}</div><div class="live-stat-label">订单</div></div>
                <div class="live-stat"><div class="live-stat-val">${l.duration}</div><div class="live-stat-label">时长</div></div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- 联通特色区 -->
    <div class="grid grid-3">
      <div class="card" style="cursor:pointer" onclick="renderPage('sms')">
        <div class="card-title">💬 短信触达</div>
        <div style="font-size:28px;font-weight:800;color:var(--accent2)">2,340</div>
        <div style="font-size:12px;color:var(--text2);margin-top:4px">今日发送条数</div>
        <div style="margin-top:12px">
          <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px">
            <span>触达率</span><span style="color:var(--accent2)">92.3%</span>
          </div>
          <div class="progress-bar"><div class="progress-fill" style="width:92%;background:var(--accent2)"></div></div>
        </div>
        <div style="margin-top:8px;font-size:12px;color:var(--text2)">↑ 带来转化订单 312 单</div>
      </div>
      <div class="card" style="cursor:pointer" onclick="renderPage('portrait')">
        <div class="card-title">🎯 数据画像</div>
        <div style="font-size:28px;font-weight:800;color:var(--primary-light)">58.4万</div>
        <div style="font-size:12px;color:var(--text2);margin-top:4px">今日画像用户数</div>
        <div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:6px">
          <span class="cloud-tag" style="background:rgba(108,71,255,0.15);color:var(--primary-light)">女性 72%</span>
          <span class="cloud-tag" style="background:rgba(255,167,38,0.15);color:var(--accent3)">25-35岁</span>
          <span class="cloud-tag" style="background:rgba(0,201,167,0.15);color:var(--accent2)">广州</span>
        </div>
      </div>
      <div class="card" style="cursor:pointer" onclick="renderPage('ai')">
        <div class="card-title">🤖 AI助播</div>
        <div style="font-size:28px;font-weight:800;color:var(--accent3)">1,284</div>
        <div style="font-size:12px;color:var(--text2);margin-top:4px">今日AI话术生成次数</div>
        <div style="margin-top:12px;font-size:13px;color:var(--text2);line-height:1.6">
          最新话术：<br>
          <span style="color:var(--text)">"宝贝们，这款气垫BB霜现在只要89元，比专柜便宜一半还多！库存只剩最后500件了，手慢无！"</span>
        </div>
      </div>
    </div>
  `;
  // 渲染图表
  setTimeout(() => {
    renderGMVChart();
    renderPlatformChart();
  }, 100);
}

function renderGMVChart() {
  const ctx = document.getElementById('gmvChart');
  if (!ctx) return;
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['0时','3时','6时','9时','12时','15时','18时','21时','现在'],
      datasets: [{
        label: 'GMV',
        data: DATA.dashboard.gmvTrend,
        fill: true,
        backgroundColor: 'rgba(108,71,255,0.1)',
        borderColor: '#6c47ff',
        borderWidth: 2,
        pointBackgroundColor: '#6c47ff',
        pointRadius: 4,
        tension: 0.4
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#8892b0', font:{size:11} } },
        y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#8892b0', font:{size:11} } }
      }
    }
  });
}

function renderPlatformChart() {
  const ctx = document.getElementById('platformChart');
  if (!ctx) return;
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['抖音','视频号','快手'],
      datasets: [{
        data: [52, 24, 24],
        backgroundColor: ['#fe2c55','#07c160','#ff5002'],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom', labels: { color: '#8892b0', font:{size:12}, padding: 16 } }
      }
    }
  });
}

// ===================== 直播管理 =====================
function renderLive() {
  const c = document.getElementById('page-container');
  c.innerHTML = `
    <div class="page-header">
      <div>
        <div class="page-title">直播管理</div>
        <div class="page-subtitle">管理所有直播场次，查看实时数据</div>
      </div>
      <button class="btn btn-primary" onclick="openCreateLive()">＋ 创建直播场次</button>
    </div>

    <!-- 直播计划步骤 -->
    <div class="card" style="margin-bottom:20px">
      <div class="card-title">📋 直播运营闭环</div>
      <div class="steps" style="margin-top:16px">
        <div class="step done"><div class="step-circle">✓</div><div class="step-label">直播前策划</div></div>
        <div class="step done"><div class="step-circle">✓</div><div class="step-label">商品选品</div></div>
        <div class="step active"><div class="step-circle">3</div><div class="step-label">直播中运营</div></div>
        <div class="step"><div class="step-circle">4</div><div class="step-label">数据复盘</div></div>
        <div class="step"><div class="step-circle">5</div><div class="step-label">用户触达</div></div>
      </div>
    </div>

    <!-- 直播列表 -->
    <div class="card">
      <div class="card-title" style="margin-bottom:16px">所有直播场次</div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>直播标题</th><th>主播</th><th>平台</th><th>状态</th><th>观看人数</th>
              <th>GMV</th><th>订单数</th><th>时长</th><th>操作</th>
            </tr>
          </thead>
          <tbody>
            ${DATA.dashboard.liveList.map(l => `
              <tr>
                <td style="display:flex;align-items:center;gap:8px;font-weight:600">
                  <span>${l.emoji}</span>${l.title}
                </td>
                <td>${l.anchor}</td>
                <td><span class="tag tag-${l.platform}">${l.platform==='douyin'?'抖音':l.platform==='shipin'?'视频号':'快手'}</span></td>
                <td><span class="tag ${l.status==='live'?'tag-live':l.status==='ready'?'tag-ready':'tag-done'}">${l.status==='live'?'直播中':l.status==='ready'?'即将开播':'已结束'}</span></td>
                <td>${l.viewers.toLocaleString()}</td>
                <td style="font-weight:700;color:var(--accent)">${l.gmv}</td>
                <td>${l.orders}</td>
                <td>${l.duration}</td>
                <td>
                  <div style="display:flex;gap:6px">
                    ${l.status==='live'?`<button class="btn btn-outline" style="padding:4px 10px;font-size:12px" onclick="openLiveControl(${l.id})">📡 运营台</button>`:''}
                    ${l.status==='done'?`<button class="btn btn-outline" style="padding:4px 10px;font-size:12px" onclick="renderPage('review')">📊 复盘</button>`:''}
                    <button class="btn btn-outline" style="padding:4px 10px;font-size:12px" onclick="openLiveDetail(${l.id})">详情</button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function openLiveControl(id) {
  const live = DATA.dashboard.liveList.find(l => l.id === id);
  document.getElementById('modal-title').textContent = `📡 直播运营台 · ${live.title}`;
  document.getElementById('modal-body').innerHTML = `
    <div class="grid grid-3" style="margin-bottom:20px">
      <div class="stat-card purple"><span class="stat-icon">👁️</span><div class="stat-value">${live.viewers.toLocaleString()}</div><div class="stat-label">实时观看</div></div>
      <div class="stat-card red"><span class="stat-icon">💰</span><div class="stat-value">${live.gmv}</div><div class="stat-label">当前GMV</div></div>
      <div class="stat-card green"><span class="stat-icon">📦</span><div class="stat-value">${live.orders}</div><div class="stat-label">当前订单</div></div>
    </div>
    <div class="grid grid-2">
      <div>
        <div style="font-size:13px;font-weight:600;margin-bottom:10px">🛍️ 商品上架控制</div>
        ${DATA.goods.slice(0,4).map((g,i) => `
          <div style="display:flex;align-items:center;gap:10px;padding:10px;background:var(--bg3);border-radius:8px;margin-bottom:8px">
            <span style="font-size:24px">${g.emoji}</span>
            <div style="flex:1"><div style="font-size:13px;font-weight:600">${g.name}</div><div style="font-size:12px;color:var(--accent)">¥${g.price}</div></div>
            <button class="btn btn-primary" style="padding:4px 12px;font-size:12px" onclick="alert('已推送到直播间！')">上链接</button>
          </div>
        `).join('')}
      </div>
      <div>
        <div style="font-size:13px;font-weight:600;margin-bottom:10px">🤖 AI话术建议</div>
        <div style="background:var(--bg3);border-radius:8px;padding:14px;font-size:13px;line-height:1.7;color:var(--text2)">
          💡 <strong style="color:var(--text)">当前建议：</strong><br>
          "宝贝们注意啦！我们今天的 <strong style="color:var(--accent)">${live.emoji} ${live.title}</strong> 已经有 <strong style="color:var(--accent2)">${live.viewers.toLocaleString()}</strong> 位宝宝在看了！接下来我们要上一个爆款，库存只有200件，先到先得哦！"
          <br><br>
          📊 <strong style="color:var(--text)">互动建议：</strong>发起投票或问答，提升互动率
        </div>
        <button class="btn btn-primary" style="margin-top:12px;width:100%" onclick="renderPage('ai')">去AI助播生成更多话术 →</button>
      </div>
    </div>
  `;
  openModal();
}

function openLiveDetail(id) {
  const live = DATA.dashboard.liveList.find(l => l.id === id);
  document.getElementById('modal-title').textContent = `${live.emoji} ${live.title}`;
  document.getElementById('modal-body').innerHTML = `
    <div style="display:flex;gap:16px;flex-wrap:wrap;margin-bottom:20px">
      <span class="tag tag-${live.platform}">${live.platform==='douyin'?'抖音':live.platform==='shipin'?'视频号':'快手'}</span>
      <span class="tag ${live.status==='live'?'tag-live':live.status==='ready'?'tag-ready':'tag-done'}">${live.status==='live'?'🔴 直播中':live.status==='ready'?'⏰ 即将开播':'✅ 已结束'}</span>
      <span style="font-size:13px;color:var(--text2)">主播：${live.anchor}</span>
    </div>
    <div class="grid grid-4" style="margin-bottom:20px">
      <div class="stat-card purple"><div class="stat-value">${live.gmv}</div><div class="stat-label">GMV</div></div>
      <div class="stat-card red"><div class="stat-value">${live.orders}</div><div class="stat-label">订单数</div></div>
      <div class="stat-card green"><div class="stat-value">${live.viewers.toLocaleString()}</div><div class="stat-label">观看人数</div></div>
      <div class="stat-card orange"><div class="stat-value">${live.duration}</div><div class="stat-label">直播时长</div></div>
    </div>
    <div style="text-align:center;margin-top:16px">
      ${live.status==='live'?`<button class="btn btn-primary" onclick="closeModal();openLiveControl(${live.id})">进入运营台</button>`:
        live.status==='done'?`<button class="btn btn-primary" onclick="closeModal();renderPage('review')">查看复盘报告</button>`:''}
    </div>
  `;
  openModal();
}

function openCreateLive() {
  document.getElementById('modal-title').textContent = '＋ 创建直播场次';
  document.getElementById('modal-body').innerHTML = `
    <div class="steps" style="margin-bottom:24px">
      <div class="step active"><div class="step-circle">1</div><div class="step-label">基本信息</div></div>
      <div class="step"><div class="step-circle">2</div><div class="step-label">选品上架</div></div>
      <div class="step"><div class="step-circle">3</div><div class="step-label">确认发布</div></div>
    </div>
    <div class="form-row"><div class="form-label">直播标题</div><input class="form-control" placeholder="如：618大促美妆专场" /></div>
    <div class="form-row"><div class="form-label">平台</div>
      <select class="form-control">
        <option>抖音</option><option>视频号</option><option>快手</option>
      </select>
    </div>
    <div class="form-row"><div class="form-label">主播</div>
      <select class="form-control">
        <option>张小红</option><option>王强</option><option>李明</option><option>陈美</option>
      </select>
    </div>
    <div class="form-row"><div class="form-label">开播时间</div><input class="form-control" type="datetime-local" /></div>
    <div class="form-row"><div class="form-label">直播目标</div><input class="form-control" placeholder="GMV目标，如：50万" /></div>
    <div style="margin-top:20px;text-align:right">
      <button class="btn btn-outline" onclick="closeModal()">取消</button>
      <button class="btn btn-primary" style="margin-left:10px" onclick="alert('直播场次已创建！');closeModal()">创建直播</button>
    </div>
  `;
  openModal();
}

// ===================== 商品管理 =====================
function renderGoods() {
  const c = document.getElementById('page-container');
  c.innerHTML = `
    <div class="page-header">
      <div>
        <div class="page-title">商品管理</div>
        <div class="page-subtitle">管理所有直播商品，支持多平台同步</div>
      </div>
      <div style="display:flex;gap:10px">
        <input placeholder="🔍 搜索商品" style="width:200px" />
        <button class="btn btn-primary">＋ 添加商品</button>
      </div>
    </div>
    <div class="grid grid-3" style="margin-bottom:20px">
      ${DATA.goods.map(g => `
        <div class="goods-card">
          <div class="goods-img">${g.emoji}</div>
          <div class="goods-body">
            <div class="goods-name">${g.name}</div>
            <div class="goods-price">¥${g.price}<span>¥${g.origPrice}</span></div>
            <div class="goods-meta">
              <span>库存 ${g.stock}</span>
              <span>已售 ${g.sold}</span>
              <span class="${g.status==='on'?'tag tag-done':'tag tag-pending'}">${g.status==='on'?'上架':'下架'}</span>
            </div>
            <div style="margin-top:10px">
              <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--text2);margin-bottom:4px">
                <span>销售进度</span><span>${Math.round(g.sold/(g.sold+g.stock)*100)}%</span>
              </div>
              <div class="progress-bar"><div class="progress-fill" style="width:${Math.round(g.sold/(g.sold+g.stock)*100)}%;background:var(--primary)"></div></div>
            </div>
            <div style="display:flex;gap:6px;margin-top:12px">
              <button class="btn btn-outline" style="flex:1;padding:5px;font-size:12px">编辑</button>
              <button class="btn btn-primary" style="flex:1;padding:5px;font-size:12px" onclick="alert('已推送到直播间！')">推直播</button>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

// ===================== 订单售后 =====================
function renderOrders() {
  const c = document.getElementById('page-container');
  const statusMap = { paid:'已付款', shipped:'已发货', received:'已收货', refund:'退款中' };
  const statusTag = { paid:'tag-ready', shipped:'tag-done', received:'tag-done', refund:'tag-live' };
  c.innerHTML = `
    <div class="page-header">
      <div>
        <div class="page-title">订单售后</div>
        <div class="page-subtitle">管理所有平台订单与售后申请</div>
      </div>
      <div style="display:flex;gap:8px">
        <select style="width:120px"><option>全部状态</option><option>已付款</option><option>退款中</option></select>
        <select style="width:120px"><option>全部平台</option><option>抖音</option><option>视频号</option><option>快手</option></select>
      </div>
    </div>
    <div class="grid grid-4" style="margin-bottom:20px">
      <div class="stat-card purple"><div class="stat-value">3,842</div><div class="stat-label">总订单数</div></div>
      <div class="stat-card red"><div class="stat-value">12</div><div class="stat-label">待处理售后</div></div>
      <div class="stat-card green"><div class="stat-value">96.8%</div><div class="stat-label">发货及时率</div></div>
      <div class="stat-card orange"><div class="stat-value">1.2%</div><div class="stat-label">退款率</div></div>
    </div>
    <div class="card">
      <div class="table-wrap">
        <table>
          <thead><tr><th>订单号</th><th>商品</th><th>买家</th><th>金额</th><th>平台</th><th>状态</th><th>下单时间</th><th>操作</th></tr></thead>
          <tbody>
            ${DATA.orders.map(o => `
              <tr>
                <td style="font-family:monospace;font-size:12px;color:var(--text2)">${o.id}</td>
                <td style="font-weight:600">${o.goods}</td>
                <td>${o.buyer}</td>
                <td style="color:var(--accent);font-weight:700">¥${o.amount}</td>
                <td><span class="tag tag-${o.platform}">${o.platform==='douyin'?'抖音':o.platform==='shipin'?'视频号':'快手'}</span></td>
                <td><span class="tag ${statusTag[o.status]}">${statusMap[o.status]}</span></td>
                <td style="color:var(--text2);font-size:12px">${o.time}</td>
                <td>
                  <div style="display:flex;gap:6px">
                    ${o.refund?`<button class="btn btn-danger" style="padding:4px 10px;font-size:12px" onclick="alert('已处理退款申请')">处理退款</button>`:''}
                    <button class="btn btn-outline" style="padding:4px 10px;font-size:12px">详情</button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// ===================== 复盘报告 =====================
function renderReview() {
  const c = document.getElementById('page-container');
  c.innerHTML = `
    <div class="page-header">
      <div>
        <div class="page-title">复盘报告</div>
        <div class="page-subtitle">AI自动生成直播后数据复盘</div>
      </div>
      <button class="btn btn-primary" onclick="generateReport()">🤖 AI生成复盘报告</button>
    </div>
    ${DATA.reviews.map(r => `
      <div class="card" style="margin-bottom:16px">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
          <div>
            <div style="font-size:16px;font-weight:700">${r.title}</div>
            <div style="font-size:12px;color:var(--text2);margin-top:3px">${r.date} · ${r.anchor} · 
              <span class="tag tag-${r.platform}" style="display:inline-flex">${r.platform==='douyin'?'抖音':r.platform==='shipin'?'视频号':'快手'}</span>
            </div>
          </div>
          <button class="btn btn-outline">导出PDF</button>
        </div>
        <div class="review-score">
          <div class="score-circle"><div class="score-number">${r.score}</div></div>
          <div class="score-info">
            <h3>综合评分 ${r.score}分</h3>
            <p>GMV: ${r.gmv} · 观看: ${r.viewers.toLocaleString()} · 时长: ${r.duration}</p>
          </div>
        </div>
        <div class="grid grid-2">
          <div>
            <div style="font-size:13px;font-weight:600;color:var(--accent2);margin-bottom:10px">✅ 亮点总结</div>
            ${r.highlights.map(h => `<div style="display:flex;gap:8px;margin-bottom:8px;font-size:13px"><span style="color:var(--accent2)">·</span>${h}</div>`).join('')}
          </div>
          <div>
            <div style="font-size:13px;font-weight:600;color:var(--accent);margin-bottom:10px">⚠️ 待改进</div>
            ${r.improvements.map(i => `<div style="display:flex;gap:8px;margin-bottom:8px;font-size:13px"><span style="color:var(--accent)">·</span>${i}</div>`).join('')}
          </div>
        </div>
        <div class="divider"></div>
        <div style="display:flex;gap:10px">
          <button class="btn btn-primary" style="font-size:12px" onclick="alert('已发送短信给主播和运营团队')">📤 分享给团队</button>
          <button class="btn btn-outline" style="font-size:12px" onclick="renderPage('sms')">💬 跟进短信触达</button>
        </div>
      </div>
    `).join('')}
  `;
}

function generateReport() {
  const overlay = document.getElementById('modal-overlay');
  document.getElementById('modal-title').textContent = '🤖 AI正在生成复盘报告...';
  document.getElementById('modal-body').innerHTML = `
    <div style="text-align:center;padding:40px">
      <div style="font-size:48px;margin-bottom:16px">🤖</div>
      <div style="font-size:15px;font-weight:600;margin-bottom:8px">AI正在分析直播数据...</div>
      <div style="font-size:13px;color:var(--text2);margin-bottom:24px">正在整合GMV、互动、转化等多维度数据</div>
      <div class="progress-bar" style="height:8px;max-width:300px;margin:0 auto">
        <div class="progress-fill" id="gen-progress" style="width:0%;background:linear-gradient(90deg,var(--primary),var(--primary-light));transition:width 2s ease"></div>
      </div>
    </div>
  `;
  openModal();
  setTimeout(() => {
    const p = document.getElementById('gen-progress');
    if (p) p.style.width = '100%';
  }, 100);
  setTimeout(() => {
    closeModal();
    alert('✅ 复盘报告已生成！');
  }, 2500);
}

// ===================== 短信触达 =====================
function renderSMS() {
  const templates = [
    { title:'直播预告通知', content:'【联通直播】亲爱的{name}，您关注的{anchor}将于{time}开播{title}，预计好物福利多多，点击链接提前预约👉{link}' },
    { title:'专属优惠触达', content:'【联通直播】{name}您好，您上次浏览的{goods}正在直播间特价促销，立减{discount}元，仅限今日！点击领取专属优惠券{link}' },
    { title:'售后关怀回访', content:'【联通直播】{name}您好，您在{date}购买的{goods}已收货，满意请给个好评哦～如有问题请回复本短信，我们24小时为您服务。' },
    { title:'复播提醒通知', content:'【联通直播】上次直播您错过了{goods}的秒杀活动，{anchor}将于{time}再次直播，专属链接{link}，名额有限！' },
  ];
  const c = document.getElementById('page-container');
  c.innerHTML = `
    <div class="page-header">
      <div>
        <div class="page-title">短信触达</div>
        <div class="page-subtitle">基于联通短信平台，精准触达目标用户</div>
      </div>
    </div>
    <div class="grid grid-3" style="margin-bottom:20px">
      <div class="stat-card green"><span class="stat-icon">📨</span><div class="stat-value">2,340</div><div class="stat-label">今日发送</div><div class="stat-change up">↑ 触达率 92.3%</div></div>
      <div class="stat-card purple"><span class="stat-icon">🎯</span><div class="stat-value">312</div><div class="stat-label">短信带来转化</div><div class="stat-change up">↑ 转化率 13.3%</div></div>
      <div class="stat-card orange"><span class="stat-icon">💰</span><div class="stat-value">¥2.8万</div><div class="stat-label">短信带来GMV</div><div class="stat-change up">↑ ROI 9.3x</div></div>
    </div>
    <div class="grid grid-2">
      <div class="card">
        <div class="card-title">📝 选择短信模板</div>
        <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:16px">
          ${templates.map((t,i) => `
            <div class="sms-template ${selectedTemplate===i?'selected':''}" onclick="selectTemplate(${i})">
              <div class="sms-template-title">${t.title}</div>
              <div class="sms-template-content">${t.content}</div>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="card">
        <div class="card-title">👥 目标人群配置</div>
        <div style="margin-bottom:14px">
          <div style="font-size:13px;font-weight:600;margin-bottom:8px">人群筛选条件</div>
          <div style="display:flex;flex-direction:column;gap:8px">
            <div class="form-row"><div class="form-label">平台来源</div>
              <select class="form-control"><option>全部平台</option><option>抖音粉丝</option><option>快手粉丝</option></select>
            </div>
            <div class="form-row"><div class="form-label">消费金额</div>
              <select class="form-control"><option>全部用户</option><option>消费>500元</option><option>消费>1000元</option></select>
            </div>
            <div class="form-row"><div class="form-label">活跃度</div>
              <select class="form-control"><option>近30天活跃</option><option>近7天活跃</option></select>
            </div>
          </div>
        </div>
        <div style="background:var(--bg3);border-radius:8px;padding:14px;margin-bottom:14px">
          <div style="font-size:13px;font-weight:600;margin-bottom:6px">📊 预计触达</div>
          <div style="font-size:24px;font-weight:800;color:var(--accent2)">12,480 人</div>
          <div style="font-size:12px;color:var(--text2);margin-top:4px">预计费用：¥374.4（0.03元/条）</div>
        </div>
        <button class="btn btn-primary" style="width:100%" onclick="sendSMS()">📨 立即发送短信</button>
        <button class="btn btn-outline" style="width:100%;margin-top:8px">⏰ 定时发送</button>
      </div>
    </div>
  `;
}

function selectTemplate(i) {
  selectedTemplate = i;
  renderSMS();
}

function sendSMS() {
  alert('✅ 短信任务已提交！预计2分钟内完成发送。\n📨 发送人数：12,480\n💰 费用：¥374.4');
}

// ===================== 数据画像 =====================
function renderPortrait() {
  const c = document.getElementById('page-container');
  c.innerHTML = `
    <div class="page-header">
      <div>
        <div class="page-title">数据画像</div>
        <div class="page-subtitle">基于联通大数据，精准描绘用户画像</div>
      </div>
      <button class="btn btn-primary" onclick="alert('画像数据已更新')">🔄 更新画像</button>
    </div>
    <div class="grid grid-4" style="margin-bottom:20px">
      <div class="stat-card purple"><div class="stat-value">58.4万</div><div class="stat-label">画像用户总量</div></div>
      <div class="stat-card red"><div class="stat-value">72%</div><div class="stat-label">女性用户占比</div></div>
      <div class="stat-card green"><div class="stat-value">25-35</div><div class="stat-label">主要年龄段</div></div>
      <div class="stat-card orange"><div class="stat-value">¥3,280</div><div class="stat-label">月均消费力</div></div>
    </div>
    <div class="grid grid-2" style="margin-bottom:20px">
      <div class="card">
        <div class="card-title">📊 性别分布</div>
        <div class="chart-wrap-sm"><canvas id="genderChart"></canvas></div>
      </div>
      <div class="card">
        <div class="card-title">📊 年龄分布</div>
        <div class="chart-wrap-sm"><canvas id="ageChart"></canvas></div>
      </div>
    </div>
    <div class="card">
      <div class="card-title">🏷️ 兴趣标签云</div>
      <div class="tag-cloud">
        ${[
          ['美妆护肤','#ff4d6d',36],['时尚穿搭','#6c47ff',28],['美食',  '#ffa726',22],
          ['家居生活','#07c160',18],['健身运动','#0ea5e9',16],['母婴',   '#ff5002',14],
          ['数码3C',  '#8b5cf6',12],['旅行',    '#06b6d4',10],['宠物',   '#f59e0b',9],
          ['读书',    '#64748b',8], ['游戏',    '#7c3aed',6], ['汽车',   '#059669',5],
        ].map(([tag, color, size]) => `
          <span class="cloud-tag" style="background:${color}22;color:${color};font-size:${10+size/5}px">${tag}</span>
        `).join('')}
      </div>
    </div>
  `;
  setTimeout(() => {
    const gCtx = document.getElementById('genderChart');
    const aCtx = document.getElementById('ageChart');
    if (gCtx) new Chart(gCtx, { type:'doughnut', data:{ labels:['女性','男性'], datasets:[{ data:[72,28], backgroundColor:['#ff4d6d','#6c47ff'], borderWidth:0 }] }, options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ position:'bottom', labels:{ color:'#8892b0' } } } } });
    if (aCtx) new Chart(aCtx, { type:'bar', data:{ labels:['18-24','25-30','31-35','36-40','40+'], datasets:[{ data:[18,34,28,12,8], backgroundColor:'rgba(108,71,255,0.7)', borderRadius:4 }] }, options:{ responsive:true, maintainAspectRatio:false, plugins:{ legend:{ display:false } }, scales:{ x:{ grid:{ color:'rgba(255,255,255,0.04)' }, ticks:{ color:'#8892b0' } }, y:{ grid:{ color:'rgba(255,255,255,0.04)' }, ticks:{ color:'#8892b0' } } } } });
  }, 100);
}

// ===================== 达人资源 =====================
function renderKOL() {
  const c = document.getElementById('page-container');
  c.innerHTML = `
    <div class="page-header">
      <div>
        <div class="page-title">达人资源</div>
        <div class="page-subtitle">整合全网优质直播达人，一键对接合作</div>
      </div>
      <button class="btn btn-primary">＋ 添加达人</button>
    </div>
    <div style="display:flex;gap:10px;margin-bottom:20px;flex-wrap:wrap">
      <input placeholder="🔍 搜索达人昵称" style="width:200px" />
      <select style="width:120px"><option>全部平台</option><option>抖音</option><option>视频号</option><option>快手</option></select>
      <select style="width:120px"><option>全部类目</option><option>美妆</option><option>家居</option><option>食品</option><option>运动</option></select>
      <select style="width:120px"><option>粉丝量不限</option><option>100万以下</option><option>100-500万</option><option>500万以上</option></select>
    </div>
    <div class="grid grid-3">
      ${DATA.kols.map(k => `
        <div class="kol-card" onclick="openKOLDetail('${k.name}')">
          <div class="kol-avatar">${k.avatar}</div>
          <div style="flex:1">
            <div class="kol-name">${k.name}</div>
            <div class="kol-meta">${k.category} · ${k.platform}</div>
            <div class="kol-stats">
              <div class="kol-stat"><div class="kol-stat-val">${k.fans}</div><div class="kol-stat-label">粉丝量</div></div>
              <div class="kol-stat"><div class="kol-stat-val">${k.price}</div><div class="kol-stat-label">合作报价</div></div>
              <div class="kol-stat"><div class="kol-stat-val">⭐${k.rate}</div><div class="kol-stat-label">评分</div></div>
            </div>
            <div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap">
              ${k.tags.map(t => `<span class="cloud-tag" style="background:rgba(108,71,255,0.15);color:var(--primary-light);font-size:11px;padding:2px 8px">${t}</span>`).join('')}
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function openKOLDetail(name) {
  const k = DATA.kols.find(k => k.name === name);
  document.getElementById('modal-title').textContent = `${k.avatar} ${k.name}`;
  document.getElementById('modal-body').innerHTML = `
    <div class="grid grid-3" style="margin-bottom:20px">
      <div class="stat-card purple"><div class="stat-value">${k.fans}</div><div class="stat-label">粉丝量</div></div>
      <div class="stat-card green"><div class="stat-value">⭐ ${k.rate}</div><div class="stat-label">综合评分</div></div>
      <div class="stat-card orange"><div class="stat-value">${k.price}</div><div class="stat-label">合作报价</div></div>
    </div>
    <div style="margin-bottom:16px">
      <div style="font-size:13px;font-weight:600;margin-bottom:8px">达人标签</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        ${k.tags.map(t => `<span class="cloud-tag" style="background:rgba(108,71,255,0.15);color:var(--primary-light)">${t}</span>`).join('')}
      </div>
    </div>
    <div style="margin-bottom:16px;font-size:13px;color:var(--text2)">平台：${k.platform} · 类目：${k.category}</div>
    <div style="text-align:center">
      <button class="btn btn-primary" onclick="alert('合作申请已发送，等待达人确认！');closeModal()">🤝 立即合作</button>
      <button class="btn btn-outline" style="margin-left:10px" onclick="alert('已收藏该达人')">❤️ 收藏</button>
    </div>
  `;
  openModal();
}

// ===================== AI助播 =====================
function renderAI() {
  const c = document.getElementById('page-container');
  c.innerHTML = `
    <div class="page-header">
      <div>
        <div class="page-title">AI助播</div>
        <div class="page-subtitle">AI赋能直播运营，生成话术、策划方案、数据分析</div>
      </div>
    </div>
    <div class="grid grid-2">
      <div class="card" style="padding:0">
        <div style="padding:16px 16px 0;font-size:14px;font-weight:600">🤖 AI助播对话</div>
        <div class="ai-chat">
          <div class="ai-messages" id="ai-messages">
            ${aiMessages.map(m => `
              <div class="msg ${m.role}">
                <div class="msg-avatar ${m.role==='ai'?'ai-av':'user-av'}">${m.role==='ai'?'🤖':'我'}</div>
                <div class="msg-bubble">${m.text}</div>
              </div>
            `).join('')}
          </div>
          <div class="ai-quick-btns">
            <span class="ai-quick-btn" onclick="sendAI('生成美妆话术')">💄 美妆话术</span>
            <span class="ai-quick-btn" onclick="sendAI('分析今日数据')">📊 分析数据</span>
            <span class="ai-quick-btn" onclick="sendAI('策划618大促方案')">🎯 大促策划</span>
            <span class="ai-quick-btn" onclick="sendAI('生成直播脚本')">📝 直播脚本</span>
          </div>
          <div class="ai-input-wrap">
            <input id="ai-input" placeholder="输入问题，如：帮我写一个推销气垫BB霜的话术..." onkeydown="if(event.key==='Enter')sendAI()" />
            <button onclick="sendAI()">发送</button>
          </div>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:16px">
        <div class="card">
          <div class="card-title">⚡ 快捷功能</div>
          <div style="display:flex;flex-direction:column;gap:8px">
            ${[
              ['🎬 直播脚本生成','一键生成2小时直播完整脚本'],
              ['💬 爆款话术库','美妆/食品/家居等行业话术模板'],
              ['📊 实时数据播报','直播中语音播报关键数据'],
              ['🎁 互动活动设计','抽奖/投票/问答互动方案'],
              ['📝 商品讲解模版','每个商品的标准化讲解模板'],
            ].map(([title, desc]) => `
              <div style="display:flex;align-items:center;gap:12px;padding:10px;background:var(--bg3);border-radius:8px;cursor:pointer;transition:all 0.2s" 
                   onmouseover="this.style.background='rgba(108,71,255,0.1)'" 
                   onmouseout="this.style.background='var(--bg3)'"
                   onclick="sendAI('${title.replace(/[🎬💬📊🎁📝]\s/,'')}')">
                <span style="font-size:24px">${title.split(' ')[0]}</span>
                <div>
                  <div style="font-size:13px;font-weight:600">${title.split(' ').slice(1).join(' ')}</div>
                  <div style="font-size:12px;color:var(--text2)">${desc}</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="card">
          <div class="card-title">📈 今日AI使用统计</div>
          <div class="grid grid-2" style="gap:10px">
            <div style="text-align:center;padding:12px;background:var(--bg3);border-radius:8px">
              <div style="font-size:22px;font-weight:800;color:var(--primary-light)">1,284</div>
              <div style="font-size:11px;color:var(--text2)">话术生成次数</div>
            </div>
            <div style="text-align:center;padding:12px;background:var(--bg3);border-radius:8px">
              <div style="font-size:22px;font-weight:800;color:var(--accent2)">96.4%</div>
              <div style="font-size:11px;color:var(--text2)">话术采纳率</div>
            </div>
            <div style="text-align:center;padding:12px;background:var(--bg3);border-radius:8px">
              <div style="font-size:22px;font-weight:800;color:var(--accent3)">+18.2%</div>
              <div style="font-size:11px;color:var(--text2)">AI辅助GMV提升</div>
            </div>
            <div style="text-align:center;padding:12px;background:var(--bg3);border-radius:8px">
              <div style="font-size:22px;font-weight:800;color:var(--accent)">23</div>
              <div style="font-size:11px;color:var(--text2)">脚本生成次数</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

const AI_RESPONSES = {
  '美妆话术': '💄 **美妆爆款话术：**\n"宝贝们看这里！今天这款气垫BB霜是我们今年销量NO.1的爆款，专柜价199元，今天直播间只要89元，骨折价！它的遮瑕力超强，一抹解决痘印、红血丝，还含有玻尿酸成分，越涂越水润！前100名下单的宝贝还赠送同款卸妆水一瓶，来来来，扣1告诉我你想要！"',
  '分析数据': '📊 **今日数据分析：**\n- GMV 128.6万，同比+23.4%，表现优异 ✅\n- 当前观看4.2万人，较昨日同期+5.7%\n- 转化率 9.1%，高于行业均值6.5%\n- 💡 建议：目前下午3点流量开始回落，建议在3:30发起一轮限时秒杀活动提振数据',
  '策划618大促方案': '🎯 **618大促直播策划方案：**\n\n**时间安排：**\n- 6月1日-5日：预热蓄水，发短信通知老粉\n- 6月8日晚8点：正式大促首播（主战场）\n- 6月18日：返场复播\n\n**直播节奏：**\n- 前30min：暖场互动+福利发放\n- 30-90min：爆款商品轮番推介\n- 90-120min：最终冲刺+限量秒杀\n\n**预期目标：** GMV 500万+',
  '直播脚本': '📝 **2小时直播脚本框架：**\n\n**开场（0-15min）：**\n"大家好！我是XXX，欢迎来到今天的直播间！今天我们准备了超多福利，在线人数到500人我就发红包！先扣1告诉我你在哪里看我..."\n\n**商品环节（15-110min）：**\n- 每个商品：亮点介绍→演示→价格公布→限时催单\n- 穿插互动：投票/问答/红包\n\n**结尾（110-120min）：**\n"最后10分钟！没买到的宝贝赶快下单，今天播完这个价格就结束了！明天同款回到原价..."',
  default: '🤖 我已收到您的问题！基于当前直播数据分析，我建议：\n\n1. **当前状态**：平台今日整体表现良好，GMV增长23.4%\n2. **重点关注**：抖音直播间"气垫BB霜"转化率最高，建议加大该品类资源投入\n3. **行动建议**：下午3点流量低谷期，推荐发起互动抽奖活动提升在线人数\n\n还有什么需要帮助的吗？'
};

function sendAI(preset) {
  const inputEl = document.getElementById('ai-input');
  const text = preset || (inputEl ? inputEl.value.trim() : '');
  if (!text) return;
  if (inputEl) inputEl.value = '';

  aiMessages.push({ role:'user', text });

  let response = AI_RESPONSES.default;
  for (const key of Object.keys(AI_RESPONSES)) {
    if (text.includes(key)) { response = AI_RESPONSES[key]; break; }
  }

  const messagesEl = document.getElementById('ai-messages');
  if (!messagesEl) return;

  messagesEl.innerHTML += `
    <div class="msg user"><div class="msg-avatar user-av">我</div><div class="msg-bubble">${text}</div></div>
    <div class="msg ai"><div class="msg-avatar ai-av">🤖</div><div class="msg-bubble" style="white-space:pre-line">${response}</div></div>
  `;
  messagesEl.scrollTop = messagesEl.scrollHeight;
  aiMessages.push({ role:'ai', text: response });
}

// ===================== 账号绑定 =====================
function renderAccounts() {
  const platforms = [
    { name:'抖音', icon:'📱', id:'dy_zhang_xiaohong', fans:'328万', status:'connected', color: '#fe2c55' },
    { name:'视频号', icon:'🎬', id:'wx_wangqiang', fans:'89万', status:'connected', color: '#07c160' },
    { name:'快手', icon:'⚡', id:'ks_liming', fans:'156万', status:'connected', color: '#ff5002' },
    { name:'淘宝直播', icon:'🛒', id:'未绑定', fans:'--', status:'disconnected', color: '#ff6a00' },
    { name:'京东直播', icon:'💙', id:'未绑定', fans:'--', status:'disconnected', color: '#003087' },
  ];
  const c = document.getElementById('page-container');
  c.innerHTML = `
    <div class="page-header">
      <div>
        <div class="page-title">账号绑定</div>
        <div class="page-subtitle">单点登录，统一管理多平台账号</div>
      </div>
    </div>
    <div class="grid grid-3" style="margin-bottom:24px">
      ${platforms.map(p => `
        <div class="card" style="display:flex;align-items:center;gap:14px">
          <div style="width:48px;height:48px;border-radius:12px;background:${p.color}22;display:flex;align-items:center;justify-content:center;font-size:26px;flex-shrink:0">${p.icon}</div>
          <div style="flex:1">
            <div style="font-size:14px;font-weight:700">${p.name}</div>
            <div style="font-size:12px;color:var(--text2);margin-top:2px">${p.status==='connected'?p.id:'未绑定'}</div>
            ${p.status==='connected'?`<div style="font-size:12px;color:var(--accent2);margin-top:2px">粉丝 ${p.fans}</div>`:''}
          </div>
          ${p.status==='connected'
            ? `<span class="tag tag-done">已连接</span>`
            : `<button class="btn btn-primary" style="padding:6px 14px;font-size:12px" onclick="alert('请前往${p.name}APP授权绑定')">绑定</button>`}
        </div>
      `).join('')}
    </div>
    <div class="card">
      <div class="card-title">🔐 单点登录配置</div>
      <div style="font-size:13px;color:var(--text2);margin-bottom:16px">通过联通统一认证，一次登录同步所有平台账号状态</div>
      <div class="form-row"><div class="form-label">统一账号</div><input class="form-control" value="zhang@unicom.live" /></div>
      <div class="form-row"><div class="form-label">认证方式</div>
        <select class="form-control"><option>手机号+验证码</option><option>微信扫码</option><option>企业微信</option></select>
      </div>
      <button class="btn btn-primary" style="margin-top:8px" onclick="alert('单点登录配置已保存')">保存配置</button>
    </div>
  `;
}

// ===================== 客户管理 =====================
function renderCustomers() {
  const customers = [
    { name:'星耀MCN机构', type:'MCN机构', anchor:8, gmv:'1,285万', level:'金牌', status:'active' },
    { name:'张小明（个人主播）', type:'个人主播', anchor:1, gmv:'56万', level:'银牌', status:'active' },
    { name:'好味道食品旗舰店', type:'商家带货', anchor:3, gmv:'328万', level:'金牌', status:'active' },
    { name:'美妆集合公会', type:'MCN机构', anchor:15, gmv:'2,140万', level:'钻石', status:'active' },
    { name:'李大妈（素人主播）', type:'个人主播', anchor:1, gmv:'12万', level:'普通', status:'pending' },
  ];
  const levelColor = { '钻石':'#0ea5e9', '金牌':'#ffa726', '银牌':'#8892b0', '普通':'#4a5568' };
  const c = document.getElementById('page-container');
  c.innerHTML = `
    <div class="page-header">
      <div>
        <div class="page-title">客户管理</div>
        <div class="page-subtitle">管理MCN机构、商家、个人主播客户</div>
      </div>
      <button class="btn btn-primary">＋ 新增客户</button>
    </div>
    <div class="grid grid-4" style="margin-bottom:20px">
      <div class="stat-card purple"><div class="stat-value">5</div><div class="stat-label">MCN机构</div></div>
      <div class="stat-card orange"><div class="stat-value">18</div><div class="stat-label">商家带货</div></div>
      <div class="stat-card green"><div class="stat-value">47</div><div class="stat-label">个人主播</div></div>
      <div class="stat-card red"><div class="stat-value">70</div><div class="stat-label">总客户数 (目标100)</div></div>
    </div>
    <div class="card">
      <div class="card-title" style="margin-bottom:16px">客户列表</div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>客户名称</th><th>类型</th><th>主播数</th><th>累计GMV</th><th>客户等级</th><th>状态</th><th>操作</th></tr></thead>
          <tbody>
            ${customers.map(cu => `
              <tr>
                <td style="font-weight:600">${cu.name}</td>
                <td><span class="tag tag-pending">${cu.type}</span></td>
                <td>${cu.anchor}</td>
                <td style="color:var(--accent);font-weight:700">¥${cu.gmv}</td>
                <td><span style="color:${levelColor[cu.level]};font-weight:700">★ ${cu.level}</span></td>
                <td><span class="tag ${cu.status==='active'?'tag-done':'tag-ready'}">${cu.status==='active'?'合作中':'待签约'}</span></td>
                <td>
                  <div style="display:flex;gap:6px">
                    <button class="btn btn-outline" style="padding:4px 10px;font-size:12px">详情</button>
                    <button class="btn btn-outline" style="padding:4px 10px;font-size:12px" onclick="renderPage('sms')">发短信</button>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// ===================== 工具函数 =====================
function openModal() {
  document.getElementById('modal-overlay').classList.add('show');
}
function closeModal() {
  document.getElementById('modal-overlay').classList.remove('show');
}
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}
function showNotifications() {
  document.getElementById('notification-panel').classList.toggle('show');
}
function closeNotifications() {
  document.getElementById('notification-panel').classList.remove('show');
}
