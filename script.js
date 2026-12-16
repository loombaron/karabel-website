"use strict";

var TRANSLATIONS = {
  en: {
    pageTitle: "Karabel — Digital Marketing & Paid Search Agency",
    navServices: "Services",
    navApproach: "Approach",
    navContact: "Contact",
    navAuditBtn: "Request Audit",
    heroEyebrow: "GLOBAL PERFORMANCE MARKETING",
    heroTitle: "Precision Paid Search & Data-Driven Growth",
    heroSubtitle: "Karabel builds high-efficiency Google Ads architectures, resilient conversion tracking, and scalable acquisition campaigns for ambitious brands worldwide.",
    heroCtaPrimary: "Request an Audit",
    heroCtaSecondary: "Explore Services",
    metricOne: "Average ROAS Lift After Account Restructure",
    metricTwo: "Conversion Tagging & Attribution Accuracy",
    metricThree: "Multilingual Execution in English, Spanish & Mandarin",
    servicesTag: "WHAT WE DO",
    servicesTitle: "Core Growth Capabilities",
    servicesSubtitle: "Every campaign is engineered around unit economics, clean data signals, and continuous testing.",
    service1Title: "Paid Search & Shopping (PPC)",
    service1Desc: "Full-funnel Google Ads and Search Ads 360 account architecture, intent segmentation, negative keyword sculpting, and Smart Bidding calibration.",
    service2Title: "Conversion Tracking & Tagging",
    service2Desc: "End-to-end Google Tag Manager, Enhanced Conversions, and server-side signal diagnostics so bidding algorithms optimize on real revenue.",
    service3Title: "CRO & Landing Page Strategy",
    service3Desc: "Message-match audits, speed optimization, and A/B testing frameworks designed to turn expensive clicks into qualified pipeline and sales.",
    approachTag: "HOW WE WORK",
    approachTitle: "The Karabel Operating System",
    step1Title: "Signal & Account Audit",
    step1Desc: "We inspect historical spend, wasted search terms, and conversion tag health before changing a single bid.",
    step2Title: "Clean Restructure",
    step2Desc: "We consolidate fragmented campaigns into clear product and margin tiers so algorithms gather statistical power fast.",
    step3Title: "Profit-Led Scaling",
    step3Desc: "Once tROAS and tCPA targets stabilize, we systematically expand impression share across high-converting markets.",
    contactTag: "GET IN TOUCH",
    contactTitle: "Ready to Scale Your Paid Acquisition?",
    contactSubtitle: "Tell us about your current ad spend, target markets, and growth goals. Messages go directly to our team.",
    directEmailLabel: "Direct Email:",
    labelName: "Full Name",
    labelEmail: "Work Email",
    labelCompany: "Company / Website",
    labelMessage: "How Can Karabel Help?",
    submitBtn: "Send Message",
    formStatusSending: "Sending your inquiry...",
    formStatusSent: "Message sent! Our team will get back to you shortly.",
    formStatusError: "Something went wrong. Please email estebanlifich@gmail.com directly.",
    footerCopy: "© 2026 Karabel Digital Marketing Agency. All rights reserved."
  },
  es: {
    pageTitle: "Karabel — Agencia de Marketing Digital y Paid Search",
    navServices: "Servicios",
    navApproach: "Metodología",
    navContact: "Contacto",
    navAuditBtn: "Solicitar Auditoría",
    heroEyebrow: "MARKETING DE PERFORMANCE GLOBAL",
    heroTitle: "Paid Search de Precisión y Crecimiento Basado en Datos",
    heroSubtitle: "Karabel diseña arquitecturas de Google Ads de alta eficiencia, medición confiable de conversiones y campañas escalables para marcas ambiciosas en todo el mundo.",
    heroCtaPrimary: "Solicitar Auditoría",
    heroCtaSecondary: "Ver Servicios",
    metricOne: "Mejora Promedio de ROAS Tras Reestructurar Cuentas",
    metricTwo: "Precisión en Etiquetado y Atribución de Conversiones",
    metricThree: "Ejecución Multilingüe en Inglés, Español y Chino Mandarín",
    servicesTag: "QUÉ HACEMOS",
    servicesTitle: "Capacidades Principales de Crecimiento",
    servicesSubtitle: "Cada campaña está diseñada en torno a rentabilidad real, señales limpias de datos y optimización continua.",
    service1Title: "Paid Search y Shopping (PPC)",
    service1Desc: "Arquitectura integral en Google Ads y Search Ads 360, segmentación por intención, palabras clave negativas y calibración de Smart Bidding.",
    service2Title: "Tracking de Conversiones y Etiquetado",
    service2Desc: "Implementación y diagnóstico de Google Tag Manager y Conversiones Mejoradas para que los algoritmos pujen por ingresos reales.",
    service3Title: "CRO y Estrategia de Landing Pages",
    service3Desc: "Auditorías de coherencia entre anuncio y landing, velocidad de carga y pruebas A/B para convertir cada clic en clientes calificados.",
    approachTag: "CÓMO TRABAJAMOS",
    approachTitle: "El Sistema Operativo Karabel",
    step1Title: "Auditoría de Señales y Cuenta",
    step1Desc: "Analizamos el gasto histórico, términos de búsqueda improductivos y estado de etiquetas antes de tocar una sola puja.",
    step2Title: "Reestructuración Limpia",
    step2Desc: "Consolidamos campañas fragmentadas por categoría y margen para que los algoritmos acumulen datos con rapidez.",
    step3Title: "Escalamiento Rentable",
    step3Desc: "Una vez estabilizados los objetivos de tROAS y tCPA, ampliamos la cuota de impresiones en los mercados más rentables.",
    contactTag: "CONTACTO",
    contactTitle: "¿Listo para Escalar tu Adquisición Paga?",
    contactSubtitle: "Contanos sobre tu inversión actual, mercados objetivo y metas de crecimiento. Tu mensaje llega directo a nuestro equipo.",
    directEmailLabel: "Correo Directo:",
    labelName: "Nombre Completo",
    labelEmail: "Correo Laboral",
    labelCompany: "Empresa / Sitio Web",
    labelMessage: "¿Cómo Puede Ayudarte Karabel?",
    submitBtn: "Enviar Mensaje",
    formStatusSending: "Enviando tu consulta...",
    formStatusSent: "¡Mensaje enviado! Nuestro equipo te responderá a la brevedad.",
    formStatusError: "Hubo un error al enviar. Por favor escribinos directo a estebanlifich@gmail.com.",
    footerCopy: "© 2026 Karabel Agencia de Marketing Digital. Todos los derechos reservados."
  },
  zh: {
    pageTitle: "Karabel — 数字营销与付费搜索广告机构",
    navServices: "核心服务",
    navApproach: "运营方法",
    navContact: "联系我们",
    navAuditBtn: "申请诊断",
    heroEyebrow: "全球效果营销机构",
    heroTitle: "精准付费搜索与数据驱动增长",
    heroSubtitle: "Karabel 为全球品牌打造高效率 Google Ads 账户架构、可靠的转化追踪体系以及可扩展的获客增长方案。",
    heroCtaPrimary: "申请账户诊断",
    heroCtaSecondary: "浏览服务",
    metricOne: "账户重构后的平均 ROAS 提升幅度",
    metricTwo: "转化追踪代码与归因准确率",
    metricThree: "支持英语、西班牙语和中文的多语言投放执行",
    servicesTag: "我们的业务",
    servicesTitle: "核心增长能力",
    servicesSubtitle: "每一项广告系列均围绕单位经济效益、高质量数据信号与持续测试而构建。",
    service1Title: "付费搜索与购物广告 (PPC)",
    service1Desc: "全漏斗 Google Ads 与 Search Ads 360 账户架构、搜索意图分层、否定词精细化管理以及智能出价校准。",
    service2Title: "转化追踪与代码诊断",
    service2Desc: "端到端 Google Tag Manager、增强型转化配置与信号排查，确保出价算法基于真实营收进行优化。",
    service3Title: "转化率优化与落地页策略",
    service3Desc: "广告与落地页匹配度审核、加载速度优化及 A/B 测试框架，将高价值点击转化为实际订单与销售线索。",
    approachTag: "合作流程",
    approachTitle: "Karabel 增长运营体系",
    step1Title: "数据信号与账户审计",
    step1Desc: "在调整任何出价前，全面排查历史花费、无效搜索词以及转化追踪代码的运行状态。",
    step2Title: "清晰结构重组",
    step2Desc: "将碎片化的广告系列整合为清晰的产品与利润层级，帮助智能算法快速积累有效转化数据。",
    step3Title: "以利润为导向的放量",
    step3Desc: "当 tROAS 与 tCPA 目标稳定后，系统性提升高转化市场的展示份额与业务规模。",
    contactTag: "联系我们",
    contactTitle: "准备好扩大您的付费获客规模了吗？",
    contactSubtitle: "请告知您当前的广告预算、目标市场及增长目标，消息将直接发送至我们的团队。",
    directEmailLabel: "直达邮箱：",
    labelName: "您的姓名",
    labelEmail: "工作邮箱",
    labelCompany: "公司 / 网站",
    labelMessage: "Karabel 可以如何为您提供帮助？",
    submitBtn: "发送消息",
    formStatusSending: "正在发送您的咨询...",
    formStatusSent: "消息已发送！我们的团队将尽快与您联系。",
    formStatusError: "发送失败，请直接发送邮件至 estebanlifich@gmail.com。",
    footerCopy: "© 2026 Karabel 数字营销机构。保留所有权利。"
  }
};

