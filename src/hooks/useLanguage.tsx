import { useState, useEffect, createContext, useContext, ReactNode } from 'react';

export type Language = 'zh' | 'ja' | 'en' | 'ko' | 'zh-TW';

export interface LocaleData {
  [key: string]: {
    [lang in Language]: string;
  };
}

// 多语言文本数据
export const localeData: LocaleData = {
  // 导航菜单
  navHome: {
    zh: '首页',
    'zh-TW': '首頁',
    ja: 'ホーム',
    en: 'Home',
    ko: '홈'
  },
  navServices: {
    zh: '解决方案',
    'zh-TW': '解決方案',
    ja: 'ソリューション',
    en: 'Solutions',
    ko: '솔루션'
  },
  navAdvantages: {
    zh: '技术优势',
    'zh-TW': '技術優勢',
    ja: '技術の優位性',
    en: 'Advantages',
    ko: '기술 우위'
  },
  navCases: {
    zh: '成功案例',
    'zh-TW': '成功案例',
    ja: '成功事例',
    en: 'Cases',
    ko: '성공 사례'
  },
  navAbout: {
    zh: '关于我们',
    'zh-TW': '關於我們',
    ja: '会社概要',
    en: 'About',
    ko: '회사 소개'
  },
  navContact: {
    zh: '联系我们',
    'zh-TW': '聯繫我們',
    ja: 'お問い合わせ',
    en: 'Contact',
    ko: '문의하기'
  },
  
  // 公司名称
  companyName: {
    zh: 'AI Solutions',
    'zh-TW': 'AI Solutions',
    ja: 'AIソリューション',
    en: 'AI Solutions',
    ko: 'AI 솔루션'
  },
  
  // 预约咨询按钮
  btnConsult: {
    zh: '预约咨询',
    'zh-TW': '預約諮詢',
    ja: '無料相談',
    en: 'Consult Now',
    ko: '상담 예약'
  },
  
  // 业务服务标题
  serviceTitle1: {
    zh: '核心算法引擎',
    'zh-TW': '核心演算法引擎',
    ja: 'コアアルゴリズムエンジン',
    en: 'Core Algorithm Engine',
    ko: '핵심 알고리즘 엔진'
  },
  serviceTitle2: {
    zh: '开箱即用的智能软件',
    'zh-TW': '開箱即用的智能軟件',
    ja: 'すぐに使えるスマートソフトウェア',
    en: 'Ready-to-Use AI Software',
    ko: '즉시 사용 가능한 AI 소프트웨어'
  },
  // 业务服务标题（匹配Home.tsx中使用的键名）
  service1Title: {
    zh: '核心算法引擎',
    'zh-TW': '核心演算法引擎',
    ja: 'コアアルゴリズムエンジン',
    en: 'Core Algorithm Engine',
    ko: '핵심 알고리즘 엔진'
  },
  service2Title: {
    zh: '开箱即用的智能软件',
    'zh-TW': '開箱即用的智能軟件',
    ja: 'すぐに使えるスマートソフトウェア',
    en: 'Ready-to-Use AI Software',
    ko: '즉시 사용 가능한 AI 소프트웨어'
  },
  serviceTitle3: {
    zh: '量身定制的AI赋能',
    'zh-TW': '量身定制的AI賦能',
    ja: 'カスタマイズされたAI活用',
    en: 'Custom AI Solutions',
    ko: '맞춤형 AI 솔루션'
  },
  service3Title: {
    zh: '量身定制的AI赋能',
    'zh-TW': '量身定制的AI賦能',
    ja: 'カスタマイズされたAI活用',
    en: 'Custom AI Solutions',
    ko: '맞춤형 AI 솔루션'
  },
  service4Title: {
    zh: '您的AI转型伙伴',
    'zh-TW': '您的AI轉型夥伴',
    ja: 'あなたのAI変革パートナー',
    en: 'Your AI Transformation Partner',
    ko: '귀하의 AI 변신 파트너'
  },
  
  // 产品导航
  navProducts: {
    zh: '产品',
    'zh-TW': '產品',
    ja: '製品',
    en: 'Products',
    ko: '제품'
  },
  
  // 免费咨询
  freeConsultation: {
    zh: '免费咨询',
    'zh-TW': '免費諮詢',
    ja: '無料相談',
    en: 'Free Consultation',
    ko: '무료 상담'
  },
  
  // 头部标题
  headerTitle: {
    zh: '用AI技术创造未来',
    'zh-TW': '用AI技術創造未來',
    ja: 'AIテクノロジーで未来を創造',
    en: 'Creating the Future with AI Technology',
    ko: 'AI 기술로 미래를 창조합니다'
  },
  
  // 头部副标题
  headerSubtitle: {
    zh: '以尖端人工智能解决方案革新您的业务',
    'zh-TW': '以尖端人工智能解決方案革新您的業務',
    ja: '最先端の人工知能ソリューションでビジネスを革新',
    en: 'Innovate Your Business with Cutting-Edge AI Solutions',
    ko: '최첨단 AI 솔루션으로 비즈니스를 혁신하세요'
  },
  
  // 业务服务描述（匹配Home.tsx中使用的键名）
  service1Desc: {
    zh: '专注于自然语言处理、计算机视觉、语音识别和机器学习平台的底层技术研发，为公司所有产品提供强大的技术基石。',
    'zh-TW': '專注於自然語言處理、電腦視覺、語音識別和機器學習平台的底層技術研發，為公司所有產品提供強大的技術基石。',
    ja: '自然言語処理、コンピュータビジョン、音声認識、機械学習プラットフォームの基盤技術開発に特化し、当社のすべての製品に強力な技術基盤を提供します。',
    en: 'Focused on the underlying technology research and development of natural language processing, computer vision, speech recognition, and machine learning platforms, providing a strong technical foundation for all the company\'s products.',
    ko: '자연어 처리, 컴퓨터 비전, 음성 인식 및 기계 학습 플랫폼의 기반 기술 연구 개발에 집중하여 회사의 모든 제품에 강력한 기술 기반을 제공합니다.'
  },
  service2Desc: {
    zh: '我们将前沿技术封装成易于使用的标准化软件，让企业快速享受AI红利。',
    'zh-TW': '我們將前沿技術封裝成易於使用的標準化軟體，讓企業快速享受AI紅利。',
    ja: '当社は最先端技術を使いやすい標準化ソフトウェアにパッケージ化し、企業がAIの恩恵をすぐに享受できるようにします。',
    en: 'We package cutting-edge technology into easy-to-use standardized software, allowing businesses to quickly enjoy the benefits of AI.',
    ko: '우리는 최첨단 기술을 사용하기 쉬운 표준화된 소프트웨어로 패키징하여 기업이 AI 혜택을 빠르게 누릴 수 있도록 합니다.'
  },
  service3Desc: {
    zh: '深入不同行业场景，为您量身打造端到端的AI解决方案。',
    'zh-TW': '深入不同行業場景，為您量身打造端到端的AI解決方案。',
    ja: 'さまざまな業界シナリオに深く入り込み、顧客向けにエンドツーエンドのAIソリューションをカスタマイズします。',
    en: 'Deeply integrate into different industry scenarios to create end-to-end AI solutions tailored to your needs.',
    ko: '다양한 산업 시나리오에 깊이 진입하여 고객 맞춤형 엔드투엔드 AI 솔루션을 만듭니다.'
  },
  service4Desc: {
    zh: '不仅仅是技术提供商，更是您的战略伙伴。我们帮助您制定AI转型路线图，完成数据治理、模型部署和团队培训，确保AI成功落地。',
    'zh-TW': '不僅僅是技術提供商，更是您的戰略夥伴。我們幫助您制定AI轉型路線圖，完成數據治理、模型部署和團隊培訓，確保AI成功落地。',
    ja: '単なる技術プロバイダーではなく、戦略的パートナーとして、AI変革のロードマップの策定、データガバナンス、モデル導入、チームトレーニングを支援し、AIの成功した導入を確保します。',
    en: 'We are not just a technology provider, but your strategic partner. We help you formulate an AI transformation roadmap, complete data governance, model deployment, and team training to ensure successful AI implementation.',
    ko: '단순한 기술 제공자일 뿐만 아니라 귀하의 전략적 파트너입니다. AI 변환 로드맵 수립, 데이터 거버넌스, 모델 배포 및 팀 교육을 지원하여 성공적인 AI 구현을 보장합니다.'
  },
  serviceDesc1: {
    zh: '自然语言处理、计算机视觉、语音识别、机器学习平台的底层技术开发，为所有产品提供强大的技术支撑。',
    'zh-TW': '自然語言處理、電腦視覺、語音識別、機器學習平台的底層技術開發，為所有產品提供強大的技術支撐。',
    ja: '自然言語処理、コンピュータービジョン、音声認識、機械学習プラットフォームの基盤技術開発に特化し、全製品に強力な技術基盤を提供します。',
    en: 'Specialized in underlying technology development for natural language processing, computer vision, speech recognition, and machine learning platforms, providing powerful technical support for all products.',
    ko: '자연어 처리, 컴퓨터 비전, 음성 인식, 기계 학습 플랫폼의 기반 기술 개발에 특화되어 모든 제품에 강력한 기술 기반을 제공합니다.'
  },
  serviceDesc2: {
    zh: '将尖端技术包装成易用的标准化软件，帮助企业快速享受AI带来的红利。',
    'zh-TW': '將尖端技術包裝成易用的標準化軟件，幫助企業快速享受AI帶來的紅利。',
    ja: '最先端の技術を使いやすい標準化ソフトウェアにパッケージ化し、企業が迅速にAIの恩恵を享受できるようにします。',
    en: 'Package cutting-edge technology into user-friendly standardized software, helping companies quickly enjoy the benefits of AI.',
    ko: '최첨단 기술을 사용하기 쉬운 표준화된 소프트웨어로 패키징하여 기업이 AI의 혜택을 신속하게 누릴 수 있도록 합니다.'
  },
  serviceDesc3: {
    zh: '深入各行各业场景，为客户提供端到端的AI解决方案。',
    'zh-TW': '深入各行各業場景，為客戶提供端到端的AI解決方案。',
    ja: 'さまざまな業界シナリオに深く入り込み、顧客向けにエンドツーエンドのAIソリューションを提供します。',
    en: 'Deeply integrate into various industry scenarios, providing end-to-end AI solutions for customers.',
    ko: '다양한 산업 시나리오에 깊이 진입하여 고객을 위한 엔드투엔드 AI 솔루션을 제공합니다.'
  },
  
  // 技术优势标题
  advantageTitle1: {
    zh: '强大的算法研发能力',
    'zh-TW': '強大的演算法研發能力',
    ja: '強力なアルゴリズム開発能力',
    en: 'Strong Algorithm R&D Capability',
    ko: '강력한 알고리즘 연구 개발 능력'
  },
  advantageTitle2: {
    zh: '丰富的行业实践经验',
    'zh-TW': '豊富な行業實踐經驗',
    ja: '豊富な業界実績',
    en: 'Rich Industry Experience',
    ko: '풍부한 업계 실무 경험'
  },
  advantageTitle3: {
    zh: '灵活的定制化服务',
    'zh-TW': '靈活的定制化服務',
    ja: '柔軟なカスタマイズサービス',
    en: 'Flexible Customization Service',
    ko: '유연한 맞춤 서비스'
  },
  advantageTitle4: {
    zh: '专业的技术支持团队',
    'zh-TW': '專業的技術支持團隊',
    ja: '専門的な技術サポートチーム',
    en: 'Professional Technical Support Team',
    ko: '전문 기술 지원 팀'
  },
  
  // 技术优势描述
  advantageDesc1: {
    zh: '由顶尖AI科学家和工程师组成的团队，在机器学习、深度学习领域拥有深厚的技术积累，持续推出创新算法。',
    'zh-TW': '由頂尖AI科學家和工程師組成的團隊，在機器學習、深度學習領域擁有深厚的技術積累，持續推出創新演算法。',
    ja: 'トップAI科学者とエンジニアからなるチームは、機械学習やディープラーニングの分野で深い技術蓄積を持ち、革新的なアルゴリズムを継続的に提供しています。',
    en: 'A team composed of top AI scientists and engineers, with deep technical accumulation in machine learning and deep learning, continuously launching innovative algorithms.',
    ko: '최고의 AI 과학자와 엔지니어로 구성된 팀이 기계 학습과 딥러닝 분야에서 깊은 기술 축적을 보유하고 혁신적인 알고리즘을 지속적으로 출시합니다.'
  },
  advantageDesc2: {
    zh: '服务超过200家企业，涵盖金融、电商、制造、医疗等多个行业，积累了丰富的实际应用案例和行业解决方案。',
    'zh-TW': '服務超過200家企業，涵蓋金融、電商、製造、醫療等多個行業，積累了豐富的實際應用案例和行業解決方案。',
    ja: '金融、EC、製造、医療など複数の業界をカバーする200社以上の企業にサービスを提供し、豊富な実際の適用例と業界ソリューションを蓄積しています。',
    en: 'Serving more than 200 enterprises, covering finance, e-commerce, manufacturing, medical care and other industries, accumulating rich practical application cases and industry solutions.',
    ko: '금융, 전자상거래, 제조업, 의료 등 여러 산업을 커버하는 200여 개 기업에 서비스를 제공하여 풍부한 실제 적용 사례와 업계 솔루션을 축적했습니다.'
  },
  
  // 案例客户名称
  case1Client: {
    zh: '某大型银行',
    'zh-TW': '某大型銀行',
    ja: '大手銀行',
    en: 'A Large Bank',
    ko: '대형 은행'
  },
  case2Client: {
    zh: '知名电商平台',
    'zh-TW': '知名電商平台',
    ja: '有名ECプラットフォーム',
    en: 'A Well-known E-commerce Platform',
    ko: '유명 전자상거래 플랫폼'
  },
  case3Client: {
    zh: '汽车零部件制造商',
    'zh-TW': '汽車零部件製造商',
    ja: '自動車部品メーカー',
    en: 'Automotive Parts Manufacturer',
    ko: '자동차 부품 제조업체'
  },
  advantageDesc3: {
    zh: '根据客户的具体需求和业务场景，提供个性化的解决方案定制，确保AI技术与业务深度融合。',
    'zh-TW': '根據客戶的具體需求和業務場景，提供個性化的解決方案定制，確保AI技術與業務深度融合。',
    ja: '顧客の具体的なニーズとビジネスシナリオに基づいて、個別のソリューションカスタマイズを提供し、AI技術とビジネスの深い融合を確保します。',
    en: 'Provide personalized solution customization based on customers specific needs and business scenarios, ensuring deep integration of AI technology and business.',
    ko: '고객의 구체적인 요구 사항과 비즈니스 시나리오에 따라 개인화된 솔루션 맞춤 서비스를 제공하여 AI 기술과 비즈니스의 깊은 통합을 보장합니다.'
  },
  advantageDesc4: {
    zh: '7×24小时专业技术支持，提供系统部署、运行维护、问题排查等全方位服务，确保系统稳定运行。',
    'zh-TW': '7×24小時專業技術支持，提供系統部署、運行維護、問題排查等全方位服務，確保系統穩定運行。',
    ja: '7×24時間の専門的な技術サポートを提供し、システムの導入、運用管理、トラブルシューティングなどの包括的なサービスを提供し、システムの安定した運用を確保します。',
    en: '7×24 professional technical support, providing comprehensive services such as system deployment, operation and maintenance, problem troubleshooting, etc., to ensure stable system operation.',
    ko: '7×24시간 전문 기술 지원을 제공하여 시스템 배포, 운영 유지 관리, 문제 해결 등 포괄적인 서비스를 제공하여 시스템의 안정적인 운영을 보장합니다.'
  },
  
  // 业务服务子项（匹配Home.tsx中使用的键名）
  service2Sub1: {
    zh: '智能客服系统：7x24小时自动应答，提升客户服务效率。',
    'zh-TW': '智能客服系統：7x24小時自動應答，提升客戶服務效率。',
    ja: 'スマートカスタマーサービスシステム：7x24時間自動応答で顧客サービス効率を向上させます。',
    en: 'Intelligent Customer Service System: 7x24 automatic response to improve customer service efficiency.',
    ko: '지능형 고객 서비스 시스템: 7x24시간 자동 응답으로 고객 서비스 효율성을 향상시킵니다.'
  },
  service2Sub2: {
    zh: '内容审核平台：自动识别文本、图像、视频中的违规内容，降低运营风险。',
    'zh-TW': '內容審核平台：自動識別文本、圖像、視頻中的違規內容，降低運營風險。',
    ja: 'コンテンツ検閲プラットフォーム：テキスト、画像、動画の違反コンテンツを自動的に識別し、運用リスクを軽減します。',
    en: 'Content Moderation Platform: Automatically identify illegal content in text, images, and videos to reduce operational risks.',
    ko: '콘텐츠 검열 플랫폼: 텍스트, 이미지, 동영상의 위반 콘텐츠를 자동으로 식별하여 운영 리스크를 감소시킵니다.'
  },
  service2Sub3: {
    zh: '智能文档处理：自动抽取、分类和总结合同、报告等文档内容。',
    'zh-TW': '智能文檔處理：自動抽取、分類和總結合同、報告等文檔內容。',
    ja: 'スマートドキュメント処理：契約書、レポートなどの文書内容を自動的に抽出、分類、要約します。',
    en: 'Intelligent Document Processing: Automatically extract, classify, and summarize content from contracts, reports, etc.',
    ko: '지능형 문서 처리: 계약서, 보고서 등의 문서 내용을 자동으로 추출, 분류 및 요약합니다.'
  },
  service2Sub4: {
    zh: '销售预测分析：基于历史数据预测销售趋势，辅助商业决策。',
    'zh-TW': '銷售預測分析：基於歷史數據預測銷售趨勢，輔助商業決策。',
    ja: '販売予測分析：履歴データに基づいて販売動向を予測し、ビジネス決定を支援します。',
    en: 'Sales Forecast Analysis: Predict sales trends based on historical data to assist business decisions.',
    ko: '판매 예측 분석: 과거 데이터에 기반하여 판매 동향을 예측하고 비즈니스 의사 결정을 지원합니다.'
  },
  service3Sub1: {
    zh: '金融风控：实时识别欺诈交易与信贷风险。',
    'zh-TW': '金融風控：實時識別欺詐交易與信貸風險。',
    ja: '金融リスク管理：詐欺取引と信用リスクをリアルタイムに識別します。',
    en: 'Financial Risk Control: Real-time identification of fraudulent transactions and credit risks.',
    ko: '금융 리스크 관리: 사기 거래와 신용 리스크를 실시간으로 식별합니다.'
  },
  service3Sub2: {
    zh: '医疗影像：辅助医生进行病灶识别与初步诊断。',
    'zh-TW': '醫療影像：輔助醫生進行病灶識別與初步診斷。',
    ja: '医療画像：医師が病巣を識別し、初期診断を行うのを支援します。',
    en: 'Medical Imaging: Assist doctors in lesion identification and preliminary diagnosis.',
    ko: '의료 영상: 의사의 병변 식별 및 초기 진단을 지원합니다.'
  },
  service3Sub3: {
    zh: '智能制造：视觉质检、预测性设备维护。',
    'zh-TW': '智能製造：視覺質檢、預測性設備維護。',
    ja: 'スマートマニュファクチャリング：視覚検査、予測的設備メンテナンス。',
    en: 'Smart Manufacturing: Visual quality inspection and predictive equipment maintenance.',
    ko: '스마트 제조: 시각 품질 검사 및 예측적 장비 유지보수.'
  },
  service3Sub4: {
    zh: '智慧零售：智能推荐、客流分析、库存优化。',
    'zh-TW': '智慧零售：智能推薦、客流分析、庫存優化。',
    ja: 'スマート小売：スマート推薦、顧客動向分析、在庫最適化。',
    en: 'Smart Retail: Intelligent recommendations, customer flow analysis, and inventory optimization.',
    ko: '스마트 소매: 지능형 추천, 고객 동선 분석 및 재고 최적화.'
  },
  subService2: {
    zh: '内容审核平台：自动识别文本、图像、视频的违规内容，降低运营风险',
    'zh-TW': '內容審核平台：自動識別文本、圖像、視頻的違規內容，降低運營風險',
    ja: 'コンテンツ検閲プラットフォーム：テキスト、画像、動画の違反コンテンツを自動識別し、運営リスクを低減。',
    en: 'Content Moderation Platform: Automatically identify illegal content in text, images, and videos to reduce operational risks.',
    ko: '콘텐츠 검열 플랫폼: 텍스트, 이미지, 동영상의 위반 콘텐츠를 자동으로 식별하여 운영 리스크를 감소시킵니다.'
  },
  subService3: {
    zh: '智能文档处理：自动提取、分类和总结合同、报告等文档内容',
    'zh-TW': '智能文檔處理：自動提取、分類和總結合同、報告等文檔內容',
    ja: 'スマートドキュメント処理：契約書、レポートなどの文書内容を自動抽出・分類・要約。',
    en: 'Smart Document Processing: Automatically extract, classify, and summarize content from contracts, reports, etc.',
    ko: '스마트 문서 처리: 계약서, 보고서 등의 문서 내용을 자동으로 추출, 분류, 요약합니다.'
  },
  subService4: {
    zh: '销售预测分析：基于历史数据的销售趋势预测支持业务决策',
    'zh-TW': '銷售預測分析：基於歷史數據的銷售趨勢預測支持業務決策',
    ja: '販売予測分析：履歴データに基づく販売トレンド予測で事業決定を支援。',
    en: 'Sales Forecast Analysis: Sales trend prediction based on historical data to support business decisions.',
    ko: '판매 예측 분석: 과거 데이터에 기반한 판매 트렌드 예측으로 사업 결정 지원.'
  },
  subService5: {
    zh: '金融风险管理：实时识别欺诈交易和信用风险',
    'zh-TW': '金融風險管理：實時識別欺詐交易和信用風險',
    ja: '金融リスク管理：不正取引と信用リスクをリアルタイムに識別。',
    en: 'Financial Risk Management: Real-time identification of fraudulent transactions and credit risks.',
    ko: '금융 리스크 관리: 사기 거래와 신용 리스크를 실시간으로 식별합니다.'
  },
  subService6: {
    zh: '医疗影像：辅助医生进行病灶识别和初步诊断',
    'zh-TW': '醫療影像：輔助醫生進行病灶識別和初步診斷',
    ja: '医療画像：医師の病巣識別と初期診断を支援。',
    en: 'Medical Imaging: Assist doctors in lesion identification and preliminary diagnosis.',
    ko: '의료 영상: 의사의 병변 식별과 초기 진단을 지원합니다.'
  },
  subService7: {
    zh: '智能制造：视觉检测、预测性设备维护',
    'zh-TW': '智能製造：視覺檢測、預測性設備維護',
    ja: 'スマートマニュファクチャリング：視覚検査、予測的設備メンテナンス。',
    en: 'Smart Manufacturing: Visual inspection, predictive equipment maintenance.',
    ko: '스마트 제조: 시각 검사, 예측적 장비 유지보수.'
  },
  subService8: {
    zh: '智能零售：智能推荐、客户行为分析、库存优化',
    'zh-TW': '智能零售：智能推薦、客戶行為分析、庫存優化',
    ja: 'スマート小売：スマート推薦、顧客動向分析、在庫最適化。',
    en: 'Smart Retail: Smart recommendations, customer behavior analysis, inventory optimization.',
    ko: '스마트 소매: 스마트 추천, 고객 동향 분석, 재고 최적화.'
  },
  
  // 公司价值观
  valueCustomer: {
    zh: '客户至上',
    'zh-TW': '客戶至上',
    ja: '顧客第一',
    en: 'Customer First',
    ko: '고객 중심'
  },
  valueTechnology: {
    zh: '技术驱动',
    'zh-TW': '技術驅動',
    ja: '技術主導',
    en: 'Technology Driven',
    ko: '기술 주도'
  },
  valueInnovation: {
    zh: '协同创新',
    'zh-TW': '協同創新',
    ja: '協力して革新する',
    en: 'Collaborative Innovation',
    ko: '협력 혁신'
  },
  valueExcellence: {
    zh: '追求卓越',
    'zh-TW': '追求卓越',
    ja: '卓越性を追求する',
    en: 'Pursuit of Excellence',
    ko: '우수성 추구'
  },
  
  // 服务标题4（新增）
  serviceTitle4: {
    zh: '您的AI转型伙伴',
    'zh-TW': '您的AI轉型夥伴',
    ja: 'あなたのAI変革パートナー',
    en: 'Your AI Transformation Partner',
    ko: '귀하의 AI 변신 파트너'
  },
  serviceDesc4: {
    zh: '不仅仅是技术提供商，更是您的战略伙伴。我们帮助您制定AI转型路线图，完成数据治理、模型部署和团队培训，确保AI成功落地。',
    'zh-TW': '不僅僅是技術提供商，更是您的戰略夥伴。我們幫助您制定AI轉型路線圖，完成數據治理、模型部署和團隊培訓，確保AI成功落地。',
    ja: '単なる技術プロバイダーではなく、あなたの戦略的パートナーです。AI変革のロードマップの策定、データガバナンス、モデルの導入、チームのトレーニングを支援し、AIの成功裡な導入を確実にします。',
    en: 'Not just a technology provider, but your strategic partner. We help you develop AI transformation roadmaps, complete data governance, model deployment, and team training to ensure successful AI implementation.',
    ko: '단순한 기술 제공자 이상으로 귀하의 전략적 파트너입니다. AI 변환 로드맵 수립, 데이터 거버넌스, 모델 배포 및 팀 교육을 지원하여 AI의 성공적인 구현을 보장합니다.'
  },
  
  // 成功案例
  caseTitle1: {
    zh: '金融行业智能风控系统',
    'zh-TW': '金融行業智能風控系統',
    ja: '金融業界のAIリスク管理システム',
    en: 'Financial Industry Intelligent Risk Control System',
    ko: '금융업계 지능형 위험 관리 시스템'
  },
  caseTitle2: {
    zh: '电商平台智能推荐引擎',
    'zh-TW': '電商平台智能推薦引擎',
    ja: 'ECプラットフォームのAI推薦エンジン',
    en: 'E-commerce Platform Intelligent Recommendation Engine',
    ko: '전자상거래 플랫폼 지능형 추천 엔진'
  },
  caseTitle3: {
    zh: '制造业预测性维护解决方案',
    'zh-TW': '製造業預測性維護解決方案',
    ja: '製造業の予測保全ソリューション',
    en: 'Manufacturing Predictive Maintenance Solution',
    ko: '제조업 예측 유지 관리 솔루션'
  },
  caseDesc1: {
    zh: '为某大型银行开发的智能风控系统，通过机器学习算法实时分析交易数据，将欺诈检测准确率提升30%。',
    'zh-TW': '為某大型銀行開發的智能風控系統，通過機器學習演算法實時分析交易數據，將欺詐檢測準確率提升30%。',
    ja: '大手銀行向けに開発したAIリスク管理システムで、機械学習アルゴリズムを活用して取引データをリアルタイム分析し、不正検出の精度を30%向上させました。',
    en: 'An intelligent risk control system developed for a large bank, using machine learning algorithms to analyze transaction data in real-time, improving fraud detection accuracy by 30%.',
    ko: '대형 은행을 위한 지능형 위험 관리 시스템으로 기계 학습 알고리즘을 활용해 거래 데이터를 실시간 분석하여 사기 감지 정확도를 30% 향상시켰습니다.'
  },
  caseDesc2: {
    zh: '为知名电商平台构建的个性化推荐系统，用户点击率提升45%，销售额增长20%。',
    'zh-TW': '為知名電商平台構建的個性化推薦系統，用戶點擊率提升45%，銷售額增長20%。',
    ja: '有名ECプラットフォーム向けに構築したパーソナライズ推薦システムで、ユーザーのクリック率が45%上昇し、売上高が20%増加しました。',
    en: 'A personalized recommendation system built for a well-known e-commerce platform, increasing user click-through rate by 45% and sales by 20%.',
    ko: '유명 전자상거래 플랫폼을 위한 개인화 추천 시스템으로 사용자 클릭율을 45% 향상시키고 매출을 20% 증가시켰습니다.'
  },
  caseDesc3: {
    zh: '为汽车零部件制造商开发的预测性维护系统，设备故障率降低40%，生产效率提升15%。',
    'zh-TW': '為汽車零部件製造商開發的預測性維護系統，設備故障率降低40%，生產效率提升15%。',
    ja: '自動車部品メーカー向けに開発した予測保全システムで、設備故障率が40%減少し、生産効率が15%向上しました。',
    en: 'A predictive maintenance system developed for an automotive parts manufacturer, reducing equipment failure rate by 40% and improving production efficiency by 15%.',
    ko: '자동차 부품 제조업체를 위한 예측 유지 관리 시스템으로 장비 고장률을 40% 감소시키고 생산 효율성을 15% 향상시켰습니다.'
  },
  
  // 工作流程
  workflowStep1: {
    zh: '需求分析',
    'zh-TW': '需求分析',
    ja: 'ニーズ分析',
    en: 'Needs Analysis',
    ko: '요구사항 분석'
  },
  workflowStep2: {
    zh: '方案设计',
    'zh-TW': '方案設計',
    ja: 'ソリューション設計',
    en: 'Solution Design',
    ko: '솔루션 설계'
  },
  workflowStep3: {
    zh: '开发实施',
    'zh-TW': '開發實施',
    ja: '開発と実装',
    en: 'Development & Implementation',
    ko: '개발 및 구현'
  },
  workflowStep4: {
    zh: '测试优化',
    'zh-TW': '測試優化',
    ja: 'テストと最適化',
    en: 'Testing & Optimization',
    ko: '테스트 및 최적화'
  },
  workflowStep5: {
    zh: '上线维护',
    'zh-TW': '上線維護',
    ja: '運用開始とメンテナンス',
    en: 'Launch & Maintenance',
    ko: '운영 시작 및 유지 관리'
  },
  workflowDesc1: {
    zh: '深入了解客户业务需求和痛点，制定详细的项目计划和实施路线图。',
    'zh-TW': '深入了解客戶業務需求和痛點，制定詳細的項目計劃和實施路線圖。',
    ja: '顧客のビジネスニーズと課題を深く理解し、詳細なプロジェクト計画と実装ロードマップを策定します。',
    en: 'Deeply understand customers business needs and pain points, develop detailed project plans and implementation roadmaps.',
    ko: '고객의 비즈니스 요구사항과 고충을 깊이 이해하고 상세한 프로젝트 계획과 구현 로드맵을 수립합니다.'
  },
  workflowDesc2: {
    zh: '根据需求分析结果，设计定制化的AI解决方案，包括技术架构、算法选型和系统设计。',
    'zh-TW': '根據需求分析結果，設計定制化的AI解決方案，包括技術架構、演算法選型和系統設計。',
    ja: 'ニーズ分析の結果に基づいて、カスタマイズされたAIソリューションを設計し、技術アーキテクチャ、アルゴリズムの選択、システム設計を含みます。',
    en: 'Based on the results of needs analysis, design customized AI solutions, including technical architecture, algorithm selection, and system design.',
    ko: '요구사항 분석 결과에 기반하여 맞춤형 AI 솔루션을 설계하여 기술 아키텍처, 알고리즘 선택, 시스템 설계를 포함합니다.'
  },
  workflowDesc3: {
    zh: '按照设计方案进行系统开发和部署，确保系统稳定性和性能达到预期目标。',
    'zh-TW': '按照設計方案進行系統開發和部署，確保系統穩定性和性能達到預期目標。',
    ja: '設計ソリューションに従ってシステムの開発と導入を行い、システムの安定性とパフォーマンスが期待される目標を達成するようにします。',
    en: 'Develop and deploy systems according to design plans, ensuring system stability and performance meet expected goals.',
    ko: '설계方案에 따라 시스템을 개발하고 배포하여 시스템 안정성과 성능이 예상 목표를 달성하도록 합니다.'
  },
  workflowDesc4: {
    zh: '进行全面的系统测试和性能优化，确保系统在各种场景下都能正常运行。',
    'zh-TW': '進行全面的系統測試和性能優化，確保系統在各種場景下都能正常運行。',
    ja: '包括的なシステムテストとパフォーマンスの最適化を行い、あらゆるシナリオでシステムが正常に動作することを確保します。',
    en: 'Conduct comprehensive system testing and performance optimization to ensure the system works properly in various scenarios.',
    ko: '종합적인 시스템 테스트와 성능 최적화를 수행하여 다양한 시나리오에서 시스템이 정상적으로 작동하는지 확인합니다.'
  },
  workflowDesc5: {
    zh: '系统正式上线后，提供持续的技术支持和维护服务，确保系统长期稳定运行。',
    'zh-TW': '系統正式上線後，提供持續的技術支持和維護服務，確保系統長期穩定運行。',
    ja: 'システムが正式に稼働した後は、継続的な技術サポートとメンテナンスサービスを提供し、システムの長期的な安定した運用を確保します。',
    en: 'After the system is officially launched, provide continuous technical support and maintenance services to ensure the long-term stable operation of the system.',
    ko: '시스템이 정식으로 출시된 후에는 지속적인 기술 지원과 유지 관리 서비스를 제공하여 시스템의 장기적인 안정적인 운영을 보장합니다.'
  },
  
  // 页面标题和副标题
  valueTitle: {
    zh: '我们创造的价值',
    'zh-TW': '我們創造的價值',
    ja: '私たちの創造する価値',
    en: 'The Value We Create',
    ko: '우리가 창조하는 가치'
  },
  valueSubtitle: {
    zh: 'Success Stories',
    'zh-TW': 'Success Stories',
    ja: '成功事例',
    en: 'Success Stories',
    ko: '성공 사례'
  },
  workflowTitle: {
    zh: '开启您的AI之旅',
    'zh-TW': '開啟您的AI之旅',
    ja: 'あなたのAIの旅を始めましょう',
    en: 'Start Your AI Journey',
    ko: '귀하의 AI 여정을 시작하세요'
  },
  workflowSubtitle: {
    zh: 'How We Work',
    'zh-TW': 'How We Work',
    ja: '私たちの仕組み',
    en: 'How We Work',
    ko: '우리의 작업 방식'
  },
  aboutTitle: {
    zh: '一群致力于用技术改变世界的人',
    'zh-TW': '一群致力於用技術改變世界的人',
    ja: '技術で世界を変えることに取り組む人々',
    en: 'People Dedicated to Changing the World with Technology',
    ko: '기술로 세상을 바꾸기 위해 헌신하는 사람들'
  },
  aboutSubtitle: {
    zh: 'About Us',
    'zh-TW': 'About Us',
    ja: '会社概要',
    en: 'About Us',
    ko: '회사 소개'
  },
  contactTitle: {
    zh: '让我们聊聊您的项目',
    'zh-TW': '讓我們聊聊您的專案',
    ja: 'あなたのプロジェクトについて話しましょう',
    en: 'Let\'s Talk About Your Project',
    ko: '귀하의 프로젝트에 대해 이야기해 보세요'
  },
  contactSubtitle: {
    zh: 'Contact Us',
    'zh-TW': 'Contact Us',
    ja: 'お問い合わせ',
    en: 'Contact Us',
    ko: '문의하기'
  },
  
  // 案例详情相关
  caseFeature: {
    zh: '功能介绍',
    'zh-TW': '功能介紹',
    ja: '機能紹介',
    en: 'Features',
    ko: '기능 소개'
  },
  learnMore: {
    zh: '了解更多',
    'zh-TW': '了解更多',
    ja: '詳細を見る',
    en: 'Learn More',
    ko: '자세히 알아보기'
  },
  
  // 关于我们部分
  ourStory: {
    zh: '我们的故事',
    'zh-TW': '我們的故事',
    ja: '私たちの物語',
    en: 'Our Story',
    ko: '우리의 이야기'
  },
  teamShowcase: {
    zh: '团队风采',
    'zh-TW': '團隊風采',
    ja: 'チーム紹介',
    en: 'Our Team',
    ko: '팀 소개'
  },
  companyCulture: {
    zh: '文化与价值观',
    'zh-TW': '文化與價值觀',
    ja: '文化と価値観',
    en: 'Culture & Values',
    ko: '문화와 가치관'
  },
  newsUpdates: {
    zh: '新闻动态',
    'zh-TW': '新聞動態',
    ja: 'ニュース',
    en: 'News & Updates',
    ko: '뉴스 및 업데이트'
  },
  
  // 联系表单相关
  contactForm: {
    zh: '联系表单',
    'zh-TW': '聯絡表單',
    ja: 'お問い合わせフォーム',
    en: 'Contact Form',
    ko: '연락 양식'
  },
  contactInfo: {
    zh: '联系信息',
    'zh-TW': '聯絡資訊',
    ja: '連絡先情報',
    en: 'Contact Information',
    ko: '연락처 정보'
  },
  followUs: {
    zh: '关注我们',
    'zh-TW': '關注我們',
    ja: 'フォローしてください',
    en: 'Follow Us',
    ko: '팔로우 해주세요'
  },
  formName: {
    zh: '姓名',
    'zh-TW': '姓名',
    ja: 'お名前',
    en: 'Name',
    ko: '이름'
  },
  formCompany: {
    zh: '公司名称',
    'zh-TW': '公司名稱',
    ja: '会社名',
    en: 'Company',
    ko: '회사 이름'
  },
  formPhone: {
    zh: '电话号码',
    'zh-TW': '電話號碼',
    ja: '電話番号',
    en: 'Phone',
    ko: '전화 번호'
  },
  formEmail: {
    zh: '邮箱地址',
    'zh-TW': '郵箱地址',
    ja: 'メールアドレス',
    en: 'Email',
    ko: '이메일 주소'
  },
  formMessage: {
    zh: '需求概述',
    'zh-TW': '需求概述',
    ja: '要件の概要',
    en: 'Message',
    ko: '요구사항 개요'
  },
  submitMessage: {
    zh: '提交咨询',
    'zh-TW': '提交諮詢',
    ja: 'お問い合わせを送信',
    en: 'Submit',
    ko: '제출'
  },
  
  // 页脚相关
  quickLinks: {
    zh: '快速链接',
    'zh-TW': '快速鏈接',
    ja: 'クイックリンク',
    en: 'Quick Links',
    ko: '빠른 링크'
  },
  businessScope: {
    zh: '业务范围',
    'zh-TW': '業務範囲',
    ja: '事業範囲',
    en: 'Business Scope',
    ko: '사업 범위'
  },
  privacyPolicy: {
    zh: '隐私政策',
    'zh-TW': '隱私政策',
    ja: 'プライバシーポリシー',
    en: 'Privacy Policy',
    ko: '개인정보 보호 정책'
  },
  termsOfService: {
    zh: '服务条款',
    'zh-TW': '服務條款',
    ja: '利用規約',
    en: 'Terms of Service',
    ko: '서비스 약관'
  },
  copyrightNotice: {
    zh: '版权声明',
    'zh-TW': '版權聲明',
    ja: '著作権表示',
    en: 'Copyright Notice',
    ko: '저작권 고지'
  },
  
  // 团队成员
  teamMember1Name: {
    zh: '张总监',
    'zh-TW': '張總監',
    ja: '張 ディレクター',
    en: 'Director Zhang',
    ko: '장 책임자'
  },
  teamMember1Role: {
    zh: '技术总监',
    'zh-TW': '技術總監',
    ja: '技術ディレクター',
    en: 'Technical Director',
    ko: '기술 책임자'
  },
  teamMember2Name: {
    zh: '李经理',
    'zh-TW': '李經理',
    ja: '李 マネージャー',
    en: 'Manager Li',
    ko: '이 매니저'
  },
  teamMember2Role: {
    zh: '产品经理',
    'zh-TW': '產品經理',
    ja: 'プロダクトマネージャー',
    en: 'Product Manager',
    ko: '제품 관리자'
  },
  teamMember3Name: {
    zh: '王工程师',
    'zh-TW': '王工程師',
    ja: '王 エンジニア',
    en: 'Engineer Wang',
    ko: '왕 엔지니어'
  },
  teamMember3Role: {
    zh: '算法工程师',
    'zh-TW': '演算法工程師',
    ja: 'アルゴリズムエンジニア',
    en: 'Algorithm Engineer',
    ko: '알고리즘 엔지니어'
  },
  
  // 团队成员描述
  teamMember1Desc: {
    zh: '前谷歌AI研究员，拥有10年+人工智能研究与创业经验',
    'zh-TW': '前谷歌AI研究員，擁有10年+人工智能研究與創業經驗',
    ja: '元Google AI研究員、10年以上のAI研究と起業経験',
    en: 'Former Google AI researcher with over 10 years of AI research and entrepreneurial experience',
    ko: '구글 AI 연구원 출신, 10년 이상의 인공 지능 연구 및 창업 경험 보유'
  },
  teamMember2Desc: {
    zh: '前微软高级工程师，专注于大规模机器学习系统架构',
    'zh-TW': '前微軟高級工程師，專注於大規模機器學習系統架構',
    ja: '元マイクロソフト上級エンジニア、大規模機械学習システムアーキテクチャ専門',
    en: 'Former Microsoft senior engineer focused on large-scale machine learning system architecture',
    ko: '마이크로소프트 전임 고급 엔지니어, 대규모 기계 학습 시스템 아키텍처 전문가'
  },
  teamMember3Desc: {
    zh: 'AI领域知名专家，在顶级学术会议发表论文30余篇',
    'zh-TW': 'AI領域知名專家，在頂級學術會議發表論文30餘篇',
    ja: 'AI分野の著名な専門家、一流学術会議で30数編の論文を発表',
    en: 'Renowned AI expert with over 30 papers published in top academic conferences',
    ko: 'AI 분야의 저명한 전문가, 최고 학술 회의에서 30여 편의 논문 발표'
  },
  
  // 新闻标题和日期
  newsTitle1: {
    zh: '公司获得A轮融资',
    'zh-TW': '公司獲得A輪融資',
    ja: '当社、シリーズA投資を獲得',
    en: 'Company Secures Series A Funding',
    ko: '회사, 시리즈 A 투자 유치 성공'
  },
  newsTitle2: {
    zh: '发布新一代AI算法引擎',
    'zh-TW': '發佈新一代AI演算法引擎',
    ja: '新世代AIアルゴリズムエンジンを発表',
    en: 'Launches New Generation AI Algorithm Engine',
    ko: '신세대 AI 알고리즘 엔진 출시'
  },
  newsTitle3: {
    zh: '与多家企业达成战略合作',
    'zh-TW': '與多家企業達成戰略合作',
    ja: '複数企業と戦略的提携を締結',
    en: 'Establishes Strategic Partnerships with Multiple Enterprises',
    ko: '다중 기업과 전략적 파트너십 체결'
  },
  newsDate1: {
    zh: '2023-10-15',
    'zh-TW': '2023-10-15',
    ja: '2023年10月15日',
    en: 'Oct 15, 2023',
    ko: '2023년 10월 15일'
  },
  newsDate2: {
    zh: '2023-09-20',
    'zh-TW': '2023-09-20',
    ja: '2023年9月20日',
    en: 'Sep 20, 2023',
    ko: '2023년 9월 20일'
  },
  newsDate3: {
    zh: '2023-08-05',
    'zh-TW': '2023-08-05',
    ja: '2023年8月5日',
    en: 'Aug 5, 2023',
    ko: '2023년 8월 5일'
  },
  
  // 业务范围列表（用于主页面的scope1-scope8）
  scope1: {
    zh: '核心算法引擎',
    'zh-TW': '核心演算法引擎',
    ja: 'コアアルゴリズムエンジン',
    en: 'Core Algorithm Engine',
    ko: '핵심 알고리즘 엔진'
  },
  scope2: {
    zh: '智能客服系统',
    'zh-TW': '智能客服系統',
    ja: 'AIカスタマーサービスシステム',
    en: 'Intelligent Customer Service System',
    ko: '지능형 고객 서비스 시스템'
  },
  scope3: {
    zh: '内容审核平台',
    'zh-TW': '內容審核平台',
    ja: 'コンテンツ審査プラットフォーム',
    en: 'Content Moderation Platform',
    ko: '콘텐츠 검토 플랫폼'
  },
  scope4: {
    zh: '智能文档处理',
    'zh-TW': '智能文檔處理',
    ja: 'AI文書処理',
    en: 'Intelligent Document Processing',
    ko: '지능형 문서 처리'
  },
  scope5: {
    zh: '金融风控解决方案',
    'zh-TW': '金融風控解決方案',
    ja: '金融リスク管理ソリューション',
    en: 'Financial Risk Control Solution',
    ko: '금융 리스크 관리 솔루션'
  },
  scope6: {
    zh: '医疗影像辅助诊断',
    'zh-TW': '醫療影像輔助診斷',
    ja: '医用画像支援診斷',
    en: 'Medical Imaging Aided Diagnosis',
    ko: '의료 영상 보조 진단'
  },
  scope7: {
    zh: '智能制造视觉质检',
    'zh-TW': '智能製造視覺質檢',
    ja: 'スマート製造ビジョン検査',
    en: 'Intelligent Manufacturing Visual Inspection',
    ko: '스마트 제조 비전 검사'
  },
  scope8: {
    zh: 'AI战略咨询',
    'zh-TW': 'AI戰略諮詢',
    ja: 'AI戦略コンサルティング',
    en: 'AI Strategy Consulting',
    ko: 'AI 전략 컨설팅'
  },
  
  // 业务范围列表
  businessScope1: {
    zh: '核心算法引擎',
    'zh-TW': '核心演算法引擎',
    ja: 'コアアルゴリズムエンジン',
    en: 'Core Algorithm Engine',
    ko: '핵심 알고리즘 엔진'
  },
  businessScope2: {
    zh: '智能客服系统',
    'zh-TW': '智能客服系統',
    ja: 'AIカスタマーサービスシステム',
    en: 'Intelligent Customer Service System',
    ko: '지능형 고객 서비스 시스템'
  },
  businessScope3: {
    zh: '内容审核平台',
    'zh-TW': '內容審核平台',
    ja: 'コンテンツ審査プラットフォーム',
    en: 'Content Moderation Platform',
    ko: '콘텐츠 검토 플랫폼'
  },
  businessScope4: {
    zh: '智能文档处理',
    'zh-TW': '智能文檔處理',
    ja: 'AI文書処理',
    en: 'Intelligent Document Processing',
    ko: '지능형 문서 처리'
  },
  businessScope5: {
    zh: '金融风控解决方案',
    'zh-TW': '金融風控解決方案',
    ja: '金融リスク管理ソリューション',
    en: 'Financial Risk Control Solution',
    ko: '금융 리스크 관리 솔루션'
  },
  businessScope6: {
    zh: '医疗影像辅助诊断',
    'zh-TW': '醫療影像輔助診斷',
    ja: '医用画像支援診断',
    en: 'Medical Imaging Aided Diagnosis',
    ko: '의료 영상 보조 진단'
  },
  businessScope7: {
    zh: '智能制造视觉质检',
    'zh-TW': '智能製造視覺質檢',
    ja: 'スマート製造ビジョン検査',
    en: 'Intelligent Manufacturing Visual Inspection',
    ko: '스마트 제조 비전 검사'
  },
  businessScope8: {
    zh: 'AI战略咨询',
    'zh-TW': 'AI戰略諮詢',
    ja: 'AI戦略コンサルティング',
    en: 'AI Strategy Consulting',
    ko: 'AI 전략 컨설팅'
  },
  
  // 工作流程标题
  workflow2Title: {
    zh: '方案设计',
    'zh-TW': '方案設計',
    ja: 'ソリューション設計',
    en: 'Solution Design',
    ko: '솔루션 설계'
  },
  workflow3Title: {
    zh: '开发实施',
    'zh-TW': '開發實施',
    ja: '開発と実装',
    en: 'Development & Implementation',
    ko: '개발 및 구현'
  },
  workflow5Title: {
    zh: '运维支持',
    'zh-TW': '運維支持',
    ja: '運用・保守サポート',
    en: 'Operation & Maintenance',
    ko: '운영 및 유지보수'
  },
  
  // 统计数据相关
  statProjects: {
    zh: '完成项目',
    'zh-TW': '完成專案',
    ja: '完了プロジェクト',
    en: 'Projects',
    ko: '완료된 프로젝트'
  },
  statClients: {
    zh: '企业客户',
    'zh-TW': '企業客戶',
    ja: '企業顧客',
    en: 'Clients',
    ko: '기업 고객'
  },
  statTeam: {
    zh: '专业团队',
    'zh-TW': '專業團隊',
    ja: '専門チーム',
    en: 'Team Size',
    ko: '전문 팀'
  },
  statExperience: {
    zh: '行业经验',
    'zh-TW': '行業經驗',
    ja: '業界経験',
    en: 'Experience',
    ko: '업계 경험'
  },
  
  // 统计数据
  statProjectsCount: {
    zh: '200+',
    'zh-TW': '200+',
    ja: '200+',
    en: '200+',
    ko: '200+'
  },
  statClientsCount: {
    zh: '150+',
    'zh-TW': '150+',
    ja: '150+',
    en: '150+',
    ko: '150+'
  },
  statTeamCount: {
    zh: '100+',
    'zh-TW': '100+',
    ja: '100+',
    en: '100+',
    ko: '100+'
  },
  statExperienceCount: {
    zh: '5年+',
    'zh-TW': '5年+',
    ja: '5年+',
    en: '5+ Years',
    ko: '5년+'
  },
  
  // 新增翻译
  heroTitle: {
    zh: '从数据到智能决策，助力业务增长',
    'zh-TW': '從數據到智能決策，助力業務增長',
    ja: 'データからインテリジェントな意思決定へ、ビジネスの成長を後押し',
    en: 'From Data to Intelligent Decisions, Driving Your Business Growth',
    ko: '데이터에서 지능적인 의사결정으로, 비즈니스 성장을 이끌어갑니다'
  },
  heroSubtitle: {
    zh: '从数据到智能决策，助力业务增长',
    'zh-TW': '從數據到智能決策，助力業務增長',
    ja: 'From Data to Intelligent Decisions, Driving Your Business Growth',
    en: 'From Data to Intelligent Decisions, Driving Your Business Growth',
    ko: '데이터에서 지능적인 의사결정으로, 비즈니스 성장을 이끌어갑니다'
  },
  
  // 首页标题第二部分
  heroTitle2: {
    zh: '驱动您的业务增长',
    'zh-TW': '驅動您的業務增長',
    ja: 'ビジネスの成長を後押し',
    en: 'Driving Your Business Growth',
    ko: '비즈니스 성장을 이끌어갑니다'
  },
  
  // 首页英文副标题
  heroSubtitleEn: {
    zh: 'From Data to Intelligent Decisions, Driving Your Business Growth',
    'zh-TW': 'From Data to Intelligent Decisions, Driving Your Business Growth',
    ja: 'From Data to Intelligent Decisions, Driving Your Business Growth',
    en: 'From Data to Intelligent Decisions, Driving Your Business Growth',
    ko: 'From Data to Intelligent Decisions, Driving Your Business Growth'
  },
  
  // 工作流程标题
  ourStoryTitle: {
    zh: '我们的故事',
    'zh-TW': '我們的故事',
    ja: '私たちの物語',
    en: 'Our Story',
    ko: '우리의 이야기'
  },
  workflowStepsTitle: {
    zh: '我们的工作流程',
    'zh-TW': '我們的工作流程',
    ja: '私たちのワークフロー',
    en: 'Our Workflow',
    ko: '우리의 작업 흐름'
  },
  heroDescription: {
    zh: '我们提供尖端AI软件解决方案和咨询服务，帮助企业降低成本、提高效率，释放数据潜力。',
    'zh-TW': '我們提供尖端AI軟件解決方案和諮詢服務，幫助企業降低成本、提高效率，釋放數據潛力。',
    ja: '当社は、企業のコスト削減と効率向上、データの可能性の解明を支援するために、最先端のAIソフトウェアソリューションとコンサルティングサービスを提供しています。',
    en: 'We provide cutting-edge AI software solutions and consulting services to help businesses reduce costs, improve efficiency, and unlock the potential of their data.',
    ko: '우리는 기업의 비용 절감과 효율성 향상, 데이터 잠재력을 활용할 수 있도록 첨단 AI 소프트웨어 솔루션과 컨설팅 서비스를 제공합니다.'
  },
  whatWeDo: {
    zh: '我们的业务',
    'zh-TW': '我們的業務',
    ja: 'What We Do',
    en: 'What We Do',
    ko: '우리의 사업'
  },
  whyChooseUs: {
    zh: '为什么选择我们',
    'zh-TW': '為什麼選擇我們',
    ja: 'Why Choose Us',
    en: 'Why Choose Us',
    ko: '왜 우리를 선택해야 합니까'
  },
  howWeWork: {
    zh: '我们如何工作',
    'zh-TW': '我們如何工作',
    ja: 'How We Work',
    en: 'How We Work',
    ko: '우리가 어떻게 일하는가'
  },
  aboutUs: {
    zh: '关于我们',
    'zh-TW': '關於我們',
    ja: 'About Us',
    en: 'About Us',
    ko: '회사 소개'
  },
  emailLabel: {
    zh: '邮箱',
    'zh-TW': '郵箱',
    ja: 'メール',
    en: 'Email',
    ko: '이메일'
  },
  phoneLabel: {
    zh: '电话',
    'zh-TW': '電話',
    ja: '電話',
    en: 'Phone',
    ko: '전화'
  },
  addressLabel: {
    zh: '地址',
    'zh-TW': '地址',
    ja: '住所',
    en: 'Address',
    ko: '주소'
  },
  
  // 垂直案例相关翻译
  caseVertical1Title: {
    zh: '垂直领域 案例1：养老陪伴AI',
    'zh-TW': '垂直領域 案例1：養老陪伴AI',
    ja: '垂直領域 ケース1：高齢者向けAIコンパニオン',
    en: 'Vertical Case 1: Elderly Care AI Companion',
    ko: '수직 분야 케이스1: 노인 케어 AI 동반자'
  },
  caseVertical1Subtitle: {
    zh: '提供老年人看护陪伴的AI解决方案',
    'zh-TW': '提供老年人看護陪伴的AI解決方案',
    ja: '高齢者の看護と付き添いを提供するAIソリューション',
    en: 'AI Solution for Elderly Care and Companionship',
    ko: '노인 돌봄과 동반을 제공하는 AI 솔루션'
  },
  caseVertical1Desc1: {
    zh: 'AI陪伴系统旨在将市场上各种现有的养老照护AI系统集成，通过算力服务本地化部署，将娱乐机器人、功能型机器人、物联网设备以及AI大脑充分结合，形成整体AI养老解决方案。',
    'zh-TW': 'AI陪伴系統旨在將市場上各種現有的養老照護AI系統集成，通過算力服務本地化部署，將娛樂機器人、功能型機器人、物聯網設備以及AI大腦充分結合，形成整體AI養老解決方案。',
    ja: 'AIコンパニオンシステムは、市場に存在する各種高齢者介護AIシステムを統合し、計算リソースをローカルに配置し、娯楽ロボット、機能ロボット、IoTデバイス、AIブレインを十分に統合し、包括的なAI高齢者介護ソリューションを形成することを目的としています。',
    en: 'The AI Companion System aims to integrate various existing elderly care AI systems in the market, deploy computing power services locally, and fully combine entertainment robots, functional robots, IoT devices, and AI brains to form an overall AI elderly care solution.',
    ko: 'AI 동반 시스템은 시장에 존재하는 다양한 노인 돌봄 AI 시스템을 통합하고, 컴퓨팅 파워 서비스를 로컬에 배포하며, 엔터테인먼트 로봇, 기능형 로봇, IoT 장치 및 AI 뇌를 충분히 결합하여 전체 AI 노인 돌봄 솔루션을 형성하는 것을 목표로 합니다.'
  },
  caseVertical1Desc2: {
    zh: '其在养老照护领域的市场应用具有非常显著的优势：通过智能对话和情感互动缓解老人孤独感，提升心理健康；集成健康监测功能（如心率、用药提醒）实时保障安全；隐私保护与多模态交互设计增强用户信任；减轻人力护理压力，优化资源配置，降低运营成本。此外，其市场潜力巨大，预计2027年规模达千亿，推动养老产业智能化发展。',
    'zh-TW': '其在養老照護領域的市場應用具有非常顯著的優勢：通過智能對話和情感互動緩解老人孤獨感，提升心理健康；集成健康監測功能（如心率、用藥提醒）實時保障安全；隱私保護與多模態交互設計增強用戶信任；減輕人力護理壓力，優化資源配置，降低運營成本。此外，其市場潛力巨大，預計2027年規模達千億，推動養老產業智能化發展。',
    ja: '高齢者介護分野での市場応用には非常に顕著な利点があります：スマート会話と感情的な対話を通じて高齢者の孤独感を和らげ、メンタルヘルスを向上させる；健康モニタリング機能（心拍数、投薬リマインダーなど）を統合して安全をリアルタイムに確保する；プライバシー保護とマルチモーダルインタラクションデザインによりユーザーの信頼を高める；人間の介護ストレスを軽減し、リソースの配分を最適化し、運用コストを削減する。さらに、市場の可能性は非常に大きく、2027年には規模が千億規模に達すると予想され、高齢者介護産業のスマート化を推進しています。',
    en: 'Its market application in the elderly care field has very significant advantages: relieving loneliness and improving mental health through intelligent dialogue and emotional interaction; integrating health monitoring functions (such as heart rate monitoring, medication reminders) to ensure safety in real-time; enhancing user trust through privacy protection and multimodal interaction design; reducing human care pressure, optimizing resource allocation, and lowering operating costs. In addition, its market potential is enormous, with an estimated scale of 100 billion by 2027, driving the intelligent development of the elderly care industry.',
    ko: '노인 돌봄 분야의 시장 응용에는 매우 뚜렷한 이점이 있습니다: 스마트 대화와 감정 상호작용을 통해 노인의 고독감을 완화하고 정신 건강을 향상시킵니다; 건강 모니터링 기능(심박수, 투약 알림 등)을 통합하여 실시간으로 안전을 보장합니다; 개인 정보 보호와 다중 모달 상호 작용 디자인으로 사용자 신뢰를 강화합니다; 인간 돌봄 스트레스를 줄이고 자원 배분을 최적화하며 운영 비용을 절감합니다. 또한 시장 잠재력은 방대하며 2027년까지 규모가 천억 달러에 이를 것으로 예상되어 노인 돌봄 산업의 지능화 발전을 주도하고 있습니다.'
  },
  caseVertical2Title: {
    zh: '垂直领域 案例2：知识图谱AI',
    'zh-TW': '垂直領域 案例2：知識圖譜AI',
    ja: '垂直領域 ケース2：知識グラフAI',
    en: 'Vertical Case 2: Knowledge Graph AI',
    ko: '수직 분야 케이스2: 지식 그래프 AI'
  },
  caseVertical2Subtitle: {
    zh: '提供教育行业辅助的AI解决方案',
    'zh-TW': '提供教育行業輔助的AI解決方案',
    ja: '教育業界を支援するAIソリューション',
    en: 'AI Solution for Educational Support',
    ko: '교육 산업 지원 AI 솔루션'
  },
  caseVertical2Desc1: {
    zh: '赋能教育联合创新，面向学生可提供科普知识问答，面向教师可辅助教案编写、作业批改、活动策划；同时可支持校企联合开发实战模拟场景，方便相关专业的学生进行AI开发学习。',
    'zh-TW': '賦能教育聯合創新，面向學生可提供科普知識問答，面向教師可輔助教案編寫、作業批改、活動策劃；同時可支持校企聯合開發實戰模擬場景，方便相關專業的學生進行AI開發學習。',
    ja: '教育連合イノベーションを支援し、学生向けに科学知識のQ&Aを提供し、教師向けに授業計画の作成、宿題の採点、活動企画を支援します。また、企業と学校が共同で実践的なシミュレーションシナリオを開発することをサポートし、関連分野の学生がAI開発を学ぶのに便利です。',
    en: 'Empowering educational joint innovation, providing popular science knowledge Q&A for students, assisting teachers with lesson planning, homework grading, and activity planning; while supporting joint university-enterprise development of practical simulation scenarios, facilitating AI development learning for students in relevant majors.',
    ko: '교육 협력 혁신을 지원하여 학생들에게 과학 지식 Q&A를 제공하고 교사들에게 수업 계획 작성, 숙제 채점, 활동 기획을 지원합니다. 동시에 대학과 기업이 실전 시뮬레이션 시나리오를 공동 개발하는 것을 지원하여 관련 전공 학생들의 AI 개발 학습을 용이하게 합니다.'
  },
  caseVertical2Desc2: {
    zh: '共建算力中心，搭建校企协同的科研与实训平台。教师在进行大模型在智能制造等领域的科研同时，开展工业质检、智能客服等课程的实训。联合开发的"工业缺陷检测模型"已经完成成果转化。',
    'zh-TW': '共建算力中心，搭建校企協同的科研與實訓平台。教師在進行大模型在智能制造等領域的科研同時，開展工業質檢、智能客服等課程的實訓。聯合開發的「工業缺陷檢測模型」已經完成成果轉化。',
    ja: '計算センターを共同構築し、大学と企業が協力する研究・実習プラットフォームを構築します。教師はスマート製造などの分野での大規模モデルの研究を行いながら、工業検査、AIカスタマーサービスなどのコースの実習も行っています。共同開発した「工業欠陥検出モデル」はすでに成果変換を完了しています。',
    en: 'Jointly building a computing power center and establishing a university-enterprise collaborative research and training platform. While conducting research on large models in smart manufacturing and other fields, teachers also carry out practical training in industrial quality inspection, intelligent customer service and other courses. The jointly developed "Industrial Defect Detection Model" has completed achievement transformation.',
    ko: '컴퓨팅 파워 센터를 공동 구축하고 대학-기업 협력 연구 및 실습 플랫폼을 구축합니다. 교사는 스마트 제조 분야의 대규모 모델 연구를 수행하는 동시에 산업 품질 검사, 지능형 고객 서비스 등 과정의 실습도 진행합니다. 공동 개발된 "산업 결함 감지 모델"은 이미 성과 전환을 완료했습니다.'
  },
  caseVertical2Alt: {
    zh: '知识图谱AI应用场景',
    'zh-TW': '知識圖譜AI應用場景',
    ja: '知識グラフAI応用シナリオ',
    en: 'Knowledge Graph AI Application Scenario',
    ko: '지식 그래프 AI 응용 시나리오'
  },
  caseFeatureIntro: {
    zh: '功能介绍',
    'zh-TW': '功能介紹',
    ja: '機能紹介',
    en: 'Feature Introduction',
    ko: '기능 소개'
  },
  
  // 表单相关翻译
  
  // 按钮相关翻译
  btnSolutions: {
    zh: '了解我们的解决方案',
    'zh-TW': '了解我們的解決方案',
    ja: '私たちのソリューションを見る',
    en: 'View Our Solutions',
    ko: '우리 솔루션 보기'
  },
  btnFreeConsult: {
    zh: '预约免费咨询',
    'zh-TW': '預約免費諮詢',
    ja: '無料相談を予約',
    en: 'Free Consultation',
    ko: '무료 상담 예약'
  },
  btnViewCases: {
    zh: '查看成功案例',
    'zh-TW': '查看成功案例',
    ja: '成功事例を見る',
    en: 'View Success Cases',
    ko: '성공 사례 보기'
  },
  btnLearnMore: {
    zh: '了解更多',
    'zh-TW': '了解更多',
    ja: '詳細を見る',
    en: 'Learn More',
    ko: '더 알아보기'
  },
  btnStartCooperation: {
    zh: '开始合作',
    'zh-TW': '開始合作',
    ja: '協力を開始',
    en: 'Start Cooperation',
    ko: '협력 시작'
  },
  btnSubmitConsult: {
    zh: '提交咨询',
    'zh-TW': '提交諮詢',
    ja: 'お問い合わせを送信',
    en: 'Submit Inquiry',
    ko: '문의 제출'
  },
  
  // 团队和价值观部分翻译
  teamSectionTitle: {
    zh: '团队风采',
    'zh-TW': '團隊風采',
    ja: 'チーム紹介',
    en: 'Our Team',
    ko: '팀 소개'
  },
  valuesSectionTitle: {
    zh: '文化与价值观',
    'zh-TW': '文化與價值觀',
    ja: '文化と価値観',
    en: 'Culture & Values',
    ko: '문화와 가치관'
  },
  newsSectionTitle: {
    zh: '新闻动态',
    'zh-TW': '新聞動態',
    ja: 'ニュース',
    en: 'News',
    ko: '뉴스'
  },
  
  // 服务和优势标题
  servicesTitle: {
    zh: '我们的专业领域',
    'zh-TW': '我們的專業領域',
    ja: '私たちの専門分野',
    en: 'Our Expertise',
    ko: '우리의 전문 분야'
  },
  advantagesTitle: {
    zh: '我们的技术护城河',
    'zh-TW': '我們的技術護城河',
    ja: '私たちの技術優位性',
    en: 'Our Technical Advantages',
    ko: '우리의 기술 우위성'
  },
  casesTitle: {
    zh: '我们创造的价值',
    'zh-TW': '我們創造的價值',
    ja: '私たちの創造する価値',
    en: 'The Value We Create',
    ko: '우리가 창조하는 가치'
  },
  contactFormTitle: {
    zh: '联系表单',
    'zh-TW': '聯絡表單',
    ja: 'お問い合わせフォーム',
    en: 'Contact Form',
    ko: '연락 양식'
  },
  contactInfoTitle: {
    zh: '联系信息',
    'zh-TW': '聯絡資訊',
    ja: '連絡先情報',
    en: 'Contact Information',
    ko: '연락처 정보'
  },
  followUsTitle: {
    zh: '关注我们',
    'zh-TW': '關注我們',
    ja: 'フォローしてください',
    en: 'Follow Us',
    ko: '팔로우 해 주세요'
  },
  companyDescription: {
    zh: '我们致力于为企业提供领先的人工智能软件解决方案与咨询服务，帮助企业降本增效，解锁数据潜能。',
    'zh-TW': '我們致力於為企業提供領先的人工智能軟件解決方案與諮詢服務，幫助企業降本增效，解鎖數據潛能。',
    ja: '当社は、企業のコスト削減と効率向上、データの可能性の解明を支援するために、業界をリードするAIソフトウェアソリューションとコンサルティングサービスを提供しています。',
    en: 'We are committed to providing leading artificial intelligence software solutions and consulting services for enterprises, helping them reduce costs, improve efficiency, and unlock data potential.',
    ko: '우리는 기업의 비용 절감과 효율성 향상, 데이터 잠재력을 활용할 수 있도록 선도적인 인공 지능 소프트웨어 솔루션과 컨설팅 서비스를 제공합니다.'
  },
  quickLinksTitle: {
    zh: '快速链接',
    'zh-TW': '快速鏈接',
    ja: 'クイックリンク',
    en: 'Quick Links',
    ko: '빠른 링크'
  },
  
  // 联系信息相关
  contactEmail: {
    zh: '邮箱',
    'zh-TW': '郵箱',
    ja: 'メール',
    en: 'Email',
    ko: '이메일'
  },
  contactPhone: {
    zh: '电话',
    'zh-TW': '電話',
    ja: '電話',
    en: 'Phone',
    ko: '전화'
  },
  contactAddress: {
    zh: '地址',
    'zh-TW': '地址',
    ja: '住所',
    en: 'Address',
    ko: '주소'
  },
  
  // 导航菜单补充
    navSolutions: {
      zh: '解决方案',
      'zh-TW': '解決方案',
      ja: 'ソリューション',
      en: 'Solutions',
      ko: '솔루션'
    },
  
  // 案例详情相关
  case1Challenge: {
    zh: '信贷审批流程长，人工审核风险高。',
    'zh-TW': '信貸審批流程長，人工審核風險高。',
    ja: '融資審査のプロセスが長く、手作業による審査のリスクが高い。',
    en: 'Long loan approval process and high risk of manual review.',
    ko: '신용 승인 프로세스가 길고 수동 검토의 위험이 높습니다.'
  },
  case1Solution: {
    zh: '为其部署智能风控决策系统。',
    'zh-TW': '為其部署智能風控決策系統。',
    ja: 'AIリスク管理意思決定システムを導入。',
    en: 'Deployed an intelligent risk control decision system.',
    ko: '지능형 리스크 관리 의사 결정 시스템을 배포했습니다.'
  },
  case1Result: {
    zh: '审批效率提升50%，坏账率降低15%。',
    'zh-TW': '審批效率提升50%，壞賬率降低15%。',
    ja: '審査効率が50%向上し、不良率が15%低下。',
    en: 'Approval efficiency increased by 50%, bad debt rate reduced by 15%.',
    ko: '승인 효율이 50% 향상되고不良 채권 비율이 15% 감소했습니다.'
  },
  case2Challenge: {
    zh: 'UGC内容海量，人工审核成本高、效率低。',
    'zh-TW': 'UGC內容海量，人工審核成本高、效率低。',
    ja: 'UGCコンテンツが大量にあり、手作業による審査のコストが高く効率が低い。',
    en: 'Massive UGC content with high cost and low efficiency of manual review.',
    ko: '대량의 UGC 콘텐츠로 수동 검토 비용이 높고 효율성이 낮습니다.'
  },
  case2Solution: {
    zh: '上线我们的多模态内容审核平台。',
    'zh-TW': '上線我們的多模态內容審核平台。',
    ja: '当社のマルチモーダルコンテンツ審査プラットフォームを導入。',
    en: 'Launched our multimodal content moderation platform.',
    ko: '우리의 다중 모달 콘텐츠 검토 플랫폼을 출시했습니다.'
  },
  case2Result: {
    zh: '自动拦截违规内容超过95%，审核团队成本降低70%。',
    'zh-TW': '自動攔截違規內容超過95%，審核團隊成本降低70%。',
    ja: '違反コンテンツの自動遮断率が95%以上、審査チームのコストが70%削減。',
    en: 'Automatically blocked over 95% of violating content, reduced review team costs by 70%.',
    ko: '위반 콘텐츠를 95% 이상 자동 차단하고 검토 팀 비용을 70% 절감했습니다.'
  },
  case3Challenge: {
    zh: '生产线产品缺陷检测依赖人工，漏检率高。',
    'zh-TW': '生產線產品缺陷檢測依賴人工，漏檢率高。',
    ja: '生産ラインの製品欠陥検出が手作業に依存し、見逃し率が高い。',
    en: 'Production line product defect detection relies on manual work with high missed detection rate.',
    ko: '생산 라인 제품 결함 감지가 수동 작업에 의존하여 누락율이 높습니다.'
  },
  case3Solution: {
    zh: '定制化视觉质检解决方案。',
    'zh-TW': '定制化視覺質檢解決方案。',
    ja: 'カスタマイズされたビジョン検査ソリューション。',
    en: 'Customized visual quality inspection solution.',
    ko: '맞춤형 비전 품질 검사 솔루션을 제공했습니다.'
  },
  case3Result: {
    zh: '缺陷检出率提升至99.5%，每年节省质检成本数百万。',
    'zh-TW': '缺陷檢出率提升至99.5%，每年節省質檢成本數百萬。',
    ja: '欠陥検出率が99.5%に向上し、年間数百万の検査コストを節約。',
    en: 'Defect detection rate increased to 99.5%, saving millions in inspection costs annually.',
    ko: '결함 감지율이 99.5%로 향상되어 매년 수백만 원의 검사 비용을 절감했습니다.'
  },
  
  // 工作流程详情
  workflow1Title: {
    zh: '需求沟通',
    'zh-TW': '需求溝通',
    ja: 'ニーズコミュニケーション',
    en: 'Needs Communication',
    ko: '요구사항 커뮤니케이션'
  },
  workflow1Desc: {
    zh: '与您的团队深入交流，精准定位业务痛点与目标。',
    'zh-TW': '與您的團隊深入交流，精準定位業務痛點與目標。',
    ja: 'お客様のチームと深く交流し、ビジネスの課題と目標を的確に特定。',
    en: 'In-depth communication with your team to accurately identify business pain points and goals.',
    ko: '귀하의 팀과 깊이 교류하여 비즈니스 고통점과 목표를 정확히 파악합니다.'
  },
  workflow2Desc: {
    zh: '基于需求，提供量身定制的技术解决方案与项目规划。',
    'zh-TW': '基於需求，提供量身定制的技術解決方案與專案規劃。',
    ja: 'ニーズに基づき、カスタマイズされた技術ソリューションとプロジェクト計画を提供。',
    en: 'Based on requirements, provide customized technical solutions and project planning.',
    ko: '요구사항에 기반하여 맞춤형 기술 솔루션과 프로젝트 계획을 제공합니다.'
  },
  workflow3Desc: {
    zh: '敏捷开发，透明沟通，分阶段交付成果。',
    'zh-TW': '敏捷開發，透明溝通，分階段交付成果。',
    ja: 'アジャイル開発、透明なコミュニケーション、段階的な成果の提供。',
    en: 'Agile development, transparent communication, and phased delivery of results.',
    ko: '애자일 개발, 투명한 의사소통, 단계별로 성과를 제공합니다.'
  },
  workflow4Title: {
    zh: '部署上线',
    'zh-TW': '部署上線',
    ja: '導入と運用開始',
    en: 'Deployment & Launch',
    ko: '배포 및 출시'
  },
  workflow4Desc: {
    zh: '完成系统集成与部署，确保平稳过渡。',
    'zh-TW': '完成系統集成與部署，確保平穩過渡。',
    ja: 'システムの統合と導入を行い、スムーズな移行を確保。',
    en: 'Complete system integration and deployment to ensure a smooth transition.',
    ko: '시스템 통합 및 배포를 완료하여 원활한 전환을 보장합니다.'
  },
  workflow5Desc: {
    zh: '提供持续的运维、优化和技术支持服务。',
    'zh-TW': '提供持續的運維、優化和技術支持服務。',
    ja: '継続的な運用、最適化、技術サポートサービスを提供。',
    en: 'Provide continuous operation, optimization, and technical support services.',
    ko: '지속적인 운영, 최적화 및 기술 지원 서비스를 제공합니다.'
  },
  
  // 公司价值观
  value1: {
    zh: '客户至上',
    'zh-TW': '客戶至上',
    ja: '顧客第一',
    en: 'Customer First',
    ko: '고객 우선'
  },
  value2: {
    zh: '技术驱动',
    'zh-TW': '技術驅動',
    ja: '技術主導',
    en: 'Technology Driven',
    ko: '기술 주도'
  },
  value3: {
    zh: '协同创新',
    'zh-TW': '協同創新',
    ja: '協力して革新する',
    en: 'Collaborative Innovation',
    ko: '협력 혁신'
  },
  value4: {
    zh: '追求卓越',
    'zh-TW': '追求卓越',
    ja: '卓越性を追求する',
    en: 'Pursuit of Excellence',
    ko: '우수성을 추구하다'
  },
  
  // 关于我们故事内容
  ourStoryPara1: {
    zh: '成立于2020年，我们是一家由人工智能领域专家组成的科技公司，致力于将最前沿的AI技术转化为实际的商业价值。',
    'zh-TW': '成立於2020年，我們是一家由人工智能領域專家組成的科技公司，致力於將最前沿的AI技術轉化為實際的商業價值。',
    ja: '2020年設立、AIの専門家からなるテックカンパニーとして、最先端のAI技術を実用的な商業価値に変換することに取り組んでいます。',
    en: 'Founded in 2020, we are a technology company composed of experts in the field of artificial intelligence, committed to transforming cutting-edge AI technology into practical business value.',
    ko: '2020년에 설립된 인공 지능 분야 전문가로 구성된 기술 회사로서 최첨단 AI 기술을 실용적인 비즈니스 가치로 전환하는 데 힘쓰고 있습니다.'
  },
  ourStoryPara2: {
    zh: '我们的愿景是通过AI技术赋能各行各业，帮助企业实现数字化转型，创造更智能、更高效的未来。',
    'zh-TW': '我們的願景是通過AI技術賦能各行各業，幫助企業實現數字化轉型，創造更智能、更高效的未來。',
    ja: '私たちのビジョンは、AI技術を通じてあらゆる業界に力を与え、企業がデジタル変革を実現し、よりスマートで効率的な未来を創造することです。',
    en: 'Our vision is to empower all industries through AI technology, help enterprises achieve digital transformation, and create a smarter, more efficient future.',
    ko: '우리의 비전은 AI 기술을 통해 모든 산업에 힘을 주어 기업이 디지털 전환을 실현하고 보다 스마트하고 효율적인 미래를 창조하는 것입니다.'
  },
  ourStoryPara3: {
    zh: '至今，我们已为超过100家企业提供了AI解决方案，覆盖金融、零售、医疗、制造等多个行业。',
    'zh-TW': '至今，我們已為超過100家企業提供了AI解決方案，覆蓋金融、零售、醫療、製造等多個行業。',
    ja: '現在までに、金融、小売、医療、製造など複数の業界をカバーする100社以上の企業にAIソリューションを提供してきました。',
    en: 'To date, we have provided AI solutions to more than 100 enterprises, covering multiple industries such as finance, retail, medical care, and manufacturing.',
    ko: '현재까지 금융, 소매, 의료, 제조업 등 여러 산업을 포괄하는 100여 기업에 AI 솔루션을 제공해 왔습니다.'
  },
  
  // 警报信息
  alertThankYou: {
    zh: '感谢您的咨询，我们会尽快与您联系！',
    'zh-TW': '感謝您的諮詢，我們會盡快與您聯繫！',
    ja: 'お問い合わせありがとうございます。できるだけ早くご連絡いたします！',
    en: 'Thank you for your inquiry, we will contact you as soon as possible!',
    ko: '문의해 주셔서 감사합니다. 가능한 빨리 연락드리겠습니다!'
  },
  
  // 关键词翻译
  keyword1: {
    zh: '智能客服',
    'zh-TW': '智能客服',
    ja: 'AIカスタマーサービス',
    en: 'Intelligent Customer Service',
    ko: '지능형 고객 서비스'
  },
  keyword2: {
    zh: '内容审核',
    'zh-TW': '內容審核',
    ja: 'コンテンツ審査',
    en: 'Content Moderation',
    ko: '콘텐츠 검토'
  },
  keyword3: {
    zh: '文档智能',
    'zh-TW': '文檔智能',
    ja: 'ドキュメントAI',
    en: 'Document Intelligence',
    ko: '문서 지능'
  },
  keyword4: {
    zh: '销售预测',
    'zh-TW': '銷售預測',
    ja: '販売予測',
    en: 'Sales Forecasting',
    ko: '판매 예측'
  },
  keyword5: {
    zh: '定制开发',
    'zh-TW': '定制開發',
    ja: 'カスタム開発',
    en: 'Custom Development',
    ko: '맞춤 개발'
  },
  keyword6: {
    zh: '金融科技',
    'zh-TW': '金融科技',
    ja: 'フィンテック',
    en: 'FinTech',
    ko: '금융 테크놀로지'
  },
  keyword7: {
    zh: '智慧医疗',
    'zh-TW': '智慧醫療',
    ja: 'AI医療',
    en: 'Smart Healthcare',
    ko: '스마트 헬스케어'
  },
  keyword8: {
    zh: '工业4.0',
    'zh-TW': '工業4.0',
    ja: 'Industry 4.0',
    en: 'Industry 4.0',
    ko: '산업 4.0'
  },
  keyword9: {
    zh: '零售科技',
    'zh-TW': '零售科技',
    ja: '小売テクノロジー',
    en: 'Retail Tech',
    ko: '소매 기술'
  },
  keyword10: {
    zh: 'AI咨询',
    'zh-TW': 'AI諮詢',
    ja: 'AIコンサルティング',
    en: 'AI Consulting',
    ko: 'AI 컨설팅'
  },
  keyword11: {
    zh: '数字化转型',
    'zh-TW': '數字化轉型',
    ja: 'デジタル変革',
    en: 'Digital Transformation',
    ko: '디지털 전환'
  },
  keyword12: {
    zh: '数据战略',
    'zh-TW': '數據戰略',
    ja: 'データ戦略',
    en: 'Data Strategy',
    ko: '데이터 전략'
  },
  keyword13: {
    zh: '模型部署',
    'zh-TW': '模型部署',
    ja: 'モデル導入',
    en: 'Model Deployment',
    ko: '모델 배포'
  },
  keyword14: {
    zh: '人才培养',
    'zh-TW': '人才培養',
    ja: '人材育成',
    en: 'Talent Development',
    ko: '인재 양성'
  },
  keyword15: {
    zh: '自然语言处理',
    'zh-TW': '自然語言處理',
    ja: '自然言語処理',
    en: 'Natural Language Processing',
    ko: '자연어 처리'
  },
  keyword16: {
    zh: '计算机视觉',
    'zh-TW': '電腦視覺',
    ja: 'コンピュータビジョン',
    en: 'Computer Vision',
    ko: '컴퓨터 비전'
  },
  keyword17: {
    zh: '大语言模型',
    'zh-TW': '大語言模型',
    ja: '大規模言語モデル',
    en: 'Large Language Model',
    ko: '대형 언어 모델'
  },
  keyword18: {
    zh: '机器学习平台',
    'zh-TW': '機器學習平台',
    ja: '機械学習プラットフォーム',
    en: 'Machine Learning Platform',
    ko: '기계 학습 플랫폼'
  },
  keyword19: {
    zh: '预测性分析',
    'zh-TW': '預測性分析',
    ja: '予測分析',
    en: 'Predictive Analysis',
    ko: '예측 분석'
  },
  
  // 技术优势详情
  advantage1Title: {
    zh: '全栈技术能力',
    'zh-TW': '全棧技術能力',
    ja: 'フルスタック技術力',
    en: 'Full-Stack Technical Capability',
    ko: '풀스택 기술 능력'
  },
  advantage1Desc: {
    zh: '从底层算法到上层应用，我们拥有完整的自主技术栈，确保方案的稳定与高效。',
    'zh-TW': '從底層演算法到上層應用，我們擁有完整的自主技術棧，確保方案的穩定與高效。',
    ja: '基盤アルゴリズムからアプリケーションまで、完全な独自の技術スタックを持ち、ソリューションの安定性と効率性を確保。',
    en: 'From underlying algorithms to upper-level applications, we have a complete independent technology stack to ensure the stability and efficiency of solutions.',
    ko: '기본 알고리즘에서 상위 응용 프로그램까지 완전한 독립 기술 스택을 보유하여 솔루션의 안정성과 효율성을 보장합니다.'
  },
  advantage2Title: {
    zh: '深厚行业知识',
    'zh-TW': '深厚行業知識',
    ja: '深い業界知識',
    en: 'Deep Industry Knowledge',
    ko: '깊은 산업 지식'
  },
  advantage2Desc: {
    zh: '我们的团队不仅懂技术，更深入理解金融、医疗、制造等行业的业务逻辑与痛点。',
    'zh-TW': '我們的團隊不僅懂技術，更深入理解金融、醫療、製造等行業的業務邏輯與痛點。',
    ja: '私たちのチームは技術を理解するだけでなく、金融、医療、製造などの業界のビジネスロジックと課題を深く理解しています。',
    en: 'Our team not only understands technology but also deeply understands the business logic and pain points of industries such as finance, medical care, and manufacturing.',
    ko: '우리 팀은 기술을 이해할 뿐만 아니라 금융, 의료, 제조업 등 산업의 비즈니스 논리와 고통점을 깊이 이해합니다.'
  },
  advantage3Title: {
    zh: '数据安全与合规',
    'zh-TW': '數據安全與合規',
    ja: 'データセキュリティとコンプライアンス',
    en: 'Data Security and Compliance',
    ko: '데이터 보안 및 준수'
  },
  advantage3Desc: {
    zh: '采用企业级安全架构，严格遵守数据隐私法规，您的数据安全是我们的首要承诺。',
    'zh-TW': '採用企業級安全架構，嚴格遵守數據隱私法規，您的數據安全是我們的首要承諾。',
    ja: 'エンタープライズグレードのセキュリティアーキテクチャを採用し、データプライバシー法規を厳格に遵守し、お客様のデータセキュリティが私たちの第一の約束です。',
    en: 'Adopting enterprise-level security architecture, strictly complying with data privacy regulations, your data security is our primary commitment.',
    ko: '기업급 보안 아키텍처를 채택하고 데이터 프라이버시 법규를 엄격히 준수하여 귀하의 데이터 보안이 우리의 최우선 약속입니다.'
  },
  advantage4Title: {
    zh: '持续创新迭代',
    'zh-TW': '持續創新迭代',
    ja: '継続的なイノベーションと反復',
    en: 'Continuous Innovation and Iteration',
    ko: '지속적인 혁신과 반복'
  },
  advantage4Desc: {
    zh: '与顶尖高校及研究机构保持合作，确保我们的技术始终处于行业前沿。',
    'zh-TW': '與頂尖高校及研究機構保持合作，確保我們的技術始終處於行業前沿。',
    ja: 'トップ大学や研究機関と協力関係を維持し、私たちの技術が常に業界の最前線にあることを確保。',
    en: 'Maintain cooperation with top universities and research institutions to ensure our technology is always at the forefront of the industry.',
    ko: '최고 대학 및 연구 기관과 협력 관계를 유지하여 우리의 기술이 항상 산업의 최전선에 있도록 보장합니다.'
  }
};

