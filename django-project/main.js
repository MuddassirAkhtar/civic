// Mobile menu toggle
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const navLinks = document.getElementById('navLinks');
if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
}

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Tabs and sample data
const tabUser = document.getElementById('tabUser');
const tabAdmin = document.getElementById('tabAdmin');
const cards = document.getElementById('cards');

const sampleIssues = [
  {
    title: 'Large Pothole on Main St',
    address: '123 Main St, Anytown, USA',
    description: "A very large and dangerous pothole is located in the middle of the road near the intersection of Main St and 1st Ave. It has already damaged a car's tire.",
    status: 'Pending',
    date: '2024-07-20'
  },
  {
    title: 'Street Light Not Working',
    address: '5th Ave & Pine, Anytown, USA',
    description: 'The street light on the NE corner has been off for days. Area is very dark at night.',
    status: 'In Progress',
    date: '2024-07-18'
  },
  {
    title: 'Overflowing Garbage Bin',
    address: 'Park Lane, Near Gate 2',
    description: 'Public bin is overflowing and attracting stray animals. Needs cleanup.',
    status: 'Resolved',
    date: '2024-07-15'
  }
];

function statusChip(status) {
  const base = 'px-2.5 py-1 rounded-full text-xs font-semibold';
  if (status === 'Resolved') return `<span class="${base} bg-green-100 text-green-700">Resolved</span>`;
  if (status === 'In Progress') return `<span class="${base} bg-yellow-100 text-yellow-700">In&nbsp;Progress</span>`;
  return `<span class="${base} bg-orange-100 text-orange-700">Pending</span>`;
}

function cardTemplate(item, admin = false) {
  return `
    <article class="bg-white rounded-2xl shadow p-4">
      <div class="flex items-start justify-between gap-3">
        <div>
          <h3 class="text-lg font-semibold">${item.title}</h3>
          <p class="text-sm text-gray-500">${item.address}</p>
        </div>
        ${statusChip(item.status)}
      </div>
      <div class="mt-3 w-full aspect-[3/2] rounded-lg bg-gray-200 grid place-items-center text-gray-400 text-3xl">600 × 400</div>
      <p class="mt-3 text-sm text-gray-700">${item.description}</p>
      <p class="mt-3 text-xs text-gray-500">Reported on ${new Date(item.date).toLocaleDateString()}</p>
      ${admin ? `
        <div class="mt-4 flex flex-wrap gap-2">
          <button data-act="Pending" class="act-btn px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50">Mark Pending</button>
          <button data-act="In Progress" class="act-btn px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50">Mark In Progress</button>
          <button data-act="Resolved" class="act-btn px-3 py-1.5 rounded-lg bg-green-600 text-white hover:bg-green-700">Mark Resolved</button>
        </div>
      ` : ''}
    </article>
  `;
}

function renderCards(mode = 'user') {
  const isAdmin = mode === 'admin';
  cards.innerHTML = sampleIssues.map(item => cardTemplate(item, isAdmin)).join('');

  if (isAdmin) {
    // Wire up status update buttons (mock update)
    document.querySelectorAll('.act-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const newStatus = e.currentTarget.getAttribute('data-act');
        // Update the first item for demo purposes
        sampleIssues[0].status = newStatus;
        renderCards('admin');
      });
    });
  }
}

// Tab interactions
if (tabUser && tabAdmin) {
  tabUser.addEventListener('click', () => {
    tabUser.classList.add('bg-white','shadow');
    tabAdmin.classList.remove('bg-white','shadow');
    renderCards('user');
  });
  tabAdmin.addEventListener('click', () => {
    tabAdmin.classList.add('bg-white','shadow');
    tabUser.classList.remove('bg-white','shadow');
    renderCards('admin');
  });
  // Default
  renderCards('user');
}

// Report form mock submit
const form = document.getElementById('reportForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const newItem = {
      title: `${formData.get('issueType') || 'Issue'} reported by ${formData.get('name') || 'Anonymous'}`,
      address: formData.get('address') || 'Unknown',
      description: formData.get('description') || '—',
      status: 'Pending',
      date: new Date().toISOString().slice(0,10)
    };
    sampleIssues.unshift(newItem);
    // jump to dashboard
    location.hash = '#dashboard';
    tabUser?.click();
    form.reset();
    alert('Report submitted');
  });
}
