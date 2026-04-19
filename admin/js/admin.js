// eagle clavour Dashboard Logic

function toggleSidebar() {
  document.querySelector('.sidebar').classList.toggle('active');
}

function showPage(pageId, linkElement) {
  // Hide all pages
  document.querySelectorAll('.page-content').forEach(page => {
    page.classList.remove('active');
  });

  // Show target page
  const target = document.getElementById('page-' + pageId);
  if (target) {
    target.classList.add('active');
  }

  // Update nav link active state
  if (linkElement) {
    document.querySelectorAll('.nav-item').forEach(link => {
      link.classList.remove('active');
    });
    linkElement.classList.add('active');
  }

  // Close sidebar on mobile automatically
  if (window.innerWidth < 768) {
    document.querySelector('.sidebar').classList.remove('active');
  }
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function toggleSize(el) {
  el.classList.toggle('selected');
}

function triggerImgUpload(slotId, inputId) {
  const input = document.getElementById(inputId);
  if (input) input.click();
}

let currentOrderStatus = '';
function setOrderStatus(status) {
  currentOrderStatus = status;
  showToast('Status selected: ' + status);
  // Update visually in modal (stub out for real functionality later)
  const badges = document.querySelectorAll('#orderDetailModal .status-step');
  badges.forEach(b => {
    if(b.textContent.toLowerCase().includes(status)) {
      b.classList.add('active');
    } else {
      b.classList.remove('active');
    }
  });
}

function saveOrderStatus() {
  if(currentOrderStatus) {
    showToast('Order updated to ' + currentOrderStatus);
  }
  closeModal('orderDetailModal');
}

function showToast(msg) {
  // Check if toast container exists
  let toaster = document.querySelector('.toaster');
  if (!toaster) {
    toaster = document.createElement('div');
    toaster.className = 'toaster';
    // basic styling if css missing
    toaster.style.cssText = 'position:fixed;bottom:20px;right:20px;z-index:9999;display:flex;flex-direction:column;gap:10px;';
    document.body.appendChild(toaster);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.style.cssText = 'background:#1A1A1A;color:#fff;padding:12px 24px;border-radius:4px;box-shadow:0 4px 12px rgba(0,0,0,0.1);font-family:Inter,sans-serif;font-size:14px;opacity:0;transition:opacity 0.3s;';
  toast.textContent = msg;

  toaster.appendChild(toast);
  
  // Fade in
  setTimeout(() => toast.style.opacity = '1', 10);

  // Remove
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Close modals when clicking outside
window.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('active');
    document.body.style.overflow = '';
  }
});


// Dashboard Chart Initialization
document.addEventListener('DOMContentLoaded', () => {
  const chartEl = document.getElementById('revenueChart');
  if (chartEl && typeof Chart !== 'undefined') {
    // Clear any existing canvasses in case of hot-reloads
    chartEl.innerHTML = '';
    
    // Create a canvas element for Chart.js
    const canvas = document.createElement('canvas');
    chartEl.appendChild(canvas);
    
    new Chart(canvas, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [{
          label: 'Revenue',
          data: [150000, 180000, 210000, 190000, 240000, 280000, 260000, 310000, 350000, 400000, 480000, 520000],
          borderColor: '#111111',
          backgroundColor: 'rgba(17, 17, 17, 0.05)',
          borderWidth: 2,
          pointBackgroundColor: '#111111',
          pointBorderColor: '#fff',
          pointRadius: 4,
          pointHoverRadius: 6,
          fill: true,
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        layout: {
          padding: { right: 20, top: 10, left: 10, bottom: 10 }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#111',
            titleFont: { family: 'Inter', size: 13 },
            bodyFont: { family: 'Inter', size: 14 },
            padding: 12,
            displayColors: false,
            callbacks: {
              label: function(context) {
                return '?' + context.parsed.y.toLocaleString('en-IN');
              }
            }
          }
        },
        scales: {
          x: {
            grid: { display: false, drawBorder: false },
            ticks: { font: { family: 'Inter', size: 12 }, color: '#666' }
          },
          y: {
            grid: { color: '#f0f0f0', drawBorder: false },
            ticks: {
              font: { family: 'Inter', size: 12 },
              color: '#666',
              callback: function(value) { return '?' + (value / 1000) + 'k'; }
            }
          }
        }
      }
    });

    // Make chart wrap responsive
    chartEl.style.height = '300px';
    chartEl.style.position = 'relative';
    chartEl.style.width = '100%';
  }
});

function toggleDropdown(el, e) {
  e.stopPropagation();
  // Close any already open dropdowns
  document.querySelectorAll('.dropdown-wrap').forEach(wrap => {
    if (wrap !== el) wrap.classList.remove('active');
  });
  el.classList.toggle('active');
}

// Global click listener to close dropdowns
window.addEventListener('click', (e) => {
  if (!e.target.closest('.dropdown-wrap')) {
    document.querySelectorAll('.dropdown-wrap').forEach(wrap => {
      wrap.classList.remove('active');
    });
  }
});

function toggleDropdown(el, e) {
  e.stopPropagation();
  // Close any already open dropdowns
  document.querySelectorAll('.dropdown-wrap').forEach(wrap => {
    if (wrap !== el) wrap.classList.remove('active');
  });
  el.classList.toggle('active');
}

// Global click listener to close dropdowns
window.addEventListener('click', (e) => {
  if (!e.target.closest('.dropdown-wrap')) {
    document.querySelectorAll('.dropdown-wrap').forEach(wrap => {
      wrap.classList.remove('active');
    });
  }
});


