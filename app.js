// 上海邦旗服饰有限公司 (BUNKEY) — 官网交互、移动端弱网加速、微信视频适配与缓存引擎
(function () {
  const DATA = window.BUNKEY_DATA;
  if (!DATA) return;

  const isMobileViewport = () => window.innerWidth <= 768;
  const isSlowConnection = () => {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (!conn) return false;
    return Boolean(conn.saveData || /(2g|3g|slow-2g)/i.test(conn.effectiveType || ''));
  };

  /* ================= SMART MULTI-TIER WEBP ASSET RESOLVER ================= */
  // Maps assets/(img|samples|catalog)/foo.jpg -> assets/opt/{thumb|card|hd}/{dir}__{foo}.webp
  function imgTier(path, tier = 'card') {
    if (!path || !path.startsWith('assets/') || path.endsWith('.png') || path.includes('assets/opt/')) {
      return path;
    }
    const m = path.match(/^assets\/(img|samples|catalog)\/(.+)\.(jpe?g|webp)$/i);
    if (!m) return path;
    return `assets/opt/${tier}/${m[1]}__${m[2]}.webp`;
  }

  function enhanceImages(root = document) {
    root.querySelectorAll('img.lazy-img, .img-shell img').forEach((img) => {
      if (img.dataset.bound === '1') return;
      img.dataset.bound = '1';
      const shell = img.closest('.img-shell');

      const markLoaded = () => {
        img.classList.add('is-loaded');
        if (shell) shell.classList.add('has-loaded');
      };

      if (img.complete && img.naturalWidth > 0) {
        markLoaded();
      } else {
        img.addEventListener('load', markLoaded, { once: true });
        img.addEventListener('error', () => {
          // One-shot resilient retry for flaky WeChat mobile networks, fallback to original jpg
          if (!img.dataset.retried) {
            img.dataset.retried = '1';
            const orig = img.dataset.fallback;
            if (orig && img.src !== orig) {
              img.src = orig;
            } else {
              img.src = `${img.src.split('?')[0]}?r=1`;
            }
          } else {
            markLoaded();
          }
        });
      }
    });
  }

  /* ================= REGISTER SERVICE WORKER FOR INSTANT REPEAT LOADS ================= */
  if ('serviceWorker' in navigator && /^https?:$/i.test(location.protocol)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  const I18N = {
    zh: {
      brandShort: '上海邦旗服饰 · 辅料',
      navBrands: '合作品牌',
      navLookbook: '成衣美学',
      navProducts: '八大品类',
      navCatalog: '电子样卡库',
      navProcess: '定制品控',
      navAbout: '关于邦旗',
      navContact: '联系我们',
      btnInquiry: '定制询盘',
      heroTitleHtml: '始于 2006，把一枚辅料做精，<br>让成衣细节<span class="gold">质感自成</span>。',
      heroLead: '上海邦旗服饰有限公司（BUNKEY）深耕服装辅料 20 年，8 大核心品类全系源头自供。以上海七宝研发看样中心与松江制造基地协同，将每一枚高密织唛、立体绣章、绳扣与精密五金，精准汇成品牌成衣语言。',
      heroCta1: '探索八大辅料工艺',
      heroCta2: '翻阅电子样卡库',
      heroPause: '暂停背景动态',
      heroPlay: '播放背景动态',
      scrollCue: '向下探索 ↓',
      m1Unit: '年',
      m1Label: '始于 2006 年，深耕品牌服饰与外贸成衣辅料源头开发',
      m2Unit: '大品类',
      m2Label: '唛头吊牌、高定绣花、胶章皮牌、拉头绳扣、织带纽扣与五金全系自供',
      m3Label: '现成塑胶绳扣与金属四合扣模具编号，直接报号选型打样',
      m4Val: '上海',
      m4Unit: '直连',
      m4Label: '万科七宝国际 511 展厅当面看样，松江制造基地协同交付',
      brandsTitle: '服务与配套合作品牌',
      brandsDesc: '二十年来，通过品牌直供及授权成衣供应链，持续为国际一线潮牌、先锋设计师时装、专业户外运动与知名文娱 IP 提供高品质辅料打样与批量交付。',
      bfAll: '全部品牌 (21)',
      bfStreet: '国际潮牌',
      bfDesigner: '先锋时装',
      bfOutdoor: '运动机能',
      bfIp: '文娱 IP 与主理',
      brandsDisclaimer: '注：以上展示为本公司过往通过直接合作或授权成衣工厂 / 贸易供应链参与辅料配套与打样服务的代表品牌；相关商标版权归原品牌方所有，本公司严格承接正规授权定制，绝不对外售卖任何品牌现货。',
      lbTitle: '从一枚特写辅料，到一件高定成衣',
      lbDesc: '把原本分散在多家作坊的领标、绣章、腰带扣、抽绳扣与金属按扣统一色系与工艺标准，让整件成衣呈现一致的成衣级交付质感。',
      lbBomBtn: '预约整套 BOM 配色',
      lbCoatTitle: '精裁羊绒风衣 · 成衣辅料套装',
      lbCoatDesc: '以天然牛角光泽扣、通透琥珀玳瑁风衣扣、哑光金属四合扣与领口高密象牙织唛协同定调，衬托秋冬大衣的高级垂坠感。',
      lbCoatT1K: '领口主标',
      lbCoatT1V: '高密织唛与吊牌 →',
      lbCoatT2K: '门襟腰带',
      lbCoatT2V: '牛角扣与玳瑁扣 →',
      lbCoatT3K: '暗门襟扣',
      lbCoatT3V: '无镍金属四合扣 →',
      lbCoatBtn: '查看风衣扣与纽扣样卡',
      lbShellTitle: '轻奢机能派克 · 全套功能配件',
      lbShellDesc: '哑光弹簧绳扣、拉丝金属拉头与同色环保硅胶立体袖标精准对色，兼顾户外抗寒耐水洗与都市静奢审美。',
      lbShellT1K: '帽檐下摆',
      lbShellT1V: '294 款绳扣吊钟 →',
      lbShellT2K: '主拉链头',
      lbShellT2V: '金属拉头与拉片 →',
      lbShellT3K: '袖臂标识',
      lbShellT3V: '环保硅胶与 3D 标 →',
      lbShellBtn: '查看 294 款机能绳扣样卡',
      atelierTitle: '微距工艺展示 · 每一处细节都经得起放大',
      atelierDesc: '从 3D 立体绣花的紧密针脚、金属拉头的顺滑拉合，到天然贝壳纽扣的珠光与下三件金属四合扣的精密装配——全系品类均按确认样统一电镀色泽与纱线色号。',
      atelierInquireBtn: '预约来图工艺打样',
      barudanWatchBtn: '查看 Barudan 产线实拍',
      prodTitle: '八大核心品类 · 全系源头自供',
      prodDesc: '每一枚品牌标与五金辅料均可按客户专属稿件定制，点击下方任意品类查看实物工艺图、核心参数与成衣适用场景。',
      spotInquire: '咨询此品类定制打样',
      spotSeeSamples: '查看对应样卡选型 →',
      catTitle: '电子样卡库 · 实物与上身多视角选型',
      catDesc: '覆盖 12 大常备辅料与成套开发系列，真实呈现哑光黑、枪灰、亮镍、古铜、天然牛角等常规及定制工艺。点击任意样卡或微缩视角图，即可切换「实拍棚拍 / 工艺微距 / 成衣应用 / 原厂实物编号样卡」，一键加入选样清单。',
      openShortlist: '查看已选样卡清单',
      fAll: '全部系列 (12)',
      fCord: '绳扣与塑胶件 (294款+)',
      fButton: '纽扣与风衣扣',
      fMetal: '金属四合扣与五金',
      fLabel: '织唛·绣花·织带套装',
      searchPlaceholder: '搜索编号或关键词，如 SL-001、四合扣、牛角...',
      viewsUnit: '个视角',
      viewDetails: '多视角看样',
      addShortlist: '加入选样',
      pickedShortlist: '已加入选样 ✓',
      studioInquireNow: '携带此样卡立即询盘',
      swipeHint: '左右滑动切换视角',
      emptySearch: '没有找到匹配的样卡编号，请尝试清空搜索词或切换上方分类。',
      specCodes: '原厂编号与归档',
      specMaterial: '基础材质',
      specFinish: '常规与定制工艺色系',
      specApp: '典型适用成衣',
      procTitle: '从一张设计稿，到一套成衣辅料交付',
      procDesc: '六步标准化定制工作流配合四级品控核验，每一批大货都以客户签字确认样作为唯一执行基准。',
      st1: '需求对接',
      st2: '选型配色',
      st3: '实物封样',
      st4: '源头排产',
      st5: '四级质检',
      st6: '分装直达',
      p1t: '来图 / 来样需求对接',
      p1d: '提供矢量稿（AI / PDF）、样衣照片或实物样件，明确成衣部位、配色与交期节点。',
      p2t: '材质工艺与编号匹配',
      p2d: '从 350+ 现成模具编号与 Pantone 色卡中快速匹配纱线、塑胶及五金电镀方案。',
      p3t: '打样寄样与封样确认',
      p3d: '安排实物打样寄送，对色泽、手感、针迹与拉合力度签字封样后再启动大货。',
      p4t: '源头排产精密制造',
      p4d: '依托松江基地及专业合作产线协同生产，关键节点同步进度，保障订货会与船期。',
      p5t: '四级品质全检核验',
      p5d: '严格执行来料检、产前封样、过程巡检与出货全检，严控批次色差与表面瑕疵。',
      p6t: '分色分码精准交付',
      p6d: '按色号、尺码与款号清晰分装，直达国内成衣厂或外贸客户指定拼箱仓库。',
      qcTitle: '四级品控与品牌版权守护',
      qcDesc: '可配合国内外客户目标市场要求安排环保及物理性能检测（OEKO-TEX 等国际认证持续推进中）。',
      q1t: '同批次色差严控',
      q1d: '金属电镀与纱线染色对照确认样核色，保证整衣配件色调统一',
      q2t: '过检针与耐水洗方案',
      q2d: '按出口与童装需求提供无镍黄铜、防锈电镀与抗寒耐洗材质',
      q3t: '专属商标严格保密',
      q3d: '未上市设计稿与客户品牌模具专人建档，绝不对外售卖侵权现货',
      q4t: '小单打样与大货兼顾',
      q4d: '既支持品牌首季快速开发打样，也能稳定承接外贸批量返单',
      aboutTitle: '二十年深耕，扎根上海的辅料源头伙伴',
      aboutLead: '从 2006 年创立至今，上海邦旗服饰有限公司（BUNKEY）始终相信「完美源于细节」，用稳定交付陪伴品牌方成长。',
      aboutP1: '上海邦旗服饰有限公司位于上海闵行万科七宝国际办公研发中心，并依托松江生产基地及多条专业辅料产线协同制造，实现从品牌领标吊牌、高定绣花章标、环保硅胶皮牌，到拉头、绳扣、织带、纽扣及金属四合扣的 8 大品类一站式源头自供。',
      aboutP2: '我们不仅备有 350+ 款现成塑胶扣具与四合扣编号样卡，助设计师高效选款配色，更擅长根据新一季成衣风格整套统筹色系与电镀质感，大幅降低品牌多头找厂带来的色差与沟通成本。',
      hl1k: '创立与积淀',
      hl1v: '始于 2006 年 · 20 年专注服装辅料源头制造与定制',
      hl2k: '上海办公看样',
      hl2v: '上海市新龙路 1333 弄万科七宝国际 9 幢 511 室（欢迎预约来访）',
      hl3k: '制造基地',
      hl3v: '上海市松江区新松路 5 号 A1 栋 · 专业辅料产线协同',
      hl4k: '服务对象',
      hl4v: '国内中高端服装品牌、独立设计师工作室与外贸成衣出口企业',
      hl5k: '环保与合规',
      hl5v: '支持环保材料选配与第三方检测（OEKO-TEX 等国际认证推进中）',
      galCap1: '研发打样台 · 织唛色卡、丝光绣线与全系五金统筹配色打样',
      galCap2: '上海办公中心 · 万科七宝国际 9 幢',
      galCap3: 'BUNKEY 展厅与客户接洽处 · 511 室',
      footerBrand: '上海邦旗服饰有限公司',
      fkContact: '业务负责人',
      fvPerson: '施红（红姐）',
      fkPhone: '手机 / 业务直线',
      fkEmail: '商务邮箱',
      fkWeb: '官方网站 / QQ',
      fkOffice: '上海办公与展厅地址',
      fvOffice: '上海市新龙路 1333 弄万科七宝国际 9 幢 511 室（靠中春路）',
      fkFactory: '制造基地地址',
      fvFactory: '上海市松江区新松路 5 号 A1 栋',
      qrTitle: '微信扫码 · 直连业务负责人施红',
      qrSub: '发送样衣图、矢量稿或样卡编号，快速核价打样',
      footerCopy: '© 2026 上海邦旗服饰有限公司 (BUNKEY) · 始于 2006，20 年服装辅料源头定制',
      footerNote: '注：展示图含商业棚拍效果图与原厂实物编号样卡，最终大货以客户签字确认样为准',
      filmSub: '产线现场实拍',
      filmTitle: 'Barudan 巴鲁丹多头绣花产线作业实拍',
      drawerTitle: '定制询盘与选样清单',
      pickedLabel: '已选样卡与关注品类',
      emptyPicked: '暂未勾选样卡，可在电子样卡库点选或直接填写需求。',
      fCompany: '公司 / 品牌名称',
      fContact: '联系人与手机 / 微信',
      fQty: '预计打样 / 采购量级',
      fNote: '款式、配色或交期补充说明',
      drawerQrTitle: '复制清单后，微信扫码直发施红',
      drawerQrSub: '电话 139 1740 7775 · 邮箱 shihong2315@sina.com',
      copyRfq: '一键复制微信询盘单',
      emailRfq: '发送邮件',
      toastCopied: '已复制定制询盘清单，可直接微信粘贴发送给施红',
      toastAdded: '已加入选样清单',
      toastRemoved: '已从选样清单移除',
    },
    en: {
      brandShort: 'BUNKEY · Garment Trims',
      navBrands: 'Clients',
      navLookbook: 'Lookbook',
      navProducts: '8 Categories',
      navCatalog: 'Sample Library',
      navProcess: 'QC & Workflow',
      navAbout: 'About Us',
      navContact: 'Contact',
      btnInquiry: 'Inquiry',
      heroTitleHtml: 'Since 2006, Every Trim Crafted<br>to Define <span class="gold">Garment Identity</span>.',
      heroLead: 'Shanghai Bangqi Clothing Co., Ltd. (BUNKEY) brings 20 years of direct source manufacturing across 8 core garment trim categories—unifying woven labels, 3D embroidery, cord locks, buttons, and precision metal hardware from our Shanghai Qibao atelier & Songjiang factory.',
      heroCta1: 'Explore 8 Categories',
      heroCta2: 'Browse Sample Library',
      heroPause: 'Pause Motion',
      heroPlay: 'Play Motion',
      scrollCue: 'Scroll to Explore ↓',
      m1Unit: ' Yrs',
      m1Label: 'Founded in 2006, 20 years of direct garment trim manufacturing & custom development',
      m2Unit: ' Lines',
      m2Label: 'All 8 trim categories self-supplied: labels, embroidery, badges, pullers, cords, webbing, buttons & snaps',
      m3Label: 'Ready-indexed plastic cord lock & metal snap mold codes for rapid color-matched sampling',
      m4Val: 'Shanghai',
      m4Unit: ' Direct',
      m4Label: 'Showroom consultation at Vanke Qibao Room 511 backed by Songjiang production base',
      brandsTitle: 'Selected Brands & Supply Experience',
      brandsDesc: 'Over two decades supplying precision garment trims via direct partnerships and authorized apparel supply chains across global streetwear, designer fashion, technical outdoor, and entertainment IP labels.',
      bfAll: 'All Brands (21)',
      bfStreet: 'Streetwear',
      bfDesigner: 'Designer',
      bfOutdoor: 'Outdoor & Sport',
      bfIp: 'IP & Independent',
      brandsDisclaimer: 'Note: Brands displayed represent past trim sampling and production engagements via direct or authorized garment supply chains. All trademarks belong to their respective owners; BUNKEY strictly produces authorized custom orders only.',
      lbTitle: 'From Single Macro Details to Complete Runway Garments',
      lbDesc: 'Unify your neckline labels, embroidery crests, trench buckles, cord locks, and metal snaps under one source—eliminating plating drift and color mismatch across suppliers.',
      lbBomBtn: 'Request Full Trim BOM',
      lbCoatTitle: 'Tailored Cashmere Trench · Full Trim Suite',
      lbCoatDesc: 'Natural horn luster buttons, amber tortoiseshell trench buckles, matte metal snaps, and high-density damask neck labels calibrated to match wool tones.',
      lbCoatT1K: 'Neck Label',
      lbCoatT1V: 'Damask Labels & Tags →',
      lbCoatT2K: 'Front & Waist',
      lbCoatT2V: 'Horn & Trench Buckles →',
      lbCoatT3K: 'Placket Snap',
      lbCoatT3V: 'Nickel-Free Metal Snaps →',
      lbCoatBtn: 'View Trench & Button Samples',
      lbShellTitle: 'Luxury Technical Parka · Performance Hardware',
      lbShellDesc: 'Matte spring cord locks, brushed alloy sliders, and molded eco-silicone sleeve emblems built for cold-weather wash durability and quiet-luxury aesthetics.',
      lbShellT1K: 'Hood & Hem',
      lbShellT1V: '294 Stocked Cord Locks →',
      lbShellT2K: 'Main Zipper',
      lbShellT2V: 'Custom Sliders & Pulls →',
      lbShellT3K: 'Sleeve Emblem',
      lbShellT3V: '3D Silicone & TPU Badges →',
      lbShellBtn: 'View 294 Cord Lock Samples',
      atelierTitle: 'Macro Craftsmanship · Engineered for Close Inspection',
      atelierDesc: 'From sculpted 3D satin embroidery and silky zipper action to iridescent mother-of-pearl luster and precision 4-part snaps—every batch follows your signed master sample.',
      atelierInquireBtn: 'Request Custom Sampling',
      barudanWatchBtn: 'View Barudan Workshop Clip',
      prodTitle: '8 Core Categories · Direct Source Supply',
      prodDesc: 'Every label, badge, and hardware component is tailored to your brand artwork. Select any category to inspect studio photography, macro specs, and garment applications.',
      spotInquire: 'Request Sampling for This Line',
      spotSeeSamples: 'View Matching Sample Boards →',
      catTitle: 'Digital Sample Library · Swatches & Multi-Angle Views',
      catDesc: '12 stocked and custom trim collections photographed in true industrial finishes—matte black, gunmetal, nickel, antique brass & natural horn. Click any card to switch studio, macro, on-garment & factory board views.',
      openShortlist: 'Open Sample Shortlist',
      fAll: 'All Collections (12)',
      fCord: 'Cord Locks & Plastic (294+)',
      fButton: 'Buttons & Trench Buckles',
      fMetal: 'Metal Snaps & Hardware',
      fLabel: 'Labels, Embroidery & Webbing',
      searchPlaceholder: 'Search code or keyword, e.g. SL-001, snap, horn...',
      viewsUnit: ' Views',
      viewDetails: 'Inspect Angles',
      addShortlist: 'Shortlist',
      pickedShortlist: 'Shortlisted ✓',
      studioInquireNow: 'Inquire with This Collection',
      swipeHint: 'Swipe left or right',
      emptySearch: 'No matching sample collections found. Try clearing the search or switching filters.',
      specCodes: 'Factory Mold Codes',
      specMaterial: 'Base Materials',
      specFinish: 'Standard & Custom Finishes',
      specApp: 'Ideal Garment Applications',
      procTitle: 'From Vector Artwork to Full Garment Trim Delivery',
      procDesc: 'A disciplined 6-step customization workflow backed by 4-stage quality control anchored to your signed confirmation sample.',
      st1: 'Briefing',
      st2: 'Matching',
      st3: 'Sampling',
      st4: 'Production',
      st5: '4-Stage QC',
      st6: 'Dispatch',
      p1t: 'Artwork & Garment Brief',
      p1d: 'Share vector files (AI / PDF), garment reference photos, or physical samples with target colorways and lead times.',
      p2t: 'Mold Code & Color Matching',
      p2d: 'Select from 350+ existing mold codes and Pantone references across yarns, POM resin, and metal plating.',
      p3t: 'Physical Sampling & Sign-Off',
      p3d: 'Physical prototypes shipped for tactile, color, and tension approval before bulk production begins.',
      p4t: 'Source Production Scheduling',
      p4d: 'Coordinated across our Songjiang base and dedicated craft lines with transparent milestone updates.',
      p5t: '4-Stage Quality Inspection',
      p5d: 'Incoming color check, pre-production seal, inline checks, and final batch inspection before packing.',
      p6t: 'Color/Size-Sorted Dispatch',
      p6d: 'Labeled cleanly by colorway and SKU, delivered straight to your garment factory or export forwarder.',
      qcTitle: '4-Stage Quality Control & Strict Brand IP Protection',
      qcDesc: 'Third-party eco and physical durability testing supported upon request (OEKO-TEX certification in progress).',
      q1t: 'Zero Batch Color Drift',
      q1d: 'Plating baths and yarn dye lots verified against your signed master swatch',
      q2t: 'Needle-Detector & Wash Ready',
      q2d: 'Nickel-free brass, anti-rust finishes, and cold-resistant POM for export standards',
      q3t: 'Strict IP Confidentiality',
      q3d: 'Client logos and unreleased molds stay strictly protected—zero infringing stock sold',
      q4t: 'Agile Sampling to Bulk',
      q4d: 'Flexible for debut runway collections and reliable for repeat export volume',
      aboutTitle: '20 Years of Shanghai Source Manufacturing',
      aboutLead: 'Since 2006, Shanghai Bangqi Clothing Co., Ltd. (BUNKEY) has lived by "Perfection Lies in Every Detail."',
      aboutP1: 'Headquartered at Vanke Qibao International in Shanghai with our Songjiang production base and specialized craft lines, BUNKEY supplies all 8 core garment trim categories directly from the source.',
      aboutP2: 'With 350+ stocked cord lock and metal snap mold codes alongside full custom tooling, we help apparel brands and trading partners align colorways, reduce sourcing friction, and ship on schedule.',
      hl1k: 'Heritage',
      hl1v: 'Est. 2006 · 20 years specializing in direct garment trim customization',
      hl2k: 'Shanghai Showroom',
      hl2v: 'Room 511, Bldg. 9, Vanke Qibao International, Lane 1333 Xinlong Rd., Minhang',
      hl3k: 'Manufacturing Base',
      hl3v: 'Bldg. A1, No. 5 Xinsong Rd., Songjiang District, Shanghai',
      hl4k: 'Who We Serve',
      hl4v: 'Domestic & international fashion labels, design studios, and garment exporters',
      hl5k: 'Compliance',
      hl5v: 'Eco-material options & 3rd-party lab testing supported (OEKO-TEX in progress)',
      galCap1: 'Sampling Atelier · Color matching across damask yarns, silk thread & metal hardware',
      galCap2: 'Shanghai Office · Vanke Qibao International Bldg. 9',
      galCap3: 'BUNKEY Client Showroom · Room 511',
      footerBrand: 'Shanghai Bangqi Clothing Co., Ltd.',
      fkContact: 'Sales Director',
      fvPerson: 'Shi Hong (Hong)',
      fkPhone: 'Direct Phone / WeChat',
      fkEmail: 'Business Email',
      fkWeb: 'Website / QQ',
      fkOffice: 'Shanghai Office & Showroom',
      fvOffice: 'Room 511, Bldg. 9, Vanke Qibao International, Lane 1333 Xinlong Rd., Shanghai',
      fkFactory: 'Production Address',
      fvFactory: 'Bldg. A1, No. 5 Xinsong Rd., Songjiang District, Shanghai',
      qrTitle: 'Scan WeChat · Direct Line to Shi Hong',
      qrSub: 'Send garment photos, vector files, or sample codes for fast quoting',
      footerCopy: '© 2026 Shanghai Bangqi Clothing Co., Ltd. (BUNKEY) · Est. 2006',
      footerNote: 'Visuals feature commercial studio photography alongside real factory sample boards; bulk orders match signed samples.',
      filmSub: 'Factory Floor Clip',
      filmTitle: 'Barudan Multi-Head Embroidery Production Line',
      drawerTitle: 'Custom Inquiry & Sample Shortlist',
      pickedLabel: 'Shortlisted Collections & Categories',
      emptyPicked: 'No sample boards shortlisted yet—select any card or describe your project below.',
      fCompany: 'Company / Brand Name',
      fContact: 'Contact Name & Phone / WeChat',
      fQty: 'Estimated Order Volume',
      fNote: 'Garment style, Pantone colors, or target delivery date',
      drawerQrTitle: 'Copy your brief & scan WeChat to reach Shi Hong',
      drawerQrSub: 'Tel +86 139 1740 7775 · shihong2315@sina.com',
      copyRfq: 'Copy Brief for WeChat',
      emailRfq: 'Send Email',
      toastCopied: 'Inquiry brief copied—paste directly to Shi Hong on WeChat!',
      toastAdded: 'Added to shortlist',
      toastRemoved: 'Removed from shortlist',
    },
  };

  let lang = 'zh';
  let activeCatId = DATA.categories[0].id;
  let activeBrandCat = 'all';
  let activeFilter = 'all';
  let searchQuery = '';
  let picked = new Map();
  let currentModalSample = null;
  let currentModalAngleIdx = 0;
  let heroUserPaused = false;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const t = (key) => (I18N[lang] && I18N[lang][key]) || I18N.zh[key] || '';

  function showToast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  /* ================= ADAPTIVE VIDEO ENGINE (DESKTOP 1080P FIRST + MOBILE 720P + WECHAT) ================= */
  function attachAdaptiveVideo(videoEl) {
    if (!videoEl || videoEl.dataset.attached === '1') return;
    videoEl.dataset.attached = '1';
    // Desktop ALWAYS plays full crisp 1080p master; only narrow phones use 720p mobile stream
    const useMobile = isMobileViewport();
    const src = useMobile ? videoEl.dataset.srcMobile : videoEl.dataset.srcDesktop;
    if (!src) return;
    videoEl.muted = true;
    videoEl.playsInline = true;
    videoEl.src = src;
    videoEl.load();
    videoEl.addEventListener('playing', () => videoEl.classList.add('is-playing'), { once: true });
    videoEl.play().catch(() => {});
  }

  function initAdaptiveVideos() {
    const heroVideo = $('#hero-video');
    const atelierVideo = $('#atelier-video');

    // Desktop starts 1080p hero film immediately; mobile defers slightly behind poster
    if (!isMobileViewport()) {
      attachAdaptiveVideo(heroVideo);
    } else if ('requestIdleCallback' in window) {
      requestIdleCallback(() => attachAdaptiveVideo(heroVideo), { timeout: 600 });
    } else {
      setTimeout(() => attachAdaptiveVideo(heroVideo), 350);
    }

    // Viewport-aware pause/resume + lazy attach for Atelier video (saves phone battery & bandwidth)
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const vid = entry.target;
            if (entry.isIntersecting) {
              if (vid.dataset.attached !== '1') attachAdaptiveVideo(vid);
              if (vid === heroVideo && heroUserPaused) return;
              vid.play().catch(() => {});
            } else if (vid.dataset.attached === '1' && !vid.paused) {
              vid.pause();
            }
          });
        },
        { rootMargin: '220px 0px', threshold: 0.05 }
      );
      if (heroVideo) io.observe(heroVideo);
      if (atelierVideo) io.observe(atelierVideo);
    } else if (atelierVideo) {
      setTimeout(() => attachAdaptiveVideo(atelierVideo), 1600);
    }

    // WeChat iOS / Android inline autoplay unlock
    const tryPlayAllVisible = () => {
      if (heroVideo && heroVideo.dataset.attached === '1' && !heroUserPaused) {
        heroVideo.play().catch(() => {});
      }
      if (atelierVideo && atelierVideo.dataset.attached === '1') {
        const rect = atelierVideo.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          atelierVideo.play().catch(() => {});
        }
      }
    };
    document.addEventListener('WeixinJSBridgeReady', tryPlayAllVisible, false);
    document.addEventListener('touchstart', tryPlayAllVisible, { once: true, passive: true });
  }

  /* ================= DAWNUI POINTER-TRACKING FLUID GLASS GLOW & STEP INTERACTION ================= */
  function bindFluidGlow() {
    if (window.matchMedia('(hover: hover)').matches) {
      $$('.fluid-card').forEach((card) => {
        card.addEventListener('pointermove', (e) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${((e.clientX - rect.left) / rect.width) * 100}%`);
          card.style.setProperty('--my', `${((e.clientY - rect.top) / rect.height) * 100}%`);
        });
      });
    }

    const stepCards = $$('.process-step');
    const activateStep = (target) => {
      stepCards.forEach((c) => c.classList.toggle('is-active', c === target));
    };
    stepCards.forEach((card) => {
      card.addEventListener('pointerenter', () => activateStep(card));
      card.addEventListener('focus', () => activateStep(card));
      card.addEventListener('click', () => activateStep(card));
    });
  }

  /* ================= HEADER SCROLL & HERO VIDEO PLAY/PAUSE ================= */
  function initChromeAndHero() {
    const header = $('#site-header');
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const menuBtn = $('#menu-toggle');
    const nav = $('#main-nav');
    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    $$('a', nav).forEach((a) =>
      a.addEventListener('click', () => {
        nav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      })
    );

    const heroVideo = $('#hero-video');
    const playToggle = $('#hero-play-toggle');
    const playIcon = $('#hero-play-icon');
    const playLabel = $('#hero-play-label');

    const updatePlayUi = () => {
      const paused = heroVideo.paused;
      playToggle.setAttribute('aria-pressed', String(paused));
      playLabel.textContent = paused ? t('heroPlay') : t('heroPause');
      playIcon.innerHTML = paused
        ? '<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>'
        : '<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
    };

    playToggle.addEventListener('click', () => {
      if (heroVideo.dataset.attached !== '1') attachAdaptiveVideo(heroVideo);
      if (heroVideo.paused) {
        heroUserPaused = false;
        heroVideo.play().catch(() => {});
      } else {
        heroUserPaused = true;
        heroVideo.pause();
      }
      updatePlayUi();
    });
    heroVideo.addEventListener('play', updatePlayUi);
    heroVideo.addEventListener('pause', updatePlayUi);
  }

  /* ================= HERO QUICK CATEGORY TAGS & PRODUCT EXPLORER ================= */
  function renderHeroTags() {
    const wrap = $('#hero-tags');
    wrap.innerHTML = DATA.categories
      .map(
        (c) =>
          `<button type="button" class="hero-tag" data-hero-cat="${c.id}">${
            lang === 'zh' ? c.nameCn : c.nameEn
          }</button>`
      )
      .join('');
    $$('.hero-tag', wrap).forEach((btn) => {
      btn.addEventListener('click', () => {
        selectCategory(btn.dataset.heroCat);
        $('#products').scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function renderCategoryTabs() {
    const tabs = $('#cat-tabs');
    tabs.innerHTML = DATA.categories
      .map(
        (c) => `<button type="button" class="cat-tab" role="tab" aria-selected="${
          c.id === activeCatId
        }" data-cat="${c.id}">${c.code} ${lang === 'zh' ? c.nameCn : c.nameEn}</button>`
      )
      .join('');

    $$('.cat-tab', tabs).forEach((btn) => {
      btn.addEventListener('click', () => selectCategory(btn.dataset.cat));
    });

    const strip = $('#all-cats-strip');
    strip.innerHTML = DATA.categories
      .map(
        (c) => `
      <button type="button" class="mini-cat ${c.id === activeCatId ? 'is-active' : ''}" data-cat="${c.id}">
        <div class="mini-cat-img img-shell">
          <img class="lazy-img" src="${imgTier(c.mainImg, 'card')}" data-fallback="${c.mainImg}" alt="${lang === 'zh' ? c.nameCn : c.nameEn}" loading="lazy" decoding="async">
        </div>
        <div class="mini-cat-title"><span>${lang === 'zh' ? c.nameCn : c.nameEn}</span><span class="tabular" style="color:var(--gold);">${c.code}</span></div>
        <div class="mini-cat-sub">${c.nameEn}</div>
      </button>`
      )
      .join('');

    enhanceImages(strip);
    $$('.mini-cat', strip).forEach((btn) => {
      btn.addEventListener('click', () => {
        selectCategory(btn.dataset.cat);
        $('#cat-spotlight').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    });
  }

  function renderCategorySpotlight() {
    const cat = DATA.categories.find((c) => c.id === activeCatId) || DATA.categories[0];
    const tier = isMobileViewport() ? 'card' : 'hd';
    const mainImg = $('#spot-main-img');
    const detailImg = $('#spot-detail-img');

    [
      [mainImg, cat.mainImg, lang === 'zh' ? cat.nameCn : cat.nameEn],
      [detailImg, cat.detailImg, lang === 'zh' ? cat.detailCaptionCn : cat.detailCaptionEn],
    ].forEach(([el, orig, alt]) => {
      const nextSrc = imgTier(orig, tier);
      if (el.getAttribute('src') !== nextSrc) {
        el.dataset.bound = '0';
        el.dataset.retried = '';
        el.dataset.fallback = orig;
        el.classList.remove('is-loaded');
        const shell = el.closest('.img-shell');
        if (shell) shell.classList.remove('has-loaded');
        el.src = nextSrc;
      }
      el.alt = alt;
    });
    enhanceImages($('#cat-spotlight'));

    $('#spot-detail-cap').textContent = lang === 'zh' ? cat.detailCaptionCn : cat.detailCaptionEn;
    $('#spot-heading').textContent = lang === 'zh' ? cat.nameCn : cat.nameEn;
    $('#spot-en').textContent = lang === 'zh' ? cat.nameEn : `${cat.code} · ${cat.nameCn}`;
    $('#spot-sub').textContent = lang === 'zh' ? cat.subtitleCn : cat.subtitleEn;
    $('#spot-desc').textContent = lang === 'zh' ? cat.descCn : cat.descEn;

    $('#spot-specs').innerHTML = cat.specs
      .map(
        (s) => `
      <div class="spec-row">
        <div class="spec-k">${lang === 'zh' ? s.kCn : s.kEn}</div>
        <div class="spec-v">${lang === 'zh' ? s.vCn : s.vEn}</div>
      </div>`
      )
      .join('');

    const apps = lang === 'zh' ? cat.appsCn : cat.appsEn;
    $('#spot-apps').innerHTML = apps.map((a) => `<span>${a}</span>`).join('');
  }

  function selectCategory(id) {
    activeCatId = id;
    renderCategoryTabs();
    renderCategorySpotlight();
  }

  /* ================= SELECTED BRANDS WALL ================= */
  function renderBrandWall() {
    const grid = $('#brand-wall-grid');
    if (!grid || !DATA.brands) return;
    const list =
      activeBrandCat === 'all'
        ? DATA.brands
        : DATA.brands.filter((b) => b.cat === activeBrandCat);

    grid.innerHTML = list
      .map(
        (b) => `
      <div class="brand-tile fluid-card" tabindex="0" role="group" aria-label="${b.name}">
        <div class="brand-logo-box">
          <img src="${b.img}" alt="${b.name}" loading="lazy" decoding="async">
        </div>
        <span class="brand-tile-meta">${lang === 'zh' ? b.tagCn : b.tagEn}</span>
      </div>`
      )
      .join('');

    if (window.matchMedia('(hover: hover)').matches) {
      $$('.brand-tile', grid).forEach((card) => {
        card.addEventListener('pointermove', (e) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${((e.clientX - rect.left) / rect.width) * 100}%`);
          card.style.setProperty('--my', `${((e.clientY - rect.top) / rect.height) * 100}%`);
        });
      });
    }

    // Mobile tap toggles crisp color reveal cleanly
    $$('.brand-tile', grid).forEach((card) => {
      card.addEventListener('click', () => {
        const wasLit = card.classList.contains('is-lit');
        $$('.brand-tile.is-lit', grid).forEach((c) => c.classList.remove('is-lit'));
        if (!wasLit) card.classList.add('is-lit');
      });
    });
  }

  /* ================= REALISTIC MULTI-VIEW DIGITAL SAMPLE LIBRARY ================= */
  function getFilteredSamples() {
    const q = searchQuery.trim().toLowerCase();
    return DATA.samples.filter((item) => {
      if (activeFilter !== 'all' && item.cat !== activeFilter) return false;
      if (!q) return true;
      const hay = [
        item.id,
        item.codes,
        item.titleCn,
        item.titleEn,
        item.summaryCn,
        item.summaryEn,
        item.materialCn,
        item.finishCn,
        item.appCn,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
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
        const title = lang === 'zh' ? item.titleCn : item.titleEn;
        const summary = lang === 'zh' ? item.summaryCn : item.summaryEn;

        // Ultra-tiny 160px WebP thumbs (~2.5KB each!) so 48 mini thumbs never choke mobile bandwidth
        const miniThumbs = item.gallery
          .slice(0, 4)
          .map(
            (g, idx) => `
          <button type="button" class="mini-angle-thumb img-shell" data-open-sample="${item.id}" data-angle="${idx}" title="${
              lang === 'zh' ? g.tabCn : g.tabEn
            }">
            <img class="lazy-img" src="${imgTier(g.img, 'thumb')}" data-fallback="${g.img}" alt="${lang === 'zh' ? g.tabCn : g.tabEn}" loading="lazy" decoding="async">
          </button>`
          )
          .join('');

        return `
        <article class="sample-card">
          <button type="button" class="sample-thumb img-shell" data-open-sample="${item.id}" data-angle="0" aria-label="${title}">
            <img class="lazy-img" src="${imgTier(item.cover, isMobileViewport() ? 'card' : 'hd')}" data-fallback="${item.cover}" alt="${title}" loading="lazy" decoding="async">
            <div class="sample-top-pills">
              <span class="pill-code tabular">${item.id}</span>
              <span class="pill-views tabular">${item.gallery.length}${t('viewsUnit')}</span>
            </div>
          </button>

          <div class="sample-mini-strip" aria-label="快速切换展示视角">
            ${miniThumbs}
          </div>

          <div class="sample-body">
            <div class="sample-title">${title}</div>
            <div class="sample-codes tabular">${item.codes}</div>
            <p class="sample-summary">${summary}</p>
            <div class="sample-foot">
              <button type="button" class="sample-detail-btn" data-open-sample="${item.id}" data-angle="0">${t('viewDetails')}</button>
              <button type="button" class="sample-pick-btn ${isPicked ? 'picked' : ''}" data-pick-id="${item.id}">
                ${isPicked ? t('pickedShortlist') : t('addShortlist')}
              </button>
            </div>
          </div>
        </article>`;
      })
      .join('');

    enhanceImages(grid);

    $$('[data-open-sample]', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        openSampleModal(btn.dataset.openSample, Number(btn.dataset.angle || 0));
      });
    });

    $$('[data-pick-id]', grid).forEach((btn) => {
      btn.addEventListener('click', () => togglePickSample(btn.dataset.pickId));
    });
  }

  /* ================= MULTI-VIEW SAMPLE DETAIL STUDIO MODAL (WITH MOBILE SWIPE) ================= */
  function openSampleModal(sampleId, angleIdx = 0) {
    const item = DATA.samples.find((s) => s.id === sampleId);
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

    const activeImg = $('#studio-active-img');
    const hdUrl = imgTier(angle.img, 'hd');
    activeImg.dataset.bound = '0';
    activeImg.dataset.retried = '';
    activeImg.dataset.fallback = angle.img;
    activeImg.classList.remove('is-loaded');
    const shell = activeImg.closest('.img-shell');
    if (shell) shell.classList.remove('has-loaded');
    activeImg.src = hdUrl;
    activeImg.alt = `${lang === 'zh' ? item.titleCn : item.titleEn} - ${
      lang === 'zh' ? angle.tabCn : angle.tabEn
    }`;
    enhanceImages($('#studio-swipe-area'));

    // Preload next angle in background for instant switching
    const nextAngle = item.gallery[(currentModalAngleIdx + 1) % item.gallery.length];
    if (nextAngle) {
      const pre = new Image();
      pre.src = imgTier(nextAngle.img, 'hd');
    }

    $('#studio-summary').textContent = lang === 'zh' ? item.summaryCn : item.summaryEn;

    $('#studio-thumbs').innerHTML = item.gallery
      .map(
        (g, i) => `
      <button type="button" class="studio-thumb-btn ${i === currentModalAngleIdx ? 'active' : ''}" data-studio-idx="${i}">
        <img src="${imgTier(g.img, 'thumb')}" alt="${lang === 'zh' ? g.tabCn : g.tabEn}" decoding="async">
        <span>${lang === 'zh' ? g.tabCn : g.tabEn}</span>
      </button>`
      )
      .join('');

    $$('.studio-thumb-btn', $('#studio-thumbs')).forEach((btn) => {
      btn.addEventListener('click', () => {
        currentModalAngleIdx = Number(btn.dataset.studioIdx);
        renderSampleModal();
      });
    });

    $('#studio-specs').innerHTML = `
      <div class="studio-spec-row"><strong>${t('specCodes')}</strong><span class="tabular">${item.codes}</span></div>
      <div class="studio-spec-row"><strong>${t('specMaterial')}</strong><span>${lang === 'zh' ? item.materialCn : item.materialEn}</span></div>
      <div class="studio-spec-row"><strong>${t('specFinish')}</strong><span>${lang === 'zh' ? item.finishCn : item.finishEn}</span></div>
      <div class="studio-spec-row"><strong>${t('specApp')}</strong><span>${lang === 'zh' ? item.appCn : item.appEn}</span></div>
    `;

    const isPicked = picked.has(item.id);
    const pickBtn = $('#studio-pick-btn');
    pickBtn.textContent = isPicked ? t('pickedShortlist') : t('addShortlist');
    pickBtn.classList.toggle('btn-primary', isPicked);
    pickBtn.classList.toggle('btn-ink', !isPicked);
  }

  function bindModalSwipe() {
    const area = $('#studio-swipe-area');
    if (!area) return;
    let startX = 0;
    let startY = 0;
    area.addEventListener(
      'touchstart',
      (e) => {
        if (!e.touches || !e.touches.length) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      },
      { passive: true }
    );
    area.addEventListener(
      'touchend',
      (e) => {
        if (!currentModalSample || !e.changedTouches || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
          const total = currentModalSample.gallery.length;
          currentModalAngleIdx = dx < 0 ? (currentModalAngleIdx + 1) % total : (currentModalAngleIdx - 1 + total) % total;
          renderSampleModal();
        }
      },
      { passive: true }
    );
  }

  function closeSampleModal() {
    $('#sample-modal').classList.remove('open');
    document.body.style.overflow = '';
  }

  /* ================= WORKSHOP VIDEO MODAL ================= */
  function openWorkshopModal() {
    const modal = $('#film-modal');
    const vid = $('#theater-video');
    if (vid.dataset.loaded !== '1' && vid.dataset.src) {
      vid.dataset.loaded = '1';
      vid.src = vid.dataset.src;
      vid.load();
    }
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    vid.currentTime = 0;
    vid.play().catch(() => {});
  }

  function closeFilmModal() {
    const vid = $('#theater-video');
    vid.pause();
    $('#film-modal').classList.remove('open');
    document.body.style.overflow = '';
  }

  /* ================= SHORTLIST & INQUIRY DRAWER ================= */
  function togglePickSample(sampleId) {
    const item = DATA.samples.find((s) => s.id === sampleId);
    if (!item) return;
    if (picked.has(sampleId)) {
      picked.delete(sampleId);
      showToast(`${t('toastRemoved')} (${item.id})`);
    } else {
      picked.set(sampleId, `${item.id} ${lang === 'zh' ? item.titleCn : item.titleEn}`);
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
      const badge = $(sel);
      if (!badge) return;
      badge.textContent = String(count);
      badge.hidden = count === 0;
    });

    const chips = $('#picked-chips');
    if (count === 0) {
      chips.innerHTML = `<span style="font-size:0.82rem; color:var(--muted);">${t('emptyPicked')}</span>`;
    } else {
      chips.innerHTML = Array.from(picked.entries())
        .map(
          ([k, label]) => `
        <span class="picked-chip">
          <span>${label}</span>
          <button type="button" data-remove-pick="${k}" aria-label="移除">×</button>
        </span>`
        )
        .join('');
      $$('[data-remove-pick]', chips).forEach((btn) => {
        btn.addEventListener('click', () => {
          picked.delete(btn.dataset.removePick);
          syncPickedUI();
        });
      });
    }

    renderCatalog();
    if (currentModalSample && $('#sample-modal').classList.contains('open')) {
      renderSampleModal();
    }
  }

  function openDrawer() {
    syncPickedUI();
    $('#drawer-overlay').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    $('#drawer-overlay').classList.remove('open');
    document.body.style.overflow = '';
  }

  function buildRfqText() {
    const company = $('#rfq-company').value.trim() || (lang === 'zh' ? '未填写' : 'N/A');
    const contact = $('#rfq-contact').value.trim() || (lang === 'zh' ? '未填写' : 'N/A');
    const qty = $('#rfq-qty').value;
    const note = $('#rfq-note').value.trim() || (lang === 'zh' ? '无' : 'None');
    const list = picked.size ? Array.from(picked.values()).join('、') : (lang === 'zh' ? '整套辅料咨询' : 'Full Trim Inquiry');

    return [
      '【上海邦旗服饰 BUNKEY · 定制询盘清单】',
      `关注样卡/品类：${list}`,
      `公司/品牌：${company}`,
      `联系人与方式：${contact}`,
      `预计量级：${qty}`,
      `补充说明：${note}`,
    ].join('\n');
  }

  /* ================= BILINGUAL ENGINE ================= */
  function applyLanguage(nextLang) {
    lang = nextLang;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    $('#lang-zh').setAttribute('aria-pressed', String(lang === 'zh'));
    $('#lang-en').setAttribute('aria-pressed', String(lang === 'en'));

    $$('[data-i18n]').forEach((el) => {
      const val = t(el.dataset.i18n);
      if (val) el.textContent = val;
    });
    $('#hero-title').innerHTML = t('heroTitleHtml');
    $('#catalog-search').placeholder = t('searchPlaceholder');

    const heroVideo = $('#hero-video');
    $('#hero-play-label').textContent = heroVideo.paused ? t('heroPlay') : t('heroPause');

    renderHeroTags();
    renderBrandWall();
    renderCategoryTabs();
    renderCategorySpotlight();
    syncPickedUI();
  }

  /* ================= EVENT BINDING ================= */
  function bindEvents() {
    $('#lang-zh').addEventListener('click', () => applyLanguage('zh'));
    $('#lang-en').addEventListener('click', () => applyLanguage('en'));

    $$('[data-open-film]').forEach((btn) =>
      btn.addEventListener('click', () => openWorkshopModal())
    );
    $('#close-film-modal').addEventListener('click', closeFilmModal);
    $('#film-modal').addEventListener('click', (e) => {
      if (e.target.id === 'film-modal') closeFilmModal();
    });

    $('#close-sample-modal').addEventListener('click', closeSampleModal);
    $('#sample-modal').addEventListener('click', (e) => {
      if (e.target.id === 'sample-modal') closeSampleModal();
    });
    $('#studio-pick-btn').addEventListener('click', () => {
      if (currentModalSample) togglePickSample(currentModalSample.id);
    });
    $('#studio-inquire-btn').addEventListener('click', () => {
      if (currentModalSample && !picked.has(currentModalSample.id)) {
        togglePickSample(currentModalSample.id);
      }
      closeSampleModal();
      openDrawer();
    });

    ['#open-drawer-btn', '#prod-inquiry-btn', '#open-shortlist-btn'].forEach((sel) => {
      const el = $(sel);
      if (el) el.addEventListener('click', openDrawer);
    });
    $('#atelier-inquire-btn').addEventListener('click', () => {
      addPickedCustom('CUSTOM-CRAFT', lang === 'zh' ? '来图专属工艺打样咨询' : 'Custom Craft Sampling Inquiry');
      openDrawer();
    });
    $('#lb-bom-btn').addEventListener('click', () => {
      addPickedCustom('BOM-SUITE', lang === 'zh' ? '整套成衣辅料 BOM 配色' : 'Full Garment Trim BOM');
      openDrawer();
    });
    $('#spot-inquire-cat').addEventListener('click', () => {
      const cat = DATA.categories.find((c) => c.id === activeCatId);
      if (cat) addPickedCustom(`CAT-${cat.code}`, `${cat.code} ${lang === 'zh' ? cat.nameCn : cat.nameEn}`);
      openDrawer();
    });
    $('#spot-jump-samples').addEventListener('click', () => {
      const cat = DATA.categories.find((c) => c.id === activeCatId);
      setCatalogFilter((cat && cat.linkedSampleFilter) || 'all');
      $('#catalog').scrollIntoView({ behavior: 'smooth' });
    });

    $$('[data-jump-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectCategory(btn.dataset.jumpCat);
        $('#products').scrollIntoView({ behavior: 'smooth' });
      });
    });

    $$('[data-jump-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setCatalogFilter(btn.dataset.jumpFilter);
        $('#catalog').scrollIntoView({ behavior: 'smooth' });
      });
    });

    $$('.filter-pill', $('#filter-pills')).forEach((btn) => {
      btn.addEventListener('click', () => setCatalogFilter(btn.dataset.filter));
    });

    $$('[data-brand-cat]', $('#brand-filters')).forEach((btn) => {
      btn.addEventListener('click', () => {
        activeBrandCat = btn.dataset.brandCat;
        $$('[data-brand-cat]', $('#brand-filters')).forEach((b) =>
          b.setAttribute('aria-pressed', String(b.dataset.brandCat === activeBrandCat))
        );
        renderBrandWall();
      });
    });

    $('#catalog-search').addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderCatalog();
    });

    $('#close-drawer').addEventListener('click', closeDrawer);
    $('#drawer-overlay').addEventListener('click', (e) => {
      if (e.target.id === 'drawer-overlay') closeDrawer();
    });

    $('#copy-rfq-btn').addEventListener('click', () => {
      const text = buildRfqText();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(t('toastCopied')));
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        showToast(t('toastCopied'));
      }
    });

    $('#email-rfq-btn').addEventListener('click', () => {
      const subject = encodeURIComponent('上海邦旗服饰 BUNKEY · 服装辅料定制询盘');
      const body = encodeURIComponent(buildRfqText());
      window.location.href = `mailto:${DATA.brand.contact.email}?subject=${subject}&body=${body}`;
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeSampleModal();
        closeFilmModal();
        closeDrawer();
      }
    });
  }

  function setCatalogFilter(filterKey) {
    activeFilter = filterKey;
    $$('.filter-pill', $('#filter-pills')).forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.filter === filterKey))
    );
    renderCatalog();
  }

  initChromeAndHero();
  bindFluidGlow();
  bindModalSwipe();
  bindEvents();
  enhanceImages(document);
  applyLanguage('zh');
  initAdaptiveVideos();
})();
