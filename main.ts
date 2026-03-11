/**
 * FlowFinance - Main TypeScript
 */

declare const AOS: any;
declare const Chart: any;

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize AOS (Animate On Scroll)
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-out-cubic',
            once: true,
            offset: 50,
        });
    }

    // 2. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar') as HTMLElement;
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
        // Trigger once on load in case page is already scrolled
        if (window.scrollY > 50) navbar.classList.add('scrolled');
    }

    // 3. FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question') as HTMLButtonElement | null;
        const answer = item.querySelector('.faq-answer') as HTMLElement | null;
        
        if (question && answer) {
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // Close all items
                faqItems.forEach(faq => {
                    faq.classList.remove('active');
                    const faqAnswer = faq.querySelector('.faq-answer') as HTMLElement | null;
                    if (faqAnswer) {
                        faqAnswer.style.maxHeight = '';
                    }
                });
                
                // Open clicked item if it wasn't active
                if (!isActive) {
                    item.classList.add('active');
                    answer.style.maxHeight = answer.scrollHeight + "px";
                }
            });
        }
    });

    // 4. Initialize Chart.js for Demo Graphs

    // Common Chart Options
    if (typeof Chart !== 'undefined') {
        Chart.defaults.color = '#94A3B8';
        Chart.defaults.font.family = "'Inter', sans-serif";

        // Hero Mini Chart
        const heroCtx = document.getElementById('heroChart') as HTMLCanvasElement | null;
        if (heroCtx) {
            new Chart(heroCtx, {
                type: 'line',
                data: {
                    labels: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
                    datasets: [{
                        label: 'Balance',
                        data: [18000, 19500, 18500, 21000, 20500, 23000, 24592],
                        borderColor: '#4F46E5',
                        borderWidth: 2,
                        tension: 0.4,
                        pointRadius: 0,
                        fill: {
                            target: 'origin',
                            above: 'rgba(79, 70, 229, 0.1)' // gradient effect simulation
                        }
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                        x: { display: false },
                        y: { display: false }
                    },
                    layout: { padding: 0 }
                }
            });
        }

        // Main Demo Chart (Product Demo Section)
        const mainDemoCanvas = document.getElementById('mainDemoChart') as HTMLCanvasElement | null;
        if (mainDemoCanvas) {
            const ctx2d = mainDemoCanvas.getContext('2d');
            if (ctx2d) {
                // Create gradient
                const gradientPrimary = ctx2d.createLinearGradient(0, 0, 0, 300);
                gradientPrimary.addColorStop(0, 'rgba(79, 70, 229, 0.5)');
                gradientPrimary.addColorStop(1, 'rgba(79, 70, 229, 0.0)');

                const gradientSecondary = ctx2d.createLinearGradient(0, 0, 0, 300);
                gradientSecondary.addColorStop(0, 'rgba(6, 182, 212, 0.5)');
                gradientSecondary.addColorStop(1, 'rgba(6, 182, 212, 0.0)');

                new Chart(mainDemoCanvas, {
                    type: 'line',
                    data: {
                        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
                        datasets: [
                            {
                                label: 'Income',
                                data: [4200, 4800, 4500, 5200, 5800, 5100, 6200],
                                borderColor: '#4F46E5',
                                backgroundColor: gradientPrimary,
                                borderWidth: 3,
                                tension: 0.4,
                                fill: true,
                                pointBackgroundColor: '#4F46E5',
                                pointBorderColor: '#fff',
                                pointBorderWidth: 2,
                                pointRadius: 4,
                                pointHoverRadius: 6
                            },
                            {
                                label: 'Expenses',
                                data: [3100, 3400, 3200, 3800, 3900, 3600, 4100],
                                borderColor: '#06B6D4',
                                backgroundColor: gradientSecondary,
                                borderWidth: 3,
                                tension: 0.4,
                                fill: true,
                                pointBackgroundColor: '#06B6D4',
                                pointBorderColor: '#fff',
                                pointBorderWidth: 2,
                                pointRadius: 4,
                                pointHoverRadius: 6
                            }
                        ]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        interaction: {
                            mode: 'index',
                            intersect: false,
                        },
                        plugins: {
                            legend: {
                                position: 'top',
                                align: 'end',
                                labels: {
                                    usePointStyle: true,
                                    boxWidth: 8,
                                    padding: 20
                                }
                            },
                            tooltip: {
                                backgroundColor: 'rgba(30, 41, 59, 0.9)',
                                titleColor: '#fff',
                                bodyColor: '#94A3B8',
                                borderColor: 'rgba(255,255,255,0.1)',
                                borderWidth: 1,
                                padding: 12,
                                displayColors: true,
                                boxPadding: 6
                            }
                        },
                        scales: {
                            x: {
                                grid: {
                                    color: 'rgba(255, 255, 255, 0.05)',
                                    drawBorder: false
                                }
                            },
                            y: {
                                grid: {
                                    color: 'rgba(255, 255, 255, 0.05)',
                                    drawBorder: false
                                },
                                ticks: {
                                    callback: function(value: any) {
                                        return '$' + value;
                                    }
                                }
                            }
                        }
                    }
                });
            }
        }
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (this: HTMLAnchorElement, e: Event) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            if(targetId) {
                const target = document.querySelector(targetId);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});
