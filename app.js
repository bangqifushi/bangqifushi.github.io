// 上海邦旗服饰有限公司 (BUNKEY) — 潮牌织唛·绣花双核交互引擎
// 融合 UI Layouts · SmoothUI · CanvasUI · scroll-craft 核心交互范式
(function () {
  const DATA = window.BUNKEY_DATA;
  if (!DATA) return;

  const isMobileViewport = () => window.innerWidth <= 768;
  const isDesktopTrack = () => window.innerWidth >= 1024;

  // Smart WebP tier resolver (supports assets/img, samples, catalog, street!)
  function imgTier(path, tier = 'hd') {
    if (!path || !path.startsWith('assets/') || path.endsWith('.png') || path.endsWith('.svg') || path.includes('assets/opt/')) {
      return path;
    }
    const m = path.match(/^assets\/(img|samples|catalog|street)\/(.+)\.(jpe?g|webp)$/i);
    if (!m) return path;
    return `assets/opt/${tier}/${m[1]}__${m[2]}.webp`;
  }

  function applyImgSrc(el, rawPath, tier = 'hd') {
    if (!el || !rawPath) return;
    el.dataset.fallback = rawPath;
    el.onerror = () => {
      if (!el.dataset.retried) {
        el.dataset.retried = '1';
        el.src = rawPath;
      }
    };
    el.src = imgTier(rawPath, tier);
  }

  // Register Service Worker for fast repeat mobile visits
  if ('serviceWorker' in navigator && /^https?:$/i.test(location.protocol)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  const I18N = {
    zh: {
      navBrands: '品牌',
      navWoven: '织唛',
      navEmb: '绣花',
      navAnatomy: '拆解',
      navCatalog: '配套样卡',
      navAbout: '关于',
      navProcess: '定制品控',
      navContact: '联系我们',
      navBrandsFull: '合作品牌 (23)',
      navWovenFull: '织唛牌与织章中心',
      navEmbFull: '绣花标与裁片直绣中心',
      navAnatomyFull: '潮牌整衣 6 部位拆解',
      navCatalogFull: '配套辅料电子样卡库',
      navAboutFull: '关于上海邦旗',
      btnInquiry: '询盘打样',
      btnInquiryPicked: '已选 {n} 项 · 询盘',
      heroTitleHtml:
        '<span class="accent-line"><span class="accent-inner">把一枚织唛与绣花，</span></span><br>' +
        '<span class="accent-line"><span class="accent-inner" style="animation-delay:0.1s">做到<span class="accent-blue">潮牌级</span>。</span></span>',
      heroLead: '上海邦旗服饰（BUNKEY）始于 2006 年，核心生产力聚焦「织唛牌 / 织章」与「绣花标 / 裁片直绣」两大拳头板块，深度服务潮牌、青年服饰与正版 IP 联名；拉头、绳扣、织带、胶章皮牌与金属四合扣同步配套配齐。',
      heroCta1: '直看织唛 & 绣花核心',
      heroCta2: '配套辅料电子样卡库',
      hs1u: '年',
      hs1l: '始于 2006 · 上海源头',
      hs2v: '织唛 + 绣花',
      hs2l: '两大核心主打生产力',
      hs3l: '代表潮牌与 IP 合作经验',
      heroPause: '暂停背景动态',
      heroPlay: '播放背景动态',
      brandsTitle: '服务与配套合作品牌',
      brandsDesc: '涵盖国际一线潮牌、先锋时装、专业运动机能及知名文娱 IP，直接常驻原色展示；鼠标悬停可暂停滚动，或一键展开全部 23 枚品牌矩阵。',
      expandBrands: '展开全部 23 品牌矩阵',
      collapseBrands: '收起为双轨跑马灯',
      bfAll: '全部 (23)',
      bfStreet: '国际与国潮潮牌',
      bfDesigner: '先锋时装与学院',
      bfOutdoor: '运动机能',
      bfIp: '文娱 IP 与主理',
      brandsDisclaimer: '注：以上展示为本公司过往通过直接合作或授权成衣工厂 / 贸易供应链参与辅料打样与配套服务的代表品牌；相关商标版权归原品牌方所有，本公司仅承接正规授权定制，绝不对外售卖任何品牌现货。',
      wovenTitle: '主打核心一 · 织唛牌与织章中心',
      wovenDesc: '从领口暗花提花主唛、梯形斜角折边、外露大背标到分体双段旗标与反光丝织唛——把光标或手指移到大图上即可用玻璃放大镜逐根查验纱线密度。',
      wovenCta: '咨询织唛牌定制打样',
      loupeHint: '移动光标 / 手指按住拖动，开启 2.4× 玻璃放大镜看纱线',
      flashBtn: '闪光灯看反光丝',
      flashBtnOn: '退出闪光灯模式',
      embTitle: '主打核心二 · 绣花标与裁片直绣中心',
      embDesc: '覆盖多色渐变动漫人物满针直绣、3D 发泡立体绣、毛巾雪尼尔、锁链盘带、印绣结合与魔术贴可拆卸异形章。划过左侧雾面玻璃亲手拭开看针脚细节。',
      embCta: '咨询绣花章 / 直绣打版',
      frostHint: '在雾面玻璃上滑动擦除，实时揭示底层立体针脚',
      frostClear: '全部揭开',
      frostReset: '重新起雾',
      wsTitle: '进口 Barudan 巴鲁丹多头精密绣花产线实拍',
      wsDesc: '稳定支撑高密平绣、多色渐变人物大幅直绣与批次返单一致性',
      barudanWatchBtn: '观看车间作业实拍',
      anatTitle: '潮牌整衣 6 大核心部位拆解',
      anatDesc: '自动平滑循环横滚，一次看懂一件年轻潮牌如何用织唛与绣花做出层次溢价；悬停或轻触即可停下来查看详情并加入询盘清单。',
      anatPause: '暂停滚动',
      anatResume: '继续滚动',
      anatPickBtn: '加入此部位方案',
      anatPickedBtn: '已加入清单 ✓',
      catTitle: '电子样卡库 & 原厂电子档案',
      catDesc: '主营织唛绣花成套方案领衔，完整开放 34 张合作方授权原厂电子档案板卡（SL-001SF–294SF 绳扣、四合扣、五金撞钉、纽扣与腰带扣）；悬停卡片缩略图即可即时切换多视角，点击板卡支持高清放大对号报样。',
      openShortlist: '查看已选清单',
      modeSuites: '精选潮牌套卡',
      modeBoards: '原厂电子档案板卡',
      coreBadge: '核心主打',
      teaserTitle: '直翻 34 张合作方原厂电子档案实物板卡',
      teaserDesc: '涵盖绳扣 SL-001SF–294SF 全 12 板、四合扣 4 板、五金撞钉 3 板、塑胶配件 2 板、天然纽扣 6 板与腰带/牛角扣 7 板，点击任意板卡即可高清缩放核对编号。',
      teaserBtn: '打开全部 34 张原厂电子档案 →',
      fAll: '全部套卡 (12)',
      fLabel: '织唛·绣花·织带',
      fCord: '绳扣塑胶 (294款+)',
      fMetal: '四合扣与五金',
      fButton: '纽扣与风衣扣',
      bfBAll: '全部板卡 (34)',
      bfBCord: '绳扣 SL-001–294 (12)',
      bfBSnap: '四合扣 (4)',
      bfBMetal: '五金撞钉 (3)',
      bfBPlastic: '塑胶配件 (2)',
      bfBButton: '纽扣 (6)',
      bfBBuckle: '腰带/牛角扣 (7)',
      viewBoard: '放大看板卡',
      addBoard: '选此板卡',
      pickedBoard: '已选 ✓',
      lbZoom: '放大 2×',
      lbZoomReset: '还原 1×',
      searchPlaceholder: '搜编号或品类，如 SL-001、四合扣',
      viewsUnit: '个视角',
      viewDetails: '多视角看样',
      addShortlist: '加入选样',
      pickedShortlist: '已加入 ✓',
      studioInquireNow: '携带此样卡立即询盘',
      swipeHint: '左右滑动切换视角',
      emptySearch: '没有找到匹配的样卡编号，请尝试清空搜索词或切换筛选。',
      specCodes: '原厂编号与归档',
      specMaterial: '基础材质',
      specFinish: '常规与定制工艺色系',
      specApp: '典型适用成衣',
      procTitle: '从一张设计稿，到一套成衣辅料交付',
      procDesc: '六步标准化定制工作流配合四级品控核验，每一批大货都以客户签字确认样作为唯一执行基准。',
      st1: '需求对接',
      st2: '选型配色',
      st3: '打样封样',
      st4: '源头排产',
      st5: '四级质检',
      st6: '分装直达',
      p1t: '来图 / 来样需求对接',
      p1d: '提供矢量稿（AI / PDF）、样衣照片或实物样件，明确成衣部位、折法与交期节点。',
      p2t: '纱线绣线与色号匹配',
      p2d: '精准匹配 Pantone 色卡、提花纱线密度、反光丝/金银丝及配套扣具电镀方案。',
      p3t: '电脑打版与封样确认',
      p3d: '安排织样 / 绣样寄送，对字体锐度、渐变层次、手感和切边柔顺度签字封样。',
      p4t: '多头精密排产制造',
      p4d: '高密织唛机台与进口 Barudan 绣花产线协同排产，关键进度透明同步保障发售期。',
      p5t: '四级品质全检核验',
      p5d: '严格执行来料检、产前封样、过程巡检与成品全检，严控批次色差、跳针与毛边。',
      p6t: '分色分码精准交付',
      p6d: '按色号、尺码与款号清晰分装，直达国内成衣厂或外贸客户指定拼箱仓库。',
      qcTitle: '四级品控与品牌版权守护',
      qcDesc: '可配合国内外客户目标市场要求安排环保及物理性能检测（OEKO-TEX 等国际认证持续推进中）。',
      q1t: '同批次色差严控',
      q1d: '纱线、绣线与电镀对照确认样核色，保证整衣色调统一',
      q2t: '耐水洗与防脱色方案',
      q2d: '按潮牌水洗与童装出口需求提供高牢度环保材料及过检针五金',
      q3t: 'IP 与专属商标保密',
      q3d: '未发售联名稿件与品牌模具专人建档，绝不对外售卖侵权现货',
      q4t: '支持小单快返与大货',
      q4d: '兼顾新锐主理人小批打样首发与成熟品牌批量返单',
      aboutTitle: '二十年深耕，专注潮牌辅料源头',
      aboutLead: '从 2006 年创立至今，上海邦旗服饰有限公司（BUNKEY）始终相信「完美源于细节」，用稳定交付陪伴年轻品牌成长。',
      aboutBookBtn: '预约上海七宝展厅看样 →',
      kpi1Unit: '年',
      kpi1Title: '2006 创立 · 源头积淀',
      kpi1Sub: '专注潮牌与青年服饰辅料定制交付',
      kpi2Big: '织唛 × 绣花',
      kpi2Title: '两大核心主打生产力',
      kpi2Sub: '高密提花织唛机台 + Barudan 多头绣花产线',
      kpi3Big: '展厅 × 基地',
      kpi3Title: '研发看样与制造协同',
      kpi3Sub: '七宝国际 511 展厅对接 · 松江 A1 栋生产',
      atTab1: '01 品牌基因',
      atTab2: '02 潮牌配套',
      atTab3: '03 合规保密',
      at1Head: '把「织唛牌」与「绣花标」做到潮牌级锐度',
      at1Body: '上海邦旗服饰有限公司以上海万科七宝国际为研发接洽中心，依托松江基地及专业织唛、绣花产线协同制造，把「高密织唛牌 / 织章」与「精密绣花标 / 裁片直绣」打磨成最核心的生产力。',
      at2Head: '一站式同步配齐整衣辅料，告别多头找厂色差',
      at2Body: '围绕潮牌、街头与正版 IP 联名服饰的快节奏开发需求，我们为合作方一站配齐胶章皮牌、领口压条织带、拉头拉片、294 款绳扣塑胶及炫彩/常规四合扣，同批次统筹配色大幅压缩打样周期。',
      at3Head: '四级品控、环保合规与未发售联名严密保密',
      at3Body: '支持目标市场环保与物理性能第三方检测（OEKO-TEX 等国际认证推进中）；对所有未发售 IP 联名稿件与品牌专属模具专人建档，严格承接正规授权定制，绝不对外售卖侵权现货。',
      copyAddr: '复制地址',
      toastAddrCopied: '地址已复制，可直接粘贴导航或发送同事',
      hl2k: '上海办公与展厅看样',
      hl2v: '上海市新龙路 1333 弄万科七宝国际 9 幢 511 室（靠中春路）',
      hl3k: '松江制造基地',
      hl3v: '上海市松江区新松路 5 号 A1 栋 · 专业产线协同',
      sc1Short: '打样台',
      sc2Short: '办公中心',
      sc3Short: '511 展厅',
      galCap1: '研发打样台 · 潮牌织唛标、3D 绣花章与丝光绣线配色打样',
      galCap2: '上海办公中心 · 万科七宝国际 9 幢',
      galCap3: 'BUNKEY 展厅与客户接洽处 · 511 室',
      footerBrand: '上海邦旗服饰有限公司',
      fkContact: '业务负责人',
      fvPerson: '施红',
      fkPhone: '手机 / 业务直线',
      fkEmail: '商务邮箱',
      fkWeb: '官方网站 / QQ',
      fkOffice: '上海办公与展厅地址',
      fvOffice: '上海市新龙路 1333 弄万科七宝国际 9 幢 511 室（靠中春路）',
      fkFactory: '制造基地地址',
      fvFactory: '上海市松江区新松路 5 号 A1 栋',
      qrTitle: '微信扫码 · 直连业务负责人施红',
      qrSub: '发送设计稿、样衣图或样卡编号，快速打版核价',
      footerCopy: '© 2026 上海邦旗服饰有限公司 (BUNKEY) · 始于 2006，专注潮牌织唛与绣花源头制造',
      footerNote: '注：展示图含原创潮牌工艺视觉示意与原厂编号样卡，最终大货以客户签字确认样为准',
      filmSub: '产线现场实拍',
      filmTitle: 'Barudan 巴鲁丹多头绣花产线作业实拍',
      drawerTitle: '定制询盘与选样清单',
      pickedLabel: '已选工艺部位与配套样卡',
      emptyPicked: '暂未勾选工艺或样卡，可直接填写需求或点击任意卡片加入。',
      fCompany: '公司 / 品牌名称',
      fContact: '联系人与手机 / 微信',
      fQty: '预计打样 / 采购量级',
      fNote: '工艺、折法、背衬或交期补充',
      drawerQrTitle: '复制清单后，微信扫码直发施红',
      drawerQrSub: '电话 139 1740 7775 · 邮箱 shihong2315@sina.com',
      copyRfq: '一键复制微信询盘单',
      emailRfq: '发送邮件',
      toastCopied: '已复制定制询盘单，可直接微信粘贴发送给施红',
      toastAdded: '已加入询盘清单',
      toastRemoved: '已从清单移除',
    },
    en: {
      navBrands: 'Brands',
      navWoven: 'Labels',
      navEmb: 'Embroidery',
      navAnatomy: 'Anatomy',
      navCatalog: 'Archive',
      navAbout: 'About',
      navProcess: 'QC',
      navContact: 'Contact',
      navBrandsFull: 'Clients (23)',
      navWovenFull: 'Woven Labels & Patches',
      navEmbFull: 'Embroidery & Panel Stitch',
      navAnatomyFull: '6-Point Garment Anatomy',
      navCatalogFull: 'Supporting Trim Archive',
      navAboutFull: 'About BUNKEY',
      btnInquiry: 'Inquire',
      btnInquiryPicked: '{n} Selected · RFQ',
      heroTitleHtml:
        '<span class="accent-line"><span class="accent-inner">Woven Labels &amp; Embroidery</span></span><br>' +
        '<span class="accent-line"><span class="accent-inner" style="animation-delay:0.1s">Built for <span class="accent-blue">Streetwear</span>.</span></span>',
      heroLead: 'Founded in Shanghai in 2006, BUNKEY focuses core production on high-density woven labels and multi-head embroidery for streetwear, youth labels, and licensed IP collabs—backed by turnkey cord locks, webbing, badges, and metal hardware.',
      heroCta1: 'Explore Labels & Embroidery',
      heroCta2: 'Supporting Trim Archive',
      hs1u: ' Yrs',
      hs1l: 'Est. 2006 · Shanghai',
      hs2v: 'Labels + Emb',
      hs2l: 'Core Production Pillars',
      hs3l: 'Streetwear & IP Clients',
      heroPause: 'Pause Film',
      heroPlay: 'Play Film',
      brandsTitle: 'Selected Brands & Supply Experience',
      brandsDesc: 'Direct and authorized supply engagements across global streetwear, avant-garde fashion, technical sport, and major IP labels—shown in full color. Hover to pause or expand the full 23-brand grid.',
      expandBrands: 'Expand All 23 Brands',
      collapseBrands: 'Collapse to Marquee',
      bfAll: 'All (23)',
      bfStreet: 'Streetwear',
      bfDesigner: 'Designer & Varsity',
      bfOutdoor: 'Sport & Tech',
      bfIp: 'IP & Independent',
      brandsDisclaimer: 'Note: Brands shown represent past sampling and supply engagements via direct or authorized apparel supply chains. All trademarks belong to their respective owners; authorized custom orders only.',
      wovenTitle: 'Core Pillar 01 · Woven Labels & Patches',
      wovenDesc: 'From tonal damask neck tags, trapezoid mitre folds, and exposed back patches to split pocket flags and reflective lurex—hover or drag across the image to inspect yarn density at 2.4×.',
      wovenCta: 'Inquire on Woven Labels',
      loupeHint: 'Hover or drag to inspect warp/weft yarn at 2.4×',
      flashBtn: 'Flash Test · Reflective',
      flashBtnOn: 'Exit Flash Mode',
      embTitle: 'Core Pillar 02 · Embroidery & Direct Panel',
      embDesc: 'Oversized multi-color gradient panel embroidery, 3D foam puff, chenille, chain-stitch, sublimation hybrid patches, and modular Velcro badges. Swipe across the frosted glass to reveal stitches.',
      embCta: 'Inquire on Embroidery',
      frostHint: 'Swipe across the frosted glass to reveal stitch relief',
      frostClear: 'Reveal All',
      frostReset: 'Re-Frost',
      wsTitle: 'Imported Barudan Multi-Head Embroidery Line',
      wsDesc: 'Built for dense satin stitch, multi-color gradient backs, and consistent repeat drops',
      barudanWatchBtn: 'Watch Workshop Clip',
      anatTitle: '6-Point Streetwear Garment Anatomy',
      anatDesc: 'Glides smoothly in an endless loop so every placement stands out; hover or tap any card to pause and shortlist it.',
      anatPause: 'Pause Loop',
      anatResume: 'Resume Loop',
      anatPickBtn: 'Add to Brief',
      anatPickedBtn: 'Shortlisted ✓',
      catTitle: 'Sample Archive & 34 Real Factory Boards',
      catDesc: 'Flagship streetwear woven & embroidery suites paired with all 34 authorized factory archive boards (SL-001SF–294SF cord locks, snaps, rivets, buttons & buckles). Hover thumbnails for instant angle previews.',
      openShortlist: 'Shortlist',
      modeSuites: 'Streetwear Suites',
      modeBoards: 'Real Factory Boards',
      coreBadge: 'Core Pillar',
      teaserTitle: 'Browse All 34 Real Partner Electronic Archive Boards',
      teaserDesc: 'Includes 12 SL-001SF–294SF cord-lock boards, 4 snap boards, 3 rivet/hardware boards, 2 plastic cards, 6 button boards & 7 buckle/toggle boards—tap any sheet to zoom 2× and cite exact codes.',
      teaserBtn: 'Open All 34 Factory Boards →',
      fAll: 'All Suites (12)',
      fLabel: 'Labels, Emb & Webbing',
      fCord: 'Cord Locks (294+)',
      fMetal: 'Snaps & Hardware',
      fButton: 'Buttons & Buckles',
      bfBAll: 'All Boards (34)',
      bfBCord: 'Cord Locks (12)',
      bfBSnap: 'Snaps (4)',
      bfBMetal: 'Rivets & Metal (3)',
      bfBPlastic: 'Plastic (2)',
      bfBButton: 'Buttons (6)',
      bfBBuckle: 'Buckles & Toggles (7)',
      viewBoard: 'Zoom Board',
      addBoard: 'Add Board',
      pickedBoard: 'Added ✓',
      lbZoom: 'Zoom 2×',
      lbZoomReset: 'Fit 1×',
      searchPlaceholder: 'Search code or trim, e.g. SL-001, snap...',
      viewsUnit: ' Views',
      viewDetails: 'Inspect Angles',
      addShortlist: 'Add',
      pickedShortlist: 'Added ✓',
      studioInquireNow: 'Inquire with This Board',
      swipeHint: 'Swipe left or right',
      emptySearch: 'No matching sample boards found.',
      specCodes: 'Factory Codes',
      specMaterial: 'Materials',
      specFinish: 'Finishes',
      specApp: 'Applications',
      procTitle: 'From Vector Artwork to Garment-Ready Delivery',
      procDesc: 'A disciplined 6-step workflow and 4-stage inspection anchored to your signed confirmation sample.',
      st1: 'Brief',
      st2: 'Match',
      st3: 'Sample',
      st4: 'Produce',
      st5: 'QC',
      st6: 'Ship',
      p1t: 'Artwork & Spec Brief',
      p1d: 'Share AI/PDF vectors, reference garments, placement zones, fold types, and target launch dates.',
      p2t: 'Yarn, Thread & Color Match',
      p2d: 'Pantone matching across damask yarns, reflective lurex, embroidery thread, and complementary plating.',
      p3t: 'Digitizing & Sample Sign-Off',
      p3d: 'Physical woven/embroidered prototypes shipped for sharpness, drape, and soft-edge approval.',
      p4t: 'Precision Line Scheduling',
      p4d: 'High-density looms and multi-head Barudan lines synchronized with transparent milestones.',
      p5t: '4-Stage Quality Inspection',
      p5d: 'Incoming check, pre-prod seal, inline checks, and final batch inspection for color and stitch fidelity.',
      p6t: 'SKU-Sorted Dispatch',
      p6d: 'Packed cleanly by colorway and size for direct delivery to your garment factory or forwarder.',
      qcTitle: '4-Stage QC & Brand IP Confidentiality',
      qcDesc: 'Third-party lab testing available on request (OEKO-TEX certification in progress).',
      q1t: 'Zero Batch Drift',
      q1d: 'Yarns, threads, and plating matched directly against signed master swatches',
      q2t: 'Wash & Durability Ready',
      q2d: 'Colorfast yarns and needle-detector compliant trims for streetwear & export',
      q3t: 'Strict IP Protection',
      q3d: 'Unreleased collabs and brand tooling stay strictly confidential—zero stock resold',
      q4t: 'Drop-Agile MOQs',
      q4d: 'Flexible for debut drops and reliable for repeat bulk replenishment',
      aboutTitle: '20 Years of Streetwear Trim Craft in Shanghai',
      aboutLead: 'Since 2006, BUNKEY has delivered on one promise: "Perfection Lies in Every Detail."',
      aboutBookBtn: 'Book a Showroom Visit →',
      kpi1Unit: ' Yrs',
      kpi1Title: 'Est. 2006 · Direct Source',
      kpi1Sub: 'Focused on streetwear & youth apparel trims',
      kpi2Big: 'Labels × Emb',
      kpi2Title: 'Dual Core Production',
      kpi2Sub: 'HD damask looms + Barudan multi-head lines',
      kpi3Big: 'Studio × Plant',
      kpi3Title: 'Sampling & Manufacturing Sync',
      kpi3Sub: 'Qibao Showroom 511 · Songjiang Bldg. A1',
      atTab1: '01 DNA',
      atTab2: '02 Full BOM',
      atTab3: '03 Compliance',
      at1Head: 'Streetwear-Grade Precision in Woven Labels & Embroidery',
      at1Body: 'Headquartered at Vanke Qibao International in Shanghai with our Songjiang production base, BUNKEY sharpens core manufacturing around high-density woven labels/patches and multi-head embroidery.',
      at2Head: 'One-Stop Trim Matching Without Multi-Vendor Drift',
      at2Body: 'To match fast-moving streetwear & IP collab drops, we coordinate silicone/leather badges, herringbone neck tapes, pullers, 294 cord locks, and metal snaps under unified color matching.',
      at3Head: '4-Stage QC, Eco Materials & Strict IP Confidentiality',
      at3Body: 'Third-party lab testing supported on request (OEKO-TEX certification in progress). Unreleased IP collabs and brand molds are strictly archived—authorized custom runs only, zero stock resold.',
      copyAddr: 'Copy',
      toastAddrCopied: 'Address copied to clipboard',
      hl2k: 'Shanghai Showroom',
      hl2v: 'Room 511, Bldg. 9, Vanke Qibao International, Lane 1333 Xinlong Rd.',
      hl3k: 'Songjiang Production Base',
      hl3v: 'Bldg. A1, No. 5 Xinsong Rd., Songjiang District, Shanghai',
      sc1Short: 'Atelier',
      sc2Short: 'HQ',
      sc3Short: 'Room 511',
      galCap1: 'Sampling Desk · Streetwear woven labels, 3D patches & embroidery threads',
      galCap2: 'Shanghai Office · Vanke Qibao International Bldg. 9',
      galCap3: 'BUNKEY Client Showroom · Room 511',
      footerBrand: 'Shanghai Bangqi Clothing Co., Ltd.',
      fkContact: 'Sales Director',
      fvPerson: 'Shi Hong',
      fkPhone: 'Direct Phone / WeChat',
      fkEmail: 'Email',
      fkWeb: 'Website / QQ',
      fkOffice: 'Shanghai Office & Showroom',
      fvOffice: 'Room 511, Bldg. 9, Vanke Qibao International, Lane 1333 Xinlong Rd., Shanghai',
      fkFactory: 'Production Address',
      fvFactory: 'Bldg. A1, No. 5 Xinsong Rd., Songjiang District, Shanghai',
      qrTitle: 'Scan WeChat · Direct to Shi Hong',
      qrSub: 'Send vector art, garment photos, or codes for fast sampling',
      footerCopy: '© 2026 Shanghai Bangqi Clothing Co., Ltd. (BUNKEY) · Est. 2006',
      footerNote: 'Original streetwear craft visuals paired with factory sample boards; bulk matches signed samples.',
      filmSub: 'Factory Floor Clip',
      filmTitle: 'Barudan Multi-Head Embroidery Line',
      drawerTitle: 'Inquiry & Sample Shortlist',
      pickedLabel: 'Selected Crafts & Sample Boards',
      emptyPicked: 'No items selected yet—tap any card or enter your project details below.',
      fCompany: 'Company / Brand',
      fContact: 'Contact & Phone / WeChat',
      fQty: 'Estimated Volume',
      fNote: 'Fold, backing, Pantone, or launch timeline',
      drawerQrTitle: 'Copy brief & scan WeChat to send to Shi Hong',
      drawerQrSub: 'Tel +86 139 1740 7775 · shihong2315@sina.com',
      copyRfq: 'Copy Brief for WeChat',
      emailRfq: 'Send Email',
      toastCopied: 'Brief copied—paste directly to Shi Hong on WeChat!',
      toastAdded: 'Added to brief',
      toastRemoved: 'Removed from brief',
    },
  };

  let lang = 'zh';
  let activeBrandCat = 'all';
  let activeFilter = 'all';
  let activeCatMode = 'suites';
  let activeBoardFilter = 'all';
  let currentBoardIdx = 0;
  let searchQuery = '';
  let picked = new Map();
  let currentModalSample = null;
  let currentModalAngleIdx = 0;
  let wovenActiveIdx = 0;
  let flashOn = false;
  let embDeckIdx = 0;
  let heroUserPaused = false;
  let anatPaused = false;
  let frostCleared = false;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const t = (k) => (I18N[lang] && I18N[lang][k]) || I18N.zh[k] || '';

  function showToast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), 2500);
  }

  /* ================= 1. HERO MARQUEE + ADAPTIVE VIDEO ================= */
  function renderHeroMarquee() {
    const items = lang === 'zh'
      ? ['高密提花织唛', '暗花同色底', '梯形斜角折边', '外露微字背标', '反光丝织唛', '3D 立体发泡绣', '多色渐变人物直绣', '毛巾雪尼尔绣', '印绣结合写真章', '魔术贴可拆卸章', 'Barudan 进口多头产线', 'IP 正版联名定制']
      : ['HD DAMASK LABELS', 'TONAL JACQUARD', 'TRAPEZOID FOLD', 'EXPOSED BACK PATCH', 'REFLECTIVE LUREX', '3D PUFF STITCH', 'GRADIENT BACK PANEL', 'CHENILLE PATCH', 'PRINT + EMB HYBRID', 'VELCRO BADGES', 'BARUDAN MULTI-HEAD', 'LICENSED IP COLLABS'];
    const html = items.map((s) => `<span class="marquee-item"><span class="marquee-dot"></span>${s}</span>`).join('');
    $('#hero-marquee').innerHTML = html + html;
  }

  function attachAdaptiveVideo(v) {
    if (!v || v.dataset.attached === '1') return;
    v.dataset.attached = '1';
    const src = isMobileViewport() ? v.dataset.srcMobile : v.dataset.srcDesktop;
    if (!src) return;
    v.muted = true;
    v.playsInline = true;
    v.src = src;
    v.load();
    v.addEventListener('playing', () => v.classList.add('is-playing'), { once: true });
    v.play().catch(() => {});
  }

  function initHeroVideo() {
    const hv = $('#hero-video');
    if (!isMobileViewport()) {
      attachAdaptiveVideo(hv);
    } else {
      setTimeout(() => attachAdaptiveVideo(hv), 350);
    }

    const toggle = $('#hero-play-toggle');
    const icon = $('#hero-play-icon');
    const lbl = $('#hero-play-label');
    const syncBtn = () => {
      const paused = hv.paused;
      toggle.setAttribute('aria-pressed', String(paused));
      lbl.textContent = paused ? t('heroPlay') : t('heroPause');
      icon.innerHTML = paused
        ? '<svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>'
        : '<svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
    };
    toggle.addEventListener('click', () => {
      attachAdaptiveVideo(hv);
      if (hv.paused) { heroUserPaused = false; hv.play().catch(() => {}); }
      else { heroUserPaused = true; hv.pause(); }
      syncBtn();
    });
    hv.addEventListener('play', syncBtn);
    hv.addEventListener('pause', syncBtn);

    document.addEventListener('WeixinJSBridgeReady', () => { if (!heroUserPaused) hv.play().catch(() => {}); }, false);
  }

  /* ================= 2. DYNAMIC ISLAND THEME & SCROLL SPY ================= */
  function initDynamicIsland() {
    const island = $('#dynamic-island');
    const navLinks = $$('#island-nav a');
    const sections = $$('main > section[id], footer[id]');

    const updateIsland = () => {
      const y = 42; // check element behind floating pill
      let activeId = '';
      let isDark = true;
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= y && rect.bottom >= y) {
          activeId = sec.id;
          isDark = sec.dataset.theme === 'dark';
          break;
        }
      }
      island.classList.toggle('on-dark', isDark);
      navLinks.forEach((a) => a.classList.toggle('active', a.dataset.nav === activeId));
    };
    window.addEventListener('scroll', updateIsland, { passive: true });
    updateIsland();

    const menuBtn = $('#menu-toggle');
    const mNav = $('#mobile-nav');
    menuBtn.addEventListener('click', () => {
      const open = mNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    $$('a', mNav).forEach((a) => a.addEventListener('click', () => {
      mNav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }));
  }

  /* ================= 3. DUAL-TRACK BRAND MARQUEE + EXPANDABLE BENTO ================= */
  function brandCardHtml(b) {
    return `<div class="brand-tile" title="${b.name}">
      <div class="brand-logo-box"><img src="${b.img}" alt="${b.name}" loading="lazy" decoding="async"></div>
      <span class="brand-tile-meta">${lang === 'zh' ? b.tagCn : b.tagEn}</span>
    </div>`;
  }

  function renderBrands() {
    const list = DATA.brands || [];
    const half = Math.ceil(list.length / 2);
    const laneA = list.slice(0, half).map(brandCardHtml).join('');
    const laneB = list.slice(half).map(brandCardHtml).join('');
    $('#brand-lane-a').innerHTML = laneA + laneA;
    $('#brand-lane-b').innerHTML = laneB + laneB;

    const filtered = activeBrandCat === 'all' ? list : list.filter((b) => b.cat === activeBrandCat);
    $('#brand-wall-grid').innerHTML = filtered.map(brandCardHtml).join('');
  }

  /* ================= 4. CORE PILLAR 01: WOVEN LABELS (GLASS LOUPE + FLASH + STACK) ================= */
  function syncLoupeImage() {
    const p = DATA.wovenPillars[wovenActiveIdx] || DATA.wovenPillars[0];
    const baseImg = $('#loupe-base-img');
    const lens = $('#loupe-lens');
    const stage = $('#loupe-stage');

    const showFlash = flashOn && wovenActiveIdx === 0;
    const rawTarget = showFlash ? 'assets/street/woven_reflective_flash.jpg' : p.img;
    stage.classList.toggle('is-flash', showFlash);
    applyImgSrc(baseImg, rawTarget, isMobileViewport() ? 'card' : 'hd');
    lens.style.backgroundImage = `url("${imgTier(rawTarget, 'hd')}")`;
  }

  function renderWovenStack() {
    const wrap = $('#woven-stack-list');
    wrap.innerHTML = DATA.wovenPillars
      .map(
        (p, i) => `
      <article class="stack-card ${i === wovenActiveIdx ? 'is-active' : ''}" data-woven-idx="${i}" tabindex="0">
        <div class="stack-card-head">
          <h3>${lang === 'zh' ? p.titleCn : p.titleEn}</h3>
          <span class="stack-code tabular">${p.id}</span>
        </div>
        <p>${lang === 'zh' ? p.descCn : p.descEn}</p>
        <div class="chip-row">
          ${(lang === 'zh' ? p.chipsCn : p.chipsEn).map((c) => `<span class="dark-chip">${c}</span>`).join('')}
        </div>
      </article>`
      )
      .join('');

    $$('.stack-card', wrap).forEach((card) => {
      const activate = () => {
        const idx = Number(card.dataset.wovenIdx);
        if (idx !== wovenActiveIdx) {
          wovenActiveIdx = idx;
          if (idx !== 0 && flashOn) {
            flashOn = false;
            $('#flash-toggle').setAttribute('aria-pressed', 'false');
            $('#flash-toggle span').textContent = t('flashBtn');
          }
          $$('.stack-card', wrap).forEach((c) => c.classList.toggle('is-active', Number(c.dataset.wovenIdx) === idx));
          syncLoupeImage();
        }
      };
      card.addEventListener('click', activate);
      card.addEventListener('pointerenter', () => { if (!isMobileViewport()) activate(); });
    });
    syncLoupeImage();
  }

  function initGlassLoupe() {
    const stage = $('#loupe-stage');
    const lens = $('#loupe-lens');
    const zoom = 2.4;

    const moveLens = (clientX, clientY) => {
      const rect = stage.getBoundingClientRect();
      const x = Math.max(0, Math.min(rect.width, clientX - rect.left));
      const y = Math.max(0, Math.min(rect.height, clientY - rect.top));
      lens.style.left = `${x}px`;
      lens.style.top = `${y}px`;
      lens.style.backgroundSize = `${rect.width * zoom}px ${rect.height * zoom}px`;
      lens.style.backgroundPosition = `${-(x * zoom - 88)}px ${-(y * zoom - 88)}px`;
      stage.classList.add('is-inspecting');
    };

    stage.addEventListener('pointermove', (e) => moveLens(e.clientX, e.clientY));
    stage.addEventListener('pointerdown', (e) => moveLens(e.clientX, e.clientY));
    stage.addEventListener('pointerleave', () => stage.classList.remove('is-inspecting'));

    const fBtn = $('#flash-toggle');
    fBtn.addEventListener('click', () => {
      if (wovenActiveIdx !== 0) {
        wovenActiveIdx = 0;
        $$('.stack-card', $('#woven-stack-list')).forEach((c) => c.classList.toggle('is-active', Number(c.dataset.wovenIdx) === 0));
      }
      flashOn = !flashOn;
      fBtn.setAttribute('aria-pressed', String(flashOn));
      fBtn.querySelector('span').textContent = flashOn ? t('flashBtnOn') : t('flashBtn');
      stage.classList.remove('flash-firing');
      void stage.offsetWidth;
      if (flashOn) stage.classList.add('flash-firing');
      syncLoupeImage();
    });
  }

  /* ================= 5. CORE PILLAR 02: EMBROIDERY (CANVASUI FROST + CARD STACK) ================= */
  let frostCtx = null;

  function paintFrostOverlay() {
    const stage = $('#frost-stage');
    const canvas = $('#frost-canvas');
    if (!stage || !canvas) return;
    const rect = stage.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    frostCtx = canvas.getContext('2d');
    frostCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Clean translucent frosted glass veil (still lets silhouette peek through!)
    frostCtx.globalCompositeOperation = 'source-over';
    frostCtx.clearRect(0, 0, w, h);
    const grad = frostCtx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, 'rgba(218, 224, 234, 0.72)');
    grad.addColorStop(0.5, 'rgba(182, 192, 208, 0.68)');
    grad.addColorStop(1, 'rgba(155, 166, 185, 0.72)');
    frostCtx.fillStyle = grad;
    frostCtx.fillRect(0, 0, w, h);

    // Crisp Retina frosted pill label
    frostCtx.fillStyle = 'rgba(14, 16, 20, 0.78)';
    const pillW = Math.min(252, w * 0.7);
    const pillH = 38;
    const px = (w - pillW) / 2;
    const py = (h - pillH) / 2;
    frostCtx.beginPath();
    frostCtx.roundRect(px, py, pillW, pillH, 19);
    frostCtx.fill();
    frostCtx.fillStyle = '#FFFFFF';
    frostCtx.font = '700 13px "PingFang SC","Microsoft YaHei UI",sans-serif';
    frostCtx.textAlign = 'center';
    frostCtx.textBaseline = 'middle';
    frostCtx.fillText(lang === 'zh' ? '滑动拭开雾面 · 看立体针脚' : 'Swipe to clear frost & inspect', w / 2, h / 2 + 0.5);

    frostCleared = false;
    stage.classList.remove('is-cleared');
  }

  function wipeFrost(clientX, clientY) {
    if (!frostCtx || frostCleared) return;
    const canvas = $('#frost-canvas');
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    frostCtx.globalCompositeOperation = 'destination-out';
    const r = 68;
    const rg = frostCtx.createRadialGradient(x, y, 8, x, y, r);
    rg.addColorStop(0, 'rgba(0,0,0,1)');
    rg.addColorStop(0.65, 'rgba(0,0,0,0.85)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    frostCtx.fillStyle = rg;
    frostCtx.beginPath();
    frostCtx.arc(x, y, r, 0, Math.PI * 2);
    frostCtx.fill();
  }

  function initFrostStage() {
    const stage = $('#frost-stage');
    paintFrostOverlay();
    stage.addEventListener('pointermove', (e) => wipeFrost(e.clientX, e.clientY));
    stage.addEventListener('pointerdown', (e) => wipeFrost(e.clientX, e.clientY));
    $('#frost-clear-btn').addEventListener('click', () => {
      frostCleared = true;
      stage.classList.add('is-cleared');
    });
    $('#frost-reset-btn').addEventListener('click', () => paintFrostOverlay());
    window.addEventListener('resize', () => {
      if (!frostCleared) paintFrostOverlay();
    });
  }

  function renderEmbDeck() {
    const deck = $('#emb-card-deck');
    const pills = $('#emb-deck-pills');
    const total = DATA.embDeck.length;

    deck.innerHTML = DATA.embDeck
      .map((item, i) => {
        const diff = (i - embDeckIdx + total) % total;
        const cls = diff === 0 ? 'is-front' : diff === 1 ? 'is-next-1' : diff === 2 ? 'is-next-2' : 'is-hidden';
        return `<article class="deck-card ${cls}" data-deck-idx="${i}">
          <div>
            <div class="deck-thumb"><img src="${imgTier(item.img, 'card')}" alt="${lang === 'zh' ? item.titleCn : item.titleEn}" decoding="async"></div>
            <div style="display:flex; justify-content:space-between; align-items:baseline; gap:8px;">
              <h3>${lang === 'zh' ? item.titleCn : item.titleEn}</h3>
              <span style="font-size:0.74rem; font-weight:700; color:#7FB0FF;" class="tabular">${item.id}</span>
            </div>
            <p>${lang === 'zh' ? item.descCn : item.descEn}</p>
          </div>
          <div class="deck-spec">${lang === 'zh' ? item.specCn : item.specEn}</div>
        </article>`;
      })
      .join('');

    pills.innerHTML = DATA.embDeck
      .map((_, i) => `<button type="button" class="deck-dot tabular ${i === embDeckIdx ? 'active' : ''}" data-dot="${i}">${i + 1}</button>`)
      .join('');

    $$('.deck-dot', pills).forEach((b) => b.addEventListener('click', () => {
      embDeckIdx = Number(b.dataset.dot);
      syncEmbDeck();
    }));

    $$('.deck-card.is-front', deck).forEach((c) => {
      let sx = 0;
      c.addEventListener('touchstart', (e) => { if (e.touches[0]) sx = e.touches[0].clientX; }, { passive: true });
      c.addEventListener('touchend', (e) => {
        if (!e.changedTouches[0]) return;
        const dx = e.changedTouches[0].clientX - sx;
        if (Math.abs(dx) > 40) {
          embDeckIdx = dx < 0 ? (embDeckIdx + 1) % total : (embDeckIdx - 1 + total) % total;
          syncEmbDeck();
        }
      }, { passive: true });
      c.addEventListener('click', () => {
        embDeckIdx = (embDeckIdx + 1) % total;
        syncEmbDeck();
      });
    });

    const active = DATA.embDeck[embDeckIdx];
    applyImgSrc($('#frost-base-img'), active.img, isMobileViewport() ? 'card' : 'hd');
  }

  function syncEmbDeck() {
    renderEmbDeck();
    if (frostCleared) {
      $('#frost-stage').classList.add('is-cleared');
    }
  }

  /* ================= 6. AUTO-SCROLLING GARMENT ANATOMY MARQUEE ================= */
  function renderAnatomy() {
    const track = $('#anatomy-track');
    const buildCards = (dupSuffix) => DATA.anatomy
      .map((a) => {
        const isPicked = picked.has(a.id);
        return `<article class="anat-card" data-dup="${dupSuffix}">
          <div class="anat-img img-shell">
            <img src="${imgTier(a.img, isMobileViewport() ? 'card' : 'hd')}" alt="${lang === 'zh' ? a.titleCn : a.titleEn}" loading="lazy" decoding="async">
            <span class="anat-zone">${lang === 'zh' ? a.zoneCn : a.zoneEn}</span>
          </div>
          <div class="anat-body">
            <h3>${lang === 'zh' ? a.titleCn : a.titleEn}</h3>
            <p>${lang === 'zh' ? a.descCn : a.descEn}</p>
            <div class="anat-foot">
              <button type="button" class="sample-pick-btn ${isPicked ? 'picked' : ''}" style="width:100%;" data-pick-anat="${a.id}">
                ${isPicked ? t('anatPickedBtn') : t('anatPickBtn')}
              </button>
            </div>
          </div>
        </article>`;
      })
      .join('');
    // Duplicate seamlessly so the loop glides forever with zero jump
    track.innerHTML = buildCards('a') + buildCards('b');

    $$('[data-pick-anat]', track).forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = DATA.anatomy.find((x) => x.id === btn.dataset.pickAnat);
        if (!item) return;
        if (picked.has(item.id)) {
          picked.delete(item.id);
          showToast(`${t('toastRemoved')} (${item.id})`);
        } else {
          picked.set(item.id, lang === 'zh' ? item.refKey : `${item.id} ${item.titleEn}`);
          showToast(`${t('toastAdded')} (${item.id})`);
        }
        syncPickedUI();
      });
    });
  }

  function initHorizontalScrollAnatomy() {
    const vp = $('#anatomy-viewport');
    const pauseBtn = $('#anat-pause-btn');
    if (pauseBtn) {
      pauseBtn.addEventListener('click', () => {
        anatPaused = !anatPaused;
        vp.classList.toggle('is-paused', anatPaused);
        pauseBtn.setAttribute('aria-pressed', String(anatPaused));
        pauseBtn.textContent = anatPaused ? t('anatResume') : t('anatPause');
      });
    }
    vp.addEventListener('touchstart', () => vp.classList.add('is-paused'), { passive: true });
    vp.addEventListener('touchend', () => { if (!anatPaused) vp.classList.remove('is-paused'); }, { passive: true });
  }

  /* ================= 7. SPOTLIGHT BENTO SAMPLE ARCHIVE + 34 REAL BOARDS ================= */
  function bindCardSpotlight(container) {
    if (!window.matchMedia('(hover: hover)').matches) return;
    $$('.sample-card', container).forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--cx', `${((e.clientX - r.left) / r.width) * 100}%`);
        card.style.setProperty('--cy', `${((e.clientY - r.top) / r.height) * 100}%`);
      });
    });
  }

  function getFilteredSamples() {
    const q = searchQuery.trim().toLowerCase();
    return DATA.samples.filter((item) => {
      if (activeFilter !== 'all' && item.cat !== activeFilter) return false;
      if (!q) return true;
      return [item.id, item.codes, item.titleCn, item.titleEn, item.summaryCn, item.materialCn, item.appCn]
        .join(' ').toLowerCase().includes(q);
    });
  }

  function renderCatalog() {
    const grid = $('#catalog-grid');
    const items = getFilteredSamples();
    if (!items.length) {
      grid.innerHTML = `<div class="catalog-empty">${t('emptySearch')}</div>`;
      return;
    }

    grid.innerHTML = items
      .map((item) => {
        const isPicked = picked.has(item.id);
        const isFeat = Boolean(item.featured && activeFilter === 'all' && !searchQuery.trim());
        const title = lang === 'zh' ? item.titleCn : item.titleEn;
        const summary = lang === 'zh' ? item.summaryCn : item.summaryEn;
        const firstTab = lang === 'zh' ? item.gallery[0].tabCn : item.gallery[0].tabEn;
        const mini = item.gallery
          .slice(0, 5)
          .map((g, idx) => `<button type="button" class="mini-angle-thumb ${idx === 0 ? 'is-previewing' : ''}" data-open-sample="${item.id}" data-angle="${idx}" data-preview-src="${imgTier(g.img, isMobileViewport() ? 'card' : 'hd')}" data-preview-label="${lang === 'zh' ? g.tabCn : g.tabEn}" title="${lang === 'zh' ? g.tabCn : g.tabEn}">
            <img src="${imgTier(g.img, 'thumb')}" alt="${lang === 'zh' ? g.tabCn : g.tabEn}" loading="lazy" decoding="async">
          </button>`)
          .join('');
        return `<article class="sample-card ${isFeat ? 'is-featured' : ''}" data-card-id="${item.id}">
          <button type="button" class="sample-thumb img-shell ${isFeat ? 'dark-shell' : ''}" data-open-sample="${item.id}" data-angle="0" aria-label="${title}">
            <img class="card-main-img" src="${imgTier(item.cover, isMobileViewport() ? 'card' : 'hd')}" alt="${title}" loading="lazy" decoding="async">
            <div class="sample-top-pills">
              <span class="pill-code tabular ${isFeat ? 'is-core' : ''}">${isFeat ? t('coreBadge') + ' · ' + item.id : item.id}</span>
              <span class="pill-views tabular">${item.gallery.length}${t('viewsUnit')}</span>
            </div>
            <span class="sample-angle-caption">${firstTab}</span>
          </button>
          <div class="sample-mini-strip">${mini}</div>
          <div class="sample-body">
            <div class="sample-title">${title}</div>
            <div class="sample-codes tabular">${item.codes}</div>
            <p class="sample-summary">${summary}</p>
            <div class="sample-foot">
              <button type="button" class="sample-detail-btn" data-open-sample="${item.id}" data-angle="0">${t('viewDetails')}</button>
              <button type="button" class="sample-pick-btn ${isPicked ? 'picked' : ''}" data-pick-id="${item.id}">${isPicked ? t('pickedShortlist') : t('addShortlist')}</button>
            </div>
          </div>
        </article>`;
      })
      .join('');

    bindCardSpotlight(grid);
    // Live multi-angle hover preview right on the card!
    $$('.mini-angle-thumb', grid).forEach((tb) => {
      tb.addEventListener('pointerenter', () => {
        if (isMobileViewport()) return;
        const card = tb.closest('.sample-card');
        const mainImg = $('.card-main-img', card);
        const cap = $('.sample-angle-caption', card);
        if (mainImg) mainImg.src = tb.dataset.previewSrc;
        if (cap) cap.textContent = tb.dataset.previewLabel;
        $$('.mini-angle-thumb', card).forEach((x) => x.classList.toggle('is-previewing', x === tb));
      });
    });
    $$('[data-open-sample]', grid).forEach((b) => b.addEventListener('click', () => openSampleModal(b.dataset.openSample, Number(b.dataset.angle || 0))));
    $$('[data-pick-id]', grid).forEach((b) => b.addEventListener('click', () => togglePickSample(b.dataset.pickId)));
  }

  function renderArchiveFan() {
    const fan = $('#archive-fan');
    if (!fan || !DATA.archiveBoards) return;
    const picks = ['AR-601-01', 'AR-601-03', 'AR-601-08', 'AR-SNAP-01', 'AR-MTL-02'];
    fan.innerHTML = picks
      .map((id) => {
        const b = DATA.archiveBoards.find((x) => x.id === id);
        if (!b) return '';
        return `<button type="button" class="fan-card" data-open-board="${b.id}" title="${b.code} ${lang === 'zh' ? b.titleCn : b.titleEn}">
          <img src="${imgTier(b.img, 'card')}" alt="${b.code}" loading="lazy" decoding="async">
        </button>`;
      })
      .join('');
    $$('[data-open-board]', fan).forEach((btn) => btn.addEventListener('click', () => openBoardLightbox(btn.dataset.openBoard)));
  }

  function renderBoardsGrid() {
    const grid = $('#boards-grid');
    if (!grid || !DATA.archiveBoards) return;
    const list = activeBoardFilter === 'all' ? DATA.archiveBoards : DATA.archiveBoards.filter((b) => b.cat === activeBoardFilter);
    grid.innerHTML = list
      .map((b) => {
        const isPicked = picked.has(b.id);
        return `<article class="board-card">
          <button type="button" class="board-thumb" data-open-board="${b.id}" aria-label="${b.code} ${lang === 'zh' ? b.titleCn : b.titleEn}">
            <img src="${imgTier(b.img, 'card')}" alt="${b.code}" loading="lazy" decoding="async">
            <span class="board-badge tabular">${b.code}</span>
          </button>
          <div class="board-body">
            <div class="board-title">${lang === 'zh' ? b.titleCn : b.titleEn}</div>
            <div class="board-sub tabular">${lang === 'zh' ? b.subCn : b.subEn}</div>
            <div class="board-actions">
              <button type="button" class="btn btn-outline btn-sm" data-open-board="${b.id}">${t('viewBoard')}</button>
              <button type="button" class="sample-pick-btn ${isPicked ? 'picked' : ''}" data-pick-board="${b.id}">${isPicked ? t('pickedBoard') : t('addBoard')}</button>
            </div>
          </div>
        </article>`;
      })
      .join('');
    $$('[data-open-board]', grid).forEach((btn) => btn.addEventListener('click', () => openBoardLightbox(btn.dataset.openBoard)));
    $$('[data-pick-board]', grid).forEach((btn) => btn.addEventListener('click', () => togglePickBoard(btn.dataset.pickBoard)));
  }

  function togglePickBoard(id) {
    const b = (DATA.archiveBoards || []).find((x) => x.id === id);
    if (!b) return;
    if (picked.has(id)) {
      picked.delete(id);
      showToast(`${t('toastRemoved')} (${b.code})`);
    } else {
      picked.set(id, `原厂板卡 ${b.code} ${lang === 'zh' ? b.titleCn : b.titleEn}`);
      showToast(`${t('toastAdded')} (${b.code})`);
    }
    syncPickedUI();
  }

  function openBoardLightbox(id) {
    const list = DATA.archiveBoards || [];
    const idx = list.findIndex((b) => b.id === id);
    if (idx < 0) return;
    currentBoardIdx = idx;
    renderBoardLightbox();
    $('#board-lightbox').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function renderBoardLightbox() {
    const list = DATA.archiveBoards || [];
    const b = list[currentBoardIdx];
    if (!b) return;
    const stage = $('#lb-stage');
    stage.classList.remove('is-zoomed');
    $('#lb-zoom-btn').textContent = t('lbZoom');
    $('#lb-code').textContent = `${b.code} · ${lang === 'zh' ? b.subCn : b.subEn}`;
    $('#lb-title').textContent = lang === 'zh' ? b.titleCn : b.titleEn;
    applyImgSrc($('#lb-img'), b.img, 'hd');
    $('#lb-counter').textContent = `${currentBoardIdx + 1} / ${list.length}`;
    $('#lb-pick-btn').textContent = picked.has(b.id) ? t('pickedBoard') : t('addBoard');
  }

  function closeBoardLightbox() {
    $('#board-lightbox').classList.remove('open');
    $('#lb-stage').classList.remove('is-zoomed');
    document.body.style.overflow = '';
  }

  function setCatalogMode(mode) {
    activeCatMode = mode;
    $('#mode-suites-btn').setAttribute('aria-selected', String(mode === 'suites'));
    $('#mode-boards-btn').setAttribute('aria-selected', String(mode === 'boards'));
    $('#catalog-suites-pane').hidden = mode !== 'suites';
    $('#catalog-boards-pane').hidden = mode !== 'boards';
    if (mode === 'boards') renderBoardsGrid();
  }

  function openSampleModal(id, angleIdx = 0) {
    const item = DATA.samples.find((s) => s.id === id);
    if (!item) return;
    currentModalSample = item;
    currentModalAngleIdx = Math.min(angleIdx, item.gallery.length - 1);
    renderSampleModal();
    $('#sample-modal').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function renderSampleModal() {
    const item = currentModalSample;
    if (!item) return;
    const angle = item.gallery[currentModalAngleIdx] || item.gallery[0];
    $('#studio-code').textContent = `${item.id} · ${item.codes}`;
    $('#studio-title').textContent = lang === 'zh' ? item.titleCn : item.titleEn;
    applyImgSrc($('#studio-active-img'), angle.img, 'hd');
    $('#studio-summary').textContent = lang === 'zh' ? item.summaryCn : item.summaryEn;
    $('#studio-thumbs').innerHTML = item.gallery
      .map((g, i) => `<button type="button" class="studio-thumb-btn ${i === currentModalAngleIdx ? 'active' : ''}" data-sidx="${i}">
        <img src="${imgTier(g.img, 'thumb')}" alt="${lang === 'zh' ? g.tabCn : g.tabEn}">
        <span>${lang === 'zh' ? g.tabCn : g.tabEn}</span>
      </button>`)
      .join('');
    $$('.studio-thumb-btn', $('#studio-thumbs')).forEach((b) => b.addEventListener('click', () => {
      currentModalAngleIdx = Number(b.dataset.sidx);
      renderSampleModal();
    }));
    $('#studio-specs').innerHTML = `
      <div class="studio-spec-row"><strong>${t('specCodes')}</strong><span class="tabular">${item.codes}</span></div>
      <div class="studio-spec-row"><strong>${t('specMaterial')}</strong><span>${lang === 'zh' ? item.materialCn : item.materialEn}</span></div>
      <div class="studio-spec-row"><strong>${t('specFinish')}</strong><span>${lang === 'zh' ? item.finishCn : item.finishEn}</span></div>
      <div class="studio-spec-row"><strong>${t('specApp')}</strong><span>${lang === 'zh' ? item.appCn : item.appEn}</span></div>`;
    const isPicked = picked.has(item.id);
    $('#studio-pick-btn').textContent = isPicked ? t('pickedShortlist') : t('addShortlist');
  }

  function closeSampleModal() { $('#sample-modal').classList.remove('open'); document.body.style.overflow = ''; }

  function bindModalSwipe() {
    const area = $('#studio-swipe-area');
    let sx = 0;
    area.addEventListener('touchstart', (e) => { if (e.touches[0]) sx = e.touches[0].clientX; }, { passive: true });
    area.addEventListener('touchend', (e) => {
      if (!currentModalSample || !e.changedTouches[0]) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 40) {
        const n = currentModalSample.gallery.length;
        currentModalAngleIdx = dx < 0 ? (currentModalAngleIdx + 1) % n : (currentModalAngleIdx - 1 + n) % n;
        renderSampleModal();
      }
    }, { passive: true });
  }

  /* ================= 8. SHORTLIST, DYNAMIC ISLAND MORPH & RFQ ================= */
  function togglePickSample(id) {
    const item = DATA.samples.find((s) => s.id === id);
    if (!item) return;
    if (picked.has(id)) {
      picked.delete(id);
      showToast(`${t('toastRemoved')} (${item.id})`);
    } else {
      picked.set(id, `${item.id} ${lang === 'zh' ? item.titleCn : item.titleEn}`);
      showToast(`${t('toastAdded')} (${item.id})`);
    }
    syncPickedUI();
  }

  function addPickedCustom(key, label) {
    picked.set(key, label);
    syncPickedUI();
  }

  function syncPickedUI() {
    const count = picked.size;
    ['#basket-count', '#shortlist-inline-count'].forEach((sel) => {
      const b = $(sel);
      b.textContent = String(count);
      b.hidden = count === 0;
    });
    const ctaBtn = $('#open-drawer-btn');
    const ctaLbl = $('#island-cta-label');
    ctaBtn.classList.toggle('has-items', count > 0);
    ctaLbl.textContent = count > 0 ? t('btnInquiryPicked').replace('{n}', count) : t('btnInquiry');

    const chips = $('#picked-chips');
    chips.innerHTML = count === 0
      ? `<span style="font-size:0.82rem; color:var(--muted);">${t('emptyPicked')}</span>`
      : Array.from(picked.entries()).map(([k, v]) => `<span class="picked-chip"><span>${v}</span><button type="button" data-rm="${k}" aria-label="移除">×</button></span>`).join('');
    $$('[data-rm]', chips).forEach((b) => b.addEventListener('click', () => { picked.delete(b.dataset.rm); syncPickedUI(); }));

    renderAnatomy();
    renderCatalog();
    renderArchiveFan();
    if (activeCatMode === 'boards') renderBoardsGrid();
    if (currentModalSample && $('#sample-modal').classList.contains('open')) renderSampleModal();
    if ($('#board-lightbox').classList.contains('open')) renderBoardLightbox();
  }

  function openDrawer() { syncPickedUI(); $('#drawer-overlay').classList.add('open'); document.body.style.overflow = 'hidden'; }
  function closeDrawer() { $('#drawer-overlay').classList.remove('open'); document.body.style.overflow = ''; }

  function buildRfqText() {
    const list = picked.size ? Array.from(picked.values()).join('、') : '织唛牌 / 绣花标定制咨询';
    return [
      '【上海邦旗服饰 BUNKEY · 潮牌织唛绣花询盘单】',
      `关注工艺/样卡：${list}`,
      `公司/品牌：${$('#rfq-company').value.trim() || '未填写'}`,
      `联系人与方式：${$('#rfq-contact').value.trim() || '未填写'}`,
      `预计量级：${$('#rfq-qty').value}`,
      `补充说明：${$('#rfq-note').value.trim() || '无'}`,
    ].join('\n');
  }

  function bindFluidGlow() {
    if (window.matchMedia('(hover: hover)').matches) {
      $$('.fluid-card').forEach((card) => {
        card.addEventListener('pointermove', (e) => {
          const r = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
          card.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
        });
      });
    }
    const steps = $$('.process-step');
    steps.forEach((s) => {
      const act = () => steps.forEach((x) => x.classList.toggle('is-active', x === s));
      s.addEventListener('pointerenter', act);
      s.addEventListener('focus', act);
      s.addEventListener('click', act);
    });
  }

  let activeAboutTab = 'story';
  let activeAboutScene = 0;
  let aboutCycleTimer = null;
  let aboutHoverPaused = false;

  const ABOUT_SCENES = [
    { img: 'assets/img/craft_atelier_street.jpg', capKey: 'galCap1' },
    { img: 'assets/img/shanghai_office_pro.jpg', capKey: 'galCap2' },
    { img: 'assets/img/bunkey_showroom_pro.jpg', capKey: 'galCap3' },
  ];

  function renderAboutTab() {
    const stage = $('#about-tab-stage');
    if (!stage) return;
    const map = {
      story: {
        h: t('at1Head'),
        b: t('at1Body'),
        tags: lang === 'zh' ? ['高密提花织唛', 'Barudan 多头绣花', '潮牌 & 青年服饰', '源头直连打样'] : ['HD Damask', 'Barudan Multi-Head', 'Streetwear & Youth', 'Direct Sampling'],
      },
      cap: {
        h: t('at2Head'),
        b: t('at2Body'),
        tags: lang === 'zh' ? ['294+ 绳扣电子档案', '炫彩四合扣', '提花领口压条', '同槽配色无色差'] : ['294+ Cord Locks', 'Iridescent Snaps', 'Neck Tapes', 'Unified Color Match'],
      },
      comp: {
        h: t('at3Head'),
        b: t('at3Body'),
        tags: lang === 'zh' ? ['四级品控全检', 'OEKO-TEX 推进中', '正版 IP 严密保密', '小单快返与大货'] : ['4-Stage QC', 'OEKO-TEX In Progress', 'Strict IP NDA', 'Drop-Agile MOQs'],
      },
    };
    const item = map[activeAboutTab] || map.story;
    $('#about-tab-heading').textContent = item.h;
    $('#about-tab-body').textContent = item.b;
    $('#about-tab-tags').innerHTML = item.tags.map((x) => `<span class="about-spec-chip">${x}</span>`).join('');
    stage.style.animation = 'none';
    void stage.offsetWidth;
    stage.style.animation = '';
  }

  function setAboutScene(idx) {
    activeAboutScene = ((idx % ABOUT_SCENES.length) + ABOUT_SCENES.length) % ABOUT_SCENES.length;
    const sc = ABOUT_SCENES[activeAboutScene];
    const img = $('#about-stage-img');
    if (img) applyImgSrc(img, sc.img, isMobileViewport() ? 'card' : 'hd');
    const hudIdx = $('#about-hud-idx');
    if (hudIdx) hudIdx.textContent = `SCENE 0${activeAboutScene + 1} / 0${ABOUT_SCENES.length}`;
    const hudCap = $('#about-hud-cap');
    if (hudCap) hudCap.textContent = t(sc.capKey);
    $$('.scene-thumb-btn', $('#about-scene-selectors')).forEach((b) => {
      const active = Number(b.dataset.sceneIdx) === activeAboutScene;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    const bar = $('#about-stage-progress');
    if (bar) {
      bar.classList.remove('is-running');
      void bar.offsetWidth;
      if (!aboutHoverPaused) bar.classList.add('is-running');
    }
  }

  function initAboutInteractive() {
    const aboutSec = $('#about');
    if (!aboutSec) return;

    // Spotlight cursor tracking
    if (window.matchMedia('(hover: hover)').matches) {
      $$('.spotlight-box', aboutSec).forEach((box) => {
        box.addEventListener('pointermove', (e) => {
          const r = box.getBoundingClientRect();
          box.style.setProperty('--sx', `${((e.clientX - r.left) / r.width) * 100}%`);
          box.style.setProperty('--sy', `${((e.clientY - r.top) / r.height) * 100}%`);
        });
      });
    }

    // Stagger scroll-reveal + 20-year count-up
    const staggers = $$('.about-stagger', aboutSec);
    let counted = false;
    const triggerCountUp = () => {
      if (counted) return;
      counted = true;
      const numEl = $('#about-years-num');
      if (!numEl) return;
      const target = Number(numEl.dataset.target || 20);
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - t0) / 850);
        const eased = 1 - Math.pow(1 - p, 3);
        numEl.textContent = String(Math.max(1, Math.round(target * eased)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              staggers.forEach((el, i) => {
                el.style.transitionDelay = `${i * 85}ms`;
                el.classList.add('is-visible');
              });
              triggerCountUp();
              io.disconnect();
            }
          });
        },
        { threshold: 0.14 }
      );
      io.observe(aboutSec);
    } else {
      staggers.forEach((el) => el.classList.add('is-visible'));
    }

    // Story tabs
    $$('.about-tab', $('#about-tabs')).forEach((btn) => {
      btn.addEventListener('click', () => {
        activeAboutTab = btn.dataset.aboutTab;
        $$('.about-tab', $('#about-tabs')).forEach((x) => x.setAttribute('aria-selected', String(x === btn)));
        renderAboutTab();
      });
    });

    // Copy address buttons
    $$('[data-copy-addr]', aboutSec).forEach((btn) => {
      btn.addEventListener('click', () => {
        const addr = btn.dataset.copyAddr === 'office' ? DATA.brand.contact.officeCn : DATA.brand.contact.factoryCn;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(addr).then(() => showToast(t('toastAddrCopied')));
        } else {
          const ta = document.createElement('textarea'); ta.value = addr; document.body.appendChild(ta); ta.select();
          document.execCommand('copy'); ta.remove(); showToast(t('toastAddrCopied'));
        }
      });
    });

    // Interactive 3-scene switcher + gentle auto-cycle
    const stageCol = $('.about-stage-col', aboutSec);
    const startCycle = () => {
      clearInterval(aboutCycleTimer);
      aboutCycleTimer = setInterval(() => {
        if (!aboutHoverPaused) setAboutScene(activeAboutScene + 1);
      }, 4800);
    };
    $$('.scene-thumb-btn', $('#about-scene-selectors')).forEach((btn) => {
      const go = () => { setAboutScene(Number(btn.dataset.sceneIdx)); startCycle(); };
      btn.addEventListener('click', go);
      btn.addEventListener('pointerenter', () => { if (!isMobileViewport()) go(); });
    });
    if (stageCol) {
      stageCol.addEventListener('pointerenter', () => {
        aboutHoverPaused = true;
        const bar = $('#about-stage-progress');
        if (bar) bar.classList.remove('is-running');
      });
      stageCol.addEventListener('pointerleave', () => {
        aboutHoverPaused = false;
        setAboutScene(activeAboutScene);
        startCycle();
      });
    }
    setAboutScene(0);
    startCycle();
  }

  function applyLanguage(next) {
    lang = next;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    $('#lang-zh').setAttribute('aria-pressed', String(lang === 'zh'));
    $('#lang-en').setAttribute('aria-pressed', String(lang === 'en'));

    $$('[data-i18n]').forEach((el) => {
      const v = t(el.dataset.i18n);
      if (v) el.textContent = v;
    });
    $('#hero-title').innerHTML = t('heroTitleHtml');
    $('#catalog-search').placeholder = t('searchPlaceholder');
    $('#flash-toggle span').textContent = flashOn ? t('flashBtnOn') : t('flashBtn');
    const expanded = $('#toggle-brand-view').getAttribute('aria-expanded') === 'true';
    $('#toggle-brand-view').textContent = expanded ? t('collapseBrands') : t('expandBrands');
    $('#hero-play-label').textContent = $('#hero-video').paused ? t('heroPlay') : t('heroPause');
    const ap = $('#anat-pause-btn');
    if (ap) ap.textContent = anatPaused ? t('anatResume') : t('anatPause');

    renderHeroMarquee();
    renderBrands();
    renderWovenStack();
    renderEmbDeck();
    renderAboutTab();
    setAboutScene(activeAboutScene);
    if (!frostCleared) paintFrostOverlay();
    syncPickedUI();
  }

  function bindEvents() {
    $('#lang-zh').addEventListener('click', () => applyLanguage('zh'));
    $('#lang-en').addEventListener('click', () => applyLanguage('en'));

    // Brand Marquee <-> Bento expand toggle
    $('#toggle-brand-view').addEventListener('click', () => {
      const btn = $('#toggle-brand-view');
      const expand = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(expand));
      btn.textContent = expand ? t('collapseBrands') : t('expandBrands');
      $('#brand-marquee-wrap').hidden = expand;
      $('#brand-bento-area').hidden = !expand;
    });
    $$('[data-brand-cat]', $('#brand-filters')).forEach((b) => b.addEventListener('click', () => {
      activeBrandCat = b.dataset.brandCat;
      $$('[data-brand-cat]', $('#brand-filters')).forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.brandCat === activeBrandCat)));
      renderBrands();
    }));

    // Core Pillar CTAs
    $('#inquire-woven-btn').addEventListener('click', () => {
      addPickedCustom('CORE-WOVEN', lang === 'zh' ? '核心主打 · 织唛牌与织章定制' : 'Core · Woven Labels & Patches');
      openDrawer();
    });
    $('#inquire-emb-btn').addEventListener('click', () => {
      addPickedCustom('CORE-EMB', lang === 'zh' ? '核心主打 · 绣花标与裁片直绣定制' : 'Core · Embroidery & Panel Stitch');
      openDrawer();
    });

    // Embroidery Deck arrows
    $('#emb-prev').addEventListener('click', () => { embDeckIdx = (embDeckIdx - 1 + DATA.embDeck.length) % DATA.embDeck.length; syncEmbDeck(); });
    $('#emb-next').addEventListener('click', () => { embDeckIdx = (embDeckIdx + 1) % DATA.embDeck.length; syncEmbDeck(); });

    // Workshop video modal
    $$('[data-open-film]').forEach((b) => b.addEventListener('click', () => {
      const vid = $('#theater-video');
      if (vid.dataset.loaded !== '1') { vid.dataset.loaded = '1'; vid.src = vid.dataset.src; vid.load(); }
      $('#film-modal').classList.add('open');
      document.body.style.overflow = 'hidden';
      vid.currentTime = 0; vid.play().catch(() => {});
    }));
    const closeFilm = () => { $('#theater-video').pause(); $('#film-modal').classList.remove('open'); document.body.style.overflow = ''; };
    $('#close-film-modal').addEventListener('click', closeFilm);
    $('#film-modal').addEventListener('click', (e) => { if (e.target.id === 'film-modal') closeFilm(); });

    // Catalog dual-mode & 34-board lightbox
    $('#mode-suites-btn').addEventListener('click', () => setCatalogMode('suites'));
    $('#mode-boards-btn').addEventListener('click', () => setCatalogMode('boards'));
    $('#jump-boards-btn').addEventListener('click', () => {
      setCatalogMode('boards');
      $('#catalog').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    $$('.filter-pill', $('#board-filter-pills')).forEach((b) => b.addEventListener('click', () => {
      activeBoardFilter = b.dataset.bfilter;
      $$('.filter-pill', $('#board-filter-pills')).forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.bfilter === activeBoardFilter)));
      renderBoardsGrid();
    }));
    $('#close-lb-modal').addEventListener('click', closeBoardLightbox);
    $('#board-lightbox').addEventListener('click', (e) => { if (e.target.id === 'board-lightbox') closeBoardLightbox(); });
    const toggleZoom = () => {
      const z = $('#lb-stage').classList.toggle('is-zoomed');
      $('#lb-zoom-btn').textContent = z ? t('lbZoomReset') : t('lbZoom');
    };
    $('#lb-zoom-btn').addEventListener('click', toggleZoom);
    $('#lb-stage').addEventListener('click', toggleZoom);
    $('#lb-prev').addEventListener('click', () => { currentBoardIdx = (currentBoardIdx - 1 + DATA.archiveBoards.length) % DATA.archiveBoards.length; renderBoardLightbox(); });
    $('#lb-next').addEventListener('click', () => { currentBoardIdx = (currentBoardIdx + 1) % DATA.archiveBoards.length; renderBoardLightbox(); });
    $('#lb-pick-btn').addEventListener('click', () => {
      const b = DATA.archiveBoards[currentBoardIdx];
      if (b) togglePickBoard(b.id);
    });

    // Sample Archive filters & modal
    $$('.filter-pill', $('#filter-pills')).forEach((b) => b.addEventListener('click', () => {
      activeFilter = b.dataset.filter;
      $$('.filter-pill', $('#filter-pills')).forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.filter === activeFilter)));
      renderCatalog();
    }));
    $('#catalog-search').addEventListener('input', (e) => { searchQuery = e.target.value; renderCatalog(); });

    $('#close-sample-modal').addEventListener('click', closeSampleModal);
    $('#sample-modal').addEventListener('click', (e) => { if (e.target.id === 'sample-modal') closeSampleModal(); });
    $('#studio-pick-btn').addEventListener('click', () => { if (currentModalSample) togglePickSample(currentModalSample.id); });
    $('#studio-inquire-btn').addEventListener('click', () => {
      if (currentModalSample && !picked.has(currentModalSample.id)) togglePickSample(currentModalSample.id);
      closeSampleModal(); openDrawer();
    });

    // Inquiry Drawer
    ['#open-drawer-btn', '#open-shortlist-btn'].forEach((s) => $(s).addEventListener('click', openDrawer));
    $('#close-drawer').addEventListener('click', closeDrawer);
    $('#drawer-overlay').addEventListener('click', (e) => { if (e.target.id === 'drawer-overlay') closeDrawer(); });
    $('#copy-rfq-btn').addEventListener('click', () => {
      const txt = buildRfqText();
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(() => showToast(t('toastCopied')));
      else {
        const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select();
        document.execCommand('copy'); ta.remove(); showToast(t('toastCopied'));
      }
    });
    $('#email-rfq-btn').addEventListener('click', () => {
      location.href = `mailto:${DATA.brand.contact.email}?subject=${encodeURIComponent('上海邦旗 BUNKEY · 织唛绣花定制询盘')}&body=${encodeURIComponent(buildRfqText())}`;
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { closeSampleModal(); closeBoardLightbox(); closeFilm(); closeDrawer(); }
      if ($('#board-lightbox').classList.contains('open')) {
        if (e.key === 'ArrowLeft') { currentBoardIdx = (currentBoardIdx - 1 + DATA.archiveBoards.length) % DATA.archiveBoards.length; renderBoardLightbox(); }
        if (e.key === 'ArrowRight') { currentBoardIdx = (currentBoardIdx + 1) % DATA.archiveBoards.length; renderBoardLightbox(); }
      }
    });
  }

  initDynamicIsland();
  initGlassLoupe();
  initFrostStage();
  bindFluidGlow();
  bindModalSwipe();
  bindEvents();
  initAboutInteractive();
  applyLanguage('zh');
  initHorizontalScrollAnatomy();
  initHeroVideo();
})();