function setLang(lang) {
  var dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  document.documentElement.lang = lang;

  var items = document.querySelectorAll("[data-i18n]");
  for (var i = 0; i < items.length; i++) {
    var key = items[i].getAttribute("data-i18n");
    if (dict[key]) {
      if (items[i].tagName === "TITLE") {
        document.title = dict[key];
      } else {
        items[i].textContent = dict[key];
      }
    }
  }

  var langButtons = document.querySelectorAll(".lang-btn");
  for (var j = 0; j < langButtons.length; j++) {
    var btnLang = langButtons[j].getAttribute("data-lang");
    langButtons[j].classList.toggle("active", btnLang === lang);
  }
}

function sendContact(event) {
  if (event) {
    event.preventDefault();
  }
  var form = document.getElementById("contactForm");
  var statusEl = document.getElementById("formStatus");
  var companyInput = document.getElementById("companyInput");
  var company = companyInput ? companyInput.value.trim() : "";
  var lang = document.documentElement.lang || "en";
  var dict = TRANSLATIONS[lang] || TRANSLATIONS.en;

  if (statusEl) {
    statusEl.textContent = dict.formStatusSending;
  }

  var formData = new FormData(form);

  fetch("/", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(formData).toString()
  })
    .then(function (response) {
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      if (typeof gtag === "function") {
        gtag("event", "generate_lead", {
          event_category: "Contact",
          event_label: "Send Message Button",
          language: lang,
          has_company: company ? "yes" : "no"
        });
      }
      if (statusEl) {
        statusEl.textContent = dict.formStatusSent;
      }
      form.reset();
    })
    .catch(function () {
      if (statusEl) {
        statusEl.textContent = dict.formStatusError;
      }
    });
}

function initSite() {
  var langButtons = document.querySelectorAll(".lang-btn");
  for (var i = 0; i < langButtons.length; i++) {
    langButtons[i].addEventListener("click", function () {
      setLang(this.getAttribute("data-lang"));
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initSite);
} else {
  initSite();
}