(function () {
  'use strict';

  var root = document.documentElement;
  var themeBtn = document.getElementById('theme-toggle');
  var langBtn = document.getElementById('lang-toggle');

  var THEME_ICONS = {
    light: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    dark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
  };

  var STRINGS = {
    en: {
      page_title: 'Jinhao Tian',
      meta_desc: 'Jinhao Tian — Network Engineering undergraduate at Gansu Minzu Normal University. Routing and switching, campus network operations, and access security.',

      sidebar_title: 'Contents',
      sb_edu_venue: '2023 – 2027',
      sb_edu: 'Education · Gansu Minzu Normal University',
      sb_exp_venue: 'Internships & roles',
      sb_exp: 'Network center, academic affairs, student association',
      sb_skills_venue: 'Capabilities',
      sb_skills: 'Routing, operations, access security, Linux',
      sb_honors_venue: 'Awards',
      sb_honors: 'Provincial competitions in technology and security',
      sb_certs_venue: 'Credentials',
      sb_certs: 'CET-4, Putonghua 2A, NCRE Level 3',

      aria_sections: 'Section list',
      aria_contact: 'Contact links',
      aria_email: 'Email',
      aria_phone: 'Phone',
      aria_github: 'GitHub',
      aria_resume: 'Download resume',
      aria_interests: 'Interests',
      aria_courses: 'Core coursework',
      aria_experience: 'Experience timeline',
      avatar_alt: 'Jinhao Tian',

      bio1: 'I am a fourth-year undergraduate in Network Engineering at Gansu Minzu Normal University, graduating in 2027. My work centres on routing and switching, campus network operations, and access security — the layer where configuration meets the cable.',
      bio2: "Since 2025 I have worked as a network operations intern at the university's Information Network Center, where I answer repair tickets, trace IP conflicts and Layer-2 loops, and inspect switches and access points. I also support academic records and examination administration, and I have competed twice in provincial cyber security CTFs.",
      interest1: 'Routing & Switching',
      interest2: 'Network Operations',
      interest3: 'Access Security',
      interest4: 'Linux',
      interest5: 'Network Security CTF',
      note: 'Based in Hezuo, Gansu · Open to internships in network operations or security.',

      edu_title: 'Education',
      edu_badge: '2023 – 2027',
      edu_school: 'Gansu Minzu Normal University',
      edu_degree: 'B.Eng. in Network Engineering · Hezuo, Gansu, China',
      edu_desc: 'Coursework follows the full path of network engineering, from cabling and switching up to network services and security, with hands-on labs built and verified in eNSP.',
      course1: 'Computer Networks',
      course2: 'Operating Systems',
      course3: 'Database Systems',
      course4: 'Routing & Switching',
      course5: 'Computer Organization',
      course6: 'Data Structures',
      course7: 'Java',
      course8: 'Network Security',

      exp_title: 'Experience',
      exp1_org: 'Information Network Center',
      exp1_role: 'Network Operations Intern',
      exp1_focus: 'Campus network repair and maintenance',
      exp1_period: 'Sep 2025 – Jul 2026',
      exp2_org: 'Academic Affairs',
      exp2_role: 'Student Assistant, Records & Exams',
      exp2_focus: 'Registration, transcripts and examination administration',
      exp2_period: 'Sep 2026 – Present',
      exp3_org: 'Student Association',
      exp3_role: 'Head of Network Department · Student Union',
      exp3_focus: 'Network training and campus IT support',
      exp3_period: 'Sep 2024 – Jun 2026',
      exp4_org: 'Gansu Minzu Normal University',
      exp4_role: 'B.Eng., Network Engineering',
      exp4_focus: 'Coursework · networks, systems, security',
      exp4_period: 'Sep 2023 – Jun 2027',

      skills_title: 'Skills',
      skill1_name: 'Routing & Switching',
      skill1_level: 'Proficient',
      skill1_desc: 'Build and verify network topologies in eNSP; configure VLANs and trunk links, static and dynamic routing, then test end-to-end connectivity.',
      skill2_name: 'Network Operations',
      skill2_level: 'Proficient',
      skill2_desc: 'Respond to repair tickets and diagnose IP conflicts, Layer-2 loops and wireless faults; inspect switches and access points, adjust VLANs, and block unauthorised route advertisements.',
      skill3_name: 'Access Security',
      skill3_level: 'Familiar',
      skill3_desc: 'Apply access-side security configuration and VLAN isolation; identify and block rogue routes; practise vulnerability discovery and traffic analysis through CTF competitions.',
      skill4_name: 'Linux & Office Tools',
      skill4_level: 'Working knowledge',
      skill4_desc: 'Comfortable with common Linux commands and file operations; use Word, Excel and PowerPoint for records, statistics and reporting.',

      honors_title: 'Honors',
      honor1: '“Challenge Cup” Gansu Provincial Academic & Technical Works Competition',
      prize1: 'Special Prize',
      honor2: 'Chinese Collegiate Computing Competition, Gansu Division',
      prize2: 'Third Prize',
      honor3: 'National College Mathematics Competition, Non-Mathematics Track',
      prize3: 'Second Prize',
      honor4: 'Gansu Provincial Cyber Security CTF',
      prize4: 'Two-time participant',

      certs_title: 'Certificates',
      cert1: 'College English Test — Band 4',
      cert2: 'Putonghua Proficiency Test — Level 2A',
      cert3: 'National Computer Rank Examination — Level 3',

      credit_before: 'Design adapted from ',
      credit_link: "Zesong Yang's homepage",
      credit_after: '.'
    },

    zh: {
      page_title: '田锦豪 | 网络工程 · Jinhao Tian',
      meta_desc: '田锦豪（Jinhao Tian），甘肃民族师范学院网络工程专业本科生，专注路由交换、校园网运维与接入安全，具备校园网排障与运维实习经验。',

      sidebar_title: '目录',
      sb_edu_venue: '2023 – 2027',
      sb_edu: '教育 · 甘肃民族师范学院',
      sb_exp_venue: '实习与职务',
      sb_exp: '信息网络中心、教务处、学生组织',
      sb_skills_venue: '专业能力',
      sb_skills: '路由交换、网络运维、接入安全、Linux',
      sb_honors_venue: '奖项',
      sb_honors: '省级科技与网络安全竞赛',
      sb_certs_venue: '证书',
      sb_certs: 'CET-4、普通话二甲、计算机三级',

      aria_sections: '章节列表',
      aria_contact: '联系方式',
      aria_email: '电子邮箱',
      aria_phone: '电话',
      aria_github: 'GitHub 主页',
      aria_resume: '下载简历',
      aria_interests: '研究方向',
      aria_courses: '主修课程',
      aria_experience: '经历时间线',
      avatar_alt: '田锦豪',

      bio1: '我是甘肃民族师范学院网络工程专业 2023 级本科生，预计 2027 年毕业。我的关注点在路由交换、校园网运维与接入安全——也就是配置真正落到网线上的那一层。',
      bio2: '2025 年起，我在学校信息网络中心担任网络运维实习生：响应报修、排查 IP 冲突与二层环路、巡检交换机与无线 AP；同时承担学籍与考务事务，并两次组队参加甘肃省网络安全攻防竞赛。',
      interest1: '路由交换',
      interest2: '网络运维',
      interest3: '接入安全',
      interest4: 'Linux',
      interest5: '网络安全攻防',
      note: '现居甘肃合作 · 期待网络运维或安全方向的实习机会。',

      edu_title: '教育背景',
      edu_badge: '2023 – 2027',
      edu_school: '甘肃民族师范学院',
      edu_degree: '网络工程 · 工学学士 · 甘肃 合作',
      edu_desc: '课程覆盖网络工程的完整链路，从布线、交换到网络服务与安全，均在 eNSP 中动手搭建并验证。',
      course1: '计算机网络',
      course2: '操作系统',
      course3: '数据库原理',
      course4: '路由与交换技术',
      course5: '计算机组成原理',
      course6: '数据结构',
      course7: 'Java',
      course8: '网络安全',

      exp_title: '实习与经历',
      exp1_org: '信息网络中心',
      exp1_role: '网络运维实习生',
      exp1_focus: '校园网报修与日常维护',
      exp1_period: '2025.09 – 2026.07',
      exp2_org: '教务处',
      exp2_role: '学籍与考务助理',
      exp2_focus: '学籍、成绩与考务事务',
      exp2_period: '2026.09 – 至今',
      exp3_org: '学生组织',
      exp3_role: '网络部部长 · 学生会文体部',
      exp3_focus: '网络实训与校园网运维支持',
      exp3_period: '2024.09 – 2026.06',
      exp4_org: '甘肃民族师范学院',
      exp4_role: '网络工程 · 工学学士',
      exp4_focus: '课程：网络、系统与安全',
      exp4_period: '2023.09 – 2027.06',

      skills_title: '专业技能',
      skill1_name: '路由交换',
      skill1_level: '熟练',
      skill1_desc: '熟练使用 eNSP 搭建并验证网络拓扑；配置 VLAN 与 Trunk 链路、静态与动态路由，并完成端到端连通性测试。',
      skill2_name: '网络运维',
      skill2_level: '熟练',
      skill2_desc: '响应报修并排查 IP 冲突、二层环路与无线故障；巡检交换机与 AP、调整 VLAN 配置，拦截非法路由。',
      skill3_name: '接入安全',
      skill3_level: '掌握',
      skill3_desc: '完成接入侧安全配置与 VLAN 隔离；识别并拦截非法路由；通过攻防竞赛训练漏洞探测与流量分析。',
      skill4_name: 'Linux 与办公软件',
      skill4_level: '了解',
      skill4_desc: '熟悉 Linux 常用命令与文件操作；使用 Word、Excel、PowerPoint 完成记录、统计与汇报。',

      honors_title: '荣誉与奖项',
      honor1: '“挑战杯”甘肃省大学生课外学术科技作品竞赛',
      prize1: '特等奖',
      honor2: '中国大学生计算机设计大赛 · 甘肃赛区',
      prize2: '三等奖',
      honor3: '全国大学生数学竞赛（非数学类）',
      prize3: '二等奖',
      honor4: '甘肃省网络安全攻防竞赛',
      prize4: '两次参赛',

      certs_title: '证书',
      cert1: '大学英语四级（CET-4）',
      cert2: '普通话水平测试 二级甲等',
      cert3: '全国计算机等级考试 三级',

      credit_before: '版式参照 ',
      credit_link: '杨泽松的个人主页',
      credit_after: '。'
    }
  };

  var state = { lang: 'en' };

  /* ── Theme ─────────────────────────────────────────────── */
  function updateThemeLabel() {
    var dark = root.getAttribute('data-theme') === 'dark';
    var zh = state.lang === 'zh';
    var label = zh
      ? (dark ? '切换到浅色模式' : '切换到深色模式')
      : (dark ? 'Switch to light theme' : 'Switch to dark theme');
    themeBtn.setAttribute('aria-label', label);
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    themeBtn.innerHTML = THEME_ICONS[theme === 'dark' ? 'dark' : 'light'];
    updateThemeLabel();
  }

  themeBtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', next); } catch (e) {}
    applyTheme(next);
  });

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (event) {
    var saved = null;
    try { saved = localStorage.getItem('theme'); } catch (e) {}
    if (!saved) applyTheme(event.matches ? 'dark' : 'light');
  });

  /* ── Language ──────────────────────────────────────────── */
  function applyLanguage(lang) {
    var dict = STRINGS[lang] || STRINGS.en;
    state.lang = dict === STRINGS.zh ? 'zh' : 'en';

    root.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    document.title = dict.page_title;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (dict[key]) el.setAttribute('aria-label', dict[key]);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-alt');
      if (dict[key]) el.setAttribute('alt', dict[key]);
    });
    document.querySelectorAll('[data-i18n-content]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-content');
      if (dict[key]) el.setAttribute('content', dict[key]);
    });

    langBtn.textContent = state.lang === 'zh' ? 'EN' : '中文';
    langBtn.setAttribute('aria-label', state.lang === 'zh' ? '切换到英文' : 'Switch to Chinese');
    langBtn.classList.toggle('is-zh', state.lang === 'zh');

    try { localStorage.setItem('lang', state.lang); } catch (e) {}
    updateThemeLabel();
  }

  langBtn.addEventListener('click', function () {
    applyLanguage(state.lang === 'zh' ? 'en' : 'zh');
  });

  /* ── Restore preferences ───────────────────────────────── */
  var savedLang = 'en';
  try { savedLang = localStorage.getItem('lang') || 'en'; } catch (e) {}

  applyTheme(root.getAttribute('data-theme') || 'light');
  applyLanguage(savedLang === 'zh' ? 'zh' : 'en');

  /* ── Section index ─────────────────────────────────────── */
  var sidebar = document.querySelector('.paper-sidebar');
  var firstSection = document.getElementById('education');
  var lastSection = document.getElementById('certificates');

  function updateSidebar() {
    if (!sidebar || !firstSection || !lastSection) return;

    var viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    var top = firstSection.getBoundingClientRect().top;
    var bottom = lastSection.getBoundingClientRect().bottom;

    sidebar.classList.toggle(
      'is-visible',
      top < viewportHeight * 0.72 && bottom > viewportHeight * 0.28
    );
  }

  updateSidebar();
  window.addEventListener('scroll', updateSidebar, { passive: true });
  window.addEventListener('resize', updateSidebar);
})();
