// ============================================
// CUSTOM CURSOR ANIMATION
// ============================================
const cursor = document.querySelector('.cursor');
const cursorBlur = document.querySelector('.cursor-blur');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    cursorBlur.style.left = (e.clientX - 20) + 'px';
    cursorBlur.style.top = (e.clientY - 20) + 'px';
});

// Cursor effects on interactive elements
document.addEventListener('mouseenter', (e) => {
    const element = e.target;
    if (element.classList.contains('btn') || 
        element.classList.contains('blog-card') || 
        element.classList.contains('topic-card') ||
        element.classList.contains('nav-link')) {
        cursor.style.width = '30px';
        cursor.style.height = '30px';
        cursor.style.borderColor = '#f093fb';
        cursorBlur.style.width = '60px';
        cursorBlur.style.height = '60px';
    }
}, true);

document.addEventListener('mouseleave', (e) => {
    const element = e.target;
    if (element.classList.contains('btn') || 
        element.classList.contains('blog-card') || 
        element.classList.contains('topic-card') ||
        element.classList.contains('nav-link')) {
        cursor.style.width = '20px';
        cursor.style.height = '20px';
        cursor.style.borderColor = '#667eea';
        cursorBlur.style.width = '40px';
        cursorBlur.style.height = '40px';
    }
}, true);

// ============================================
// NAVIGATION ACTIVE LINK HIGHLIGHT
// ============================================
const navLinks = document.querySelectorAll('.nav-link');

