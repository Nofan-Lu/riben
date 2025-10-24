import { useState, useEffect } from "react";
import { useTheme } from "@/hooks/useTheme";
import { motion } from "framer-motion";
import { useLanguage } from '../hooks/useLanguage.tsx';
import { LanguageSwitcher } from '../components/LanguageSwitcher';

const imageUrls = [
    "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=AI%20technology%20concept%2C%20data%20visualization%2C%20smart%20city%2C%20futuristic%20interface&sign=33d6ebeaf0a9edd191e5d0d342ac35da",
    "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Artificial%20intelligence%20brain%20concept%2C%20neural%20network%2C%20digital%20transformation&sign=59162c138fd2ff11dec9de8256de3645",
    "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Machine%20learning%20algorithm%2C%20data%20analysis%2C%20business%20growth&sign=b02806d3ff62ff7358aa2bb529dcbc83",
    "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Deep%20learning%20technology%2C%20automation%2C%20cloud%20computing%2C%20big%20data&sign=d249c110ce740f3460d2daa1e0ba3b43",
    "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=AI%20chatbot%20customer%20service%2C%20virtual%20assistant%2C%20natural%20language%20processing&sign=e1e2111dd910be5e3c0c37534375e7c4",
    "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Computer%20vision%20technology%2C%20image%20recognition%2C%20object%20detection&sign=19990c480183f04c275304a2daef1f1d",
    "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=AI%20business%20solution%2C%20financial%20technology%2C%20risk%20management&sign=29ec83f37c275f092c6d01e786ecaf96",
    "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=AI%20team%20collaboration%2C%20technology%20innovation%2C%20startup%20company&sign=24dae1e5aac8da2366864d3f424bf94d"
];