// 语言列表
export const supportedLanguages = [
  { code: 'zh', name: '简体中文', flag: '🇨🇳' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'ko', name: '한국어', flag: '🇰🇷' },
  { code: 'zh-TW', name: '繁體中文', flag: '🇹🇼' }
];

// 语言上下文接口
interface LanguageContextType {
  language: Language;
  changeLanguage: (lang: Language) => void;
  t: (key: string, defaultValue?: string, variables?: Record<string, string>) => string;
  isJapanese: boolean;
  isChinese: boolean;
  isTraditionalChinese: boolean;
  isEnglish: boolean;
  isKorean: boolean;
  supportedLanguages: typeof supportedLanguages;
  detectBrowserLanguage: () => Language;
}

// 创建语言上下文
export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// 语言提供者组件属性
interface LanguageProviderProps {
  children: ReactNode;
  defaultLanguage?: Language;
  namespace?: string;
  additionalLocales?: LocaleData;
}

// 语言提供者组件
export function LanguageProvider({
  children,
  defaultLanguage = 'ja',
  namespace = '',
  additionalLocales = {}
}: LanguageProviderProps) {
  // 合并所有翻译数据
  const allLocales = {
    ...localeData,
    ...additionalLocales
  };

  // 检测浏览器语言
  const detectBrowserLanguage = (): Language => {
    const browserLang = navigator.language.toLowerCase();
    
    // 检查是否有完全匹配的语言
    if (supportedLanguages.some(lang => lang.code.toLowerCase() === browserLang)) {
      return browserLang as Language;
    }
    
    // 检查是否有部分匹配（如zh-CN匹配zh）
    const langCode = browserLang.split('-')[0];
    const matchedLang = supportedLanguages.find(lang => lang.code.toLowerCase().startsWith(langCode));
    
    return matchedLang?.code as Language || defaultLanguage;
  };

  // 初始化语言
  const [language, setLanguage] = useState<Language>(() => {
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang && supportedLanguages.some(lang => lang.code === savedLang)) {
      return savedLang;
    }
    
    // 尝试根据浏览器语言自动设置
    const detectedLang = detectBrowserLanguage();
    return detectedLang;
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  // 切换语言
  const changeLanguage = (lang: Language) => {
    if (supportedLanguages.some(supportedLang => supportedLang.code === lang)) {
      setLanguage(lang);
    } else {
      console.warn(`Language ${lang} is not supported`);
    }
  };

  // 获取翻译文本（支持变量替换）
  const t = (key: string, defaultValue: string = '', variables: Record<string, string> = {}): string => {
    // 处理命名空间
    const namespacedKey = namespace ? `${namespace}.${key}` : key;
    
    // 查找翻译
    let translation = allLocales[namespacedKey]?.[language] || allLocales[key]?.[language] || defaultValue;
    
    // 替换变量
    if (translation && Object.keys(variables).length > 0) {
      Object.entries(variables).forEach(([varName, value]) => {
        translation = translation!.replace(new RegExp(`\\{${varName}\\}`, 'g'), value);
      });
    }
    
    return translation;
  };

  const value = {
    language,
    changeLanguage,
    t,
    isJapanese: language === 'ja',
    isChinese: language === 'zh',
    isTraditionalChinese: language === 'zh-TW',
    isEnglish: language === 'en',
    isKorean: language === 'ko',
    supportedLanguages,
    detectBrowserLanguage
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

// 使用语言上下文的Hook（增强版）
export function useLanguage() {
  const context = useContext(LanguageContext);
  
  if (context === undefined) {
    // 如果没有Provider，回退到原始实现以保持向后兼容
    console.warn('useLanguage must be used within a LanguageProvider. Falling back to basic implementation.');
    return useLanguageSimple();
  }
  
  return context;
}

// 简单版useLanguage Hook（原始实现，保持向后兼容）
export function useLanguageSimple() {
  const [language, setLanguage] = useState<Language>(() => {
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang && ['zh', 'ja', 'en', 'ko', 'zh-TW'].includes(savedLang)) {
      return savedLang;
    }
    return 'ja'; // 默认使用日文
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  // 切换语言
  const changeLanguage = (lang: Language) => {
    setLanguage(lang);
  };

  // 获取翻译文本
  const t = (key: string, defaultValue: string = '', variables: Record<string, string> = {}): string => {
    let translation = localeData[key]?.[language] || defaultValue;
    
    // 支持变量替换以保持API兼容性
    if (translation && Object.keys(variables).length > 0) {
      Object.entries(variables).forEach(([varName, value]) => {
        translation = translation!.replace(new RegExp(`\\{${varName}\\}`, 'g'), value);
      });
    }
    
    return translation;
  };

  return {
    language,
    changeLanguage,
    t,
    isJapanese: language === 'ja',
    isChinese: language === 'zh',
    isTraditionalChinese: language === 'zh-TW',
    isEnglish: language === 'en',
    isKorean: language === 'ko'
  };
}