document.addEventListener('scroll', () => {
    let current = '';
    
    const sections = document.querySelectorAll('section');
    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ============================================
// SMOOTH SCROLLING
// ============================================
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// ============================================
// BLOG ARTICLES CONTENT
// ============================================
const blogArticles = {
    'agentic-ai': {
        title: 'The Rise of Agentic AI: Autonomous Agents in 2025',
        content: `
            <h2>The Rise of Agentic AI: Autonomous Agents in 2025</h2>
            <p>Agentic AI represents a paradigm shift in artificial intelligence, moving beyond simple task execution to autonomous decision-making systems that can reason, plan, and act independently. In 2025, we're witnessing unprecedented adoption of autonomous agents across industries.</p>
            
            <h3>What is Agentic AI?</h3>
            <p>Agentic AI refers to AI systems that can independently take actions to achieve specific goals. Unlike traditional AI models that passively respond to queries, agentic systems actively navigate their environment, make decisions, and execute tasks with minimal human intervention.</p>
            
            <h3>Key Components of Autonomous Agents</h3>
            <p><strong>1. Perception:</strong> The ability to gather information from the environment through sensors or APIs.</p>
            <p><strong>2. Planning:</strong> Creating action sequences to achieve objectives using reasoning engines.</p>
            <p><strong>3. Execution:</strong> Taking actions in the environment through tools and APIs.</p>
            <p><strong>4. Learning:</strong> Improving performance through feedback and experience.</p>
            
            <h3>Real-World Applications</h3>
            <p>Autonomous agents are revolutionizing sectors from customer service to software development. Research teams are using AI agents to autonomously generate code, debug applications, and optimize systems. Customer service agents now handle complex multi-step queries with contextual understanding.</p>
            
            <h3>Future Implications</h3>
            <p>As agentic AI matures, we can expect more sophisticated decision-making systems that require less human oversight. The key to responsible deployment lies in robust safety mechanisms, explainability, and human oversight frameworks.</p>
        `
    },
    'mcp-servers': {
        title: 'Model Context Protocol: Building Smart Server Architectures',
        content: `
            <h2>Model Context Protocol: Building Smart Server Architectures</h2>
            <p>The Model Context Protocol (MCP) is reshaping how AI systems interact with external tools and data sources. This standardized approach to model-system integration is becoming essential for building scalable, maintainable AI applications.</p>
            
            <h3>Understanding MCP</h3>
            <p>MCP provides a standardized way for language models to interact with external systems, databases, and tools. It defines clear protocols for communication, enabling seamless integration between AI models and enterprise systems.</p>
            
            <h3>Core Benefits of MCP</h3>
            <p><strong>Standardization:</strong> Consistent communication protocols across different platforms.</p>
            <p><strong>Scalability:</strong> Easy integration of new tools and services without redesigning systems.</p>
            <p><strong>Security:</strong> Robust authentication and authorization mechanisms.</p>
            <p><strong>Reliability:</strong> Error handling and recovery protocols built into the architecture.</p>
            
            <h3>Implementing MCP Servers</h3>
            <p>Building MCP servers involves creating endpoints that handle model requests, validate inputs, execute operations, and return structured responses. Modern implementations use REST APIs, GraphQL, or message queues depending on use case requirements.</p>
            
            <h3>Industry Adoption</h3>
            <p>Major enterprises are adopting MCP for connecting AI systems to legacy systems, data warehouses, and business applications. This enables AI to access real-time information and perform actions across organizational systems.</p>
        `
    },
    'langgraph': {
        title: 'LangGraph: Building Complex AI Workflows with Ease',
        content: `
            <h2>LangGraph: Building Complex AI Workflows with Ease</h2>
            <p>LangGraph is a revolutionary framework for building stateful, multi-step AI applications. It provides a graph-based approach to orchestrating LLM workflows, enabling developers to create sophisticated AI systems with clear, manageable logic flows.</p>
            
            <h3>Why LangGraph?</h3>
            <p>Building complex AI applications with multiple LLM calls, decision points, and tool integrations can become chaotic. LangGraph introduces structure through a graph-based paradigm where each node represents a step and edges represent transitions.</p>
            
            <h3>Core Concepts</h3>
            <p><strong>Nodes:</strong> Represent computational units, typically LLM calls or tool executions.</p>
            <p><strong>Edges:</strong> Define transitions between nodes based on conditions or outputs.</p>
            <p><strong>State:</strong> Manages data flow through the graph, maintaining context across steps.</p>
            <p><strong>Agent Loop:</strong> Continuous execution of the graph until reaching terminal states.</p>
            
            <h3>Building with LangGraph</h3>
            <p>Create workflows by defining your graph structure, implementing node functions, and setting edge conditions. LangGraph handles execution, state management, and provides debugging capabilities to track your application's behavior.</p>
            
            <h3>Use Cases</h3>
            <p>Research assistants, code review agents, customer support systems, and multi-step data processing pipelines all benefit from LangGraph's structured approach. The clear visualization of workflows makes maintenance and debugging significantly easier.</p>
        `
    },
    'langchain': {
        title: 'LangChain Mastery: Building Production-Ready LLM Apps',
        content: `
            <h2>LangChain Mastery: Building Production-Ready LLM Apps</h2>
            <p>LangChain is the most widely adopted framework for building LLM-powered applications. It abstracts away complexity, providing high-level components for prompt management, memory, tool integration, and RAG systems.</p>
            
            <h3>LangChain Ecosystem</h3>
            <p>The ecosystem includes multiple components: LangChain Core (fundamental abstractions), LangChain Community (integrations), LangSmith (monitoring), and LangServe (deployment).</p>
            
            <h3>Essential Components</h3>
            <p><strong>Chains:</strong> Sequence operations combining prompts, models, and tools.</p>
            <p><strong>Agents:</strong> Autonomous systems that decide which tools to use based on context.</p>
            <p><strong>Memory:</strong> Maintain conversation history and context across interactions.</p>
            <p><strong>RAG Systems:</strong> Combine retrieval and generation for knowledge-grounded responses.</p>
            
            <h3>Prompt Engineering</h3>
            <p>LangChain provides prompt templates, few-shot examples, and dynamic prompting capabilities. Structured prompting patterns lead to more reliable model outputs and better performance across different tasks.</p>
            
            <h3>Production Considerations</h3>
            <p>Deploy LangChain apps with LangServe for REST APIs, implement monitoring with LangSmith, and optimize costs through caching and batch processing. Production applications require robust error handling, rate limiting, and fallback mechanisms.</p>
        `
    },
    'ai-automation': {
        title: 'AI-Powered Automation: From Theory to Practice',
        content: `
            <h2>AI-Powered Automation: From Theory to Practice</h2>
            <p>Automation powered by AI is transforming business operations, reducing manual work, and enabling employees to focus on high-value activities. Successful implementation requires understanding both technology and organizational change management.</p>
            
            <h3>Types of AI Automation</h3>
            <p><strong>Process Automation:</strong> Automating repetitive, rule-based tasks using RPA and AI.</p>
            <p><strong>Document Processing:</strong> Intelligent extraction and classification from various document types.</p>
            <p><strong>Decision Automation:</strong> AI-driven decision systems for approvals, recommendations, and routing.</p>
            <p><strong>Content Generation:</strong> Automated creation of reports, emails, and content.</p>
            
            <h3>Implementation Best Practices</h3>
            <p>Start with high-impact, high-volume tasks. Implement proper monitoring to track automation performance. Establish feedback loops to continuously improve models. Maintain human oversight for critical decisions.</p>
            
            <h3>Organizational Integration</h3>
            <p>Successful automation requires change management. Train teams on new workflows, address concerns about job displacement, and showcase tangible benefits. The goal is augmentation—using AI to enhance human capabilities, not replace workers.</p>
            
            <h3>ROI and Metrics</h3>
            <p>Measure success through time savings, error reduction, cost savings, and employee satisfaction. Establish baselines, track metrics continuously, and communicate results to stakeholders.</p>
        `
    },
    'future-ai': {
        title: 'The Future of AI: Trends to Watch in 2025',
        content: `
            <h2>The Future of AI: Trends to Watch in 2025</h2>
            <p>The AI landscape is evolving rapidly. Understanding emerging trends helps organizations prepare for the future and stay competitive in an AI-driven world.</p>
            
            <h3>Multimodal AI Systems</h3>
            <p>AI systems that seamlessly process text, images, audio, and video are becoming mainstream. This enables richer understanding and more natural human-AI interactions across multiple channels.</p>
            
            <h3>Improved Efficiency</h3>
            <p>Smaller models, quantization, and distillation techniques are making advanced AI accessible on edge devices. This reduces latency and enables privacy-preserving AI deployment.</p>
            
            <h3>Advanced Reasoning</h3>
            <p>AI systems are developing better chain-of-thought reasoning capabilities, enabling complex problem-solving and scientific discovery. These systems can work through multi-step problems with explainable intermediate steps.</p>
            
            <h3>AI Safety and Ethics</h3>
            <p>As AI becomes more powerful, focus on safety, interpretability, and ethical guidelines intensifies. Organizations are investing in responsible AI frameworks and governance structures.</p>
            
            <h3>Integration and Orchestration</h3>
            <p>Complex AI systems combining multiple models, agents, and tools will become standard. Orchestration platforms will manage these systems, ensuring they work together seamlessly.</p>
            
            <h3>What to Prepare For</h3>
            <p>Update your skills in AI operations, implement monitoring and observability, establish AI governance, and foster a culture of continuous learning as AI becomes integral to your organization.</p>
        `
    }
};

// ============================================
// MODAL FUNCTIONALITY
// ============================================
const modal = document.getElementById('articleModal');
const closeBtn = document.querySelector('.close');

function readBlog(category) {
    const article = blogArticles[category];
    if (article) {
        const articleContainer = document.querySelector('.article-container');
        articleContainer.innerHTML = article.content;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

closeBtn.addEventListener('click', closeModal);

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// ============================================
// SCROLL ANIMATIONS
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.blog-card, .topic-card').forEach((card) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.6s ease-out';
    observer.observe(card);
});

// ============================================
// PARTICLES BACKGROUND (Optional Enhancement)
// ============================================
function createParticleEffect(e) {
    const particle = document.createElement('div');
    const size = Math.random() * 5 + 5;
    particle.style.position = 'fixed';
    particle.style.left = e.clientX + 'px';
    particle.style.top = e.clientY + 'px';
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.background = 'linear-gradient(135deg, #667eea, #f093fb)';
    particle.style.borderRadius = '50%';
    particle.style.pointerEvents = 'none';
    particle.style.zIndex = '100';
    particle.style.opacity = '0.7';
    particle.style.animation = 'particleFloat 1s ease-out forwards';
    
    document.body.appendChild(particle);
    
    setTimeout(() => particle.remove(), 1000);
}

// Add particle animation to CSS dynamically
if (!document.getElementById('particle-animation')) {
    const style = document.createElement('style');
    style.id = 'particle-animation';
    style.textContent = `
        @keyframes particleFloat {
            to {
                opacity: 0;
                transform: translateY(-100px);
            }
        }
    `;
    document.head.appendChild(style);
}

// Optional: Add particle effects on click
document.addEventListener('click', (e) => {
    if (!e.target.closest('.btn') && !e.target.closest('.blog-card')) {
        createParticleEffect(e);
    }
});

// ============================================
// PAGE LOAD ANIMATION
// ============================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});

// ============================================
// KEYBOARD SHORTCUTS
// ============================================
document.addEventListener('keydown', (e) => {
    // Press 'H' for home
    if (e.key.toLowerCase() === 'h') {
        scrollToSection('home');
    }
    // Press 'B' for blogs
    if (e.key.toLowerCase() === 'b') {
        scrollToSection('blogs');
    }
    // Press 'T' for topics
    if (e.key.toLowerCase() === 't') {
        scrollToSection('topics');
    }
    // Press 'Esc' to close modal
    if (e.key === 'Escape') {
        closeModal();
    }
});

// ============================================
// INTERSECTION OBSERVER FOR LAZY LOADING
// ============================================
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.blog-image-placeholder').forEach((img) => {
    imageObserver.observe(img);
});

console.log('%cAI Revolution Blog Loaded Successfully! 🚀', 'color: #667eea; font-size: 14px; font-weight: bold;');