export default function Home() {
    const { t } = useLanguage();
    const {
        theme,
        toggleTheme,
        isDark
    } = useTheme();

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeNavItem, setActiveNavItem] = useState("home");
    
    // 业务服务数据
    const businessServices = [{
        title: t('service1Title', '核心算法引擎'),
        description: t('service1Desc', '专注于自然语言处理、计算机视觉、语音识别和机器学习平台的底层技术研发，为公司所有产品提供强大的技术基石。'),
        keywords: [t('keyword15', '自然语言处理'), t('keyword16', '计算机视觉'), t('keyword17', '大语言模型'), t('keyword18', '机器学习平台'), t('keyword19', '预测性分析')],
        icon: "fa-brain",
        image: imageUrls[0]
    }, {
        title: t('service2Title', '开箱即用的智能软件'),
        description: t('service2Desc', '我们将前沿技术封装成易于使用的标准化软件，让企业快速享受AI红利。'),

        subServices: [
            t('service2Sub1', '智能客服系统：7x24小时自动应答，提升客户服务效率。'),
            t('service2Sub2', '内容审核平台：自动识别文本、图像、视频中的违规内容，降低运营风险。'),
            t('service2Sub3', '智能文档处理：自动抽取、分类和总结合同、报告等文档内容。'),
            t('service2Sub4', '销售预测分析：基于历史数据预测销售趋势，辅助商业决策。')
        ],

        keywords: ["SaaS", t('keyword1', '智能客服'), t('keyword2', '内容审核'), t('keyword3', '文档智能'), t('keyword4', '销售预测')],
        icon: "fa-box",
        image: imageUrls[1]
    }, {
        title: t('service3Title', '量身定制的AI赋能'),
        description: t('service3Desc', '深入不同行业场景，为您量身打造端到端的AI解决方案。'),

        subServices: [
            t('service3Sub1', '金融风控：实时识别欺诈交易与信贷风险。'),
            t('service3Sub2', '医疗影像：辅助医生进行病灶识别与初步诊断。'),
            t('service3Sub3', '智能制造：视觉质检、预测性设备维护。'),
            t('service3Sub4', '智慧零售：智能推荐、客流分析、库存优化。')
        ],

        keywords: [t('keyword5', '定制开发'), t('keyword6', '金融科技'), t('keyword7', '智慧医疗'), t('keyword8', '工业4.0'), t('keyword9', '零售科技')],
        icon: "fa-puzzle-piece",
        image: imageUrls[2]
    }, {
        title: t('service4Title', '您的AI转型伙伴'),
        description: t('service4Desc', '不仅仅是技术提供商，更是您的战略伙伴。我们帮助您制定AI转型路线图，完成数据治理、模型部署和团队培训，确保AI成功落地。'),
        keywords: [t('keyword10', 'AI咨询'), t('keyword11', '数字化转型'), t('keyword12', '数据战略'), t('keyword13', '模型部署'), t('keyword14', '人才培养')],
        icon: "fa-chart-line",
        image: imageUrls[3]
    }];

    // 技术优势数据
    const technicalAdvantages = [{
        title: t('advantage1Title', '全栈技术能力'),
        description: t('advantage1Desc', '从底层算法到上层应用，我们拥有完整的自主技术栈，确保方案的稳定与高效。'),
        icon: "fa-code"
    }, {
        title: t('advantage2Title', '深厚行业知识'),
        description: t('advantage2Desc', '我们的团队不仅懂技术，更深入理解金融、医疗、制造等行业的业务逻辑与痛点。'),
        icon: "fa-industry"
    }, {
        title: t('advantage3Title', '数据安全与合规'),
        description: t('advantage3Desc', '采用企业级安全架构，严格遵守数据隐私法规，您的数据安全是我们的首要承诺。'),
        icon: "fa-shield-alt"
    }, {
        title: t('advantage4Title', '持续创新迭代'),
        description: t('advantage4Desc', '与顶尖高校及研究机构保持合作，确保我们的技术始终处于行业前沿。'),
        icon: "fa-lightbulb"
    }];

    // 成功案例数据
    const successStories = [{
        client: t('case1Client', '某大型银行'),
        challenge: t('case1Challenge', '信贷审批流程长，人工审核风险高。'),
        solution: t('case1Solution', '为其部署智能风控决策系统。'),
        result: t('case1Result', '审批效率提升50%，坏账率降低15%。'),
        image: imageUrls[4]
    }, {
        client: t('case2Client', '某电商平台'),
        challenge: t('case2Challenge', 'UGC内容海量，人工审核成本高、效率低。'),
        solution: t('case2Solution', '上线我们的多模态内容审核平台。'),
        result: t('case2Result', '自动拦截违规内容超过95%，审核团队成本降低70%。'),
        image: imageUrls[5]
    }, {
        client: t('case3Client', '某制造企业'),
        challenge: t('case3Challenge', '生产线产品缺陷检测依赖人工，漏检率高。'),
        solution: t('case3Solution', '定制化视觉质检解决方案。'),
        result: t('case3Result', '缺陷检出率提升至99.5%，每年节省质检成本数百万。'),
        image: imageUrls[6]
    }];

    // 工作流程数据
    const workflowSteps = [{
        title: t('workflow1Title', '需求沟通'),
        description: t('workflow1Desc', '与您的团队深入交流，精准定位业务痛点与目标。'),
        icon: "fa-comments"
    }, {
        title: t('workflow2Title', '方案设计'),
        description: t('workflow2Desc', '基于需求，提供量身定制的技术解决方案与项目规划。'),
        icon: "fa-project-diagram"
    }, {
        title: t('workflow3Title', '开发实施'),
        description: t('workflow3Desc', '敏捷开发，透明沟通，分阶段交付成果。'),
        icon: "fa-code-branch"
    }, {
        title: t('workflow4Title', '部署上线'),
        description: t('workflow4Desc', '完成系统集成与部署，确保平稳过渡。'),
        icon: "fa-rocket"
    }, {
        title: t('workflow5Title', '运维支持'),
        description: t('workflow5Desc', '提供持续的运维、优化和技术支持服务。'),
        icon: "fa-headset"
    }];

    // 团队成员数据
    const teamMembers = [{
        name: t('teamMember1Name', "张总监"),
        role: t('teamMember1Role', "技术总监"),
        description: t('teamMember1Desc', "前谷歌AI研究员，拥有10年+人工智能研究与创业经验"),
        image: imageUrls[7]
    }, {
        name: t('teamMember2Name', "李经理"),
        role: t('teamMember2Role', "产品经理"),
        description: t('teamMember2Desc', "前微软高级工程师，专注于大规模机器学习系统架构"),
        image: imageUrls[7]
    }, {
        name: t('teamMember3Name', "王工程师"),
        role: t('teamMember3Role', "算法工程师"),
        description: t('teamMember3Desc', "AI领域知名专家，在顶级学术会议发表论文30余篇"),
        image: imageUrls[7]
    }];

    // 公司价值观数据
    const companyValues = [t('value1', "客户至上"), t('value2', "技术驱动"), t('value3', "协同创新"), t('value4', "追求卓越")];

    // 新闻动态数据
    const newsItems = [{
        title: t('news1Title', "我司荣获「年度最佳AI解决方案提供商」"),
        date: "2025-10-15"
    }, {
        title: t('news2Title', "新一代大语言模型产品发布会圆满成功"),
        date: "2025-09-28"
    }, {
        title: t('news3Title', "与某知名高校达成战略合作，共同推进AI基础研究"),
        date: "2025-09-10"
    }];

    const [formData, setFormData] = useState({
        name: "",
        company: "",
        phone: "",
        email: "",
        message: ""
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const {
            name,
            value
        } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert(t('alertThankYou', '感谢您的咨询，我们会尽快与您联系！'));

        setFormData({
            name: "",
            company: "",
            phone: "",
            email: "",
            message: ""
        });
    };

    useEffect(() => {
        const handleScroll = () => {
            const sections = document.querySelectorAll("section");
            let current = "";

            sections.forEach(section => {
                const sectionTop = section.offsetTop;

                if (window.scrollY >= sectionTop - 200) {
                    current = section.getAttribute("id") || "";
                }
            });

            if (current && current !== activeNavItem) {
                setActiveNavItem(current);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [activeNavItem]);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);

        if (element) {
            window.scrollTo({
                top: element.offsetTop - 80,
                behavior: "smooth"
            });

            setActiveNavItem(id);
            setIsMenuOpen(false);
        }
    };

    return (
        <div
            className={`min-h-screen ${isDark ? "bg-gray-900 text-white" : "bg-white text-gray-800"} transition-colors duration-300`}>
            {}
            <header
                className={`fixed w-full z-50 transition-all duration-300 ${isDark ? "bg-gray-900/90 backdrop-blur-md border-gray-800" : "bg-white/90 backdrop-blur-md border-gray-200"} border-b`}>
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                        <i className="fa-solid fa-brain text-blue-600 text-2xl"></i>
                        <span
                            className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">{t('companyName', 'AI Solutions')}</span>
                    </div>
                    {}
                    <nav className="hidden md:flex items-center space-x-8">
                        {[{
                            id: "home",
                            label: t('navHome', '首页')
                        }, {
                            id: "services",
                            label: t('navServices', '解决方案')
                        }, {
                            id: "advantages",
                            label: t('navAdvantages', '技术优势')
                        }, {
                            id: "cases",
                            label: t('navCases', '成功案例')
                        }, {
                            id: "about",
                            label: t('navAbout', '关于我们')
                        }, {
                            id: "contact",
                            label: t('navContact', '联系我们')
                        }].map(item => <button
                            key={item.id}
                            onClick={() => scrollToSection(item.id)}
                            className={`text-sm font-medium transition-colors duration-200 hover:text-blue-600 ${activeNavItem === item.id ? "text-blue-600" : isDark ? "text-gray-300" : "text-gray-600"}`}>
                            {item.label}
                        </button>)}
                        <LanguageSwitcher className="mr-2" />
                        <button
                            onClick={toggleTheme}
                            className={`p-2 rounded-full ${isDark ? "bg-gray-800 text-gray-200" : "bg-gray-100 text-gray-800"} transition-colors duration-200`}
                            aria-label="切换主题">
                            {isDark ? <i className="fa-solid fa-sun"></i> : <i className="fa-solid fa-moon"></i>}
                        </button>
                        <button
                            onClick={() => scrollToSection("contact")}
                            className="px-5 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors duration-200 text-sm font-medium shadow-lg shadow-blue-600/25">{t('btnConsult', '预约咨询')}
                                        </button>
                    </nav>
                    {}
                    <div className="flex items-center space-x-4 md:hidden">
                        <button
                            onClick={toggleTheme}
                            className={`p-2 rounded-full ${isDark ? "bg-gray-800 text-gray-200" : "bg-gray-100 text-gray-800"} transition-colors duration-200`}
                            aria-label="切换主题">
                            {isDark ? <i className="fa-solid fa-sun"></i> : <i className="fa-solid fa-moon"></i>}
                        </button>
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className={`p-2 rounded-lg ${isDark ? "bg-gray-800 text-gray-200" : "bg-gray-100 text-gray-800"} transition-colors duration-200`}
                            aria-label="菜单">
                            {isMenuOpen ? <i className="fa-solid fa-times"></i> : <i className="fa-solid fa-bars"></i>}
                        </button>
                    </div>
                </div>
                {}
                {isMenuOpen && <motion.div
                    initial={{
                        opacity: 0,
                        height: 0
                    }}
                    animate={{
                        opacity: 1,
                        height: "auto"
                    }}
                    exit={{
                        opacity: 0,
                        height: 0
                    }}
                    className={`md:hidden ${isDark ? "bg-gray-900 border-gray-800" : "bg-white border-gray-200"} border-t`}>
                    <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
                        {[{
                            id: "home",
                            label: t('navHome', '首页')
                        }, {
                            id: "services",
                            label: t('navServices', '解决方案')
                        }, {
                            id: "advantages",
                            label: t('navAdvantages', '技术优势')
                        }, {
                            id: "cases",
                            label: t('navCases', '成功案例')
                        }, {
                            id: "about",
                            label: t('navAbout', '关于我们')
                        }, {
                            id: "contact",
                            label: t('navContact', '联系我们')
                        }].map(item => <button
                            key={item.id}
                            onClick={() => scrollToSection(item.id)}
                            className={`text-left py-2 px-4 rounded-lg ${activeNavItem === item.id ? "bg-blue-600 text-white" : isDark ? "text-gray-300 hover:bg-gray-800" : "text-gray-600 hover:bg-gray-100"} transition-colors duration-200`}>
                            {item.label}
                        </button>)}
                        <button
                            onClick={() => scrollToSection("contact")}
                            className="py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 text-center font-medium shadow-lg shadow-blue-600/25">{t('btnConsult', '预约咨询')}
                                          </button>
                    </div>
                </motion.div>}
            </header>
            <main className="pt-20">
                {}
                <section
                    id="home"
                    className="min-h-[90vh] flex items-center relative overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <div
                            className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 mix-blend-multiply"></div>
                        <img
                            src={imageUrls[0]}
                            alt="AI Technology Background"
                            className="w-full h-full object-cover opacity-30" />
                    </div>
                    <div className="container mx-auto px-4 py-20 relative z-10">
                        <div className="max-w-3xl mx-auto text-center">
                            <motion.div
                                initial={{
                                    opacity: 0,
                                    y: 20
                                }}
                                animate={{
                                    opacity: 1,
                                    y: 0
                                }}
                                transition={{
                                    duration: 0.8
                                }}>
                                <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">{t('heroTitle', '从数据到智能决策，')}<br className="hidden md:block" />{t('heroTitle2', '驱动您的业务增长')}
                                                    </h1>
                                <p
                                    className="text-lg md:text-xl mb-2 font-light text-gray-600 dark:text-gray-300">{t('heroSubtitleEn', 'From Data to Intelligent Decisions, Driving Your Business Growth')}
                                                    </p>
                                <p
                                    className="text-lg md:text-xl mt-6 mb-10 max-w-2xl mx-auto leading-relaxed">{t('heroDescription', '我们提供领先的人工智能软件解决方案与咨询服务，帮助企业降本增效，解锁数据潜能。')}
                                                    </p>
                                <div className="flex flex-col sm:flex-row justify-center gap-4">
                                    <motion.button
                                        whileHover={{
                                            scale: 1.05
                                        }}
                                        whileTap={{
                                            scale: 0.95
                                        }}
                                        onClick={() => scrollToSection("services")}
                                        className="px-8 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all duration-200 text-base font-medium shadow-lg shadow-blue-600/30">{t('btnSolutions', '了解我们的解决方案')}
                                                          </motion.button>
                                    <motion.button
                                        whileHover={{
                                            scale: 1.05
                                        }}
                                        whileTap={{
                                            scale: 0.95
                                        }}
                                        onClick={() => scrollToSection("contact")}
                                        className={`px-8 py-3 rounded-full transition-all duration-200 text-base font-medium border-2 ${isDark ? "bg-transparent border-white text-white hover:bg-white/10" : "bg-transparent border-blue-600 text-blue-600 hover:bg-blue-600/5"}`}>{t('btnFreeConsult', '预约免费咨询')}
                                                          </motion.button>
                                </div>
                            </motion.div>
                            <motion.div
                                className="mt-20 flex justify-center"
                                initial={{
                                    opacity: 0
                                }}
                                animate={{
                                    opacity: 1
                                }}
                                transition={{
                                    delay: 1,
                                    duration: 1
                                }}>
                                <button
                                    onClick={() => scrollToSection("services")}
                                    className={`p-3 rounded-full ${isDark ? "bg-gray-800/80 text-white" : "bg-white/80 text-gray-800"} shadow-lg animate-bounce transition-colors duration-200`}
                                    aria-label="向下滚动">
                                    <i className="fa-solid fa-chevron-down"></i>
                                </button>
                            </motion.div>
                        </div>
                    </div>
                </section>
                {}
                <section
                    id="services"
                    className={`py-20 ${isDark ? "bg-gray-800" : "bg-gray-50"}`}>
                    <div className="container mx-auto px-4">
                        <motion.div
                            initial={{
                                opacity: 0,
                                y: 20
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0
                            }}
                            viewport={{
                                once: true
                            }}
                            transition={{
                                duration: 0.6
                            }}
                            className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold mb-3">{t('servicesTitle', '我们的专业领域')}</h2>
                            <p className="text-gray-600 dark:text-gray-300 text-lg">{t('servicesSubtitle', 'What We Do')}</p>
                            <div className="w-20 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>
                        </motion.div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {businessServices.map((service, index) => <motion.div
                                key={index}
                                initial={{
                                    opacity: 0,
                                    y: 30
                                }}
                                whileInView={{
                                    opacity: 1,
                                    y: 0
                                }}
                                viewport={{
                                    once: true
                                }}
                                transition={{
                                    duration: 0.6,
                                    delay: index * 0.1
                                }}
                                className={`rounded-2xl overflow-hidden shadow-xl ${isDark ? "bg-gray-900" : "bg-white"} transition-all duration-300 hover:shadow-2xl hover:-translate-y-1`}>
                                <div className="p-8">
                                    <div className="flex items-center mb-6">
                                        <div className="p-3 bg-blue-600/10 rounded-xl mr-4">
                                            <i className={`fa-solid ${service.icon} text-blue-600 text-xl`}></i>
                                        </div>
                                        <h3 className="text-xl font-bold">{service.title}</h3>
                                    </div>
                                    <p
                                        className={`mb-6 ${isDark ? "text-gray-300" : "text-gray-600"} leading-relaxed`}>
                                        {service.description}
                                    </p>
                                    {service.subServices && <ul
                                        className={`mb-6 space-y-3 ${isDark ? "text-gray-300" : "text-gray-600"}`}>
                                        {service.subServices.map((subService, subIndex) => <li key={subIndex} className="flex items-start">
                                            <i className="fa-solid fa-check text-green-500 mt-1 mr-3"></i>
                                            <span>{subService}</span>
                                        </li>)}
                                    </ul>}
                                    <div className="flex flex-wrap gap-2 mt-6">
                                        {service.keywords.map((keyword, keywordIndex) => <span
                                            key={keywordIndex}
                                            className={`px-3 py-1 text-sm rounded-full ${isDark ? "bg-gray-800 text-gray-200" : "bg-gray-100 text-gray-700"}`}>
                                            {keyword}
                                        </span>)}
                                    </div>
                                </div>
                                <div className="h-48 overflow-hidden">
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
                                </div>
                            </motion.div>)}
                        </div>
                    </div>
                </section>
                {}
                <section id="advantages" className="py-20">
                    <div className="container mx-auto px-4">
                        <motion.div
                            initial={{
                                opacity: 0,
                                y: 20
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0
                            }}
                            viewport={{
                                once: true
                            }}
                            transition={{
                                duration: 0.6
                            }}
                            className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold mb-3">{t('advantagesTitle', '我们的技术护城河')}</h2>
                            <p className="text-gray-600 dark:text-gray-300 text-lg">{t('advantagesSubtitle', 'Why Choose Us')}</p>
                            <div className="w-20 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>
                        </motion.div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {technicalAdvantages.map((advantage, index) => <motion.div
                                key={index}
                                initial={{
                                    opacity: 0,
                                    y: 30
                                }}
                                whileInView={{
                                    opacity: 1,
                                    y: 0
                                }}
                                viewport={{
                                    once: true
                                }}
                                transition={{
                                    duration: 0.6,
                                    delay: index * 0.1
                                }}
                                className={`p-8 rounded-2xl ${isDark ? "bg-gray-900 hover:bg-gray-800" : "bg-white hover:bg-gray-50"} shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-transparent hover:border-blue-200 dark:hover:border-blue-900`}>
                                <div
                                    className="w-16 h-16 flex items-center justify-center mb-6 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white text-2xl shadow-lg shadow-blue-600/25">
                                    <i className={`fa-solid ${advantage.icon}`}></i>
                                </div>
                                <h3 className="text-xl font-bold mb-4">{advantage.title}</h3>
                                <p
                                    className={`${isDark ? "text-gray-300" : "text-gray-600"} leading-relaxed`}>
                                    {advantage.description}
                                </p>
                            </motion.div>)}
                        </div>
                        <div className="mt-16 text-center">
                            <motion.button
                                whileHover={{
                                    scale: 1.05
                                }}
                                whileTap={{
                                    scale: 0.95
                                }}
                                onClick={() => scrollToSection("cases")}
                                className="px-8 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all duration-200 text-base font-medium shadow-lg shadow-blue-600/30">{t('btnViewCases', '查看成功案例')} <i className="fa-solid fa-arrow-right ml-2"></i>
                            </motion.button>
                        </div>
                    </div>
                </section>
                {}
                <section id="cases" className={`py-20 ${isDark ? "bg-gray-800" : "bg-gray-50"}`}>
                    <div className="container mx-auto px-4">
                        <motion.div
                            initial={{
                                opacity: 0,
                                y: 20
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0
                            }}
                            viewport={{
                                once: true
                            }}
                            transition={{
                                duration: 0.6
                            }}
                            className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold mb-3">{t('casesTitle', '我们创造的价值')}</h2>
                            <p className="text-gray-600 dark:text-gray-300 text-lg">{t('casesSubtitle', 'Success Stories')}</p>
                            <div className="w-20 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>
                        </motion.div>
                        
                        {/* 垂直领域案例展示 */}
                        <div className="space-y-12">
                          {/* 案例1：养老陪伴AI */}
                          <motion.div
                            initial={{
                              opacity: 0,
                              y: 30
                            }}
                            whileInView={{
                              opacity: 1,
                              y: 0
                            }}
                            viewport={{
                              once: true
                            }}
                            transition={{
                              duration: 0.8
                            }}
                            className="rounded-2xl overflow-hidden shadow-xl bg-gradient-to-br from-blue-900 to-indigo-900 text-white">
                            <div className="p-12 relative overflow-hidden">

                              
                              <div className="relative z-10">
                                <h3 className="text-2xl md:text-3xl font-bold mb-6">{t('caseVertical1Title', '垂直领域 案例1：养老陪伴AI')}</h3>
                                <div className="border-l-4 border-blue-400 pl-6 py-2 mb-8">
                                  <p className="text-xl md:text-2xl font-light text-blue-200">{t('caseVertical1Subtitle', '提供老年人看护陪伴的AI解决方案')}</p>
                                </div>
                                
                                <div className="mb-8">
                                  <h4 className="text-lg font-semibold mb-4 text-blue-300">{t('caseFeatureIntro', '功能介绍')}</h4>
                                  <p className="text-gray-200 mb-4 leading-relaxed">
                                    {t('caseVertical1Desc1', 'AI陪伴系统旨在将市场上各种现有的养老照护AI系统集成，通过算力服务本地化部署，将娱乐机器人、功能型机器人、物联网设备以及AI大脑充分结合，形成整体AI养老解决方案。')}
                                  </p>
                                  <p className="text-gray-200 leading-relaxed">
                                    {t('caseVertical1Desc2', '其在养老照护领域的市场应用具有非常显著的优势：通过智能对话和情感互动缓解老人孤独感，提升心理健康；集成健康监测功能（如心率、用药提醒）实时保障安全；隐私保护与多模态交互设计增强用户信任；减轻人力护理压力，优化资源配置，降低运营成本。此外，其市场潜力巨大，预计2027年规模达千亿，推动养老产业智能化发展。')}
                                  </p>
                                </div>
                                
                                <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors duration-200 text-white font-medium inline-flex items-center">
                                  {t('btnLearnMore', '了解更多')} <i className="fa-solid fa-arrow-right ml-2"></i>
                                </button>
                              </div>
                            </div>
                          </motion.div>
                          
                          {/* 案例2：知识图谱AI */}
                          <motion.div
                            initial={{
                              opacity: 0,
                              y: 30
                            }}
                            whileInView={{
                              opacity: 1,
                              y: 0
                            }}
                            viewport={{
                              once: true
                            }}
                            transition={{
                              duration: 0.8,
                              delay: 0.2
                            }}
                            className="rounded-2xl overflow-hidden shadow-xl bg-gradient-to-br from-blue-900 to-indigo-900 text-white">
                            <div className="p-12 relative overflow-hidden">

                              
                              <div className="relative z-10">
                                <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6">
                                  <h3 className="text-2xl md:text-3xl font-bold">{t('caseVertical2Title', '垂直领域 案例2：知识图谱AI')}</h3>
                                </div>
                                
                                <div className="border-l-4 border-blue-400 pl-6 py-2 mb-8">
                                  <p className="text-xl md:text-2xl font-light text-blue-200">{t('caseVertical2Subtitle', '提供教育行业辅助的AI解决方案')}</p>
                                </div>
                                
                                <div className="flex flex-col md:flex-row gap-8 items-start">
                                  <div className="flex-1">
                                    <h4 className="text-lg font-semibold mb-4 text-blue-300">{t('caseFeatureIntro', '功能介绍')}</h4>
                                    <p className="text-gray-200 mb-4 leading-relaxed">
                                      {t('caseVertical2Desc1', '赋能教育联合创新，面向学生可提供科普知识问答，面向教师可辅助教案编写、作业批改、活动策划；同时可支持校企联合开发实战模拟场景，方便相关专业的学生进行AI开发学习。')}
                                    </p>
                                    <p className="text-gray-200 leading-relaxed">
                                      {t('caseVertical2Desc2', '共建算力中心，搭建校企协同的科研与实训平台。教师在进行大模型在智能制造等领域的科研同时，开展工业质检、智能客服等课程的实训。联合开发的"工业缺陷检测模型"已经完成成果转化。')}
                                    </p>
                                  </div>
                                  
                                  <div className="md:w-1/3 w-full max-w-md">
                                    <img 
                                      src="https://lf-code-agent.coze.cn/obj/x-ai-cn/283462170370/attachment/image_20251024134631.png"
                                      alt={t('caseVertical2Alt', '知识图谱AI应用场景')} 
                                      className="rounded-xl shadow-2xl w-full h-auto"
                                    />
                                  </div>
                                </div>
                                
                                <div className="mt-8">
                                  <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors duration-200 text-white font-medium inline-flex items-center">
                                    {t('btnLearnMore', '了解更多')} <i className="fa-solid fa-arrow-right ml-2"></i>
                                  </button>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        </div>
                    </div>
                </section>
                {}
                <section id="workflow" className="py-20">
                    <div className="container mx-auto px-4">
                        <motion.div
                            initial={{
                                opacity: 0,
                                y: 20
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0
                            }}
                            viewport={{
                                once: true
                            }}
                            transition={{
                                duration: 0.6
                            }}
                            className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold mb-3">{t('workflowTitle', '开启您的AI之旅')}</h2>
                            <p className="text-gray-600 dark:text-gray-300 text-lg">{t('workflowSubtitle', 'How We Work')}</p>
                            <div className="w-20 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>
                        </motion.div>
                        <div className="relative">
                            {}
                            <div
                                className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-blue-200 dark:bg-blue-900 transform -translate-x-1/2 z-0"></div>
                            <div className="space-y-12 relative z-10">
                                {workflowSteps.map((step, index) => <motion.div
                                    key={index}
                                    initial={{
                                        opacity: 0,
                                        x: index % 2 === 0 ? -30 : 30
                                    }}
                                    whileInView={{
                                        opacity: 1,
                                        x: 0
                                    }}
                                    viewport={{
                                        once: true
                                    }}
                                    transition={{
                                        duration: 0.6,
                                        delay: index * 0.1
                                    }}
                                    className={`flex flex-col md:flex-row ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                                    {}
                                    <div
                                        className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 items-center justify-center w-16 h-16 rounded-full bg-blue-600 text-white shadow-lg z-20">
                                        <i className={`fa-solid ${step.icon} text-xl`}></i>
                                    </div>
                                    {}
                                    <div className="flex md:hidden items-center justify-center mb-4">
                                        <div
                                            className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg">
                                            <i className={`fa-solid ${step.icon} text-lg`}></i>
                                        </div>
                                    </div>
                                    {}
                                    <div
                                        className={`md:w-5/12 p-6 rounded-2xl ${isDark ? "bg-gray-900" : "bg-white"} shadow-lg transition-all duration-300 hover:shadow-xl`}>
                                        <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                                        <p
                                            className={`${isDark ? "text-gray-300" : "text-gray-600"} leading-relaxed`}>
                                            {step.description}
                                        </p>
                                    </div>
                                    {}
                                    <div className="md:w-2/12"></div>
                                </motion.div>)}
                            </div>
                        </div>
                        <div className="mt-16 text-center">
                            <motion.button
                                whileHover={{
                                    scale: 1.05
                                }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => scrollToSection("contact")}
                                className="px-8 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all duration-200 text-base font-medium shadow-lg shadow-blue-600/30">{t('btnStartCooperation', '开始合作')} <i className="fa-solid fa-rocket ml-2"></i>
                            </motion.button>
                        </div>
                    </div>
                </section>
                {}
                <section id="about" className={`py-20 ${isDark ? "bg-gray-800" : "bg-gray-50"}`}>
                    <div className="container mx-auto px-4">
                        <motion.div
                            initial={{
                                opacity: 0,
                                y: 20
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0
                            }}
                            viewport={{
                                once: true
                            }}
                            transition={{
                                duration: 0.6
                            }}
                            className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold mb-3">{t('aboutTitle', '一群致力于用技术改变世界的人')}</h2>
                            <p className="text-gray-600 dark:text-gray-300 text-lg">{t('aboutSubtitle', 'About Us')}</p>
                            <div className="w-20 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>
                        </motion.div>
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                            {}
                            <motion.div
                                initial={{
                                    opacity: 0,
                                    y: 30
                                }}
                                whileInView={{
                                    opacity: 1,
                                    y: 0
                                }}
                                viewport={{
                                    once: true
                                }}
                                transition={{
                                    duration: 0.6
                                }}
                                className={`p-8 rounded-2xl ${isDark ? "bg-gray-900" : "bg-white"} shadow-lg`}>
                                <h3 className="text-2xl font-bold mb-6">{t('ourStoryTitle', '我们的故事')}</h3>
                                <p
                                    className={`mb-6 ${isDark ? "text-gray-300" : "text-gray-600"} leading-relaxed`}>{t('ourStoryPara1', '成立于2020年，我们是一家由人工智能领域专家组成的科技公司，致力于将最前沿的AI技术转化为实际的商业价值。')}
                                                    </p>
                                <p
                                    className={`mb-6 ${isDark ? "text-gray-300" : "text-gray-600"} leading-relaxed`}>{t('ourStoryPara2', '我们的愿景是通过AI技术赋能各行各业，帮助企业实现数字化转型，创造更智能、更高效的未来。')}
                                                    </p>
                                <p
                                    className={`${isDark ? "text-gray-300" : "text-gray-600"} leading-relaxed`}>{t('ourStoryPara3', '至今，我们已为超过100家企业提供了AI解决方案，覆盖金融、零售、医疗、制造等多个行业。')}
                                                    </p>
                            </motion.div>
                            {}
                            <motion.div
                                initial={{
                                    opacity: 0,
                                    y: 30
                                }}
                                whileInView={{
                                    opacity: 1,
                                    y: 0
                                }}
                                viewport={{
                                    once: true
                                }}
                                transition={{
                                    duration: 0.6,
                                    delay: 0.1
                                }}
                                className={`p-8 rounded-2xl ${isDark ? "bg-gray-900" : "bg-white"} shadow-lg`}>
                                <h3 className="text-2xl font-bold mb-6">{t('teamSectionTitle', '团队风采')}</h3>
                                <div className="space-y-6">
                                    {teamMembers.map((member, index) => <div key={index} className="flex items-start">
                                        <div className="w-16 h-16 rounded-lg overflow-hidden mr-4 flex-shrink-0">
                                            <img
                                                src={member.image}
                                                alt={member.name}
                                                className="w-full h-full object-cover" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold">{member.name}</h4>
                                            <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>{member.role}</p>
                                            <p className={`mt-2 text-sm ${isDark ? "text-gray-300" : "text-gray-600"}`}>{member.description}</p>
                                        </div>
                                    </div>)}
                                </div>
                            </motion.div>
                            {}
                            <motion.div
                                initial={{
                                    opacity: 0,
                                    y: 30
                                }}
                                whileInView={{
                                    opacity: 1,
                                    y: 0
                                }}
                                viewport={{
                                    once: true
                                }}
                                transition={{
                                    duration: 0.6,
                                    delay: 0.2
                                }}
                                className="space-y-8">
                                {}
                                <div
                                    className={`p-8 rounded-2xl ${isDark ? "bg-gray-900" : "bg-white"} shadow-lg`}>
                                    <h3 className="text-2xl font-bold mb-6">{t('valuesSectionTitle', '文化与价值观')}</h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        {companyValues.map((value, index) => <div
                                            key={index}
                                            className={`p-4 rounded-xl text-center ${isDark ? "bg-gray-800 hover:bg-gray-700" : "bg-gray-100 hover:bg-gray-200"} transition-colors duration-300`}>
                                            <p className="font-medium">{value}</p>
                                        </div>)}
                                    </div>
                                </div>
                                {}
                                <div
                                    className={`p-8 rounded-2xl ${isDark ? "bg-gray-900" : "bg-white"} shadow-lg`}>
                                    <h3 className="text-2xl font-bold mb-6">{t('newsSectionTitle', '新闻动态')}</h3>
                                    <div className="space-y-6">
                                        {newsItems.map((news, index) => <div
                                            key={index}
                                            className={`p-4 rounded-xl ${isDark ? "bg-gray-800 hover:bg-gray-700" : "bg-gray-100 hover:bg-gray-200"} transition-colors duration-300`}>
                                            <></>
                                            <p className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>{news.date}</p>
                                        </div>)}
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>
                {}
                <section id="contact" className="py-20">
                    <div className="container mx-auto px-4">
                        <motion.div
                            initial={{
                                opacity: 0,
                                y: 20
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0
                            }}
                            viewport={{
                                once: true
                            }}
                            transition={{
                                duration: 0.6
                            }}
                            className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold mb-3">{t('contactTitle', '让我们聊聊您的项目')}</h2>
                            <p className="text-gray-600 dark:text-gray-300 text-lg">{t('contactSubtitle', 'Contact Us')}</p>
                            <div className="w-20 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>
                        </motion.div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                            {}
                            <motion.div
                                initial={{
                                    opacity: 0,
                                    x: -30
                                }}
                                whileInView={{
                                    opacity: 1,
                                    x: 0
                                }}
                                viewport={{
                                    once: true
                                }}
                                transition={{
                                    duration: 0.6
                                }}
                                className={`p-8 rounded-2xl ${isDark ? "bg-gray-900" : "bg-white"} shadow-xl`}>
                                <h3 className="text-2xl font-bold mb-6">{t('contactFormTitle', '联系表单')}</h3>
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label
                                                htmlFor="name"
                                                className={`block text-sm font-medium mb-2 ${isDark ? "text-gray-300" : "text-gray-700"}`}>{t('formName', '姓名')}
                                                                      </label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleInputChange}
                                                required
                                                className={`w-full px-4 py-3 rounded-lg ${isDark ? "bg-gray-800 border-gray-700 text-white focus:border-blue-500" : "bg-gray-50 border-gray-300 text-gray-900 focus:border-blue-500"} border focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-200`} />
                                        </div>
                                        <div>
                                            <label
                                                htmlFor="company"
                                                className={`block text-sm font-medium mb-2 ${isDark ? "text-gray-300" : "text-gray-700"}`}>{t('formCompany', '公司名称')}
                                                                      </label>
                                            <input
                                                type="text"
                                                id="company"
                                                name="company"
                                                value={formData.company}
                                                onChange={handleInputChange}
                                                required
                                                className={`w-full px-4 py-3 rounded-lg ${isDark ? "bg-gray-800 border-gray-700 text-white focus:border-blue-500" : "bg-gray-50 border-gray-300 text-gray-900 focus:border-blue-500"} border focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-200`} />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label
                                                htmlFor="phone"
                                                className={`block text-sm font-medium mb-2 ${isDark ? "text-gray-300" : "text-gray-700"}`}>{t('formPhone', '电话号码')}
                                                                      </label>
                                            <input
                                                type="tel"
                                                id="phone"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleInputChange}
                                                required
                                                className={`w-full px-4 py-3 rounded-lg ${isDark ? "bg-gray-800 border-gray-700 text-white focus:border-blue-500" : "bg-gray-50 border-gray-300 text-gray-900 focus:border-blue-500"} border focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-200`} />
                                        </div>
                                        <div>
                                            <label
                                                htmlFor="email"
                                                className={`block text-sm font-medium mb-2 ${isDark ? "text-gray-300" : "text-gray-700"}`}>{t('formEmail', '邮箱地址')}
                                                                      </label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                                required
                                                className={`w-full px-4 py-3 rounded-lg ${isDark ? "bg-gray-800 border-gray-700 text-white focus:border-blue-500" : "bg-gray-50 border-gray-300 text-gray-900 focus:border-blue-500"} border focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-200`} />
                                        </div>
                                    </div>
                                    <div>
                                        <label
                                                htmlFor="message"
                                                className={`block text-sm font-medium mb-2 ${isDark ? "text-gray-300" : "text-gray-700"}`}>{t('formMessage', '需求概述')}
                                                                </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            rows={4}
                                            value={formData.message}
                                            onChange={handleInputChange}
                                            required
                                            className={`w-full px-4 py-3 rounded-lg ${isDark ? "bg-gray-800 border-gray-700 text-white focus:border-blue-500" : "bg-gray-50 border-gray-300 text-gray-900 focus:border-blue-500"} border focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 resize-none`}></textarea>
                                    </div>
                                    <motion.button
                                        whileHover={{
                                            scale: 1.02
                                        }}
                                        whileTap={{
                                            scale: 0.98
                                        }}
                                        type="submit"
                                        className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 font-medium shadow-lg shadow-blue-600/25">{t('btnSubmitConsult', '提交咨询')}
                                                          </motion.button>
                                </form>
                            </motion.div>
                            {}
                            <motion.div
                                initial={{
                                    opacity: 0,
                                    x: 30
                                }}
                                whileInView={{
                                    opacity: 1,
                                    x: 0
                                }}
                                viewport={{
                                    once: true
                                }}
                                transition={{
                                    duration: 0.6
                                }}>
                                <div
                        className={`p-8 rounded-2xl ${isDark ? "bg-gray-900 border border-gray-800" : "bg-white border border-gray-100"} shadow-xl mb-8`}>
                                    <h3 className="text-2xl font-bold mb-6">{t('contactInfoTitle', '联系信息')}</h3>
                                    <div className="space-y-6">
                                        <div className="flex items-start">
                                            <div className="p-3 bg-blue-600/10 rounded-xl mr-4 flex-shrink-0">
                                                <i className="fa-solid fa-envelope text-blue-600 text-lg"></i>
                                            </div>
                                            <div>
                                                <h4
                                                    className={`text-sm font-semibold mb-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>{t('contactEmail', '邮箱')}</h4>
                                                <p className="text-lg">contact@yourcompany.com</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start">
                                            <div className="p-3 bg-blue-600/10 rounded-xl mr-4 flex-shrink-0">
                                                <i className="fa-solid fa-phone text-blue-600 text-lg"></i>
                                            </div>
                                            <div>
                                                <h4
                                                    className={`text-sm font-semibold mb-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>{t('contactPhone', '电话')}</h4>
                                                <p className="text-lg">400-XXX-XXXX</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start">
                                            <div className="p-3 bg-blue-600/10 rounded-xl mr-4 flex-shrink-0">
                                                <i className="fa-solid fa-map-marker-alt text-blue-600 text-lg"></i>
                                            </div>
                                            <div>
                                                <h4
                                                    className={`text-sm font-semibold mb-1 ${isDark ? "text-gray-400" : "text-gray-500"}`}>{t('contactAddress', '地址')}</h4>
                                                <p className="text-lg">北京市海淀区中关村科技园区</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div
                                    className={`p-8 rounded-2xl ${isDark ? "bg-gray-900 border border-gray-800" : "bg-white border border-gray-100"} shadow-xl`}>
                                    <h3 className="text-2xl font-bold mb-6">{t('followUsTitle', '关注我们')}</h3>
                                    <div className="flex space-x-4">
                                        <a
                                            href="#"
                                            className={`p-4 rounded-full ${isDark ? "bg-gray-800 text-gray-200 hover:bg-gray-700" : "bg-gray-100 text-gray-800 hover:bg-gray-200"} transition-colors duration-300`}
                                            aria-label="LinkedIn">
                                            <i className="fa-brands fa-linkedin text-xl"></i>
                                        </a>
                                        <a
                                            href="#"
                                            className={`p-4 rounded-full ${isDark ? "bg-gray-800 text-gray-200 hover:bg-gray-700" : "bg-gray-100 text-gray-800 hover:bg-gray-200"} transition-colors duration-200`}
                                            aria-label="GitHub">
                                            <i className="fa-brands fa-github text-xl"></i>
                                        </a>
                                        <a
                                            href="#"
                                            className={`p-4 rounded-full ${isDark ? "bg-gray-800 text-gray-200 hover:bg-gray-700" : "bg-gray-100 text-gray-800 hover:bg-gray-200"} transition-colors duration-200`}
                                            aria-label="微信">
                                            <i className="fa-brands fa-weixin text-xl"></i>
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>
            </main>
            {}
            <footer
                className={`pt-16 pb-8 transition-colors duration-300 ${isDark ? "bg-gray-900 text-gray-300 border-t border-gray-800" : "bg-gray-50 text-gray-600 border-t border-gray-200"}`}>
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                        {}
                        <div>
                            <div className="flex items-center space-x-2 mb-6">
                                <i className="fa-solid fa-brain text-blue-600 text-2xl"></i>
                                <span
                                    className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">{t('companyName', 'AI Solutions')}</span>
                            </div>
                            <p className="mb-6 leading-relaxed">{t('companyDescription', '我们致力于为企业提供领先的人工智能软件解决方案与咨询服务，帮助企业降本增效，解锁数据潜能。')}
                                              </p>
                            <div className="flex space-x-4">
                                <a
                                    href="#"
                                    className={`text-gray-400 hover:text-blue-600 transition-colors duration-200`}
                                    aria-label="LinkedIn">
                                    <i className="fa-brands fa-linkedin text-lg"></i>
                                </a>
                                <a
                                    href="#"
                                    className={`text-gray-400 hover:text-blue-600 transition-colors duration-200`}
                                    aria-label="GitHub">
                                    <i className="fa-brands fa-github text-lg"></i>
                                </a>
                                <a
                                    href="#"
                                    className={`text-gray-400 hover:text-blue-600 transition-colors duration-200`}
                                    aria-label="微信">
                                    <i className="fa-brands fa-weixin text-lg"></i>
                                </a>
                            </div>
                        </div>
                        {}
                        <div>
                            <h3 className="text-lg font-bold mb-6">{t('quickLinksTitle', '快速链接')}</h3>
                            <ul className="space-y-4">
                                {[{
                                    id: "home",
                                    label: t('navHome', '首页')
                                }, {
                                    id: "services",
                                    label: t('navSolutions', '解决方案')
                                }, {
                                    id: "advantages",
                                    label: t('navAdvantages', '技术优势')
                                }, {
                                    id: "cases",
                                    label: t('navCases', '成功案例')
                                }, {
                                    id: "about",
                                    label: t('navAbout', '关于我们')
                                }, {
                                    id: "contact",
                                    label: t('navContact', '联系我们')
                                }].map(item => <li key={item.id}>
                                    <button
                                        onClick={() => scrollToSection(item.id)}
                                        className="hover:text-blue-600 transition-colors duration-200">
                                        {item.label}
                                    </button>
                                </li>)}
                            </ul>
                        </div>
                        {}
                        <div>
                            <h3 className="text-lg font-bold mb-6">{t('businessScope', '业务范围')}</h3>
                            <ul className="space-y-4">
                                {[
                                    t('scope1', "核心算法引擎"),
                                    t('scope2', "智能客服系统"),
                                    t('scope3', "内容审核平台"),
                                    t('scope4', "智能文档处理"),
                                    t('scope5', "金融风控解决方案"),
                                    t('scope6', "医疗影像辅助诊断"),
                                    t('scope7', "智能制造视觉质检"),
                                    t('scope8', "AI战略咨询")
                                ].map((item, index) => <li key={index}>
                                    <a href="#" className="hover:text-blue-600 transition-colors duration-200">
                                        {item}
                                    </a>
                                </li>)}
                            </ul>
                        </div>
                        {}
                        <div>
                            <h3 className="text-lg font-bold mb-6">{t('contactTitle', '联系方式')}</h3>
                            <ul className="space-y-4">
                                <li className="flex items-start">
                                    <i className="fa-solid fa-envelope text-blue-600 mt-1 mr-3"></i>
                                    <span>contact@yourcompany.com</span>
                                </li>
                                <li className="flex items-start">
                                    <i className="fa-solid fa-phone text-blue-600 mt-1 mr-3"></i>
                                    <span>400-XXX-XXXX</span>
                                </li>
                                <li className="flex items-start">
                                    <i className="fa-solid fa-map-marker-alt text-blue-600 mt-1 mr-3"></i>
                                    <span>北京市海淀区中关村科技园区</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                    {}
                    <div
                        className="border-t pt-8 pb-4 flex flex-col md:flex-row justify-between items-center">
                        <div className="mb-4 md:mb-0">
                            <ul className="flex flex-wrap justify-center gap-4">
                                <li><a
                                        href="#"
                                        className="text-sm hover:text-blue-600 transition-colors duration-200">{t('privacyPolicy', '隐私政策')}</a></li>
                                <li><a
                                        href="#"
                                        className="text-sm hover:text-blue-600 transition-colors duration-200">{t('termsService', '服务条款')}</a></li>
                                <li><a
                                        href="#"
                                        className="text-sm hover:text-blue-600 transition-colors duration-200">{t('copyrightNotice', '版权声明')}</a></li>
                            </ul>
                        </div>
                        <div className="text-sm">{t('copyright', '© 2025 {company}. 保留所有权利。', { company: t('companyName', 'AI Solutions') })}
                                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}