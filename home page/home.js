// User Growth Chart (Line Chart)
const userGrowthCtx = document.getElementById('userGrowthChart').getContext('2d');
const userGrowthChart = new Chart(userGrowthCtx, {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [{
            label: 'Total Users',
            data: [1200, 1350, 1500, 1600, 1800, 1950, 2100, 2200, 2300, 2400, 2450, 2458],
            borderColor: '#497F8E',
            backgroundColor: 'rgba(73, 127, 142, 0.1)',
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#497F8E',
            pointBorderColor: '#fff',
            pointHoverBackgroundColor: '#5d9eb0',
            pointHoverBorderColor: '#fff',
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                display: true,
                position: 'top',
                labels: {
                    font: {
                        family: 'Arial, sans-serif',
                        size: 14
                    },
                    color: '#5a5c69'
                }
            },
            tooltip: {
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                titleFont: { family: 'Arial, sans-serif', size: 14 },
                bodyFont: { family: 'Arial, sans-serif', size: 12 },
                padding: 10,
                cornerRadius: 4
            }
        },
        scales: {
            x: {
                grid: {
                    display: false
                },
                title: {
                    display: true,
                    text: 'Month (2025)',
                    color: '#5a5c69',
                    font: { family: 'Arial, sans-serif', size: 14 }
                },
                ticks: {
                    color: '#5a5c69'
                }
            },
            y: {
                grid: {
                    color: 'rgba(0, 0, 0, 0.1)'
                },
                title: {
                    display: true,
                    text: 'Number of Users',
                    color: '#5a5c69',
                    font: { family: 'Arial, sans-serif', size: 14 }
                },
                ticks: {
                    color: '#5a5c69',
                    beginAtZero: true
                }
            }
        },
        animation: {
            duration: 1000,
            easing: 'easeInOutQuad'
        }
    }
});

// Course Enrollment Chart (Bar Chart)
const enrollmentCtx = document.getElementById('enrollmentChart').getContext('2d');
const enrollmentChart = new Chart(enrollmentCtx, {
    type: 'bar',
    data: {
        labels: ['Art', 'Audio', 'CGI', 'GameDev', 'Physical', 'Simulation', 'XR'],
        datasets: [{
            label: 'Enrolled Students',
            data: [1245, 856, 732, 523, 456, 389, 210],
            backgroundColor: [
                '#497F8E', // Art
                '#5d9eb0', // Audio
                '#725039ff', // CGI
                '#9a6847ff', // GameDev
                '#9c755bff', // Physical
                '#5bc8d9ff', // Simulation
                '#36b9cc'  // XR
            ],
            borderColor: '#fff',
            borderWidth: 1
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                display: true,
                position: 'top',
                labels: {
                    font: {
                        family: 'Arial, sans-serif',
                        size: 14
                    },
                    color: '#5a5c69'
                }
            },
            tooltip: {
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                titleFont: { family: 'Arial, sans-serif', size: 14 },
                bodyFont: { family: 'Arial, sans-serif', size: 12 },
                padding: 10,
                cornerRadius: 4
            }
        },
        scales: {
            x: {
                grid: {
                    display: false
                },
                title: {
                    display: true,
                    text: 'Courses',
                    color: '#5a5c69',
                    font: { family: 'Arial, sans-serif', size: 14 }
                },
                ticks: {
                    color: '#5a5c69'
                }
            },
            y: {
                grid: {
                    color: 'rgba(0, 0, 0, 0.1)'
                },
                title: {
                    display: true,
                    text: 'Number of Students',
                    color: '#5a5c69',
                    font: { family: 'Arial, sans-serif', size: 14 }
                },
                ticks: {
                    color: '#5a5c69',
                    beginAtZero: true
                }
            }
        },
        animation: {
            duration: 1000,
            easing: 'easeInOutQuad'
        }
    }
});
document.addEventListener("DOMContentLoaded", () => {
  const reveals = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target); // عشان ما يفضلش يراقب بعد ما ظهر
      }
    });
  }, { threshold: 0.1 });

  reveals.forEach(reveal => {
    observer.observe(reveal);
  });
});